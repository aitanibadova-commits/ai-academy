/* English lesson script and theory: ai-design-3-1 (translation of data/scripts/ai-design/3-1.js; q — check questions). */
Content.script("ai-design-3-1", {
 "lead": "A visual prompt isn’t a wish but a technical brief for an image generator. The generator doesn’t know what’s in your head: it sees only words and connects them with how similar pictures usually look. In this lesson we’ll break down the anatomy of a visual prompt: which blocks it consists of, in what order to write them and how to refine a result instead of rewriting everything from scratch.",
 "hook": "You need a cover for an article about remote work. You type “cozy home office” into Midjourney and get a dozen beautiful but equally faceless pictures: a desk, a plant, a laptop, warm light. None fits the layout, half have no room for a headline, and it’s unclear what to change in the request to make it better.",
 "learn": [
  "Build a visual prompt from blocks: subject, action, setting, medium, light, framing",
  "Replace abstract words with concrete details the generator can draw",
  "Refine an image through iterations, changing one prompt block at a time"
 ],
 "s": [
  [
   "A prompt describes a frame, not an idea",
   "Words like “cozy,” “success” or “innovation” are ideas; they have no form. The generator turns them into the most common cliché: success becomes a handshake, innovation a blue glow. Describe what will be in the frame: objects, people, materials, time of day. Instead of “cozy home office” — “a wooden desk by a window, a blanket over the chair back, a mug of tea, early morning, rain outside.” Coziness emerges from details, not from the word."
  ],
  [
   "The anatomy of a visual prompt",
   "A working prompt is conveniently built from six blocks. Subject — who or what is the main thing in the frame. Action — what’s happening. Setting — where and when. Medium — photography, watercolor, 3D render, vector illustration. Light and color — the frame’s mood. Composition — shot size, angle, where the empty space is. Not every block is always needed, but if you skip one, the generator will fill it with an average option."
  ],
  [
   "Word order and weight",
   "Generators usually pay more attention to what comes first and is clearly worded. So put the main subject and the medium first and refinements after. If a detail matters, don’t bury it at the end of a long list. A good check: read the first ten words of the prompt — they should already make clear what kind of picture this is."
  ],
  [
   "Concrete nouns",
   "A generator understands objects and materials well and judgments poorly. “A beautiful vase” says nothing, while “a matte sand-colored ceramic vase with an uneven rim” says almost everything. Replace evaluative adjectives with visible traits: texture, shape, color, condition. “An old house” becomes “peeling plaster, wooden shutters, moss on the steps.”"
  ],
  [
   "The medium sets the picture’s language",
   "The same scene as a photograph, a gouache painting, a flat vector illustration or a clay animation is four different pictures with different logic of detail. Name the medium explicitly and early. For photography, add the type of shoot: reportage, studio product shot, architectural photography. For illustration — the technique: line and fill, paper texture, a limited palette."
  ],
  [
   "A frame for the task, not in general",
   "A designer needs a picture for a specific place: a banner, a cover, a card. So set the frame’s aspect ratio in the generator’s settings right away and describe where the empty space should be. Phrases like “subject in the right third, clean light background on the left for text” save hours of retouching. Otherwise you’ll get a striking picture with nowhere to put the headline."
  ],
  [
   "What shouldn’t be in the frame",
   "Sometimes it’s easier to say what shouldn’t be there: text, logos, extra people, borders. Different generators handle this differently — a separate field, a special parameter or simply a phrase in the description. But remember: mentioning an object sometimes pulls it into the frame instead. First try describing the scene so there’s no room for the unwanted, and only then add exclusions."
  ],
  [
   "Iterating one block at a time",
   "The first result is a draft, not a failure. See which block didn’t work: the wrong light, the wrong angle, too many details. Change one block at a time and compare. If you change everything at once, you won’t know what helped. Save successful prompt versions next to the images — over time you’ll build your own library of phrasings."
  ]
 ],
 "sx": [
  [
   "Prompts in English or another language",
   "Many generators understand several languages, but they were trained mostly on English image captions, so English phrasing often gives more predictable results. A practical approach: think through the scene in your native language, then ask a text model to translate it into a concise English visual prompt, keeping all the details. Check that the translation didn’t lose anything important."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The six blocks of a visual prompt",
   "steps": [
    "Subject: who or what is the main thing",
    "Action and setting: what, where, when",
    "Medium: photo, watercolor, 3D, vector",
    "Light and color: the frame’s mood",
    "Composition: shot size, angle, space for text"
   ]
  },
  {
   "kind": "split",
   "title": "An idea versus a frame description",
   "bad": "cozy home office, beautiful, high quality",
   "good": "editorial photo, wooden desk by a rainy window, knitted blanket on the chair, cup of tea, laptop closed, early morning soft light, muted warm palette, subject in the right third, empty light wall on the left for a headline",
   "note": "The second prompt contains not a single evaluative word — only what’s visible in the frame."
  },
  {
   "kind": "code",
   "title": "A prompt template for designers",
   "text": "[medium and type of shoot or technique]\n[main subject with traits: material, color, shape]\n[action or state]\n[setting: place, time of day, weather]\n[light: source, direction, softness]\n[palette: 2–4 colors or an overall mood]\n[composition: shot size, angle, where the empty space is]\n[what shouldn’t be there: text, logos, extra people]"
  }
 ],
 "cs": {
  "title": "Example: an illustration for an article about sleep",
  "before": "The prompt “healthy sleep, calm, illustration” produced identical pictures of a sleeping girl, a moon and stars. None matched the publication’s style, and text over them was unreadable.",
  "after": "They wrote it out by block: flat vector illustration, a muted blue-green palette, a bed by an open window, a curtain swaying, early morning, top-down view, a wide empty area at the top for the headline.",
  "result": "The pictures became recognizably consistent in style and usable in layouts. After that they adjusted only one block at a time: first the palette, then the angle."
 },
 "err": [
  "Describing an idea or emotion with evaluative words instead of objects, materials and light",
  "Not specifying the medium — and getting a random mix of photo, render and illustration",
  "Forgetting about space for text and the frame’s proportions for a specific placement",
  "Rewriting the whole prompt after every failure instead of adjusting one block"
 ],
 "why": "An image generator connects words with visual traits that often appeared alongside them in image captions. Abstract words are linked to an averaged set of clichés, while concrete objects, materials and shooting conditions are linked to recognizable traits. The more visible things a prompt contains, the less the generator has to average.",
 "q": [
  [
   "Why does “cozy home office” give faceless pictures?",
   [
    "The generator is weak and doesn’t understand complex scenes",
    "The prompt is too short for the generator",
    "Cozy scenes can’t be generated: content filters block them",
    "Abstract words turn into the most common clichés"
   ],
   3,
   "Coziness emerges from details like a blanket, rain and a mug, not from the word."
  ],
  [
   "Why name the medium explicitly?",
   [
    "The same scene as a photo, gouache or vector illustration is a different picture",
    "Without a medium the generator only returns photos",
    "Generation runs faster that way and the pictures come out at a higher resolution",
    "Naming the medium removes stray text from the image"
   ],
   0,
   "Without a medium you get a random mix of photo, render and illustration."
  ],
  [
   "Why describe where the empty space is?",
   [
    "Empty space makes the image feel light and airy",
    "A designer needs room for a headline in a specific placement",
    "Generators work better when they know where to leave emptiness in the frame",
    "It makes the file smaller"
   ],
   1,
   "Otherwise you get a striking picture with nowhere to put the headline."
  ],
  [
   "How should you iterate on a result?",
   [
    "Rewrite the whole prompt",
    "Add quality words like “masterpiece” or “8K”",
    "Change one block at a time and compare",
    "Regenerate unchanged until you get lucky"
   ],
   2,
   "If you change everything at once, you won’t know what helped."
  ]
 ]
}, "en");
