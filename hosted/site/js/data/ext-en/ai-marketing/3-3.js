/* English lesson continuation (+5 min): ai-marketing-3-3 (translation of data/ext/ai-marketing/3-3.js). */
Content.ext("ai-marketing-3-3", {
 "s": [
  [
   "The brand book in prompt language",
   "Brand guidelines are written for designers: color codes, fonts, spacing. Codes mean almost nothing to an image generator; it needs words. Ask Claude to translate the brand book into a visual vocabulary: how to describe the palette in words, what light and mood are typical for us, what people appear in the frame, what we never show. You’ll get a paragraph in English that you paste into every prompt. That’s the style part of the template, only assembled from the brand’s rules rather than from a lucky random generation."
  ],
  [
   "People drawn from the audience persona",
   "If you don’t describe the person in the frame, the generator will draw an averaged model from an ad catalog: perfect skin, white teeth, a studio smile. Your customer doesn’t look like that, and the viewer feels it. Take the type from the audience persona in the first module: age, clothes, setting, activity, emotion. Not “a happy woman with a laptop” but “a tired woman in her forties in a cozy sweater checking an order on her phone in the kitchen in the evening.” A specific, recognizable person makes the visual believable."
  ],
  [
   "The real product in the frame",
   "The generator doesn’t know what your product looks like and will draw something similar but different: a different package shape, extra buttons, wrong proportions. Showing a product in an ad as something other than what it is isn’t allowed — it misleads the buyer. A reliable scheme: photograph the product yourself and use generation for the scene, background and atmosphere, then combine them in the editor. Many generators can extend the surroundings around an uploaded shot, but check the product against the original down to the details afterward."
  ],
  [
   "An animatic before shooting",
   "A storyboard shows shots but not time. The next step is an animatic: a rough video made of storyboard frames, captions and a temporary voiceover, edited to the script’s timecodes. For the rough voiceover, speech synthesis or your own voice on a recorder will do. In an animatic you can see right away where captions can’t be read in time, where a pause drags and where the hook comes too late. Fixing this at the animatic stage takes a couple of hours; after shooting it may require a reshoot."
  ],
  [
   "A brief for a content creator",
   "If a first-person video is filmed by a creator or a real customer, they don’t need a second-by-second script: read-out text sounds fake. Ask the model to turn the script into a brief for the creator. It has a mandatory part — the key thought, product facts that mustn’t be distorted, and the call to action — and a free part: how to tell it in their own words. Plus restrictions: which promises can’t be made and what mustn’t appear in the frame. That way the video stays natural and the message isn’t lost."
  ],
  [
   "Cutting clips from long video",
   "If the company has recordings of webinars, interviews or talks, that’s ready material for short videos. Upload a transcript with timecodes and ask the model to find fragments that work as standalone clips: a strong statement at the start, a complete thought, a duration within the format. For each fragment — timecodes, a suggested on-screen hook and captions. The editor gets not an hour of footage but a list of candidates, and each one still needs to be watched."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a series of visuals for launching morning workouts",
  "task": "A fitness studio is launching morning group workouts before work. It needs a series of three ad visuals in one style for the feed and stories. The key message is “work out before work, and the whole day is yours.” There are photos of the studio, but no budget for a shoot with models.",
  "steps": [
   [
    "Finding a visual idea",
    "We give Claude the message and the audience persona and ask for seven visual metaphors, each in one phrase, noting whether it’s clear without a caption. We discard clichés like an alarm clock and dumbbells. We choose a contrast idea: a person leaves the studio at dawn, energized, with a work backpack, while the city around them is just waking up. It conveys both the time and the benefit at once."
   ],
   [
    "Building the style template",
    "We translate the studio’s guidelines into a vocabulary: cold dawn light, a graphite-and-orange palette, documentary photography, natural emotions without posed smiles. We add the type from the persona: office workers aged twenty-five to forty, sportswear without logos. This block becomes the unchanging part of all three prompts; only the scenes will change."
   ],
   [
    "Generating three scenes",
    "The series’ scenes: leaving the studio at dawn, a person with a water bottle at a crosswalk on the way to the office, the same person cheerfully greeting colleagues. We run each first in vertical format with space for a headline in the top third and no text or logos. We don’t generate the studio interior: a real photo of the gym goes in a separate creative so as not to promise what isn’t there."
   ],
   [
    "Checking with fresh eyes",
    "We upload the best shots to ChatGPT and ask it to describe each in one phrase and say what time of day and mood it conveys. If the model sees “evening” or “fatigue,” the shot is out. Then we shrink the finalists to thumbnail size and look at them with a colleague who doesn’t know the task: is it clear within a second that this is about the morning before work?"
   ],
   [
    "Adapting and saving",
    "For the feed we rerun the successful prompts in square format, and where the composition only worked vertically, we extend the frame at the sides. The headline and logo go on in the editor according to the guidelines. Prompts, parameters and thumbnails go into a visual library with tags, so that a month later we can quickly continue the series for a new message."
   ]
  ]
 },
 "faq": [
  [
   "Can I write Midjourney prompts in a language other than English?",
   "You can try, but English is more reliable: the generator is oriented primarily toward English descriptions, and subtle instructions about light, composition and style are understood more precisely in it. A convenient approach is to think through and formulate the idea in your own language and have a text model translate it into a prompt. Ask it to keep the order of the blocks and not add details that weren’t in your description."
  ],
  [
   "Why does the series’ style still drift from shot to shot?",
   "Usually because the style part of the prompt changes along with the scene: a word about light was added somewhere, the processing style dropped out elsewhere. Keep it literally unchanged and paste it by copying. Reference images help too: use the best shot in the series as a style sample for the next ones. And check the series together, with the shots laid side by side, not one at a time: discrepancies only show up in comparison."
  ],
  [
   "Can an ad video be made entirely by generation?",
   "Technically yes, especially for abstract and atmospheric videos without people or a precise product shot. But the more important details a video has — faces, hands, the product itself — the higher the risk of artifacts viewers notice instantly. And remember honesty: the product mustn’t look better or different than in real life. For most tasks it’s more reliable to combine: shoot the essentials, generate backgrounds and transitions."
  ],
  [
   "How long should the video be?",
   "As long as one thought requires, and not a second more. A short video is easier to watch to the end but has less room for proof. A long one lets you tell a story but requires strong retention. A practical approach is to make two versions of different lengths from the same material and compare them in a test. Check platforms’ duration recommendations in their help pages; they vary and change."
  ]
 ]
}, "en");
