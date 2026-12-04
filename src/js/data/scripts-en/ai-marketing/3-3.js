/* English lesson script and theory: ai-marketing-3-3 (translation of data/scripts/ai-marketing/3-3.js; q — check questions). */
Content.script("ai-marketing-3-3", {
 "lead": "An ad creative is an idea packaged into an image or a short video. In this lesson you’ll learn to formulate the idea first, then assemble a visual prompt from clear building blocks, make a series for testing and write a second-by-second video script — with a hook at the start and meaning that works without sound.",
 "hook": "You generated ten beautiful banners, but each is about something different, and none explains why to click. The ad video came out atmospheric, only the first three seconds are a logo intro, and viewers scroll past before the main part begins.",
 "learn": [
  "Start a creative with an idea and assemble a visual prompt from five blocks",
  "Make a series of visuals for testing, leaving text and the logo to the editor",
  "Write a second-by-second script for a short video with a strong hook that works without sound"
 ],
 "s": [
  [
   "Idea first, then the prompt",
   "A common mistake is to open the generator right away and describe an object. Start with the question: what single thought should a person grasp in a second? If the message is “your coffee to go is ready while you park,” the visual idea isn’t a cup on a table but a hand taking a cup from a café window, with a blurred car in the background. Ask ChatGPT or Claude to suggest five visual metaphors for your USP and choose the one that’s clear without a caption."
  ],
  [
   "The five blocks of a visual prompt",
   "A working image prompt describes five things. Subject and action: who or what is in the frame and what’s happening. Setting: the place, time of day, details. Composition: shot size, angle, where empty space is left. Light and color: soft daylight, backlight, the brand palette. Style: photography, 3D illustration, flat graphics. Put the most important things first: what’s written first usually has a stronger influence on the result."
  ],
  [
   "Text and logo go in the editor",
   "Generators draw lettering better and better, but letters can still come out distorted, and the model certainly won’t reproduce your logo. A reliable scheme: generate a clean visual without text, then add the headline, offer and logo in a graphics editor according to the brand guidelines. That way you control the font, editing the text doesn’t require a new generation, and one visual easily adapts to different headlines."
  ],
  [
   "A series, not one image",
   "A campaign needs a recognizable set of creatives, not random lucky shots. Fix the style part of the prompt as a template — light, palette, style, processing — and change only the subject and scene. In Midjourney you can use reference images for a consistent style, and the seed parameter helps get more repeatable results. Save successful prompts in a shared team document — it’s your visual tone of voice."
  ],
  [
   "A video’s three tasks",
   "A feed video ad has three tasks, in order. Stop the thumb in the first seconds. Hold attention while the viewer figures out what it’s about. And leave one thought with a clear action. Anything that doesn’t help these tasks gets cut. So we start not with beautiful shots but with the same key message as for static creatives, and with the question: what will the viewer remember if they watch only halfway?"
  ],
  [
   "A second-by-second script",
   "Ask the model to write the script not as a paragraph but as a table by timecode: seconds, what’s in the frame, on-screen text, voice or sound. For example: “Script for a 20-second vertical video. Seconds 0–2 — hook, 3–12 — problem and solution, 13–17 — proof, 18–20 — call to action.” Such a table immediately shows overload: if two seconds carry three lines of captions, no one will have time to read them."
  ],
  [
   "The hook is a separate task",
   "The first seconds matter more than the rest of the video, so generate hooks separately and with a margin. Ask Claude or ChatGPT for ten opening-shot variants of different types: a question to the viewer, an unexpected action, a before-and-after result, a recognizable everyday problem, a strong line from the hero. For each — what’s visible in the frame and what text is on screen. Pick the three most different and make three openings for one video."
  ],
  [
   "The video must work without sound",
   "Feeds are often watched with the sound off, so the meaning must come across through the picture and captions. Check the script by asking the model: “Retell what the viewer will understand if they see only the shots and the on-screen text.” If the retelling diverges from the intent, key voice lines move into captions. Write captions in short blocks that can be read while they’re on screen, not as one long sentence."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From message to ad visual",
   "steps": [
    "One thought grasped in a second",
    "A visual metaphor without a caption",
    "A five-block prompt with space for text",
    "A series of variants in one style",
    "Checking and laying out text in the editor"
   ]
  },
  {
   "kind": "flow",
   "title": "From message to editing plan",
   "steps": [
    "Key message and the video’s one thought",
    "Ten hooks, choosing the three most different",
    "A second-by-second script with captions",
    "Storyboard: shot list and references",
    "A variant matrix for testing"
   ]
  },
  {
   "kind": "split",
   "title": "An object prompt and an idea prompt",
   "bad": "A beautiful photo of coffee for a café ad.",
   "good": "A hand takes a paper cup from a café window, early morning, a blurred car in the background.\nClose-up, subject in the right third, empty light background on the left for a headline.\nSoft morning light, warm palette with dark green accents.\nLifestyle photography, vertical format, no text or logos.",
   "note": "The second prompt sets the idea, composition and space for text — the shot won’t need cropping and redoing."
  }
 ],
 "cs": {
  "title": "Example: visuals for launching lunch delivery",
  "before": "The team generated images from the request “a tasty office lunch”: they got stock-like shots, each in its own style, and when cropped for stories the dish went off the edge.",
  "after": "They formulated one thought — “a hot lunch on your desk while you’re on a call,” built a style-part template for the prompt, set a vertical format and space for the headline, and added text in the editor.",
  "result": "They got a recognizable series of creatives in one style that’s easy to extend with new scenes, and changing a headline no longer requires a new generation."
 },
 "err": [
  "Describing an object instead of an idea: “a cup of coffee” instead of a scene that conveys the message",
  "Generating in one format and cropping for another — the composition falls apart",
  "Starting a video with a logo and an intro — the first seconds are wasted",
  "Keeping the meaning in the voiceover: without sound the video communicates nothing"
 ],
 "why": "A generator assembles an image from what’s named in the prompt and fills everything unnamed with the most typical options — hence the stock look. When you explicitly set the idea, composition, light and style, there’s almost no room left for averaging. And separating image generation from text layout leaves to a person what the model still does unreliably.",
 "q": [
  [
   "What should an ad visual start with?",
   [
    "Opening the generator and making a couple dozen test images to choose the best from",
    "One thought the person should grasp in a second, and a visual metaphor for it",
    "With choosing the font and palette",
    "With the logo and brand elements"
   ],
   1,
   "An idea prompt gives a scene that conveys the message, not just a pretty object."
  ],
  [
   "Why add text and the logo in an editor rather than in the generator?",
   [
    "Generators can’t draw letters or signs at all",
    "Adding it in an editor is cheaper than generating",
    "Letters can be distorted, and the model won’t reproduce your logo",
    "Text from a generator can’t be changed after export"
   ],
   2,
   "This gives control over the font and lets one visual adapt to different headlines."
  ],
  [
   "How do you keep a series of creatives consistent?",
   [
    "Change every word in each prompt so the creatives never repeat or bore people",
    "Use different generators so that each creative has its own recognizable manner and look",
    "Generate the whole series in one request",
    "Fix the style part of the prompt and change only the subject and scene"
   ],
   3,
   "A style template of light, palette and processing makes the series recognizable."
  ],
  [
   "Why must a feed video work without sound?",
   [
    "Feeds are often watched with the sound off",
    "Silent videos are cheaper to produce",
    "Platforms ban sound in feed ads by default",
    "Captions improve rankings in the platform’s search"
   ],
   0,
   "Key voice lines should move into captions that can be read in time."
  ]
 ]
}, "en");
