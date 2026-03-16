#!/usr/bin/env python3
"""
prepare_data.py  –  Hamburg Waterways data pipeline
Run this after every QGIS shapefile edit:
    python3 prepare_data.py

Requirements:  pip install pyshp Pillow numpy
"""

import os, json, math, csv, struct, warnings
import shapefile
import numpy as np
from PIL import Image

warnings.filterwarnings("ignore", category=Image.DecompressionBombWarning)
Image.MAX_IMAGE_SIZE = 600_000_000

BASE  = os.path.dirname(os.path.abspath(__file__))
MAPS  = os.path.join(BASE, "Maps")
DATA  = os.path.join(BASE, "data")
os.makedirs(DATA, exist_ok=True)

YEARS = ["1070", "1200", "1250", "1320", "1630", "1791", "1864", "1911", "today"]

# Maximum width for exported web map images (pixels).
WEB_MAX_W = 2048

# ── Coordinate conversion ──────────────────────────────────────────────────────
def merc_to_wgs84(x, y):
    lon = x / 20037508.34 * 180
    lat = math.degrees(2 * math.atan(math.exp(y * math.pi / 20037508.34)) - math.pi / 2)
    return [lon, lat]

# ── Ring winding helper ────────────────────────────────────────────────────────
def signed_area(points):
    """
    Returns positive for CW orientation on screen (= ESRI outer ring),
    negative for CCW (= ESRI hole / inner ring).
    """
    return sum(
        (points[i][0] - points[i-1][0]) * (points[i][1] + points[i-1][1])
        for i in range(len(points))
    )

# ── Shapefile → GeoJSON ────────────────────────────────────────────────────────
def parts_to_geojson_geom(geom):
    """
    Convert shapefile polygon parts to GeoJSON Polygon or MultiPolygon.
    Handles holes (inner rings) and multiple outer rings correctly.
    ESRI convention: positive signed_area = CW on screen = outer ring.
    """
    idx  = list(geom.parts) + [len(geom.points)]
    raws = [geom.points[idx[i]:idx[i+1]] for i in range(len(idx) - 1)]
    geos = [[merc_to_wgs84(p[0], p[1]) for p in r] for r in raws]
    areas = [signed_area(r) for r in raws]

    polygons = []   # each entry: [outer_ring, hole1, hole2, ...]
    for i, ring in enumerate(geos):
        if areas[i] >= 0:       # outer ring
            polygons.append([ring])
        else:                   # hole → append to the most recent outer ring
            if polygons:
                polygons[-1].append(ring)
            else:               # fallback: no preceding outer ring
                polygons.append([ring])

    if len(polygons) == 1:
        return {"type": "Polygon", "coordinates": polygons[0]}
    return {"type": "MultiPolygon", "coordinates": polygons}

def convert_shapefiles():
    print("\n── Shapefiles → GeoJSON ──────────────────────────────────────────")
    all_gj = {}
    for year in YEARS:
        path = os.path.join(BASE, f"alster_shape_{year}")
        sf   = shapefile.Reader(path)
        fields = [f[0] for f in sf.fields[1:]]
        features = []
        for sr in sf.shapeRecords():
            geom = sr.shape
            rec  = sr.record
            props = {fields[i]: rec[i] for i in range(len(fields))}
            if geom.shapeType == 5:
                features.append({
                    "type": "Feature",
                    "properties": props,
                    "geometry": parts_to_geojson_geom(geom)
                })
        all_gj[year] = {"type": "FeatureCollection", "features": features}
        n_multi = sum(1 for f in features if f["geometry"]["type"] == "MultiPolygon")
        n_holes = sum(
            sum(len(c) - 1 for c in (f["geometry"]["coordinates"]
                if f["geometry"]["type"] == "Polygon"
                else [p for p in f["geometry"]["coordinates"]]))
            for f in features
        )
        print(f"  {year}: {len(features)} features, {n_multi} multi-polygons, {n_holes} holes")
    return all_gj

# ── GeoTIFF bounds from TIFF header ───────────────────────────────────────────
def read_geotiff_bounds(tif_path):
    with open(tif_path, "rb") as f:
        bo = f.read(2)
        e  = "<" if bo == b"II" else ">"
        f.read(2)
        off = struct.unpack(e + "I", f.read(4))[0]
        f.seek(off)
        n = struct.unpack(e + "H", f.read(2))[0]
        tags = {}
        for _ in range(n):
            tag, typ, count, vof = struct.unpack(e + "HHI4s", f.read(12))
            tags[tag] = (typ, count, vof)

        def doubles(tid):
            if tid not in tags: return None
            _, count, vof = tags[tid]
            off2 = struct.unpack(e + "I", vof)[0]
            pos = f.tell(); f.seek(off2)
            vals = [struct.unpack(e + "d", f.read(8))[0] for _ in range(count)]
            f.seek(pos); return vals

        def uint32(tid):
            if tid not in tags: return None
            return struct.unpack(e + "I", tags[tid][2])[0]

        w, h = uint32(256), uint32(257)
        sc = doubles(33550)   # ModelPixelScaleTag
        tp = doubles(33922)   # ModelTiepointTag
    if not (sc and tp and w and h): return None
    i, j, k, x, y, z = tp[:6]
    sx, sy = sc[0], sc[1]
    tl = (x - i*sx, y + j*sy)
    br = (tl[0] + w*sx, tl[1] - h*sy)
    tl_ll = merc_to_wgs84(*tl)
    br_ll = merc_to_wgs84(*br)
    return (min(tl_ll[0], br_ll[0]), min(tl_ll[1], br_ll[1]),
            max(tl_ll[0], br_ll[0]), max(tl_ll[1], br_ll[1]))  # W,S,E,N

# ── Export web map images ──────────────────────────────────────────────────────
def export_web_maps():
    print("\n── GeoTIFFs → web images ─────────────────────────────────────────")
    bounds = {}
    for year in YEARS:
        if year == "today":
            bounds[year] = None
            continue
        tif = os.path.join(MAPS, f"alster_{year}_modified.tif")
        if not os.path.exists(tif):
            print(f"  {year}: GeoTIFF not found")
            bounds[year] = None
            continue

        b = read_geotiff_bounds(tif)
        if not b:
            print(f"  {year}: could not read bounds")
            bounds[year] = None
            continue
        W, S, E, N = b
        bounds[year] = {"sw": [S, W], "ne": [N, E]}

        out = os.path.join(MAPS, f"alster_{year}_web.png")
        if os.path.exists(out):
            print(f"  {year}: web image exists, skipping")
        else:
            print(f"  {year}: reading GeoTIFF …", end=" ", flush=True)
            with Image.open(tif) as img:
                ratio    = WEB_MAX_W / img.width
                new_size = (WEB_MAX_W, max(1, round(img.height * ratio)))
                resample = Image.LANCZOS if img.width < 6000 else Image.BILINEAR
                arr_rgb  = np.array(img.resize(new_size, resample).convert("RGB"))

                # Build RGBA: near-black nodata pixels become fully transparent.
                h, w = arr_rgb.shape[:2]
                alpha  = np.full((h, w), 255, dtype=np.uint8)
                nodata = (arr_rgb[:,:,0] < 10) & (arr_rgb[:,:,1] < 10) & (arr_rgb[:,:,2] < 10)
                alpha[nodata] = 0
                arr_rgba = np.dstack([arr_rgb, alpha])
                Image.fromarray(arr_rgba, "RGBA").save(out, "PNG", optimize=True)
            print(f"saved {new_size[0]}×{new_size[1]}px (PNG)")

        # Compute content bounds from the alpha channel of the PNG.
        # The GeoTIFF bounds cover all nodata border space; zooming to the
        # bounding box of non-transparent pixels gives the actual map extent.
        with Image.open(out) as png:
            alpha_arr = np.array(png)[:, :, 3]
        H_px, W_px = alpha_arr.shape
        rows = np.where(np.any(alpha_arr > 0, axis=1))[0]
        cols = np.where(np.any(alpha_arr > 0, axis=0))[0]
        if len(rows) > 0 and len(cols) > 0:
            r0, r1 = int(rows[0]), int(rows[-1]) + 1
            c0, c1 = int(cols[0]), int(cols[-1]) + 1
            # Linear interpolation in WGS84 (accurate enough for ~10 km scale)
            bounds[year]["content_sw"] = [N - r1/H_px*(N-S), W + c0/W_px*(E-W)]
            bounds[year]["content_ne"] = [N - r0/H_px*(N-S), W + c1/W_px*(E-W)]
    return bounds

# ── Write data/data.js ────────────────────────────────────────────────────────
def write_data_js(all_gj, bounds):
    print("\n── Writing data/data.js ──────────────────────────────────────────")
    gj_json  = json.dumps(all_gj)
    mb_json  = json.dumps(bounds)
    year_labels = ["1070","1200","1250","1320","1630","1791","1864","1911","Today"]
    out = os.path.join(DATA, "data.js")
    with open(out, "w") as f:
        f.write(f"/* Auto-generated by prepare_data.py – do not edit manually */\n")
        f.write(f"const YEARS = {json.dumps(YEARS)};\n")
        f.write(f"const YEAR_LABELS = {json.dumps(year_labels)};\n")
        f.write(f"const WATERWAYS_DATA = {gj_json};\n")
        f.write(f"const MAP_BOUNDS_DATA = {mb_json};\n")
    print(f"  Written: data/data.js ({os.path.getsize(out)//1024} KB)")

# ── Main ───────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("Hamburg Waterways – data pipeline")
    print("=" * 50)
    all_gj = convert_shapefiles()
    bounds  = export_web_maps()
    write_data_js(all_gj, bounds)
    print("\nDone. Refresh index.html in your browser.")
