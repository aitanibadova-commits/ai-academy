/* English lesson script and theory: ai-content-4-2 (translation of data/scripts/ai-content/4-2.js; q — check questions). */
Content.script("ai-content-4-2", {
 "lead": "Sound is half the impression content makes. In this lesson you’ll learn to build a podcast episode from its format and structure, honestly combine a live voice with synthesis, and then choose music: where to get it, how to check the license before editing and how to write a generation prompt without imitating artists.",
 "hook": "The podcast is recorded, but listeners drop off at minute five: the introduction is long and the topics jump around. For the intro, someone used a “copyright-free” track from the internet — a week later the platform blocked the episode after a rights holder’s complaint.",
 "learn": [
  "Choose a podcast format and build an episode structure people listen to the end",
  "Honestly combine a live voice and synthesis and tell listeners about it",
  "Choose and generate music with a license check and without imitating artists"
 ],
 "s": [
  [
   "Format first",
   "A podcast can be solo, a dialogue between two hosts or an interview with a guest. The solo format is the easiest to synthesize: it’s the same voiceover, just longer and more conversational. A dialogue needs drama: the speakers must hold different positions. If a model writes and voices it, give the hosts roles, ban mutual praise and empty agreement in the prompt, and pick clearly different voices so the listener always knows who is speaking. An interview is almost always recorded live, with AI helping in preparation and post-production. Choose the format before writing a single line: everything else depends on it."
  ],
  [
   "Episode structure",
   "A good episode is built like a route: a hook in the first seconds, a promise of what it will cover, three or four content blocks and a short wrap-up with one idea the listener takes away. Ask ChatGPT: “Here’s an article. Suggest a structure for a 15-minute podcast episode: a hook, three blocks with a main thesis and an example in each, a final idea. Indicate where a story is needed and where an argument.” Approve the structure before the text."
  ],
  [
   "A live voice plus AI",
   "If you’re willing to record yourself, AI takes over the most tedious work. Transcription turns the recording into text that’s easy to search and edit. The model will point out which fragments drag and where a repetition can be cut. Noise reduction and volume leveling make a recording from an ordinary microphone noticeably cleaner. Meanwhile your voice stays yours — and that’s an author’s podcast’s main asset."
  ],
  [
   "Honesty about synthesis",
   "If an episode’s hosts are synthesized, say so in the description or at the start of the episode. That’s not a minus but part of the format: a listener who learns the truth by accident loses trust in the whole channel. Don’t pass off synthesis as an interview with a real expert, and don’t invent guests with biographies. Many platforms also ask you to label generated content — keep track of your platform’s rules."
  ],
  [
   "Where to get music",
   "There are three honest sources. Licensed libraries, where the terms of use are spelled out in advance. Music created by you or by a composer under contract. And AI-based music generators. Unsuitable are tracks found on the internet, chart songs and “free music” of unknown origin. If you can’t say on what terms you’re using a track, you have no terms."
  ],
  [
   "The license — before editing",
   "Read the terms before a track lands on the timeline. Check four things: is commercial use allowed, must the author be credited, which platforms are permitted, and do rights to generator-made music extend to your plan. Many services make rights to generated music depend on the subscription plan at the time of generation. Save a screenshot of the terms, the date and the prompt itself — that’s your evidence."
  ],
  [
   "A prompt for music",
   "A music generator understands a description the same way an image generator does: the more specific, the more accurate. Describe the genre, mood, tempo, lead instruments, development and purpose. For example: “Calm lo-fi, warm piano and soft drums, around 85 beats per minute, no vocals, even dynamics without sharp peaks, as a bed under a voice.” The last part matters: it asks for a track that won’t drown out the narrator."
  ],
  [
   "No imitating artists",
   "Don’t write “in the style of” a specific performer in the prompt, and don’t try to reproduce a recognizable melody. Many services block such requests, and a result too similar to someone else’s track may draw a rights holder’s claim. Describe not a name but properties of the sound: era, genre, instruments, tempo and mood. That way you get the character you need while producing your own music."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Three podcast formats and AI’s role",
   "head": [
    "Format",
    "What AI does",
    "What stays with you"
   ],
   "rows": [
    [
     "Solo",
     "Adapting the text and voicing it",
     "Topic, position, fact-checking"
    ],
    [
     "Host dialogue",
     "Scripting lines and two voices",
     "The clash of positions, final edit"
    ],
    [
     "Guest interview",
     "Questions, transcript, editing",
     "The live conversation, the guest’s consent"
    ]
   ]
  },
  {
   "kind": "table",
   "title": "A license check before editing",
   "head": [
    "Question",
    "Why check"
   ],
   "rows": [
    [
     "Is commercial use allowed?",
     "Otherwise you can’t monetize or advertise"
    ],
    [
     "Must the author be credited?",
     "Without attribution, the license terms are broken"
    ],
    [
     "Which platforms are allowed?",
     "Rights may be limited to certain channels"
    ],
    [
     "Rights to an AI track on my plan?",
     "Rights often depend on the plan at generation time"
    ],
    [
     "Are the terms and date saved?",
     "Evidence in case of a claim"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "A dead dialogue versus a live one",
   "bad": "A: Today we’ll talk about content plans.\nB: Great topic! A content plan is very important.\nA: Absolutely right, you can’t do without one.",
   "good": "A: I went a year without a content plan — and it was fine.\nB: Fine meaning how many posts fell through?\nA: Well… all the ones that needed preparation.\nB: There you go. A plan isn’t for posting often; it’s for the hard posts.",
   "note": "Friction, different positions and specifics make a dialogue worth listening to."
  }
 ],
 "cs": {
  "title": "Example: a personal finance expert’s podcast",
  "before": "The author tried to make episodes from articles entirely with synthesis: the hosts praised each other, facts weren’t checked, and listeners didn’t know the voices weren’t real and got confused in the comments.",
  "after": "They switched to a hybrid: the author records the solo part in his own voice, and AI makes a transcript, cleans the sound and suggests cuts, show notes and clips. The description honestly states that AI is used.",
  "result": "Episodes sound lively and first-person, preparation is noticeably shorter, there are no more questions about who’s speaking, and clips from each episode go into short videos."
 },
 "err": [
  "A dialogue where the hosts only agree and praise each other — without disagreement there’s no interest",
  "Similar voices for two hosts: the listener can’t tell who’s speaking",
  "Using a popular song or a track “from the internet” without a clear license",
  "Not checking whether rights to AI music extend to your subscription plan"
 ],
 "why": "What holds a listener is tension: a question that hasn’t been answered yet and a disagreement they want resolved. When the speakers’ roles are differentiated and clichés are banned, the model is forced to build a real exchange of arguments. Manual fact-checking and honest disclosure protect the main thing a podcast has — trust in the voice.",
 "q": [
  [
   "What should you decide before writing a podcast script?",
   [
    "The intro music and the episode’s sound design",
    "The episode cover and title",
    "The format: solo, host dialogue or guest interview",
    "The release date and length"
   ],
   2,
   "Everything else depends on the format."
  ],
  [
   "What makes a podcast dialogue worth listening to?",
   [
    "Hosts agreeing with each other on everything and keeping the tone",
    "Detailed introductions that set up the topic",
    "Similar voices, so the sound is cohesive",
    "Friction, different positions and specifics"
   ],
   3,
   "Without disagreement there’s no interest; the listener wants the dispute resolved."
  ],
  [
   "When should a music track’s license be checked?",
   [
    "Before the track lands on the timeline",
    "After publishing, if a claim comes in",
    "Before publishing, once the edit is done",
    "Not needed if the track is AI-generated"
   ],
   0,
   "Check commercial use, attribution, platforms and rights on your plan."
  ],
  [
   "How should you describe music in a generation prompt?",
   [
    "“In the style of” a famous artist, naming their best-known song and album",
    "By properties of the sound: genre, mood, tempo, instruments and purpose",
    "With a song title and the artist the new melody should sound like",
    "A single genre word; the model fills in the rest"
   ],
   1,
   "Imitating an artist can be blocked and may draw a rights holder’s claim."
  ]
 ]
}, "en");
