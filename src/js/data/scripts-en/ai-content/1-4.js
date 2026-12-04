/* English lesson script and theory: ai-content-1-4 (translation of data/scripts/ai-content/1-4.js; q — check questions). */
Content.script("ai-content-1-4", {
 "lead": "An author’s voice is what readers recognize you by without a byline: intonation, vocabulary, sentence length, attitude to the subject. By default, a neural network writes in an averaged, smooth language. For texts to sound like yours, the voice needs to be described in words and examples — and that description turned into a style guide for prompts.",
 "hook": "You asked ChatGPT to write a post and got a text where everything is correct but nothing is yours: “in today’s world,” “let’s break it down,” three bullet points and a conclusion. Followers write that the blog feels off somehow. The model doesn’t know how you speak, so it writes the way everyone writes.",
 "learn": [
  "Extract the features of your style from your own texts with ChatGPT",
  "Write a style guide: tone, vocabulary, rhythm, bans and samples",
  "Connect the guide to prompts and check whether the result sounds like you"
 ],
 "s": [
  [
   "What a voice is made of",
   "A voice consists of several layers. Tone: are you on equal terms with the reader, a mentor, or a conversation partner with a sense of humor. Vocabulary: simple words or professional terms, any favorite expressions. Rhythm: short, clipped sentences or long reasoning. Stance: do you speak directly and argue, or carefully offer options. Each layer needs to be described."
  ],
  [
   "Analyzing your own texts",
   "Gather five to ten of your texts you’re happy with: posts, emails, voice message transcripts. Paste them into ChatGPT and ask it to describe the style layer by layer: tone, vocabulary, sentence length, how texts begin and end, which techniques repeat. The model often notices what the author doesn’t see, such as a habit of opening with a question."
  ],
  [
   "The style guide",
   "Turn the analysis into a short one-page document. It contains three to five adjectives describing the tone, rhythm rules, words and phrases you love, and a list of bans. At the end, two or three short sample excerpts from your texts. Samples work more powerfully than any description: the model sees rather than guesses."
  ],
  [
   "The list of bans",
   "Bans are the most practical part of the guide. Write in the clichés you don’t use: bureaucratic jargon, empty openings, exclamatory calls to action, overly smooth generalizations. Every time you see a phrase in a generation that’s foreign to you, add it to the list. In a couple of weeks the guide will be precise, and there will be noticeably fewer edits."
  ],
  [
   "How to connect the guide",
   "It’s most convenient to put the style guide into standing instructions: in project settings or at the start of a conversation. Then each request contains only the task and the material. If the service doesn’t support standing instructions, keep the guide in your notes and paste it as a block labeled “Author’s style” before the task."
  ],
  [
   "The read-aloud test",
   "The best test of voice is to read the generated text aloud. If you stumble or catch yourself thinking “I wouldn’t say it like that,” mark that spot. Ask the model to explain which guide rule it broke and to rewrite only that fragment. This way you edit the text and refine the guide at the same time."
  ],
  [
   "What not to hand to the model",
   "A voice is not only style but content: your stories, opinions, mistakes, lessons from practice. The neural network doesn’t know them and shouldn’t invent them. If a text needs personal experience, provide it yourself, at least as bullet points. Invented first-person stories destroy trust faster than any template style."
  ]
 ],
 "sx": [
  [
   "Your own style, not someone else’s",
   "It’s tempting to write “write like a famous blogger.” That’s bad practice: you copy someone else’s recognizable manner instead of developing your own, and you risk looking like an imitator. If you like someone’s technique, describe the technique itself in your own words, for example “open with an unexpected fact,” and check whether it suits you."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "How to describe an author’s voice",
   "steps": [
    "Gather 5–10 of your successful texts",
    "ChatGPT describes the style layer by layer",
    "Build a guide: tone, rhythm, vocabulary, bans",
    "Add 2–3 sample excerpts",
    "Add to the bans after every edit"
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: analyzing style from your own texts",
   "text": "Below are my texts in the <texts> block.\nDescribe my writing style point by point:\n1) tone and attitude toward the reader;\n2) sentence length and rhythm;\n3) characteristic words and phrases;\n4) how I begin and end texts;\n5) what never appears in my texts.\nGive short quotes as evidence.\nDon’t judge quality; only describe.\n<texts>\n[paste texts]\n</texts>"
  },
  {
   "kind": "table",
   "title": "A one-page style guide",
   "head": [
    "Section",
    "Sample entry"
   ],
   "rows": [
    [
     "Tone",
     "On equal terms, calm, ironic without sarcasm"
    ],
    [
     "Rhythm",
     "Short sentences, paragraphs of up to three sentences"
    ],
    [
     "Vocabulary",
     "I say “client,” not “user”"
    ],
    [
     "Bans",
     "No “in today’s world” or “let’s break it down”"
    ],
    [
     "Samples",
     "Two or three paragraphs from my best posts"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a cost estimator’s blog",
  "before": "Posts written by the neural network sounded like press releases: long introductions, generic words, calls to action at the end. The author himself writes briefly, dryly and with numbers from practice.",
  "after": "ChatGPT described the style from eight old posts. The author built a guide with bans and three samples, put it into standing instructions and began supplying examples from his own estimates.",
  "result": "Drafts became recognizable on the first try, edits come down to clarifying facts, and the list of bans keeps growing."
 },
 "err": [
  "Describing the voice with one word, such as “friendly,” without rules or samples",
  "Asking it to write like a specific famous author instead of describing your own techniques",
  "Letting the model invent personal first-person stories",
  "Writing the guide once and never adding bans after edits"
 ],
 "why": "A model picks the most probable words for a task, so without guidance it produces an averaged style. Describing the layers of the voice narrows the choice, bans cut off typical clichés, and samples provide a concrete phrasing pattern the model follows more accurately than abstract adjectives.",
 "q": [
  [
   "Why does a neural network write in a generic style by default?",
   [
    "It was trained badly on literary texts and personal blogs",
    "It picks the most probable words for the task",
    "Its safety settings restrict it",
    "It always copies the style of one popular author"
   ],
   1,
   "Describing the layers of the voice and adding samples narrows the model’s choices."
  ],
  [
   "What is the most powerful part of a style guide?",
   [
    "A list of adjectives describing your tone",
    "The guide’s title and a brief brand description",
    "Sample excerpts from your own texts",
    "A detailed description of the target audience"
   ],
   2,
   "Samples let the model see the phrasing pattern rather than guess it."
  ],
  [
   "What should you do when a generation contains a phrase foreign to you?",
   [
    "Leave it: readers won’t notice",
    "Switch to a different model",
    "Regenerate the text without changes",
    "Add it to the list of bans"
   ],
   3,
   "After a couple of weeks of additions, the guide becomes precise."
  ],
  [
   "What must the model not invent in your voice?",
   [
    "Personal stories and first-person experience",
    "Sentence length and paragraph rhythm",
    "Subheadings and paragraph breaks",
    "Synonyms for your favourite words"
   ],
   0,
   "Invented first-person stories destroy trust faster than any template style."
  ]
 ]
}, "en");
