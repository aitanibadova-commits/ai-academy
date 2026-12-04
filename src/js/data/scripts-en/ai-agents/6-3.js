/* English lesson script and theory: ai-agents-6-3 (translation of data/scripts/ai-agents/6-3.js; q — check questions). */
Content.script("ai-agents-6-3", {
 "lead": "An agent in production isn’t a finished product but a system that needs watching. First you’ll learn to see what it does: task traces, quality metrics and alerts. Then how to withstand growing load: queues, retries without duplicates, routing by complexity and careful rollout of new versions.",
 "hook": "An agent did great in a pilot in one department. When it was connected to the whole company, answers became slow, some tasks ran twice, and the outage was discovered from unhappy employees rather than alerts. Scale exposed everything that wasn’t visible on a small flow.",
 "learn": [
  "Set up task traces and quality metrics that show the agent’s health",
  "Design alerts and a regular review of the agent’s work",
  "Prepare an agent for growing load: queues, idempotency and version rollout"
 ],
 "s": [
  [
   "A task trace",
   "The foundation of monitoring is the trace: a full record of one agent task from input to result. It includes every model call with the prompt, response, token count and time, every tool call with arguments, result and error, and the final decision. All records are linked by a shared task ID. With a trace, analyzing any complaint takes minutes: you see what the agent knew, what it decided and why."
  ],
  [
   "Technical metrics",
   "The first group of metrics is technical. The share of API and tool errors, rate-limit errors, task duration, tokens and steps per task. Look not only at averages but at the tails: the longest and most expensive tasks. A sharp rise in steps often means a loop or a broken tool that the agent keeps trying to call over and over."
  ],
  [
   "Quality metrics",
   "Another group is the quality of the answers themselves. Some can be checked automatically on every task: is the JSON valid, are all required fields filled in, was the mandatory tool called before answering. Some are checked on a sample: an LLM judge with the same criteria as in the task set, on a random share of real traces. Add user signals: ratings, complaints, edits a person makes to the agent’s drafts."
  ],
  [
   "Alerts",
   "Set alerts not only on errors but on changes. A jump in the escalation rate, a rise in steps per task, a growing share of empty results from some tool, a spike in token spending. Pick thresholds based on the normal picture of the first weeks of work. An alert should lead to specific traces, not just a chart — otherwise analysis starts with a search."
  ],
  [
   "A queue instead of a direct call",
   "At low volume, a scenario calls the agent immediately on an event. At high volume, events first go into a queue, and several workers take tasks from it with limited concurrency. A queue smooths peaks, keeps the total flow within provider limits and avoids losing tasks on failures. The number of workers is the main knob: it is tuned so as not to hit the limits or the throughput of your systems."
  ],
  [
   "Idempotency",
   "At scale, retries are inevitable: a webhook arrived twice, a worker crashed after the action but before marking completion, a task went for retry. If an action isn’t idempotent, the customer gets two emails and an invoice is created twice. The protection is an idempotency key: each task and each external action has a unique identifier, and before executing the system checks whether it has already been done."
  ],
  [
   "Routing by complexity",
   "At high volume it pays especially well not to send everything to one heavy agent. As a first step, a light model or simple rules determine the task’s type and complexity. Standard ones go down a short path with a cheap model and fewer tools, complex ones to a strong agent, unsuitable ones straight to a person. Evaluate each branch on its own task set."
  ],
  [
   "Versions and rollout",
   "The system prompt, tool descriptions, model and parameters are the agent’s code, and they should live in version control. Every trace records which version executed it. Roll out a new version gradually: first a task-set run, then a small share of real traffic, a comparison of metrics with the old version, then everyone. There must be a fast rollback to the previous version in one action."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A step record in a trace",
   "text": "{\n  \"trace_id\": \"task-2291\",\n  \"step\": 4,\n  \"type\": \"tool_call\",\n  \"tool\": \"find_partner\",\n  \"input\": {\"tax_id\": \"7700000000\"},\n  \"output\": {\"name\": \"...\", \"contract_id\": null},\n  \"duration_ms\": 180,\n  \"error\": null,\n  \"tokens\": {\"input\": 5120, \"output\": 96}\n}"
  },
  {
   "kind": "flow",
   "title": "An architecture for volume",
   "steps": [
    "An event with an idempotency key enters the queue",
    "Workers take tasks with a concurrency limit",
    "A router sends to the light or strong branch",
    "State and actions are written to the database",
    "A trace with the agent version goes to monitoring"
   ]
  },
  {
   "kind": "table",
   "title": "Metric groups",
   "head": [
    "Group",
    "What to watch",
    "What it catches"
   ],
   "rows": [
    [
     "Technical",
     "Errors, time, tokens and steps per task",
     "Failures, loops, rising cost"
    ],
    [
     "Process",
     "Escalations, edits, rejections",
     "Silent degradation of decisions"
    ],
    [
     "Quality",
     "Format checks, an LLM judge on a sample",
     "Wrong or incomplete answers"
    ],
    [
     "People’s signals",
     "Ratings, complaints, draft edits",
     "What the metrics missed"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a silent breakage after a CRM change",
  "before": "Only call errors were logged. When a tool started returning an empty contract field, the agent made up the terms, and the team learned about it from partners’ complaints.",
  "after": "Task traces, a check of required fields in tool results, an alert on rising empty values and escalations, and a weekly review of a sample of traces were introduced.",
  "result": "A similar breakage shows up in an alert within a day and leads to specific traces, and the tool now returns an explicit error instead of an empty field."
 },
 "err": [
  "Logging only API errors and not seeing that the agent is working worse without errors",
  "Storing call logs without a shared task ID",
  "Calling the agent directly on every event without a queue or concurrency limit",
  "Performing external actions without an idempotency key and getting duplicates"
 ],
 "why": "An agent almost never fails completely — it degrades gradually, and the signal is a change in behavior, not an error. Traces let you see the cause in a specific task, process and quality metrics notice silent changes, and regular review turns observations into new tests and fixes.",
 "q": [
  [
   "What is a task trace?",
   [
    "A full record of one task: every model and tool call with inputs, outputs and time, linked by a task ID",
    "A chart of the agent’s average response time by day and hour over the past month",
    "A time-sorted list of API errors",
    "The history of system prompt changes with the date, author and text of each version"
   ],
   0,
   "With a trace, analyzing a complaint takes minutes."
  ],
  [
   "Why put events into a queue at high volume?",
   [
    "So the model gets events in batches and understands context better",
    "To smooth peaks, stay within limits and not lose tasks on failures",
    "To skip logging: the queue itself keeps the full event history",
    "A queue lets you skip spending limits"
   ],
   1,
   "The number of workers is the main knob for throughput."
  ],
  [
   "What protects against a customer getting two emails after a retry?",
   [
    "Having the model check the email text before sending",
    "A longer timeout, so the first email goes out before the retry",
    "An idempotency key checked before each external action",
    "Disabling retries entirely for every step of the workflow"
   ],
   2,
   "The system checks whether the action has already been done."
  ],
  [
   "How should a new agent version be rolled out?",
   [
    "To all users at once, to gather feedback faster and fix the errors quickly",
    "After a month of tests on a production copy — to everyone at once",
    "Swap it in quietly without recording the version in traces, so analytics aren’t confused",
    "Gradually: task set, a small share of traffic, metric comparison, then everyone, with fast rollback"
   ],
   3,
   "Prompts, tool descriptions and parameters are the agent’s code and belong in version control."
  ]
 ]
}, "en");
