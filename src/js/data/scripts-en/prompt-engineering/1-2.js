/* English lesson script and theory: prompt-engineering-1-2 (translation of data/scripts/prompt-engineering/1-2.js; q — check questions). */
Content.script("prompt-engineering-1-2", {
 "lead": "Role, task and context tell the model what to do. Constraints and quality criteria tell it where the boundaries are and what a good result looks like. Without them the model decides on its own how much to write, what it may invent and when to stop — and it decides in the way that suits an average user, not you.",
 "hook": "You ask for a short product description for a website listing and get three paragraphs with promises the product doesn’t make. You ask for “shorter” — the text shrinks, but the invented promises remain. The problem isn’t the model: you never said that inventing is off-limits or what “short” means.",
 "learn": [
  "Phrase constraints measurably: length, tone, audience, prohibitions, sources of facts",
  "Describe quality criteria so the answer can be checked against them",
  "Set priorities and the model’s behavior when data is missing"
 ],
 "s": [
  [
   "A constraint is a boundary",
   "A constraint answers the question: what must not be in the answer, or which limits must not be crossed. Length, tone, permitted sources, forbidden topics, deadlines and budget from your task — all of these are boundaries. The model doesn’t know them in advance. If you haven’t named a boundary, the model doesn’t see it and falls back on the most typical version of a similar text."
  ],
  [
   "Measurable, not by eye",
   "Words like “brief”, “simple” or “not too formal” mean something different to everyone, the model included. Translate them into something checkable. Instead of “brief” — “up to 80 words” or “three sentences”. Instead of “simple” — “no jargon, understandable to someone without a technical background”. Instead of “not too formal” — “polite but plain, no bureaucratic phrasing, as in a work chat with a customer”."
  ],
  [
   "Say what to do",
   "The prohibition “don’t use complicated words” is worse than the instruction “write in short sentences, explain terms in brackets”. A prohibition leaves the model guessing what to replace it with; an instruction sets the direction immediately. Prohibitions are needed, but paired with an alternative: “don’t promise delivery dates — offer to confirm them with a manager instead”."
  ],
  [
   "Facts only from the source",
   "The most important constraint for work texts is where facts come from. If you provided a product description, say directly: “use only facts from the description block, add nothing of your own.” Models tend to fill out text with plausible details, and this constraint noticeably reduces the risk of invented features, figures and promises."
  ],
  [
   "The right to say “I don’t know”",
   "Give the model a legitimate way out when data is missing: “if the materials don’t contain the answer, write what is missing and don’t make it up.” Without such an instruction the model will still try to answer, because the task is framed as mandatory. With it, you get an honest list of gaps instead of a confident mistake."
  ],
  [
   "Quality criteria",
   "Criteria describe what a good answer looks like — your definition of done. For example, for a letter to a customer: the new date is clear, the reason is named, there is a next step, there are no accusations. List three to five such signs. They help the model set priorities and help you check the result quickly without rereading it five times."
  ],
  [
   "Priorities when requirements conflict",
   "Constraints sometimes conflict: stay within 80 words and mention all five benefits. If you don’t say which matters more, the model sacrifices something at random. Name the priority explicitly: “if it doesn’t fit, keep the three main benefits, but don’t exceed the length.” Then the compromise is yours, not accidental."
  ],
  [
   "Self-check against the criteria",
   "Ask the model to check its answer against the list of criteria at the end and fix whatever isn’t met. For example: “before answering, check: no more than 80 words, no facts outside the description, there is a call to action.” This isn’t a guarantee, but it catches frequent misses such as exceeding the length well. The final check still remains yours."
  ]
 ],
 "sx": [
  [
   "Where to keep standing rules",
   "Constraints that repeat in every task — brand tone, forbidden phrases, the “facts only from the source” rule — are best moved into project settings or the system instructions in Claude, ChatGPT or Gemini. Then the message itself contains only the constraints of the specific task, and the prompt doesn’t balloon. System prompts are covered in detail in the fifth module of the course."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "Vague wishes vs. checkable boundaries",
   "bad": "Write a short, simple product description for the website, not too salesy.",
   "good": "Write a product description for the website listing.\nLength: up to 60 words, two paragraphs.\nLanguage: no jargon, for a buyer with no experience.\nFacts: only from the Specifications block, add nothing.\nNot allowed: superlatives and promises of results.\nIf data is missing, list what is missing.",
   "note": "Every line of the second version can be checked by eye in a second."
  },
  {
   "kind": "table",
   "title": "Turning a wish into a constraint",
   "head": [
    "Before",
    "After"
   ],
   "rows": [
    [
     "Brief",
     "Up to 80 words or three sentences"
    ],
    [
     "Simple",
     "No jargon, clear to a beginner"
    ],
    [
     "Don’t make things up",
     "Only facts from the attached block"
    ],
    [
     "Not too formal",
     "Polite but plain, as in a work chat"
    ],
    [
     "Ask if unsure",
     "No data — list what is missing"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A criteria block at the end of the prompt",
   "text": "Criteria for a good answer:\n1. The customer understands the new delivery date.\n2. The reason for the delay is given in one sentence.\n3. There is a concrete next step.\n4. No more than 120 words.\n\nIf criteria 1 and 4 conflict, 1 matters more.\nBefore answering, check the text against the criteria and fix mismatches."
  }
 ],
 "cs": {
  "title": "Example: product descriptions for a catalog",
  "before": "The prompt “Describe the product briefly and attractively” produced texts of varying length with invented benefits and words like “best” and “unique” that an editor then had to scrub out.",
  "after": "We added a 60-word limit, a rule to take facts only from the specifications, a ban on superlatives with an alternative, and three criteria: benefit to the buyer, the key specification, a call to action.",
  "result": "Descriptions became uniform in length and rely only on real specifications. When data is thin, the model says what is missing, and the editor fixes style rather than facts."
 },
 "err": [
  "Evaluative words instead of boundaries: “brief”, “simple”, “high-quality” with no measure",
  "A prohibition without an alternative — the model doesn’t know what to replace it with",
  "No rule about the source of facts — the model adds plausible details",
  "Conflicting requirements without a priority — the model sacrifices a random point"
 ],
 "why": "A model chooses the most likely continuation for similar requests. Without constraints that continuation is averaged: typical length, typical tone, typical promises. Measurable boundaries and criteria cut off unwanted options, and an explicit “I don’t know” exit removes the pressure to answer at any cost.",
 "q": [
  [
   "Which version of the instruction “write briefly” is the most checkable?",
   [
    "Write as briefly as possible",
    "Don’t write too much",
    "Keep it concise and to the point",
    "Up to 80 words or three sentences"
   ],
   3,
   "A measurable limit can be checked in a second; evaluative words mean something different to everyone."
  ],
  [
   "Why pair a prohibition with an alternative?",
   [
    "Otherwise the model has to guess what to replace the forbidden thing with",
    "Prohibitions don’t work at all; models don’t notice them and do the opposite",
    "It keeps the prompt shorter",
    "Models ignore negative words and read “don’t do X” as “do X” in most cases"
   ],
   0,
   "“Don’t promise dates — offer to confirm them with a manager” immediately sets the direction."
  ],
  [
   "What does the instruction “if the materials don’t contain the answer, list what is missing” give you?",
   [
    "Shorter answers",
    "An honest list of gaps instead of a confident invented answer",
    "A more formal tone and fewer colloquial turns in the text that the customer sees",
    "The model will start refusing any question more often"
   ],
   1,
   "Without a legitimate way out, the model tries to answer anyway, because the task sounds mandatory."
  ],
  [
   "Two requirements conflict: 80 words and all five benefits. What should you do?",
   [
    "Nothing — the model will figure it out and pick whichever requirement matters more",
    "Write both requirements in capital letters and repeat them at the start and end of the prompt",
    "Name the priority explicitly, e.g. keep three main benefits within the limit",
    "Drop the length limit"
   ],
   2,
   "Without a stated priority, the model sacrifices something at random."
  ]
 ]
}, "en");
