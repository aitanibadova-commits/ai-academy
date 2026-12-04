/* English lesson script and theory: ai-business-1-2 (translation of data/scripts/ai-business/1-2.js; q — check questions). */
Content.script("ai-business-1-2", {
 "lead": "The first question in bringing AI into a business isn’t “which model to choose” but “in which process will it pay off.” In this lesson we’ll walk through a company’s operational processes, find the steps where a language model genuinely saves time or improves quality, and filter out those where it would create more checking than benefit.",
 "hook": "A manager asks to “implement AI,” and the team starts with the most visible thing: a chatbot on the website. A month later it turns out the bot answers inaccurately and customers are annoyed. Meanwhile the real routine — hundreds of incoming requests that managers manually move from email into the CRM — remains untouched.",
 "learn": [
  "Break a process into steps and mark which of them suit AI",
  "Rate candidate steps by volume, repeatability, cost of error and verifiability",
  "Assemble a shortlist of pilots and choose the first one to start with"
 ],
 "s": [
  [
   "Look at steps, not departments",
   "The phrase “let’s bring AI into sales” is too big to work with. The effect appears at the level of a specific step: read an incoming request, pull the details out of it, determine the request type, draft a reply. So start with a process map. Take one process from trigger to result and write each step on one line: who does it, what comes in, what goes out. Even on such a map you can see where people shuffle text from one place to another."
  ],
  [
   "Five types of tasks for a model",
   "Language models like Claude and ChatGPT are strong at working with text, and almost all successful business applications come down to five actions. Classify: determine a request type or priority. Extract: pull fields for a system out of an email or document. Summarize: condense a thread or a call. Transform: translate, reformat, fit to a template. Draft: an email, a reply, a description. If a step doesn’t reduce to any of these actions, AI is most likely not the main tool there."
  ],
  [
   "Where the model is weak",
   "A model doesn’t replace an accounting system or a calculator. Precise calculations over large tables, reconciling balances, checking whether a specific contract exists — these are jobs for a database, a formula or a script. The model can help write such a formula, but it shouldn’t itself be the source of a number. The second weak spot is decisions with legal or financial consequences without human review: the model phrases what it gets wrong just as smoothly."
  ],
  [
   "Four selection criteria",
   "Rate each candidate step by four questions. Volume: how often it repeats — once a quarter or dozens of times a day. Repeatability: whether cases resemble each other or each one is unique. Cost of error: what happens if the result is wrong — a minor fix or a lost customer. Verifiability: whether you can quickly tell the answer is right. The best candidates are frequent, uniform, with a low cost of error and quick verification."
  ],
  [
   "Checking must be cheaper than doing",
   "The key question: how much does it cost to check the result compared with doing the work from scratch. Reading a draft reply to a customer and fixing two words is quick. Checking a summary of a long contract takes almost as long as reading the contract itself. If checking takes as much time as the work, automation saves little. Instead, it adds the risk that over time people will start skipping the check."
  ],
  [
   "Interviewing the person who does the work",
   "The best source for a process map is the person who does the work every day. The model helps conduct the interview and organize the answers. Ask it: “You’re a business analyst. Ask me one question at a time about the process of handling incoming requests until you understand all the steps, inputs, outputs and exceptions. Then build a table of steps.” Exceptions are especially important: they’re exactly what later breaks automation."
  ],
  [
   "A shortlist of pilots",
   "After rating you’ll have a table of a dozen steps. Choose two or three candidates and write a one-sentence hypothesis for each: what AI does, what stays with the person, and by what sign we’ll know things got better. Take as your first not the most impressive pilot but the clearest one: a frequent task, uniform input, easy checking. You can debug it in a chat with the model and then move it to n8n once the process settles."
  ]
 ],
 "sx": [
  [
   "Assistant or pipeline",
   "There are two modes of adoption. In assistant mode, an employee opens Claude or ChatGPT, pastes the data and edits the result: it launches quickly and suits irregular tasks. In pipeline mode, the step is built into the process: n8n picks up the email, calls the model through the API and puts the result into the CRM. A pipeline makes sense when the step is frequent and the input format is stable. The usual path is assistant first, to debug the prompt, then pipeline."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From process to first pilot",
   "steps": [
    "Process map: steps, inputs, outputs",
    "Task type: classification, extraction, summary…",
    "Rating: volume, repeatability, risk, checking",
    "A shortlist of 2–3 candidates",
    "First pilot with a hypothesis and success criterion"
   ]
  },
  {
   "kind": "table",
   "title": "Rating candidate steps",
   "head": [
    "Step",
    "Volume",
    "Cost of error",
    "Checking"
   ],
   "rows": [
    [
     "Sorting incoming requests",
     "High",
     "Low",
     "Quick"
    ],
    [
     "Call summary for the CRM",
     "High",
     "Medium",
     "Quick"
    ],
    [
     "Reply to a standard question",
     "High",
     "Medium",
     "Quick"
    ],
    [
     "Analyzing a supply contract",
     "Low",
     "High",
     "Slow"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for a process interview",
   "text": "You are a business analyst. We are describing a process: <name>.\nAsk me one question at a time until you find out:\n— where the process starts and where it ends;\n— who performs each step;\n— what goes into and out of each step;\n— what exceptions occur.\nThen build a table: step | performer | input | output |\ntask type (classification, extraction, summary,\ntransformation, draft, other)."
  }
 ],
 "cs": {
  "title": "Example: an order processing department",
  "before": "The team wanted to “add AI” and was discussing a customer bot. Meanwhile managers manually read every request from email and moved the details, line items and deadlines into the accounting system.",
  "after": "They drew a process map and rated the steps by the four criteria. For the first pilot they chose extracting fields from a request into a table with manager review, and postponed the bot.",
  "result": "The pilot launched quickly: the input is uniform, and an error is visible right away when compared with the email. Managers stopped retyping data and now check ready-made fields."
 },
 "err": [
  "Starting with the most visible project rather than the most frequent and verifiable step",
  "Setting a goal at department level — “AI in sales” — without a specific process step",
  "Assigning the model precise calculations and reconciliations that an accounting system does more reliably",
  "Ignoring exceptions in the process: they’re exactly what breaks automation after launch"
 ],
 "why": "The effect of AI is the difference between the cost of doing the work by hand and the cost of the model’s work plus checking. It’s greatest where the task is frequent, uniform and text-based, and checking is quick. Breaking the process into steps and rating them by four criteria makes this difference visible before you’ve spent time on implementation.",
 "q": [
  [
   "Where does finding a place for AI in a business start?",
   [
    "With a map of a specific process broken into steps",
    "With choosing the most powerful model on the market and testing it",
    "With a website chatbot, where AI is most visible",
    "With buying licenses for the whole company and general training"
   ],
   0,
   "The effect appears at the level of a specific step, not a department or a tool."
  ],
  [
   "Which step is the best candidate for a first pilot?",
   [
    "Analyzing rare supply contracts with non-standard terms, penalties and exceptions",
    "Extracting fields from frequent, uniform incoming requests with quick checking",
    "Calculating stock levels from delivery notes",
    "The final choice of supplier in a tender"
   ],
   1,
   "The best candidates are frequent, uniform, with a low cost of error and quick verification."
  ],
  [
   "Why shouldn’t a model be the source of precise figures?",
   [
    "Models can’t read numbers and mix up digits whatever the length of the answer is",
    "Providers don’t contractually guarantee numeric accuracy",
    "Calculations and reconciliations are done more reliably by a database, formula or script",
    "Models round all numbers to whole values"
   ],
   2,
   "The model can help write a formula, but it phrases its own errors just as smoothly."
  ],
  [
   "When does automating a step save little?",
   [
    "When the step is frequent and repeated many times a day",
    "When the input data is uniform",
    "When the cost of an error at this step is low",
    "When checking the result takes as long as doing the work"
   ],
   3,
   "If checking is as expensive as the work, the benefit is small and the risk of skipped checks grows."
  ]
 ]
}, "en");
