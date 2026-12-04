/* English lesson script and theory: ai-design-5-1 (translation of data/scripts/ai-design/5-1.js; q — check questions). */
Content.script("ai-design-5-1", {
 "lead": "Video with AI becomes controllable if you first design it on paper and then bring finished frames to life. In this lesson you’ll build a storyboard from brief to shot list and learn to turn an image into a clip: describe motion, keep the style and character, and select good takes.",
 "hook": "You asked a service to generate an entire video from a single description. You got twenty seconds in which the character changes faces, the camera thrashes around, and the product turns into something else in the last frame. Without a storyboard and key frames, video lives a life of its own.",
 "learn": [
  "Build a storyboard from a brief: scenes, a shot list and the language of the frame",
  "Turn an image into a clip by describing motion in layers, one action per clip",
  "Keep a consistent style and character and select takes without artifacts"
 ],
 "s": [
  [
   "Why a storyboard",
   "Video is the most time-expensive format in design, even with AI. A storyboard is needed so that all decisions about plot, order and presentation are made at the cheap stage. Changing a storyboard frame takes a minute; redoing an edited video takes a day. So the rule is simple: not a single clip until the client approves the storyboard. Its job isn’t beauty but clarity: each frame must unambiguously show what’s happening and why."
  ],
  [
   "From brief to scenes",
   "Start with one sentence: what the viewer should understand or feel by the end of the video. Then break the story into meaningful steps — setup, problem, the product appears, result, final frame with the logo. A text model helps a lot here: give it the brief, the running time and the platform and ask it to suggest two or three structure options. Pick one and refine it yourself: the model proposes, the decision about the drama stays with you."
  ],
  [
   "Why start with a frame",
   "In image-to-video mode, the picture becomes the first frame of the clip. Everything you worked out in the image generation module — style, light, composition, character — is already fixed, and the generator doesn’t need to invent it. That’s why this path is more predictable than video from text alone. The working order: first get a perfect still frame in Midjourney or Flux, approve it, and only then move it to Runway or another video generator."
  ],
  [
   "The prompt describes motion",
   "The main mistake is re-describing in the video prompt what’s already visible in the picture. The model already sees a girl in a yellow raincoat on a wet street. It needs something else: what changes over time. Instead of “a girl in a yellow raincoat on a street in the rain,” write “the girl slowly raises her head and looks at the camera, raindrops fall, the hem of the raincoat sways slightly in the wind.” Keep the scene description minimal and make verbs and pace the main thing."
  ],
  [
   "Three layers of motion",
   "It’s convenient to break motion into three layers. Subject: what the character or object does. Camera: still, slowly pushing in, tracking sideways, orbiting the subject. Environment: smoke, hair, leaves, highlights, water. One short phrase per layer is enough. If you need a calm, premium shot, a still subject, a slow camera push-in and a living environment are often enough. Many advertising “cinemagraphs” look like this — and they break least often."
  ],
  [
   "Artifacts and selecting takes",
   "AI video has recognizable ailments: a face gradually becomes different, fingers merge, objects flow into each other, the logo on a mug drifts, the background breathes. Don’t expect a perfect clip in full. Generate several takes with one prompt, review them frame by frame and look for the best two or three seconds. Often the first half of a clip is clean and it degrades toward the end — then just trim it. If the same detail keeps breaking, fix the source or simplify the motion rather than retrying endlessly."
  ],
  [
   "Consistent style and character",
   "A storyboard should look like one film. The techniques from the series consistency lesson come in handy here: a shared style block in every prompt, a character reference, the same palette and light. It’s convenient to make a separate prompt template where only the shot description changes, while the style, character and frame format stay constant. For a rough storyboard it’s sometimes more honest to choose a simple style — a pencil sketch or flat graphics: that way the client discusses the story, not rendering details."
  ],
  [
   "The animatic",
   "An animatic is a storyboard laid out in time: each frame stays on screen as long as the shot will last, with rough sound or voice. You can assemble it in any editing app in an hour. An animatic immediately shows what isn’t visible on paper: the video drags, the product appears late, the final caption doesn’t have enough time. Individual key frames can be slightly animated with techniques from the first part of the lesson, but that’s optional."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From an approved frame to a clip",
   "steps": [
    "A frame in the right format, with spare space",
    "Remove text, fine patterns, complex hands",
    "Prompt: subject + camera + environment, one action",
    "Several takes with one prompt",
    "Select the best seconds and trim"
   ]
  },
  {
   "kind": "table",
   "title": "Shot list: an example for an app video",
   "head": [
    "Shot",
    "Size and angle",
    "Action",
    "Sec."
   ],
   "rows": [
    [
     "1",
     "Wide, eye level",
     "Morning, kitchen, the heroine with her phone",
     "3"
    ],
    [
     "2",
     "Close-up, over the shoulder",
     "A to-do list on screen, she frowns",
     "3"
    ],
    [
     "3",
     "Detail, from above",
     "A finger taps “Plan my day”",
     "2"
    ],
    [
     "4",
     "Medium, low angle",
     "She smiles, puts the phone away, leaves",
     "3"
    ],
    [
     "5",
     "Packshot",
     "The app icon and tagline",
     "3"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "Video prompt: describing the scene vs describing motion",
   "bad": "A beautiful girl in a yellow raincoat stands on a wet night street, neon signs, rain, cinematic, high quality.",
   "good": "The girl slowly raises her head and looks at the camera.\nCamera: smooth push-in, no shake.\nEnvironment: raindrops fall, neon reflections tremble in puddles.\nCalm pace, background still.",
   "note": "The model already sees the picture. From the prompt it needs verbs, pace and camera behavior."
  }
 ],
 "cs": {
  "title": "Example: announcing a tea collection",
  "before": "The designer wrote the video prompt from scratch as a long scene description. Each clip came out in its own light and color, the tea pack changed shape, and the label on the packaging blurred.",
  "after": "They took the approved key visual, removed the text from the pack and left space above the cup. The prompt was reduced to motion: steam slowly rises, the camera smoothly pushes in, the pack is still. They made several takes.",
  "result": "They chose the cleanest fragment from the takes and added the collection name in editing. The video matched the approved visual, and no second round of style approval was needed."
 },
 "err": [
  "Repeating the picture’s description in the video prompt instead of describing motion",
  "Asking for a chain of several actions in one clip — the model mixes them up",
  "Starting with video generation and skipping the storyboard and story approval",
  "Describing only objects in a frame prompt, without shot size, angle and action"
 ],
 "why": "The source frame takes the hardest part of the job off the model — inventing the scene — and fixes what’s already approved. Every extra action and every small detail is something the model must hold from frame to frame. The fewer requirements for consistency over time, the cleaner the result.",
 "q": [
  [
   "Why approve a storyboard before generating any clips?",
   [
    "Generators won’t accept shots without a storyboard",
    "Changing a storyboard frame takes a minute, redoing an edited video takes a day",
    "It makes the video longer, so it can fit more scenes than it would without a storyboard",
    "Storyboards are only needed for films and big commercials with a shooting budget"
   ],
   1,
   "A storyboard moves all decisions about plot and order to the cheap stage."
  ],
  [
   "What should a video prompt in image-to-video mode focus on?",
   [
    "A detailed re-description of the picture, with all its objects and colors",
    "Quality keywords: 4K, cinematic, highly detailed, smooth and realistic",
    "What changes over time: verbs, pace and camera behavior",
    "On the style and palette of the future video"
   ],
   2,
   "The model already sees the picture and needs to know how it moves."
  ],
  [
   "What are the three layers of motion?",
   [
    "Light, colour and texture",
    "Start, middle and end",
    "Foreground, midground and background",
    "Subject, camera and environment"
   ],
   3,
   "One short phrase per layer is usually enough."
  ],
  [
   "What should you do if the same detail breaks in every take?",
   [
    "Fix the source or simplify the motion",
    "Keep generating takes until one works",
    "Lengthen the clip so the detail has time to settle",
    "Add more details to the prompt"
   ],
   0,
   "Repeated identical failures point to the task, not to chance."
  ]
 ]
}, "en");
