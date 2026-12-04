/* English lesson script and theory: ai-design-4-2 (translation of data/scripts/ai-design/4-2.js; q — check questions). */
Content.script("ai-design-4-2", {
 "lead": "An image generator can draw a hundred logos in an evening, but almost none of them will become a finished mark. A logo has to be simple, scalable, vector, unique and legally clean, while generators produce raster images with their own weaknesses. In this lesson we’ll look at how to use AI to search for identity ideas and where the designer’s manual work begins.",
 "hook": "A client brings a picture from a generator: “Here’s our logo, make it look nice.” The picture shows a 3D mark with highlights, tiny details and lettering with one letter mixed up. At app icon size it turns into a blob, in one-color print half the details disappear, and you’ve seen a similar symbol at another company.",
 "learn": [
  "Use generators to search for visual ideas and identity mood boards",
  "Turn a good idea into a vector mark tested for scale and monochrome",
  "Build an identity as a system — mark, color, type, graphics — not a single picture"
 ],
 "s": [
  [
   "AI for ideas, not the final",
   "A generator is good at the search stage: it quickly shows directions you wouldn’t have drawn by hand. But the result is a raster image, often with extra details, imprecise geometry and illegible text. So the right role for a generator in a logo is sketches and mood boards. The designer redraws the final mark in vector, controlling every line."
  ],
  [
   "Meaning first",
   "Before generating, define what the mark should convey: one idea of the brand, not everything at once. Ask a text model to suggest metaphors based on the brief and the name from the previous lesson: a shape, a movement, a letter, an object. Pick three or four metaphors and generate sketches for each separately. That way you get directions, not a random collection of pictures."
  ],
  [
   "A prompt for mark sketches",
   "To get usable sketches, ask for what good logos have: a simple flat shape, one color, a white background, no shadows, gradients or text. Describe the metaphor and the character of the line: geometric, rounded, hand-drawn. It’s better to exclude text entirely: generators often get letters wrong, and you’ll choose the typographic part separately anyway."
  ],
  [
   "The simplicity and scale test",
   "A good mark is recognizable at browser icon size and on a sign, in color and in one color. Shrink the sketch to icon size, convert it to black and white, look at it inverted. If the mark doesn’t read, it’s too complex. This test cuts most generated options, and that’s normal: generators love details, and a logo doesn’t forgive them."
  ],
  [
   "Redrawing in vector",
   "The designer redraws the chosen sketch by hand in a vector editor rather than simply auto-tracing it. Auto-tracing produces uneven curves and extra nodes. Redrawing aligns the geometry, simplifies shapes and builds optical balance and a modular grid. At this stage the mark becomes your own authored work, not an image from a generator."
  ],
  [
   "Uniqueness and rights",
   "A generator can produce a shape similar to an existing mark: it learned from a huge number of images, including logos. Check the final mark with reverse image search and in trademark registries. In many countries, legal protection for images created by a generator without substantial human involvement isn’t guaranteed. Significant manual refinement and a lawyer’s consultation before registration reduce the risks."
  ],
  [
   "Identity as a system",
   "A logo is only one part of an identity. The system includes a palette, typefaces, graphic elements, an image style and rules for combining them. A generator helps search for palettes and graphic patterns, and a text model helps formulate principles: for example, “rounded shapes, plenty of white space, one bright accent.” Choose fonts from licensed typefaces and check the license terms for commercial use."
  ],
  [
   "Testing on applications",
   "A system is tested in use: a business card, a social media avatar, a sign, an app screen, packaging. Generators and mockup tools help quickly show the identity in context for discussion with the client. Use your own vector mark rather than asking the generator to redraw the logo on a mug: it will distort the shape. If the system looks coherent across applications, it’s ready for a brand book."
  ]
 ],
 "sx": [
  [
   "If the client brings a generated picture",
   "If a client brings their own generated option, don’t reject it — analyze it. Find out what exactly they like: the shape, the color, the mood. Show the scale and monochrome test and explain why the mark needs to be simplified and redrawn. That way the client’s picture becomes a useful reference, and you keep control over the quality and legal cleanliness of the result."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From idea to mark",
   "steps": [
    "Meaning: one brand metaphor",
    "Generator sketches for each metaphor",
    "Scale, monochrome and inversion test",
    "Manual redrawing in vector",
    "Uniqueness check and use on applications"
   ]
  },
  {
   "kind": "split",
   "title": "A prompt for mark sketches",
   "bad": "beautiful modern logo for a ceramics studio, 3D, gold, with the name",
   "good": "simple flat logo mark, single solid black shape on white background, abstract cup formed by two overlapping arcs, slightly irregular hand-made edge, rounded geometry, no text, no gradients, no shadows, centered",
   "note": "A simple shape, one color, no text or effects — that makes a sketch fit for redrawing."
  },
  {
   "kind": "table",
   "title": "Mark tests before approval",
   "head": [
    "Test",
    "What to look at"
   ],
   "rows": [
    [
     "Icon size",
     "Is the shape recognizable, do details merge"
    ],
    [
     "One color",
     "Does the mark hold up without gradients and shadows"
    ],
    [
     "Inversion",
     "Does it read in white on a dark background"
    ],
    [
     "Uniqueness",
     "Reverse image search and trademark registries"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a mark for a ceramics studio",
  "before": "The client brought a generated logo: a 3D glazed bowl, highlights, a fine ornament and lettering with a mistake. At avatar size the mark turned into a colored blob.",
  "after": "They singled out the metaphor of an imperfect form, generated flat monochrome sketches without text, picked two by the scale test and redrew the best one in vector with a hand-refined edge.",
  "result": "The result was a simple mark that reads at any size and in one color. The client recognized the idea of their picture in it, and a lawyer approved filing a registration application."
 },
 "err": [
  "Treating a generated picture as a finished logo without redrawing it in vector",
  "Asking for 3D, gradients and text in the prompt instead of a simple flat shape",
  "Not testing the mark at icon size, in one color and for similarity to existing ones",
  "Regenerating the mark on mockups instead of inserting your own vector file"
 ],
 "why": "A generator is strong in variety and weak in precision: it draws plausible pictures, not strict shapes. So it pays to use it where breadth of search is needed — in sketches and mood boards. Precision, scalability and legal cleanliness come from manual vector work and checks, which a generator doesn’t replace.",
 "q": [
  [
   "What is the right role of an image generator in logo design?",
   [
    "Producing the final logo file in vector form",
    "Sketches and mood boards for finding directions",
    "Choosing fonts for the logo",
    "Checking the mark is unique"
   ],
   1,
   "The final mark is redrawn in vector by the designer, controlling every line."
  ],
  [
   "What should a prompt for mark sketches ask for?",
   [
    "3D, gold, highlights and the brand name in large letters under the mark in the centre",
    "Detailed rendering with textures and shadows",
    "A simple flat shape, one color, white background, no text or effects",
    "A photorealistic image"
   ],
   2,
   "Generators often get letters wrong, and details don’t survive at small sizes."
  ],
  [
   "Why not simply auto-trace a generated sketch for the final logo?",
   [
    "Tracing takes too long",
    "Vector files after tracing are too big for the website and for printing on merchandise",
    "Tracing changes the mark’s colours",
    "Auto-tracing gives uneven curves and extra nodes without precise geometry"
   ],
   3,
   "Redrawing by hand aligns geometry and builds optical balance."
  ],
  [
   "How should you show a logo on mockups?",
   [
    "Insert your own vector file into the mockup",
    "Ask the generator to draw the logo on a mug",
    "Only on white, so nothing distracts",
    "Mockups aren’t needed: the vector file is enough"
   ],
   0,
   "A generator redrawing the logo will distort its shape."
  ]
 ]
}, "en");
