/* English lesson script and theory: ai-content-3-3 (translation of data/scripts/ai-content/3-3.js; q — check questions). */
Content.script("ai-content-3-3", {
 "lead": "An AI avatar is a digital presenter who speaks text on camera: your digital double or a fully generated character. It helps you produce educational and reference videos without filming, but it easily breeds distrust if used in the wrong place. Let’s look at where an avatar fits, how to write a script for it and what consent and honesty rules to follow.",
 "hook": "You recorded ten video lessons, and a month later two screens in the product changed, so half the videos need reshooting. Lights, microphone and retakes all over again. You wish the presenter could just read the new text. An avatar can do that — if you choose the right tasks and don’t try to replace live communication with it.",
 "learn": [
  "Identify tasks where an avatar fits and tasks that need the live author",
  "Write a script for an avatar: short phrases, pauses, visual support",
  "Create an avatar only with consent and honestly tell viewers it’s being used"
 ],
 "s": [
  [
   "Where an avatar fits",
   "An avatar is good where information matters, not personality: instructions, product updates, answers to frequent questions, internal training, versions of a video in other languages. It works worse where viewers expect a live person: personal stories, opinions, emotional appeals, apologies. If the video is about trust in you, film yourself."
  ],
  [
   "Digital double or character",
   "There are two paths. A digital double is created from your recording and looks like you. A generated character is a fictional presenter who doesn’t resemble real people. A double keeps the connection with the author but requires a high-quality source recording. A character suits a brand where the author’s face doesn’t matter. In both cases, commit to the choice for a long time so the presenter is recognizable."
  ],
  [
   "The source recording",
   "For your double, the quality of the source decides almost everything. Even light on the face, a calm background, the camera at eye level, clean sound, natural expressions without sharp gestures. Follow the chosen service’s recording requirements: they vary. No generation can fix a bad source, while a good one is used across many videos."
  ],
  [
   "A script for an avatar",
   "An avatar looks best in short segments. Write in short sentences without complex constructions, with clear pauses between thoughts. Avoid phrases that require strong emotion: laughter, shouting, irony that depends on intonation. Ask ChatGPT to rewrite the script for an avatar with these constraints and split it into blocks of a few sentences."
  ],
  [
   "Don’t keep the avatar on screen",
   "A talking head for the whole video is tiring, and unnatural details are noticed faster in an avatar. Use it as a presenter who opens blocks, and show screen recordings, diagrams, generated cutaways and captions for most of the time. A two-column script is especially useful here: the avatar is just one kind of picture."
  ],
  [
   "The avatar’s voice",
   "An avatar speaks with a synthesized voice: the service’s standard voice or a clone of your voice, created for example in ElevenLabs. You may clone only your own voice or that of a person who has given explicit consent. Preparing text for speech synthesis, stress and pauses are covered in detail in the voice module."
  ],
  [
   "Consent and honesty",
   "Never create an avatar of a real person without their explicit consent: not a colleague, not a celebrity, not a client. Tell viewers the video features a digital presenter, and follow platform rules on labeling. Protect your double’s source files like personal data: access to them makes it possible to speak in your name."
  ]
 ],
 "sx": [
  [
   "Updates without reshooting",
   "An avatar’s main benefit is maintaining content. Store video scripts as text with block markup. When a product or rule changes, you edit only the relevant block, regenerate it and replace it in editing. That way the library of training videos stays current without new shoots."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Avatar or live author",
   "head": [
    "Task",
    "Who’s on camera",
    "Why"
   ],
   "rows": [
    [
     "Service instructions",
     "Avatar",
     "Information matters, frequent updates"
    ],
    [
     "A video version in another language",
     "Avatar",
     "The same presenter without a new shoot"
    ],
    [
     "Personal story, opinion",
     "Live author",
     "Trust is built on personality"
    ],
    [
     "An apology or important statement",
     "Live author",
     "Synthetic delivery feels like evasion"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: a script for an avatar",
   "text": "Rewrite the script for a digital presenter.\nRules:\n- short sentences, one idea per sentence;\n- no jokes or phrases requiring strong emotion;\n- split the text into blocks of 2–4 sentences;\n- for each block, state: avatar on screen, or\n  a screen recording, diagram or caption;\n- avatar on screen only at the start of blocks and at the end.\nScript: [paste]"
  },
  {
   "kind": "flow",
   "title": "A video with an avatar",
   "steps": [
    "Check that the task suits an avatar",
    "A double from your recording or a fictional character",
    "A script in short blocks, two columns",
    "Assembly: avatar, screen recordings, captions",
    "A note for viewers about the digital presenter"
   ]
  }
 ],
 "cs": {
  "title": "Example: training videos for a support team",
  "before": "The team lead filmed instructions for the internal system himself. After every update the videos went out of date, there was no time to reshoot, and staff learned from outdated videos.",
  "after": "He recorded a source for his digital double, converted the scripts into marked-up blocks and began showing the avatar only at the start of blocks, with screen recordings the rest of the time. The video descriptions state that the presenter is digital.",
  "result": "An outdated block can now be replaced without a new shoot. The team lead still records personal messages to the team himself."
 },
 "err": [
  "Using an avatar for personal stories and important statements where a live person is expected",
  "Keeping the avatar on screen for the whole video without screen recordings, diagrams and cutaways",
  "Creating an avatar or voice clone of a real person without their explicit consent",
  "Not telling viewers that the video features a digital presenter"
 ],
 "why": "Viewers forgive synthetic delivery when they need information and don’t forgive it when they need a person. Short phrases and frequent picture changes hide the limits of an avatar’s expressions and intonation, while an honest label and consent protect the main thing an author’s content rests on — trust.",
 "q": [
  [
   "Where is an avatar most appropriate?",
   [
    "The founder’s personal stories about how the business started",
    "A company apology to customers",
    "Instructions, product updates and versions in other languages",
    "Emotional appeals to the audience at difficult moments for the company"
   ],
   2,
   "An avatar is good where information matters, not personality."
  ],
  [
   "Why shouldn’t the avatar stay on screen for the whole video?",
   [
    "It’s expensive: an avatar minute costs more than a shoot",
    "Platforms forbid videos where an avatar takes up more than half of the running time",
    "Long avatar videos take longer to generate",
    "A talking head tires viewers, and an avatar’s unnatural details are noticed faster"
   ],
   3,
   "Use the avatar to open blocks and show screen recordings and diagrams the rest of the time."
  ],
  [
   "Whose avatar or voice can you create?",
   [
    "Your own, or that of a person who has given explicit consent",
    "Anyone’s, if the video is non-commercial",
    "Public figures whose recordings are freely available",
    "Colleagues’ without asking, if the video stays internal and never leaves the company"
   ],
   0,
   "Never create an avatar of a real person without their explicit consent."
  ],
  [
   "What is an avatar’s main benefit for content?",
   [
    "It lets you do without live filming altogether",
    "Outdated blocks can be updated without reshooting",
    "It writes the script for each video itself",
    "It noticeably increases followers and reach"
   ],
   1,
   "Store scripts with block markup and regenerate only what changed."
  ]
 ]
}, "en");
