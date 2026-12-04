/* English lesson script and theory: ai-design-3-2 (translation of data/scripts/ai-design/3-2.js; q — check questions). */
Content.script("ai-design-3-2", {
 "lead": "In the previous lesson we built a prompt from blocks. Now we’ll go deeper into the three blocks that distinguish a professional picture from a random one: style, light and composition. This is the language designers, photographers and cinematographers use with each other, and generators understand it well. Once you master it, you’ll stop hoping for luck and start controlling the frame.",
 "hook": "A client asks for “something like a high-end magazine.” You add “premium, stylish, cinematic” to the prompt and get a glossy picture with oversaturated colors and dramatic backlighting. The client says: “Not that — too pompous.” And neither you nor they can say what exactly to change.",
 "learn": [
  "Describe style through technique, era, material and palette without copying living artists",
  "Control light: source, direction, hardness, color temperature",
  "Set composition in a cinematographer’s language: shot size, angle, lens, balance of empty space"
 ],
 "s": [
  [
   "Style is a set of traits",
   "The word “stylish” doesn’t describe a style. A style is the sum of concrete traits: execution technique, era, material, palette, level of detail. “Magazine shoot” becomes “a studio portrait on a plain backdrop, a restrained palette, natural unretouched skin, lots of air around.” Break down the style the client likes into such traits — and you can reproduce it without anyone else’s name."
  ],
  [
   "Style without others’ names",
   "Putting the name of a famous contemporary artist or another company’s brand into a prompt is a shortcut to legal and ethical problems. A living author’s work is their livelihood, and copying a recognizable manner for a commercial project can end in a claim. Rely on movements and techniques: modernist poster, Japanese woodblock print, Swiss typography, engraving, risograph. This is culture’s shared language, not anyone’s property."
  ],
  [
   "Light: source and direction",
   "Light is the main tool of mood. First name the source: a window, a lamp, the setting sun, neon, a flash. Then the direction: frontal light flattens, side light reveals texture, backlight separates the subject from the background with a halo. “Soft side light from a window on the left” is already a concrete decision the generator will understand far more precisely than “beautiful lighting.”"
  ],
  [
   "Hardness and temperature of light",
   "Hard light gives sharp shadows and a feeling of midday, energy, sometimes tension. Soft, diffused light gives calm, understated luxury, product photography. Color temperature sets the emotion: warm incandescent light means coziness; cold daylight means cleanliness and technology. Mixing warm and cold in one frame creates tension and depth. So “pompous gloss” is cured with one phrase: soft diffused light, no highlights."
  ],
  [
   "Shot size and angle",
   "The cinematographer’s vocabulary works in generators too. Shot size: a wide shot shows the place, a medium shot a person in action, a close-up emotion, macro texture. Angle: from below a subject looks significant, from above vulnerable or schematic, at eye level honest. A strict top-down view is good for flat lays of objects. Choose shot size and angle based on the task: a product card, a banner hero or a background for text."
  ],
  [
   "Lens and depth of field",
   "Describing the lens changes the picture more than you’d think. A wide angle stretches perspective and adds space; a telephoto lens compresses planes and isolates the hero. Shallow depth of field blurs the background and concentrates attention; deep focus keeps the surroundings’ details. It’s enough to write “telephoto lens, softly blurred background”; you don’t need exact numbers."
  ],
  [
   "Composition and emptiness",
   "Generators tend to place the subject in the center and fill the frame with details. A designer needs balance: the subject offset by the rule of thirds, leading lines, empty space for text or breathing room. Write this directly: “minimalist composition, subject in the lower left third, the top half of the frame clear sky.” The fewer elements, the stronger each one."
  ],
  [
   "The palette as a decision",
   "Color is better set not with one word like “bright” but with a scheme: two or three main colors and an accent. For example, “muted olive, cream, one terracotta accent.” You can describe a color harmony: monochrome, a complementary pair, a pastel range. If the project has brand colors, name them in words and check the result with an eyedropper in an editor: the generator conveys shades approximately."
  ]
 ],
 "sx": [
  [
   "How to break a reference down into traits",
   "If you found a picture the client likes, don’t copy it — break it down. Ask a text model to describe the image point by point: medium, light, palette, shot size, angle, texture. Then remove everything related to a specific author or brand and build your own prompt from the remaining traits. That way you get the mood, not a copy."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Light and the frame’s mood",
   "head": [
    "Light",
    "How to describe it",
    "What it gives"
   ],
   "rows": [
    [
     "Soft side light",
     "soft window light from the left",
     "Texture, calm, understated luxury"
    ],
    [
     "Hard overhead light",
     "harsh midday sun, crisp shadows",
     "Energy, summer, graphic quality"
    ],
    [
     "Backlight",
     "backlit, rim light",
     "Separates subject from background, atmosphere"
    ],
    [
     "Mixed",
     "warm lamp and cold blue dusk",
     "Depth, tension, evening"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "“Like a high-end magazine” without the pomp",
   "bad": "premium, stylish, cinematic, luxury, ultra detailed",
   "good": "studio portrait on a plain warm grey backdrop, soft diffused light, natural skin texture, restrained palette of beige and charcoal, medium close-up at eye level, long lens, generous negative space on the right",
   "note": "Label words are replaced with decisions: background, light, palette, shot size, lens."
  },
  {
   "kind": "flow",
   "title": "The order of setting up a frame",
   "steps": [
    "Style: technique, era, material",
    "Light: source, direction, softness",
    "Palette: two or three colors and an accent",
    "Frame: shot size, angle, lens",
    "Composition: where the subject is and where the emptiness is"
   ]
  }
 ],
 "cs": {
  "title": "Example: a photo for a coffee shop landing page",
  "before": "The prompt “stylish coffee shop, atmospheric, cinematic” gave dark, high-contrast frames with neon and smoke. For a daytime landing page with a menu they looked gloomy and out of place.",
  "after": "They described the style through traits: daytime documentary photography, soft light from a large window, light wood and linen, a palette of cream, light oak and olive, a medium shot of a barista at work, softly blurred background.",
  "result": "The frames became bright and calm, matching the menu. Alternatives to discuss with the client were made by changing only the light or only the palette."
 },
 "err": [
  "Writing labels like “stylish” and “cinematic” instead of technique, light and palette",
  "Using living artists’ names or other companies’ brands as a style hint",
  "Not specifying the direction and softness of light — and getting random dramatic gloss",
  "Letting the generator center the subject and fill the whole frame with details"
 ],
 "why": "Style, light and composition are described in training data in the professional vocabulary of photographers, cinematographers and art historians. When you use this vocabulary, you land in a narrow, consistent region of visual traits. Labels like “cinematic” are tied to a vague set of clichés, so they give a predictably averaged result.",
 "q": [
  [
   "How should a style be described?",
   [
    "Through concrete traits: technique, era, material, palette, level of detail",
    "With the word “stylish” or “premium”",
    "With a famous artist’s name and the title of their best-known series of works",
    "The name of a brand you want to resemble"
   ],
   0,
   "Breaking a style into traits lets you reproduce it without others’ names."
  ],
  [
   "Why avoid living artists’ names in prompts?",
   [
    "Generators don’t know them and ignore them",
    "Copying a recognizable manner for a commercial project can lead to a claim",
    "Pictures get darker and lose detail when the prompt names a specific person",
    "Artists’ names overload the prompt"
   ],
   1,
   "Rely on movements and techniques — culture’s shared language."
  ],
  [
   "What does soft diffused light give?",
   [
    "Sharp shadows, drama and a sense of tension",
    "Neon effects",
    "Calm and understated luxury",
    "High contrast and saturated colours"
   ],
   2,
   "“Pompous gloss” is often cured with one phrase about soft light without highlights."
  ],
  [
   "How should color be set?",
   [
    "With one word like “bright” or “pastel”",
    "List every colour you like",
    "Only later, in a graphics editor, after generation is finished",
    "With a scheme: two or three main colors and an accent"
   ],
   3,
   "Check brand colors with an eyedropper: the generator conveys shades approximately."
  ]
 ]
}, "en");
