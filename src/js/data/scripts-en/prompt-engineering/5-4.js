/* English lesson script and theory: prompt-engineering-5-4 (translation of data/scripts/prompt-engineering/5-4.js; q — check questions). */
Content.script("prompt-engineering-5-4", {
 "lead": "A good prompt that lives in someone’s personal chat with a model benefits one person and eventually gets lost. A library of working prompts turns them into a shared tool: they can be found, understood, reused and improved without starting from scratch. Let’s look at how to set one up so people actually use it.",
 "hook": "A new employee asks how the team prepares summaries of customer calls. They are forwarded three different prompts from chats: one is outdated, the second works only with a particular export, and nobody remembers who wrote the third. In the end they write a fourth themselves — and repeat mistakes the team fixed long ago.",
 "learn": [
  "Present a prompt as a card with purpose, input, output and an example",
  "Version prompts so it is clear what changed and why",
  "Organize a library in which the right prompt can be found in a minute"
 ],
 "s": [
  [
   "What goes into the library",
   "Not every successful prompt is worth saving. The library gets prompts that solve a recurring task, have passed testing on a test set and can be used by someone else without the author nearby. A one-off prompt for a specific email isn’t a candidate. A template for answering typical customer questions that you have already rated against a rubric is."
  ],
  [
   "The prompt card",
   "The prompt text is only half of it. Alongside it you need: a name describing the task, what it is for and for whom, what data to provide as input, what a good result looks like, which model it was tested with, who the owner is. Add one example of input and output. Then a person can tell in a minute whether the prompt fits their situation, before running it even once."
  ],
  [
   "Variables instead of copies",
   "If you have five almost identical prompts for different products, that is one template with variables. We covered templates with variables in the module on structured data — in a library they are especially valuable. List each variable in the card, what to insert and a sample value. That means fewer copies drifting apart as they are edited."
  ],
  [
   "Names and tags",
   "Name prompts by their result, not their technique: “Customer call summary for the CRM”, not “XML-tag prompt number two”. Add tags: department, task type, input type, model. A search for “summary” or for a department tag should find the right thing at once. Agree on a shared tag vocabulary in advance, or the same thing will be called three different names."
  ],
  [
   "Versions and a changelog",
   "Prompts change, and it is important to know which version is the working one. Number versions and write one line for each: what changed, why and how it was tested. The conclusions of the A/B tests discussed in the evaluation lesson go here too. If a new version broke something, you roll back to the previous one instead of reconstructing it from memory."
  ],
  [
   "Where to store it",
   "Any shared place with search, change history and clear access will do: the team’s knowledge base, a shared document with sections, a spreadsheet, a repository for technical teams. The tool matters less than the rule: the working version lives only in the library. Copies in personal chats and notes count as drafts and may be outdated."
  ],
  [
   "An owner and reviews",
   "Every prompt needs an owner — the person who answers questions and accepts edits. Periodically, say once a quarter, the owner checks the prompt on its test set: models get updated, processes change, and what worked may start to fail. Move prompts nobody uses to an archive so they don’t clutter search."
  ],
  [
   "How the library grows",
   "Provide a simple path for new prompts: the author fills in the card and attaches a couple of examples; the section owner tests it on the set and adds it. Collect feedback from users right in the card: where the prompt worked poorly and on what input. Such cases are ready-made new items for the test set of the next version."
  ]
 ],
 "sx": [
  [
   "Shared blocks",
   "Recurring parts — the company description, tone rules, prohibitions — are convenient to store as separate blocks and insert into different prompts. Then a tone change is made in one place rather than twenty. But keep track of which prompts use a block, and retest them after it changes."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A prompt card in the library",
   "text": "Name: Customer call summary for the CRM\nVersion: 3 · Owner: sales team lead\nTask: turn a call transcript into a 5-point summary\nInput: {transcript}, {client_name}, {deal_stage}\nOutput: agreements, objections, next step, deadline, risk\nTested: on a set of 12 calls, rubric v2\nLimitations: not suitable for calls longer than an hour\nChanges in v3: added the risk point, removed generic phrases\nExample: input and output attached"
  },
  {
   "kind": "table",
   "title": "A library vs. chaos",
   "head": [
    "Without a library",
    "With a library"
   ],
   "rows": [
    [
     "Prompts in personal chats",
     "One working version in a shared place"
    ],
    [
     "Five copies with small differences",
     "One template with variables"
    ],
    [
     "Unclear what changed",
     "A version log with reasons"
    ],
    [
     "Nobody owns the prompt",
     "An owner and regular reviews"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "A prompt’s path into the library",
   "steps": [
    "The author fills in the card and examples",
    "Testing on the test set",
    "Publication with a version and tags",
    "Collecting feedback from users",
    "Owner review and a new version"
   ]
  }
 ],
 "cs": {
  "title": "Example: a support team’s prompt library",
  "before": "Every support specialist had their own prompts for replies, and answer quality depended on who was on shift. One person’s improvements never reached the rest.",
  "after": "The six most frequent scenarios were selected, and each got a card with a template, variables, an example and an owner. Personal versions were declared drafts.",
  "result": "Newcomers started with ready-made prompts instead of their own experiments, and problems found began going into the version log and being fixed for everyone at once."
 },
 "err": [
  "Saving only the prompt text without its purpose, input and an example result",
  "Keeping several copies of one prompt that quietly drift apart",
  "Changing the working version without recording what changed and how it was tested",
  "Not assigning an owner — the prompt goes stale and nobody notices"
 ],
 "why": "A prompt’s value lies not only in its text but in the knowledge of when it works. The card, versions and owner preserve that knowledge independently of the author, and a single working version in a shared place guarantees that one person’s improvement immediately reaches everyone.",
 "q": [
  [
   "Which prompt is a good candidate for the team library?",
   [
    "A one-off prompt for a specific email",
    "A template for a recurring task that passed testing and works without the author",
    "Any prompt that gave a good answer at least once on a real task of the team",
    "The longest prompt with detailed rules"
   ],
   1,
   "The library holds tested prompts for recurring tasks that others can use on their own."
  ],
  [
   "You have five nearly identical prompts for different products. What should you do?",
   [
    "Keep all five so nothing breaks",
    "Keep the best one and delete the rest",
    "Turn them into one template with variables",
    "Merge them into one very long prompt"
   ],
   2,
   "One template with documented variables avoids copies drifting apart."
  ],
  [
   "Why keep a changelog for each prompt version?",
   [
    "Without a log the model won’t understand the new version",
    "So the prompt card looks complete",
    "To track who used the prompt and how often, and take it into account when assigning bonuses",
    "To know what changed, why and how it was tested — and to roll back if needed"
   ],
   3,
   "If a new version breaks something, you can return to the previous one instead of reconstructing it."
  ],
  [
   "Why does every prompt need an owner?",
   [
    "Someone must answer questions, accept edits and retest it as models and processes change",
    "So that only one person ever makes edits",
    "Owners write all the prompts themselves, while other staff only use them in their work",
    "So there’s someone to blame for model errors"
   ],
   0,
   "Without an owner a prompt goes stale and nobody notices."
  ]
 ]
}, "en");
