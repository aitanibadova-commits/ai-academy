/* English lesson script and theory: ai-agents-6-2 (translation of data/scripts/ai-agents/6-2.js; q — check questions). */
Content.script("ai-agents-6-2", {
 "lead": "In the final module we put everything together: from choosing a process to a working agent you can trust with part of the real work. This lesson is about design. How to describe a process, find a place for an agent in it, split the work between a rigid scenario and the model, and define tools, permissions, confirmation points and success criteria before the first line of the prompt is written.",
 "hook": "A manager asks to “make an agent that will process partner requests.” Two weeks later there is an impressive demo, but it isn’t put into production: it’s unclear what the agent does with incomplete requests, who is responsible for errors, how to check that it’s no worse than an employee. The problem isn’t the model — the project started with the prompt, not the process.",
 "learn": [
  "Describe a process step by step and find the steps that need the model’s judgment",
  "Write an agent spec: goal, inputs, tools, permissions, confirmations, metrics",
  "Plan a launch through shadow mode and gradual expansion of authority"
 ],
 "s": [
  [
   "Start with the process",
   "Describe the process as it is now: what comes in, what steps a person takes, which systems they open, what decisions they make, what comes out. Sit next to an employee or walk through a dozen real cases from start to finish. Mark the exceptions: incomplete data, non-standard requests, disputes. It is the exceptions, not the main flow, that determine whether the agent can work without constant supervision."
  ],
  [
   "Where the model is needed",
   "Go through the steps and for each one ask: does this need a rule or judgment? Receiving an email, finding the client in the CRM, creating a task — these are rules, and they are more reliable as an ordinary scenario in n8n or Make. Understanding what the partner wants from free text, matching it against contract terms, drafting a reply — this needs the model. Usually the agent takes a few steps in the middle of the process, not the whole process."
  ],
  [
   "Scenario plus agent",
   "A working architecture often looks like this. The trigger and data retrieval live in an automation scenario. Then the agent is called with a limited set of tools and a clear task. Its result comes as a structure that the scenario checks and routes into branches: execute, send for confirmation, hand to a person. Deterministic parts stay deterministic, and the agent is responsible only for what genuinely requires understanding."
  ],
  [
   "The agent spec",
   "Before the first prompt, write a one-page spec. The agent’s goal in one sentence. Inputs and outputs with their format. Tools and the permissions for each. What the agent does itself, what with confirmation, what it always hands to a person. The step and time budget. Success metrics. This document becomes the basis for the system prompt, tool descriptions, the evaluation task set and the conversation with the business about risks."
  ],
  [
   "Success criteria up front",
   "Agree with the process owner on how you’ll know the agent works. Good metrics are tied to the process: the share of requests handled without edits, time from request to reply, number of escalations, errors found during review. Assemble a task set with correct outcomes from past cases, as in the evaluation lesson. Then the launch decision is made on results on that set, not on the impression from a demo."
  ],
  [
   "The handoff path",
   "An agent must always have a “not sure — handing to a person” exit, and it must be convenient. The handoff includes a short summary: what came in, what the agent found out, what raises doubts. The person doesn’t start from scratch. It’s important that the agent doesn’t treat a handoff as failure: in the system prompt, describe explicitly when a handoff is the right action, and check it in the task set."
  ],
  [
   "Launching in stages",
   "Don’t switch the agent to full capacity right away. Stage one is shadow mode: the agent processes real requests, but its results are only compared with people’s work. Stage two is drafts: the agent prepares, a person reviews and sends. Stage three is independent work on simple cases, with the rest requiring confirmation. Move to each next stage based on metrics, not the calendar."
  ]
 ],
 "sx": [
  [
   "The agent’s owner",
   "An agent in production needs an owner — a person responsible for its behavior who reviews escalations and decides when to change the prompt or expand permissions. Without an owner the agent gradually goes stale: rules, directories and products change, while the instructions stay the same."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "An agent inside a process",
   "steps": [
    "A trigger in n8n: a new request",
    "The scenario gathers data from the CRM and the contract",
    "The agent analyzes the request and proposes a decision in JSON",
    "The scenario checks and routes: execute, confirm, to a person",
    "A log and metrics for every request"
   ]
  },
  {
   "kind": "code",
   "title": "A one-page agent spec",
   "text": "Goal: analyze a partner request and prepare a decision under the contract terms.\nInput: request text, partner record, contract terms.\nOutput: JSON {type, decision, rationale, confidence, questions}.\nTools: find_partner (read), get_contract_terms (read),\n  create_draft_reply (draft), escalate (hand to a person).\nOn its own: reply drafts and standard requests.\nWith confirmation: discounts and deadline changes.\nAlways to a person: disputes, claims, anything outside the contract.\nBudget: up to 10 steps per request.\nMetrics: share without edits, reply time, escalations."
  },
  {
   "kind": "table",
   "title": "Launch stages",
   "head": [
    "Stage",
    "What the agent does",
    "Moving on"
   ],
   "rows": [
    [
     "Shadow mode",
     "Decides, but nobody sees the result",
     "Matches people on standard cases"
    ],
    [
     "Drafts",
     "Prepares, a person sends",
     "Few edits on standard requests"
    ],
    [
     "Partial autonomy",
     "Standard ones itself, the rest with confirmation",
     "Stable metrics and error review"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: partner requests to change terms",
  "before": "A manager read each request by hand, looked up the contract, checked the terms and wrote a reply. The first attempt at automation was one agent for everything, with no spec and no metrics.",
  "after": "The process was described step by step, intake and routing stayed in n8n, and the agent was given request analysis and the reply draft. It was launched in shadow mode with a task set from past requests.",
  "result": "The decision to move to drafts was made based on shadow-mode results, and requests outside the contract go to the manager with a ready summary from the very start."
 },
 "err": [
  "Starting with a prompt and a demo without describing the process and its exceptions",
  "Giving the agent deterministic steps that are more reliable as a scenario",
  "Not agreeing on success metrics with the process owner before launch",
  "Switching the agent straight to full autonomy without shadow mode and drafts"
 ],
 "why": "An agent brings value when it is responsible only for steps that require understanding text and judgment, while a reliable scenario does everything else. A spec and metrics agreed in advance turn the launch from arguments about impressions into a decision based on measurable results, and launch stages cap the cost of mistakes while the agent’s reliability is not yet proven.",
 "q": [
  [
   "What should an agent project start with?",
   [
    "A detailed system prompt for the future agent",
    "Choosing the biggest model",
    "An impressive demo for management to secure a budget and a team",
    "A step-by-step description of the process and its exceptions"
   ],
   3,
   "It is the exceptions, not the main flow, that decide whether the agent can work unsupervised."
  ],
  [
   "Which step is better left to an automation scenario than an agent?",
   [
    "Finding the client in the CRM by ID",
    "Understanding what a partner wants from free text",
    "Matching a request against contract terms",
    "Draft a reply to the partner"
   ],
   0,
   "Rules are more reliable as an ordinary scenario; the model handles judgment."
  ],
  [
   "What is shadow mode?",
   [
    "The agent works only at night, when system load is at its lowest",
    "The agent processes real requests, but its results are only compared with people’s work",
    "The agent runs without logs so as not to influence people",
    "The agent sends replies to customers itself, but people can recall them later"
   ],
   1,
   "Move to the next stage based on metrics, not the calendar."
  ],
  [
   "Why agree on success metrics before launch?",
   [
    "Model providers require it when an agent is connected to production",
    "So the prompt and model can be tuned to the metrics in advance",
    "So the launch decision rests on results on a task set, not on demo impressions",
    "Metrics are only needed for management reports and don’t affect the launch decision"
   ],
   2,
   "Good metrics are tied to the process: edits, reply time, escalations."
  ]
 ]
}, "en");
