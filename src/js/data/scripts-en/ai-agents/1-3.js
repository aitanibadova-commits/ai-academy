/* English lesson script and theory: ai-agents-1-3 (translation of data/scripts/ai-agents/1-3.js; q — check questions). */
Content.script("ai-agents-1-3", {
 "lead": "Any agentic system starts not with choosing a model or a service but with a map of the work: what steps a person takes, what goes into and out of each step, where a model is needed and where ordinary code will do. In this lesson you will learn to break a work process into steps so that each can be delegated, checked and improved separately.",
 "hook": "A team decided to “build an agent that writes commercial proposals”. A month later the agent sometimes invents prices and sometimes forgets the company details, and it is unclear what to fix: everything happens inside one enormous prompt. When the process was finally written down, it turned out to contain seven different steps, and only three of them needed a model.",
 "learn": [
  "Break a work process into steps with clear inputs and outputs",
  "Decide for each step what the model does, what code does and what a person does",
  "Find the steps that are easiest to check and start automation with them"
 ],
 "s": [
  [
   "Start with a person",
   "The most reliable way to break down a task is to watch an experienced employee do it. Ask them to go through the process aloud on a real example and write down every action: what they opened, what they looked for, what they compared, what they decided. It often turns out the person has steps in their head they don’t think about: checking whether the customer has written before, or removing internal abbreviations from the email. Those are exactly the steps an agent will skip first."
  ],
  [
   "A step’s input and output",
   "Each step must clearly state what it receives and what it hands on. “Understand the customer’s request” is a poor step. “From the customer’s email, get the list of services needed, the deadlines and the budget, if stated” is a good one: the input, the output and how to check it are all clear. If you can’t describe a step’s output, the step is too vague and should be split."
  ],
  [
   "Model, code or person",
   "For each step ask: what is needed here? Understanding free text, writing, matching meanings — that is the model’s job. Calculating, looking things up in a database, checking against rules, sending — that is ordinary code’s job, done precisely and cheaply. Making decisions with consequences and approving exceptions — that is a person’s job. The more steps go to code, the more reliable and cheaper the system."
  ],
  [
   "Deterministic work goes separately",
   "A common mistake is giving the model what a rule could do. Calculating a total, inserting company details from a database, checking a phone number format — code does all of this without errors. If a prompt says “calculate” or “fill in from the table”, that is a sign the step can be taken out of the model. The model stays where understanding language is unavoidable."
  ],
  [
   "Step size",
   "A model step should be small enough to describe in one clear prompt and check by its result. If a step’s prompt grows into a list of twenty requirements about different things, the step should be split. But don’t split without need either: every extra step adds latency, cost and a place for errors when data is handed over."
  ],
  [
   "Checkpoints",
   "Between steps there are natural places for checks. After extracting data — are all required fields filled? After a calculation — does the total match the rules? Before sending — are there invented prices in the text? Checks can be automatic, done by a model or done by a person. Mark them on the process map from the start: you decide in advance where an error will be caught, rather than hearing about it from a customer."
  ],
  [
   "Where to start automating",
   "Don’t automate the whole process at once. Choose a step that takes a lot of time, repeats often and is easy to check. For example, extracting data from requests: the result is visible immediately, and errors are found by comparison. When that step works reliably, move on to the next. This path delivers value within a week and shows where complexity is really needed."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Steps of the “commercial proposal” process",
   "head": [
    "Step",
    "Who does it",
    "Check"
   ],
   "rows": [
    [
     "Extract needs from the email",
     "Model",
     "All fields filled or flagged"
    ],
    [
     "Find services and prices in the catalog",
     "Code",
     "Matches the catalog"
    ],
    [
     "Calculate the total and discount",
     "Code",
     "Discount rules"
    ],
    [
     "Write the proposal text",
     "Model",
     "No prices outside the table"
    ],
    [
     "Approve a non-standard discount",
     "Person",
     "Decision recorded"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "How to break a process into steps",
   "steps": [
    "Record how an experienced employee works",
    "Describe each step’s input and output",
    "Assign: model, code or person",
    "Place checkpoints",
    "Automate the most checkable step"
   ]
  },
  {
   "kind": "split",
   "title": "One big prompt vs. a step map",
   "bad": "Read the customer’s email, pick services, calculate the discounted price, write a proposal and send it.",
   "good": "1. Model: needs from the email as JSON.\n2. Code: services and prices from the catalog.\n3. Code: total by the discount rules.\n4. Model: text from the finished figures.\n5. Person: approves exceptions before sending.",
   "note": "Each step can be checked and improved separately, and the figures don’t depend on the model’s memory."
  }
 ],
 "cs": {
  "title": "Example: preparing commercial proposals",
  "before": "One prompt does everything: reads the email, recalls prices, calculates the discount and writes the text. Errors in prices and company details can’t be traced, and edits break neighboring parts.",
  "after": "The process is broken into five steps: the model extracts needs and writes the text, code finds prices and calculates the total, a person approves exceptions.",
  "result": "Prices always match the catalog, every error belongs to a specific step, and automation could be rolled out gradually, starting with data extraction."
 },
 "err": [
  "Designing an agent around the model rather than the real process and its steps",
  "Giving the model calculations and data insertion that code does without errors",
  "Describing steps without a clear input and output, so they can’t be checked",
  "Automating the whole process at once instead of one checkable step"
 ],
 "why": "Errors in agentic systems most often arise at the joins and where the model does work that isn’t its own. A step map with inputs and outputs makes every join visible, and dividing work between model, code and person leaves the model only what genuinely needs its understanding of language. Checks between steps catch errors before they accumulate.",
 "q": [
  [
   "What is the most reliable way to find all the steps of a process?",
   [
    "Ask the model to list the typical steps for this kind of work",
    "Copy a ready-made process map from a similar company and adapt its names",
    "Start building and see what breaks",
    "Watch an experienced employee do it aloud on a real example"
   ],
   3,
   "People have steps in their heads they don’t mention — and those are the ones an agent skips."
  ],
  [
   "Which step should be given to code rather than the model?",
   [
    "Calculating a total with discount rules",
    "Understanding a customer’s free-text email",
    "Writing a proposal text",
    "Summarise a meeting from its transcript"
   ],
   0,
   "Calculations and lookups are done precisely and cheaply by code."
  ],
  [
   "What is a sign that a step is too vague?",
   [
    "It uses a fast and inexpensive model",
    "You can’t describe its output in one clear sentence",
    "It runs in parallel with other steps",
    "It is followed by a mandatory human checkpoint step"
   ],
   1,
   "A good step has a clear input and output that can be checked."
  ],
  [
   "Which step should you automate first?",
   [
    "The rarest and most complex one, where errors cost the most",
    "All steps at once, so the work isn’t done twice",
    "A frequent, time-consuming step that is easy to check",
    "The step that needs human approval"
   ],
   2,
   "A checkable step delivers value quickly and shows where complexity is really needed."
  ]
 ]
}, "en");
