/* English lesson script and theory: ai-agents-1-2 (translation of data/scripts/ai-agents/1-2.js; q — check questions). */
Content.script("ai-agents-1-2", {
 "lead": "An agent is the most flexible and the most expensive way to apply a model. It is slower, uses more calls and behaves less predictably than an ordinary workflow. Good architecture starts with the simplest solution that works and adds autonomy only where it can’t be avoided. In this lesson we look at how to choose between a script, a single model call, a workflow and an agent.",
 "hook": "A team built an agent that receives website leads, determines their type, writes them to the CRM and notifies a manager. Sometimes it forgets to notify, sometimes it creates a record twice, and every run takes tens of seconds. Analysis showed that the order of steps is the same for every lead. The model is needed for only one thing — determining the lead type. Everything else would be more reliable as an ordinary workflow.",
 "learn": [
  "Choose the level of autonomy for a task: script, model call, workflow with a model or agent",
  "Test a task with questions about path predictability, cost of error and checkability",
  "Rework an over-engineered agent into a workflow where the model handles only the informal steps"
 ],
 "s": [
  [
   "A ladder of solutions",
   "Before building an agent, climb the ladder from the bottom. The first rung is ordinary code or a rule with no model. The second is a single model call with a good prompt. The third is an automation workflow where the model performs one or more steps in a predefined order. The fourth is an agent that chooses its own steps. Stop at the first rung that solves the task with the required quality."
  ],
  [
   "If the path is known, you need a workflow",
   "The main criterion: can you draw the task’s path in advance? If the steps are the same for every input, or differ by clear rules, it is a workflow. Receive an email, extract fields, check, record, notify — the path is known. An agent is needed when the number and order of steps depend on what turns up along the way: research, debugging, finding an answer across several sources."
  ],
  [
   "The model only where meaning is needed",
   "Inside a workflow, use the model for steps that are hard to formalize: understanding the meaning of an email, classifying a request, extracting data from free text, drafting a reply. Everything that can be formalized — comparing dates, calculations, format checks, routing by a field — do with ordinary nodes or code. They don’t make random mistakes, they are fast and they cost nothing."
  ],
  [
   "Errors add up",
   "In an agent every step is a new model decision, and each can be inaccurate. An error at an early step sends the whole route off course. In a workflow the model makes one or two decisions in tightly bounded places, and the rest runs deterministically, that is, identically for identical inputs. The longer the chain of free decisions, the more checks you need and the harder debugging becomes."
  ],
  [
   "Cost, speed and debugging",
   "An agent makes several model calls per task, and each call contains an ever-growing history. That is slower and more expensive than one call or a workflow. It is also harder to debug: with the same input data the route may differ. If a task needs an answer in seconds, runs on a large flow or must give the same result when repeated, that is a strong argument against an agent."
  ],
  [
   "When an agent is justified",
   "An agent pays off when the path is unknown in advance, the task is valuable enough to pay for several calls and the result can be checked — by tests, by comparison with a source, by a person’s confirmation. Good examples: investigating an unusual incident from logs, gathering information from several systems for a free-form question, preparing an analytical brief. Bad examples: a templated mailing, moving data between systems."
  ],
  [
   "A hybrid is a common answer",
   "In practice the best architecture is often mixed. A rigid workflow receives the request, validates the data and routes it. For one complex branch, such as non-standard requests, an agent with a narrow set of tools is called. Its result goes back to the workflow, which checks it and performs the action. Autonomy stays where it adds value, and predictability everywhere it matters."
  ]
 ],
 "sx": [
  [
   "Start with a manual run",
   "Before automating, solve the task several times by hand in a chat with a model and write down the steps you took. If the steps are the same each time, you have a workflow plan. If you went a different way each time and decided as you went, it is a candidate for an agent. This simple technique saves days of design."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Choosing the level of autonomy",
   "head": [
    "Situation",
    "Solution"
   ],
   "rows": [
    [
     "The rule can be fully formalized",
     "Code or a node with no model"
    ],
    [
     "Text meaning needed, one step",
     "A single model call"
    ],
    [
     "Known path with informal steps",
     "A workflow with a model inside"
    ],
    [
     "The path depends on what we find",
     "An agent with limits and a log"
    ],
    [
     "Costly, irreversible errors",
     "Any solution plus human confirmation"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "Four questions before building an agent",
   "steps": [
    "Can the task’s path be drawn in advance?",
    "Which steps require understanding meaning?",
    "What does an error cost, and can it be undone?",
    "How can the result be checked without a person?"
   ]
  },
  {
   "kind": "split",
   "title": "Lead intake: agent or workflow",
   "bad": "An agent with CRM, email and messenger tools decides what to do with each lead. Sometimes it skips the notification, sometimes it duplicates the record.",
   "good": "Workflow: webhook → the model determines the lead type and extracts fields as JSON → schema check → write to CRM → notify.\nThe model makes one decision; everything else runs identically every time.",
   "note": "The model needs freedom only where meaning is needed. The rest is deterministic steps."
  }
 ],
 "cs": {
  "title": "Example: a reporting agent that became a workflow",
  "before": "Every week an agent collected metrics from three systems, built a table and wrote a commentary. The order of steps sometimes changed, and the report sometimes arrived missing one of the systems.",
  "after": "Metric collection and the table moved to a scheduled workflow with ordinary nodes. The model is called once at the end: it receives the finished table and writes a commentary to a set structure.",
  "result": "The report began arriving complete and in one format, and when something fails it is clear which node failed. The model does only the part that needs interpretation."
 },
 "err": [
  "Building an agent for a process whose path is known and the same for every input",
  "Trusting the model with calculations, comparisons and routing that ordinary code can do",
  "Judging an agent only by successful demos without running it on a flow of real data",
  "Not considering a hybrid: either the agent does everything or it is all manual"
 ],
 "why": "A system’s reliability is determined by its least predictable link. Every free model decision adds variability; a deterministic step adds none. By limiting the model to places that need interpretation, you get its strengths without paying for its weaknesses — random errors, delays and the cost of unnecessary calls.",
 "q": [
  [
   "What is the main criterion for choosing a workflow over an agent?",
   [
    "The workflow has less code and a simpler interface",
    "The model is too large to work freely",
    "You can draw the task’s path in advance",
    "The task involves a lot of incoming natural-language text"
   ],
   2,
   "If the steps are the same or follow clear rules, a workflow is more reliable and cheaper."
  ],
  [
   "Which step inside a workflow should be given to the model?",
   [
    "Comparing two dates in the request",
    "Routing by a field value",
    "Checking that the output is valid JSON with all the fields",
    "Understanding the meaning of a customer’s email"
   ],
   3,
   "Use the model where meaning is needed; formalizable steps are better as code."
  ],
  [
   "Why do long chains of free model decisions need more checks?",
   [
    "Each decision may be inaccurate, and an early error derails the rest",
    "Models get tired and slow down towards the end of a chain",
    "The model runs long chains more slowly, and checks make up for it",
    "Checks speed the agent up and save tokens at every step of a long chain"
   ],
   0,
   "Errors add up: each free step adds variability."
  ],
  [
   "Which task is a good fit for an agent?",
   [
    "Sending customers emails from a ready template",
    "Investigating an unusual incident from logs",
    "Moving data between two systems",
    "Calculating the grand total from a ready table"
   ],
   1,
   "Agents pay off when the path is unknown and the result can be checked."
  ]
 ]
}, "en");
