/* English lesson script and theory: ai-content-3-1 (translation of data/scripts/ai-content/3-1.js; q — check questions). */
Content.script("ai-content-3-1", {
 "lead": "A cover is the first thing a person sees in the feed, even before the title and text. Its job isn’t to be a pretty picture but to explain in a split second what the piece is about and stand out from its neighbors. Neural networks give you a quick background and image, but the author still designs the meaning, composition and text on the cover.",
 "hook": "You generate a cover for a video and get a striking image: lots of detail, dramatic light, small objects in the corners. In a thumbnail the size of a postage stamp, it all blurs into a blob, the title is unreadable, and the neighboring videos somehow look exactly the same.",
 "learn": [
  "Come up with a cover idea from the piece’s key idea rather than abstract beauty",
  "Write an image prompt: subject, composition, style, light and space for the title",
  "Build a series of recognizable covers and test them at small size"
 ],
 "s": [
  [
   "One idea per cover",
   "A strong cover shows one thing: an object, an emotion, a contrast or a result. Start from the piece’s key idea. If the video is about getting tasks in order, the image can be simple: a chaos of sticky notes on the left and a clean desk on the right. Ask ChatGPT for five visual metaphors for your idea and choose the simplest."
  ],
  [
   "The thumbnail test",
   "A cover is most often seen small — in the feed, in a list, on a phone screen. So test it at reduced size before refining it. If it isn’t clear in the thumbnail what’s depicted, remove details. A large object, strong contrast, few elements and a clear background read better than a complex scene with many objects."
  ],
  [
   "Prompt structure",
   "It’s convenient to build an image prompt in parts. The main subject and action. Composition: where the subject is in the frame, what shot size, where the empty space is. Style: photography, flat illustration, 3D. Light and color: soft daylight, high contrast, the brand palette. And restrictions: no extra objects, no text. The more specific each part, the fewer accidents."
  ],
  [
   "Space for the title",
   "Decide in advance where the text will go and ask for calm empty space there: “subject in the right third of the frame, plain background on the left.” It’s more reliable to add the text itself in a graphics editor rather than generate it in the image: generators don’t always render letters accurately, especially in non-Latin scripts. In the editor you control the font, size and contrast."
  ],
  [
   "Text on the cover",
   "Cover text doesn’t repeat the title but complements it. Three to five words are enough: a promise, a question or a result. Ask ChatGPT for ten short options based on the piece’s thesis and choose the one that reads in a second. Use a large font and strong contrast with the background. Check that the text isn’t covered by the platform’s interface elements."
  ],
  [
   "Series and recognizability",
   "A pillar’s covers should look like one series: a shared style, palette and text placement. Save a successful prompt as a template and change only the subject in it. Keep the working style description separately and use it for all covers in the series. That way viewers recognize your piece in the feed before reading its title."
  ],
  [
   "Rights and ethics",
   "Don’t use the names of real people, other companies’ logos, characters and brand names in prompts, or requests “in the style of” a specific living artist. That’s both a reputational and a legal risk. Describe the style you want in your own words: technique, color, mood. Check the platform’s and service’s rules on labeling generated images."
  ]
 ],
 "sx": [
  [
   "Options and selection",
   "Generate several options at once and compare them side by side at small size. If none fits, don’t rewrite the whole prompt: change one part at a time — composition, light or style. That way you understand what exactly affects the result and reach a working template faster."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A cover from idea to thumbnail",
   "steps": [
    "The piece’s key idea",
    "ChatGPT: 5 visual metaphors, choose a simple one",
    "Prompt: subject, composition, style, light",
    "Add 3–5 words of text in the editor",
    "Test at small size"
   ]
  },
  {
   "kind": "code",
   "title": "A cover prompt template",
   "text": "Subject: a desk, a chaos of sticky notes on the left,\na clean surface and one cup on the right.\nComposition: close-up, subject in the right third of the frame,\nthe left third a plain light background for the title.\nStyle: clean studio photography.\nLight and color: soft daylight, warm palette,\naccent color — yellow.\nRestrictions: no text, no logos,\nno people, minimal small details.\nFormat: horizontal."
  },
  {
   "kind": "split",
   "title": "A picture and a cover",
   "bad": "A beautiful fantasy-style study, lots of detail, dramatic light.",
   "good": "A chaos of sticky notes on the left and a clean desk on the right, close-up, plain background on the left for the title, soft light, no text.",
   "note": "A cover is designed for the thumbnail and the title, not for the impression at full size."
  }
 ],
 "cs": {
  "title": "Example: covers for a personal finance channel",
  "before": "The author generated a separate striking image in a new style for every video. He added the cover text over the details, and in the feed it was hard to read.",
  "after": "They built a template: one large object, space for text on the left, a fixed palette. Short captions were chosen with ChatGPT, added in the editor and tested at small size.",
  "result": "The covers became readable in thumbnails and formed a recognizable series, and making a new one takes noticeably less time."
 },
 "err": [
  "Lots of small details — in a thumbnail the cover turns into a blob",
  "Generating text directly in the image and getting distorted letters",
  "Every cover in a new style — the series isn’t recognized in the feed",
  "Using real people’s names, brands and living artists’ styles in prompts"
 ],
 "why": "In the feed, a cover is judged in an instant and at small size, so simplicity and contrast win, not detail. A structured prompt reduces the randomness of generation, a separate text layer gives control over readability, and a fixed template turns individual images into the channel’s recognizable visual language.",
 "q": [
  [
   "What is a cover’s main job?",
   [
    "To explain in a split second what the piece is about and stand out in the feed",
    "To be a beautiful picture that people enjoy looking at for a long time",
    "To show as many details of the piece as possible so the viewer gets it all at once",
    "Repeat the headline word for word"
   ],
   0,
   "A cover is designed for the thumbnail, not for the full-size impression."
  ],
  [
   "Why test a cover at small size?",
   [
    "To save disk space",
    "It’s most often seen small, in the feed and on a phone",
    "Platforms compress large covers and ruin the quality",
    "Large images load slowly and reduce the post’s reach in the algorithms"
   ],
   1,
   "If it’s unclear in the thumbnail what’s depicted, remove details."
  ],
  [
   "Where is it more reliable to add text to a cover?",
   [
    "Generate the lettering in the image within the same prompt",
    "In the video description, leaving the cover text-free",
    "In a graphics editor, over space reserved for it",
    "Ask the generator to redraw the text until it comes out clean"
   ],
   2,
   "Generators don’t always render letters accurately; in the editor you control font and contrast."
  ],
  [
   "How do you make covers recognizable as a series?",
   [
    "Use a new style every time so the covers never get boring",
    "Keep the same palette while changing the style",
    "Use a different generator each time for freshness",
    "Save a successful prompt as a template and change only the subject"
   ],
   3,
   "A shared style, palette and text placement let viewers recognize your piece."
  ]
 ]
}, "en");
