/* English lesson script and theory: prompt-engineering-1-1 (translation of data/scripts/prompt-engineering/1-1.js; q — check questions). */
Content.script("prompt-engineering-1-1", {
 "lead": "Any conversation with a model isn’t a single line but a set of messages with different roles: system, user, assistant. And inside a good prompt there are recurring parts: the task, the context, the data, the requirements for the answer. The course begins with this map: once you see what a prompt is made of, you know exactly what to fix when the answer is wrong.",
 "hook": "You write the model a long paragraph mixing a request, the project history, a chunk of a customer’s email and wishes about tone. The answer comes out mediocre, and it is unclear what to fix: describe the task more precisely, give fuller data or specify the format? Everything is merged into one, so you edit at random.",
 "learn": [
  "Tell apart the system message, user messages and assistant replies and understand each one’s role",
  "Build a prompt from stable parts: task, context, data, answer requirements",
  "Find the weak part of a prompt from the model’s answer and fix exactly that part"
 ],
 "s": [
  [
   "A conversation is a list of messages",
   "When you talk to a model in a chat or through the API, what it actually receives is a list of messages. Each has a role: system, user or assistant. The model sees the whole list and continues it with its answer. It doesn’t remember past conversations on its own: everything it knows about your conversation is in that list. If something important didn’t make it in, for the model it doesn’t exist."
  ],
  [
   "The system message",
   "The system message sets the frame for the whole conversation: who the assistant is, whom it works for, which rules it follows. It is written by the app developer or by you in project settings. The user usually doesn’t see it. It is a good place for things that don’t change from question to question: tone, restrictions, default format. The specific task doesn’t belong here — it arrives in the user message."
  ],
  [
   "User and assistant",
   "A user message carries the task for this step and the data for it. An assistant message is the model’s reply. Through the API you can put assistant turns into the list in advance: for example, show how it answered before, or, where the model supports it, start its reply with the first words to set the format. The conversation becomes a tool: you control not only the question but also what the model considers already said."
  ],
  [
   "The four parts of a prompt",
   "A good prompt almost always contains four parts. The task — what needs doing, in one clear sentence. The context — why it is needed, for whom and in what situation. The data — the material to work with: an email, a table, a text. The answer requirements — format, length, tone and quality criteria. Not every task needs all four, but if the answer is bad, first check which part is missing."
  ],
  [
   "The task in the first sentence",
   "A model does better when it understands immediately what is wanted. Start with a verb and a result: “Write a reply to a customer complaining about a delivery delay” rather than a long backstory after which the request gets lost. Give the backstory afterwards, as context. It is like a good email to a colleague: the request first, then the details, not the other way round."
  ],
  [
   "Context explains why",
   "The same task is solved differently depending on the goal. A meeting summary for a manager and for a newcomer to the team are different texts. Tell the model who will read the result, what they already know and what decision they will make. Such context often affects quality more than any technique, because the model stops guessing and starts adapting to the real situation."
  ],
  [
   "Data separate from the request",
   "If the prompt contains a customer’s email or a piece of a report, separate it from the instruction with a clear boundary: a heading, quotation marks or tags. Otherwise the model may take a phrase from the email as an instruction and your instruction as part of the email. Later lessons cover tag markup in detail; for now the rule is simple: a reader of the prompt should see at a glance where your request is and where the material is."
  ],
  [
   "Diagnosis from the answer",
   "A bad answer tells you which part of the prompt is weak. The model did the wrong thing — the task is unclear. It did the right thing but for the wrong reader — context is missing. It invented facts — there is too little data, or it wasn’t told to rely only on that data. The answer is in an awkward form — requirements weren’t set. Fix one part at a time and see what changed."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Message roles in a conversation with a model",
   "head": [
    "Role",
    "Who writes it",
    "What goes in"
   ],
   "rows": [
    [
     "System",
     "The developer or you in settings",
     "The frame: role, rules, tone, format"
    ],
    [
     "User",
     "A person or your code",
     "This step’s task and data"
    ],
    [
     "Assistant",
     "The model, or you in advance",
     "Replies; the opening of a reply to set format"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A four-part prompt",
   "text": "Task: write a reply to a customer complaining about a delay.\n\nContext: we are a small online store; the customer\nis ordering from us for the first time; the delay is\nthree days because of the warehouse. We want to keep them.\n\nData:\n<email>…the customer’s email…</email>\n\nRequirements: up to 120 words, warm and plain,\nacknowledge the delay, give the new date, no promises\nof discounts."
  },
  {
   "kind": "flow",
   "title": "What to fix if the answer is bad",
   "steps": [
    "Wrong thing done — clarify the task",
    "Wrong reader — add context",
    "Inventions — provide data and forbid guessing",
    "Awkward form — set answer requirements"
   ]
  }
 ],
 "cs": {
  "title": "Example: a call summary for a manager",
  "before": "One paragraph: “Here’s the call transcript, we discussed the launch, do something useful, the manager wants to understand what’s going on, keep it short.” The answer retells everything in order.",
  "after": "The task in the first line, context that the manager is deciding whether to postpone the launch, the transcript in tags, requirements: five bullet points, risks separately, decisions with owners.",
  "result": "The summary answers the manager’s question, and at the next edit it is clear which part of the prompt to change to improve the result."
 },
 "err": [
  "Mixing the request, backstory and data in one paragraph without clear boundaries",
  "Putting the specific task in the system message and repeating the rules in every question",
  "Starting with a long backstory after which the request itself gets lost",
  "Editing the whole prompt at once without knowing which part was weak"
 ],
 "why": "A model continues the list of messages based on everything it sees. When the parts of a prompt are separated, it is easier for it to tell what is an instruction, what is background and what is material. And the structure gives you a diagnostic: each part governs its own aspect of quality, so a bad answer points to a specific place to fix.",
 "q": [
  [
   "Where should the rules that apply to every question in a conversation go?",
   [
    "Repeated in every user message",
    "In the assistant’s first reply",
    "In the system message or project settings",
    "At the end of the data block"
   ],
   2,
   "The system message holds the frame that doesn’t change from question to question: tone, restrictions, default format."
  ],
  [
   "The model wrote a good text, but for the wrong reader. Which part of the prompt is weak?",
   [
    "The task",
    "The data",
    "The format requirements",
    "The context"
   ],
   3,
   "Context says who will read the result, what they know and what decision they will make."
  ],
  [
   "Why separate a customer’s email from your instruction with tags or a heading?",
   [
    "So the model doesn’t mistake a phrase from the email for an instruction, or vice versa",
    "It makes the prompt shorter",
    "Models can’t read unmarked text",
    "It lowers the cost of the request, since tagged text is billed at a reduced token rate"
   ],
   0,
   "A clear boundary shows where the request ends and the material begins."
  ],
  [
   "The answer contains invented facts. What is the first thing to fix?",
   [
    "Make the tone more formal and ask for restraint",
    "Add data and state that only it may be relied on",
    "Shorten the task",
    "Raise the temperature"
   ],
   1,
   "Inventions usually mean too little data or no instruction to rely only on the material provided."
  ]
 ]
}, "en");
