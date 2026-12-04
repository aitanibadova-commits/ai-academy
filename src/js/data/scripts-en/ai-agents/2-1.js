/* English lesson script and theory: ai-agents-2-1 (translation of data/scripts/ai-agents/2-1.js; q — check questions). */
Content.script("ai-agents-2-1", {
 "lead": "Most useful agentic systems are built from a few simple patterns. The two most basic are the chain, where the result of one model call becomes the input of the next, and routing, where a first call decides which path the task will take. In this lesson we look at when each pattern fits and how to make the joins between steps reliable.",
 "hook": "Your support assistant answers everything with one prompt: delivery questions, complaints, return requests, technical problems. The prompt is already three pages long, and every edit for one type of question spoils the answers to another. That is a sign it is time to split rather than keep adding.",
 "learn": [
  "Build a chain of model calls with result checks between steps",
  "Design a router that sends a task to a specialized handler",
  "Choose between a chain, routing and a single prompt for a specific task"
 ],
 "s": [
  [
   "A chain: step by step",
   "A chain is a sequence of calls where each does one part of the work. For example, the first picks the key points out of an article, the second writes a post from them, the third checks the post against the brand’s tone. Each prompt is short and focused, so the model does its part better than everything at once. The price is more calls and latency, so a chain is justified when quality matters more than speed."
  ],
  [
   "Gates between steps",
   "A chain’s strength is that you can put a check between steps. After extracting the key points — check that there are three to five and each rests on the text. If the check fails, the step is repeated or the task goes to a person rather than continuing with a poor result. Such gates can be code, a separate model call or a rule. Without them, a first-step error quietly passes through the whole chain."
  ],
  [
   "When a chain fits",
   "A chain is good when the task can be split in advance into fixed steps and each step is noticeably simpler than the whole. Typical examples: write a draft and edit it, extract data and build a document from it, translate and check the terms. If the steps differ each time and aren’t known in advance, a chain doesn’t fit, and you need an agent with planning."
  ],
  [
   "Routing: a fork",
   "Routing is a first call that classifies the incoming task and sends it down the right path. Delivery questions go to a handler with the delivery knowledge base; complaints go to a handler with compensation rules and mandatory human review. Each handler has its own short prompt and its own tools. Editing one path doesn’t break the others."
  ],
  [
   "A router is a classifier",
   "In essence, a router performs classification, and everything you know about classification applies: clear categories with definitions, an “undetermined” option, a strict answer format. One important detail is the default path. If the router isn’t sure, the task should go where an error is cheapest: to a person or to the most general handler."
  ],
  [
   "Routing by complexity",
   "Routing is used not only by topic but by complexity. Simple questions go to a fast, inexpensive model, complex ones to a strong model. This noticeably reduces cost if most requests are simple. Set complexity criteria explicitly: length, several questions in one, the need for reasoning. And check on real requests that the simple path really copes with what it is given."
  ],
  [
   "Combining patterns",
   "Patterns combine easily. The router sends a complaint to a separate branch, and inside it a chain runs: extract the gist, check the order history with code, draft a reply, send it to a person for confirmation. Start simple and add a pattern only when you see a concrete problem it solves. A complex design without a reason only makes maintenance harder."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A chain with gates between steps",
   "steps": [
    "Step 1: key points from the article",
    "Check: 3–5 points, all from the text",
    "Step 2: a post from the points",
    "Check: tone and length",
    "Publish, or to a person"
   ]
  },
  {
   "kind": "table",
   "title": "Routing support requests",
   "head": [
    "Request type",
    "Handler",
    "Notes"
   ],
   "rows": [
    [
     "Delivery",
     "Prompt + order status",
     "Answers on its own"
    ],
    [
     "Return",
     "Prompt + return rules",
     "Code checks the conditions"
    ],
    [
     "Complaint",
     "Prompt + customer history",
     "Always confirmed by a person"
    ],
    [
     "Undetermined",
     "Operator",
     "Default path"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "One prompt for everything vs. routing",
   "bad": "One three-page system prompt with rules for delivery, returns, complaints and tech issues. An edit for complaints breaks the delivery answers.",
   "good": "A router determines the request type.\nEach type has its own short prompt, data and tools.\nUncertain cases go to an operator.",
   "note": "Separate paths make each prompt simpler and every edit safe."
  }
 ],
 "cs": {
  "title": "Example: an online store’s support assistant",
  "before": "One big prompt answers every request. Delivery answers are good, return answers contradict the rules, and complaints sometimes receive promises of compensation without approval.",
  "after": "A router with four paths: delivery answers on its own, returns check conditions with code, complaints go through a chain to a person for confirmation, unclear cases go to an operator.",
  "result": "Each path is tuned separately, promises of compensation no longer go out without a person, and delivery answers don’t suffer from edits made for complaints."
 },
 "err": [
  "Building a chain without checks between steps, letting first-step errors through",
  "Not giving the router a default path for uncertain cases",
  "Adding patterns “for the future” when one prompt was handling the task",
  "Using a chain where steps aren’t known in advance and change from task to task"
 ],
 "why": "A model handles a narrow task better than a broad one, and chains and routing narrow the task for each call. A chain divides work over time, routing by type of input. And the joins between calls provide places to check the result and stop an error before it reaches the customer.",
 "q": [
  [
   "What is the main advantage of putting gates between chain steps?",
   [
    "The chain runs faster because all of its steps can run in parallel",
    "Fewer tokens are spent at every single step, since each model sees only its own fragment",
    "A first-step error doesn’t quietly pass through the whole chain",
    "The model sees the whole chain history at every step"
   ],
   2,
   "If a check fails, the step is repeated or the task goes to a person."
  ],
  [
   "Where should a router send a task it isn’t sure about?",
   [
    "To the most complex handler, since it can cope with anything",
    "Back to the user without an answer",
    "To a random handler, so the load is spread evenly across all of them",
    "Where an error is cheapest: a person or the most general handler"
   ],
   3,
   "A default path protects against confident misrouting."
  ],
  [
   "When does a chain NOT fit?",
   [
    "When steps aren’t known in advance and differ from task to task",
    "When a draft must be written and then edited",
    "When data must be extracted and then formatted",
    "When a finished translation must be checked against the company glossary"
   ],
   0,
   "Then you need an agent with planning rather than fixed steps."
  ],
  [
   "When is a separate routing path justified?",
   [
    "When the answer on that path differs only in tone and style",
    "When it has its own data, tools or safety rules",
    "Always: the more paths, the more accurate the answers",
    "Never: one shared path should handle every task with one prompt"
   ],
   1,
   "Paths that differ only slightly are better merged into one with a parameter."
  ]
 ]
}, "en");
