/* English lesson script and theory: ai-design-3-3 (translation of data/scripts/ai-design/3-3.js; q — check questions). */
Content.script("ai-design-3-3", {
 "lead": "You can get one successful picture almost by chance. But a designer almost always needs a series: illustrations for a whole website, social media cards, a character in different scenes. In this lesson we’ll look at how to make the tenth picture look like it’s from the same world as the first: a style anchor, a prompt template, references, controlling randomness and checking the series.",
 "hook": "You made a great illustration for the home page, and the client asks for eight more in the same style. You change only the scene in the prompt, but each new picture comes out slightly different: a thicker line, a different background shade, the character’s hair and proportions change. An hour later you have eight good pictures that together look like the work of different people.",
 "learn": [
  "Build a style anchor and a prompt template with a fixed and a variable part",
  "Use style and character references to keep the series recognizable",
  "Check a series for consistency and fix the images that stand out"
 ],
 "s": [
  [
   "Why a series drifts",
   "A generator starts each time from new random noise and reinterprets the words. If the prompt says “flat illustration,” it decides for itself the line weight, how much detail and what background. In a single picture this goes unnoticed, but in a series each such decision creates a discrepancy. The designer’s job is to take these decisions away from the generator and fix them explicitly."
  ],
  [
   "A style anchor",
   "A style anchor is a short, unchanging block of text that describes the series’ visual language: medium, technique, palette, line character, level of detail, light and background. For example: “flat vector illustration, even medium-weight line, no gradients, a four-color palette, a light plain background, minimal detail.” This block is copied verbatim into every prompt in the series, without rephrasing."
  ],
  [
   "The fixed and variable parts",
   "A series prompt is split into two parts. The fixed part is the style anchor and composition rules; no one touches them. The variable part is the specific picture’s scene: who, doing what, where. Keep the template in a separate document, noting which fields may change. That way a colleague can continue the series, and a month later you’ll remember how it was done."
  ],
  [
   "References instead of words",
   "Words describe a style approximately; a picture describes it precisely. Many generators, including Midjourney and Flux-based tools, let you upload an image as a style or character reference. Take the best picture of the series and use it as the standard for the next ones. Important: the reference must be your own or licensed work, not someone else’s illustration from the internet."
  ],
  [
   "A character who doesn’t change",
   "For a recurring hero, make a character sheet: one picture showing them from several angles on a neutral background. Describe the unchanging features in text: age, hairstyle, clothing color, one characteristic detail such as a yellow scarf. Use the sheet as a reference and repeat the features in every prompt. Details that don’t matter for recognizability are better simplified: the fewer there are, the fewer discrepancies."
  ],
  [
   "Controlling randomness",
   "Some generators let you fix the initial random number, the so-called seed. With the same seed and the same prompt, the result will be close, and you can change one detail while watching its effect. This doesn’t guarantee a consistent series when the scene changes, but it’s a good tool for targeted edits. Another approach is to refine a successful picture through variations or region editing rather than generating anew."
  ],
  [
   "Checking the whole series",
   "Judge not each picture separately but the whole series at once. Lay all the images out on one canvas in an editor and look at them shrunk down. An outlier is immediately visible: different saturation, a different density of detail, a different horizon. Go through a checklist: palette, line weight, light, background, the hero’s scale in the frame. Regenerate the outlier or finish it by hand."
  ],
  [
   "Final hand-finishing",
   "Even a good generator won’t give perfect consistency. So at the end, the series is brought to a common denominator in an editor: color correction to one palette, identical margins and cropping, a shared grain or texture on top. This is cheaper than achieving absolute matching through generation. The generator is responsible for the idea and the base; the designer for the system."
  ]
 ],
 "sx": [
  [
   "The palette as a hard constraint",
   "Color drifts fastest in a series. Fix the palette as swatches with codes, and after generation bring the pictures to it with a gradient map or color replacement in an editor. For a vector style, it’s convenient to convert the picture to vector and recolor it strictly in brand colors. Then even different generations come together in one system."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A series prompt template",
   "text": "FIXED PART (don’t change):\nflat vector illustration, even medium-weight outline,\nno gradients, palette: deep teal, sand, coral accent, off-white,\nplain off-white background, low detail, soft even light,\ncharacter occupies one third of the frame, empty space on top\n\nVARIABLE PART (the scene):\n[hero: young woman, short haircut, yellow scarf]\n[action: watering plants on a balcony]\n[setting: morning, a city balcony]"
  },
  {
   "kind": "flow",
   "title": "How to keep a series in one style",
   "steps": [
    "Choose a standard picture and describe it with an anchor",
    "Build a template: fixed and variable parts",
    "Generate with the standard as a reference",
    "Lay out the series on one canvas and compare",
    "Finish the palette and cropping in an editor"
   ]
  },
  {
   "kind": "table",
   "title": "A series consistency checklist",
   "head": [
    "What to compare",
    "Sign of a discrepancy"
   ],
   "rows": [
    [
     "Palette",
     "Different shades, saturation, an extra color"
    ],
    [
     "Line and texture",
     "Weight, presence of gradients, grain"
    ],
    [
     "Light and background",
     "Different light direction, a detailed background"
    ],
    [
     "The hero’s scale",
     "The hero sometimes large, sometimes small in the frame"
    ],
    [
     "The character’s features",
     "Hairstyle, clothing, the characteristic detail"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: an illustration series for onboarding",
  "before": "For five onboarding screens, pictures were generated by changing the whole prompt. The hero looked different on each screen, the backgrounds varied in color, and the app seemed assembled from other people’s pieces.",
  "after": "They chose the best picture as the standard, described a style anchor and the hero’s features, made a character sheet and generated the remaining screens with a reference. Then they brought the palette to the brand colors in an editor.",
  "result": "The onboarding screens came to be perceived as one story with one hero. A colleague began making new illustrations from the same template without the author’s involvement."
 },
 "err": [
  "Rephrasing the style part of the prompt from picture to picture",
  "Using someone else’s illustration you have no rights to as a reference",
  "Judging images one by one rather than as a whole series on one canvas",
  "Trying to achieve perfect consistency through generation instead of final finishing in an editor"
 ],
 "why": "Every generation starts with randomness, and any word you didn’t specify, the generator decides anew. A verbatim style anchor, a visual reference and fixed features narrow the space of acceptable decisions, so different scenes come out in one visual language. Hand-finishing closes the remaining discrepancies.",
 "q": [
  [
   "Why does a series drift when only the scene changes?",
   [
    "The generator was updated between requests",
    "Each generation starts from randomness, and unspecified details are decided anew",
    "The prompt is too short, so the model fills in the scene from recent pictures in the feed",
    "The scenes are too different, so the generator picks a new style for each new scene"
   ],
   1,
   "The designer’s job is to fix these decisions explicitly."
  ],
  [
   "What is a style anchor?",
   [
    "The first picture of the series, uploaded into every next request as the sample",
    "A logo placed on every image",
    "A short unchanging text block describing the series’ visual language, copied verbatim",
    "A set of palette HEX codes"
   ],
   2,
   "It’s copied into every prompt without rephrasing."
  ],
  [
   "What can be used as a style reference?",
   [
    "Any illustration from the internet, as long as it fits the mood and colors",
    "A competitor’s artwork, if you change its colors and don’t name the source in the brief",
    "A stock photo without checking the licence",
    "Your own or licensed work, such as the best picture of the series"
   ],
   3,
   "Using someone else’s illustration without rights is a legal risk."
  ],
  [
   "How should a series be checked?",
   [
    "All pictures together on one canvas, shrunk down, against a checklist",
    "Each picture separately at full size, carefully and one at a time, comparing every detail",
    "Compare the first and last image",
    "Ask the model to rate how consistent the series is"
   ],
   0,
   "An outlier is immediately visible when the series is viewed together."
  ]
 ]
}, "en");
