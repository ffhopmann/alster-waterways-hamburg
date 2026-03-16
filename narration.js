/* narration.js
   Narration script: "Shaped by water — Mapping 1000 years of the Alster River in Hamburg"

   Each step:
     year        – YEARS key ('1070', '1200', …) or null for intro
     text        – narration paragraph; **text** = italic, ****text**** = bold
     zoom        – { type: 'hamburg' | 'map' | 'shape', shapeId?: number, shapeIds?: number[] }
     highlightId  – numeric shape ID to outline in black, or null
     highlightIds – array of shape IDs to outline, or null (alternative to highlightId)
*/
const NARRATION_STEPS = [

  // ── Intro ────────────────────────────────────────────────────────────────
  {
    year: null,
    text: "Hamburg, Germany's second-largest city, owes much of its economic importance to its port on the Elbe river and the access to global trade it offers. However, while the Elbe was fundamental in establishing Hamburg as Germany's **Tor zur Welt** (Gateway to the World), the city's geography is arguably even more intertwined with a much smaller river, the ****Alster****.<br><br>**This short piece aims to tell a part of that story. Feel free to click through the narration below and toggle maps or increase opacity wherever needed. Once reaching the end, you are able to toggle the narration and skip through the timeline as desired.**",
    zoom: { type: 'hamburg' },
    highlightId: null
  },

  // ── 1070 ─────────────────────────────────────────────────────────────────
  {
    year: '1070',
    text: "Hamburg was founded in the early 9th century with the establishment of the **Hammaburg** castle near the estuary of the ****Alster**** into the Elbe. Although many of the lakes and creeks marked on this map from 1070 do not exist anymore, their shapes have been imprinted on today's map. Most prominently, the final meanders of the river mirror today's ****Nikolaifleet****, even almost 1000 years later. <br><br>**Toggle the historical map or reduce opacity to compare.**",
    zoom: { type: 'map' },
    highlightId: null
  },

  // ── 1200 ─────────────────────────────────────────────────────────────────
  {
    year: '1200',
    text: "Hamburg struggled to grow for the first centuries of its existence and was burned down 9 times by Vikings. However, its fortunes turned in 1189 when Emperor Frederick I granted the city special trade privileges and toll exemptions.",
    zoom: { type: 'map' },
    highlightId: null
  },
  {
    year: '1200',
    text: "Roughly around the same time, the first dam across the ****Alster**** was built to power a watermill. The dam was the first attempt at controlling the flow of the river and turned former marshlands into an artificial lake, also known as ****Alster****.",
    zoom: { type: 'shape', shapeId: 401 },
    highlightId: 401
  },
  {
    year: '1200',
    text: "During this time, the first canals were built, including the ****Alsterfleet****. Initially dug as the moat for the western wall, the ****Alsterfleet**** today is the main outlet of the ****Alster**** into the Elbe, although the ****Nikolaifleet**** follows the original course of the river more closely.",
    zoom: { type: 'shape', shapeId: 301 },
    highlightId: 301
  },

  // ── 1250 ─────────────────────────────────────────────────────────────────
  {
    year: '1250',
    text: "In 1235, a second dam was built, dividing the lake into the ****Grosse Alster**** (Large Alster) and ****Kleine Alster**** (Small Alster). The ****Kleine Alster**** is not the ****Binnenalster****, the smaller of the two remaining lakes today. **Toggle the historical map to compare the locations of the two lakes.**",
    zoom: { type: 'map' },
    highlightId: [401, 402]
  },

  // ── 1320 ─────────────────────────────────────────────────────────────────
  {
    year: '1320',
    text: "After the Hanseatic League, a network of North and Baltic Sea trading towns, was founded through an alliance between Hamburg and Lübeck, the city grew quickly in the 13th and 14th centuries.",
    zoom: { type: 'map' },
    highlightId: null
  },
  {
    year: '1320',
    text: "As the city grew, it required fortifications. While the Elbe, ****Alsterfleet****, and ****Alster**** protected the south, west, and east respectively, new ramparts were built to protect the north. The outlines of the canals that formed the outer borders of the town are still visible on today's street network. <br><br>**Toggle the historical map to compare.**",
    zoom: { type: 'shape', shapeId: 307 },
    highlightId: 307
  },
  {
    year: '1320',
    text: "Less than 100 years after the creation of the ****Kleine Alster****, most of the land between the two dams was recovered. The ****Kleine Alste**** became a canal, connecting the ****Alster**** with the ****Alsterfleet**** and ultimately the Elbe.",
    zoom: { type: 'shape', shapeId: 306 },
    highlightId: 306
  },

  // ── 1630 ─────────────────────────────────────────────────────────────────
  {
    year: '1630',
    text: "Over the next 300 years, as Hamburg grew in economic importance, the city expanded significantly beyond its original boundaries, requiring multiple expansions of its fortifications.",
    zoom: { type: 'map' },
    highlightId: null
  },
  {
    year: '1630',
    text: "While the ****Kleine Alster**** and ****Alsterfleet**** marked the older boundaries of the city, the construction of new fortifications required a new moat, the ****Bleichenfleet****. The streets east of the ****Bleichenfleet**** and ****Kleine Alster**** still carry the names **Neuer Wall** (New Rampart) and **Alter Wall** (Old Rampart), hinting at their original purpose. <br><br>**Toggle the historical map to confirm.**",
    zoom: { type: 'shape', shapeId: 308 },
    highlightId: 308
  },
  {
    year: '1630',
    text: "With the outbreak of the Thirty Years' War, the city built a new layer of fortifications and moats further out. These fortifications doubled Hamburg's size and led to the creation of the **Neustadt** (New City), the area of the city west of the ****Kleine Alster**** and ****Alsterfleet****. Although they do not remain today, the fortifications are still clearly visible on today's map, with the **Wallring** (rampart ring), a series of parks and roads, closely following the historical outline. <br><br>**Toggle the historical map to compare.**",
    zoom: { type: 'shape', shapeId: [309, 310] },
    highlightId: [309, 310]
  },
  {
    year: '1630',
    text: "The construction of fortifications also divided the **Alster** in two, creating the ****Binnenalster**** (Inner Alster) and ****Aussenalster**** (Outer Alster). Although the fortifications do not remain anymore, the lakes are still divided by two bridges, the **Lombardsbrücke** and **Kennedybrücke**.",
    zoom: { type: 'shape', shapeId: 403 },
    highlightId: 403
  },

  // ── 1791 ─────────────────────────────────────────────────────────────────
  {
    year: '1791',
    text: "Hamburg soon grew beyond its borders again and began to merge with towns on its outskirts.",
    zoom: { type: 'map' },
    highlightId: null
  },
  {
    year: '1791',
    text: "To protect the town of **St. Georg**, a second layer of fortifications was built, known as the ****Neues Werk**** (New Structure). While Hamburg was occupied and briefly annexed by the French during the Napoleonic Wars, the city managed to repel a Russian and Swedish siege for over a year.",
    zoom: { type: 'shape', shapeId: 311 },
    highlightId: 311
  },
  {
    year: '1791',
    text: "The map from 1791 is also the earliest to show some of the northern tributaries of the ****Alster****, including the ****Eilbek****. Many of these creeks and rivers would be turned into canals over the subsequent centuries.",
    zoom: { type: 'shape', shapeId: 110 },
    highlightId: 110
  },

  // ── 1864 ─────────────────────────────────────────────────────────────────
  {
    year: '1864',
    text: "With the end of the Napoleonic Wars, the fortifications lost their importance and were dismantled.",
    zoom: { type: 'map' },
    highlightId: null
  },
  {
    year: '1864',
    text: "Some former ramparts were turned into parks, parts of which are still known as **Wallanlagen** (Rampart Structures) today. Many of the moats were filled in, especially after World War 2, but some smaller lakes still remain today. <br><br>**Toggle the historical map to compare.**",
    zoom: { type: 'shape', shapeId: 309 },
    highlightId: 309
  },
  {
    year: '1864',
    text: "The map from 1864 is the earliest to show the upper course of the ****Alster**** river, north of the artificial lake. Although very little information is available about this part of the river prior to this date, it is likely that its run has changed little over the preceding centuries, as it was far removed from the city.",
    zoom: { type: 'shape', shapeId: 101 },
    highlightId: 101
  },
  {
    year: '1864',
    text: "The period also saw the construction of the first canals, used to transport goods between factories in Hamburg's northern outskirts. Some of these canals, including the ****Uhlenhorster Kanal****, have remained almost unchanged since then.",
    zoom: { type: 'shape', shapeId: 313 },
    highlightId: 313
  },

  // ── 1911 ─────────────────────────────────────────────────────────────────
  {
    year: '1911',
    text: "By 1911, most of Hamburg's waterways resembled today's, with the ****Eilbekkanal****, ****Osterbekkanal****, and ****Rondeel**** turned from small creeks into wide canals.",
    zoom: { type: 'map' },
    highlightId: [312, 315, 318]
  },
  {
    year: '1911',
    text: "Some of the canals, most prominently the ****Isebekkanal****, were disconnected from their original sources and became mostly reliant on the ****Alster**** for water.",
    zoom: { type: 'shape', shapeId: 320 },
    highlightId: 320
  },
  {
    year: '1911',
    text: "In 1912, the ****Diebsteich****, located along the original course of the ****Isebek****, was completely filled in. Although the lake does not exist anymore, it left its mark on Hamburg's streets, requiring a curve in the **Pinneberger Chaussee** (renamed to **Kieler Strasse**), still visible today. <br><br>**Toggle the historical map to compare.**",
    zoom: { type: 'shape', shapeId: 205 },
    highlightId: 205
  },

  // ── Today ─────────────────────────────────────────────────────────────────
  {
    year: 'today',
    text: "Today, the ****Alster****, with its two lakes and many inteconnected canals, remains one of Hamburg's most distinguishing features. Although not important for trade or industry anymore, the waterways are still used for sailing, canoeing, and even public transportation.",
    zoom: { type: 'shape', shapeId:[308, 312, 101] },
    highlightId: null
  },
  {
    year: 'today',
    text: "The most significant change in waterways was the construction of the **Stadtpark** (city park) and the lake within, which was connected to the significantly elongated ****Goldbekkanal****.",
    zoom: { type: 'shape', shapeId: 315 },
    highlightId: 315
  },
  {
    year: 'today',
    text: "The ****Alster**** river itself was straightened and widened, while its flow is now controlled by a series of sluice gates, making the river navigable for roughly 20km north of the lakes.",
    zoom: { type: 'shape', shapeId: 101 },
    highlightId: 101
  },
  {
    year: 'today',
    text: "Although the shape of the ****Aussenalster**** has remained constant over the last 100 years, the role it plays in public life has changed significantly: As a result of expropriations of private property and the creation of new parks, almost its entire shoreline is now accessible to the public, providing Hamburg's most important public space.",
    zoom: { type: 'shape', shapeId: 401 },
    highlightId: 401
  },
  {
    year: 'today',
    text: "The canals in Hamburg's old town have changed relatively little in recent centuries. However, many smaller side canals have been filled in to make more space, significantly shrinking the ****Nikolaifleet****. Nevertheless, the original meandering shape of the ****Alster**** is still visible, even 1000 years after Hamburg's founding. The river and its tributaries and canals may have been shaped and reshaped many times over, but have similarly left an imprint on the city that cannot be erased.",
    zoom: { type: 'shape', shapeId: [301, 302, 306, 308] },
    highlightId: [301, 302, 306, 308]
  },
  {
    year: 'today',
    text: "**You are now able to jump through the timeline as desired. Feel free to toggle the narration or historical maps.**",
    zoom: { type: 'shape', shapeId:[308, 312, 101] },
    highlightId: null
  }
];
