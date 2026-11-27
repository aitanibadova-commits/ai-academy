/* English lesson continuation (+5 min): ai-design-3-1 (translation of data/ext/ai-design/3-1.js). */
Content.ext("ai-design-3-1", {
 "s": [
  [
   "A long prompt doesn’t mean a precise one",
   "When the first picture doesn’t work, you want to add another dozen words. But every new word divides the generator’s attention with the others, and important details start to drown. Check your prompt like this: cross out a word and ask whether the picture would change without it. If not, it’s superfluous. This especially applies to words like “masterpiece,” “high quality,” “ultra-detailed.” They describe nothing visible and often pull the picture toward a glossy, averaged style."
  ],
  [
   "Contradictions within a prompt",
   "The generator doesn’t argue with you; it tries to do everything at once. If you write “minimalist frame” and then list eight objects, you get a compromise that satisfies no one. The same goes for light: “night street, bright sunlight” gives a strange mix. Before generating, reread the prompt and find pairs of words pulling in different directions. Keep one decision and remove the other rather than hoping the generator picks the right one."
  ],
  [
   "Quantity and placement",
   "Generators understand what’s depicted noticeably better than how many and exactly where. The phrase “three cups, the red one left of the blue one” often gives two or four cups and mixed-up colors. So in a complex scene, keep as few objects with an exact count as possible. If placement is critical, describe it through large zones of the frame: foreground, background, left third. Fine-tune exact arrangement by editing a region or assembling several images in an editor."
  ],
  [
   "Text is best left to layout",
   "Modern generators can draw short lettering, but they do it unreliably: they mix up letters, especially in non-Latin scripts, and choose the font themselves. For a designer this is almost always an unnecessary problem. It’s more reliable to ask for a picture without text and with a clean space for it, and set the headline in the layout in the brand font. That way you can change the text at any time without regenerating the image, and you keep a consistent layout style."
  ],
  [
   "Lists or sentences",
   "Generators react differently to the form of writing. Some understand short comma-separated phrases better; others follow coherent sentences more precisely, where it’s clear which property belongs to which object. “A girl in a red coat by a gray wall” as a sentence is less likely to paint the wall red than the set “girl, red, coat, gray, wall.” Try the same scene in both forms and note which works better in your tool."
  ],
  [
   "Diagnosing a failed picture",
   "Before editing, name in words what exactly is wrong. Not “ugly” but “too dark,” “the hero is small,” “the background is cluttered,” “it looks like 3D, but an illustration is needed.” Each such phrase points to a specific prompt block: light, framing, setting, medium. If you can’t name the cause, generate the same scene with a minimal prompt of subject and medium, then add blocks one at a time. That quickly shows which word breaks the result."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an image for an architecture lecture announcement",
  "task": "You need a horizontal illustration for an event card: a public lecture on the wooden architecture of northern towns. The card will have the title and date on the left and the image on the right. The site’s style is calm flat graphics with a limited palette. The first request, “wooden architecture, beautiful,” produced photos of churches and random text on the images.",
  "steps": [
   [
    "Starting with the placement",
    "First we fix what’s non-negotiable: horizontal proportions, the main subject in the right half, the left half a calm plain background for text. We put these conditions in the prompt and in the generator’s settings before thinking about beauty. Otherwise we’ll get a striking picture that has to be cropped so much that the main thing disappears."
   ],
   [
    "Building the prompt by block",
    "Medium — a flat vector illustration with even fills. Subject — a two-story wooden house with carved window frames and a tall roof. Setting — low clouds, a couple of birches, early morning. Palette — muted ochre, gray-blue and dark green. Composition — the house in the right third, empty sky on the left. We add that there’s no text or lettering in the image."
   ],
   [
    "Diagnosing the first result",
    "The first batch came close, but the house is centered everywhere, and extra buildings appeared in the background. We name the problems: the subject is in the wrong place, the setting is cluttered. We spot a contradiction: we asked for both “a street in a northern town” and empty sky on the left. We remove “street” and keep one house. That’s an edit to two blocks, but each solves one named problem."
   ],
   [
    "Editing one block at a time",
    "First we change only the composition: we move the placement description closer to the start and specify “the house occupies the right third of the frame, clear light sky on the left.” We generate and look. Then we separately change the palette if the colors became too bright. We save each prompt version next to its result so we know later which phrasing worked."
   ],
   [
    "Checking in the layout",
    "We put the best option into the event card along with the real title and date. We check whether the text is readable, whether the image competes with the registration button, and how the card looks shrunk in the events list. If the text blends into the sky, it’s easier to slightly darken the background in an editor than to regenerate. We save the successful prompt to the library as a basis for future announcements."
   ]
  ]
 },
 "faq": [
  [
   "Why does the generator ignore part of my prompt?",
   "Most often the prompt is too long, the important part is at the end, or two requirements contradict each other. Shorten the prompt to the essentials, put the key detail closer to the start and remove conflicts. If the detail still disappears, the generator may not know the concept well. Then describe it through visible traits — shape, material and color — rather than by name."
  ],
  [
   "Can a text model be asked to write prompts?",
   "Yes, and it’s useful, but under your control. Describe the task, the placement and the desired mood to the text model and ask it to build a prompt by block. Then check that it didn’t add evaluative words and extra details you didn’t ask for. The model is good at translating and structuring, but decisions about framing, light and space for text should remain yours."
  ],
  [
   "How many variants should I generate before changing the prompt?",
   "There’s no strict rule. A guideline: if the same problem repeats across several batches in a row, the prompt is the cause, not chance. Then change the wording. If the problems differ and there’s an almost-successful result among them, it’s better to refine that variant with region editing or variations than to endlessly cycle through new generations."
  ]
 ]
}, "en");
