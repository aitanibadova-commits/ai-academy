/* English lesson continuation (+5 min): ai-agents-6-3 (translation of data/ext/ai-agents/6-3.js). */
Content.ext("ai-agents-6-3", {
 "s": [
  [
   "Incoming tasks change",
   "An agent can deteriorate not because something broke but because the task flow changed. A new product appeared that the agent knows nothing about. A seasonal wave of unusual requests arrived. Customers began writing in another language. Watch the distribution of task types: if the router increasingly files requests under “other,” or the share of requests unlike earlier ones grows, it’s a signal to update the knowledge base, instructions and task set."
  ],
  [
   "Canary tasks",
   "Some breakages show only when a rare task arrives. To avoid waiting for it, at a set interval run a few canary tasks with a known correct answer through the production agent. The tools work with test records, not customer data. If a canary task suddenly fails, a tool broke, the provider changed the model or someone changed the prompt."
  ],
  [
   "Feedback to the trace",
   "A user rating, a complaint or an employee’s edit is useful only if it can be linked to a specific trace. Pass the task ID to every place feedback appears: the rating form, the ticketing system, the draft an employee edits. Then for every complaint you can open the agent’s exact trajectory, and draft edits are easy to compare with what the agent proposed."
  ],
  [
   "Priorities and fairness",
   "One shared queue for everything quickly becomes a problem. Overnight labeling of an archive of several thousand documents gets in front of a customer’s urgent question, and the customer waits. Split queues by urgency: interactive tasks separately, background ones separately, each with its own concurrency limits. If several departments or customers use the agent, distribute capacity among them so one party’s large batch doesn’t occupy all the workers."
  ],
  [
   "Limits aren’t only at the provider",
   "Under load, it’s often not the model’s limits that give out first but your own systems. Agents query the CRM simultaneously, and its response time grows or its limits kick in. Account for the limits of every system the tools call and set a concurrency limit at the tool level. If a system responds slower than usual, workers should slow down, not add load with retries."
  ],
  [
   "Data isolation",
   "When one agent serves several customers or departments, data from one must never reach another. The customer ID is taken from the session and passed to every tool by code, not by the model. The agent’s memory, search indexes and caches are split by customer or filtered by ID. Add leak checks to the task set: a request on behalf of one customer must not return anything from another’s data."
  ]
 ],
 "walk": {
  "title": "Walkthrough: monitoring a knowledge-base answer agent",
  "task": "An agent answers customers’ questions about services by finding answers in the company knowledge base and citing articles. It has passed shadow mode and is starting to work independently on some questions. We need to set up monitoring so silent degradation is visible before customers complain about it.",
  "steps": [
   [
    "Define the trace",
    "For every task we record the customer’s question, the type from the router, all the agent’s search queries to the knowledge base and the articles found, the answer, the links in the answer, tokens, steps, time and the agent version. We mask customers’ personal data in the question where it isn’t needed for analysis. We pass the task ID to the answer-rating form and the ticketing system."
   ],
   [
    "Check every answer",
    "Automatic checks on every task: the answer contains at least one link, all links lead to existing articles, the search returned a non-empty result. Separately we count answers where the agent said it found no information. On a random sample, a judge checks whether the answer is supported by the cited articles, using the same criteria as the evaluation set."
   ],
   [
    "Build dashboards",
    "For the process owner: the share of questions the agent answered itself, the share of handoffs to people, customer ratings, repeat requests on the same topic. For the engineer: search errors, the share of empty results, steps and tokens per task, response time. Both dashboards can open traces for a chosen period and task type in one click."
   ],
   [
    "Set up alerts",
    "For the first weeks we observe the normal picture, then set thresholds. An alert fires on a growing share of empty search results, more answers without links, a jump in handoffs to people and a rising cost per task. Every few hours canary questions with known answers run. The alert goes to the owner with a link to the relevant traces."
   ],
   [
    "Establish a review rhythm",
    "Once a week the agent’s owner reads a sample of traces: a few low-rated questions, a few handoffs and a few random successes. Separately they look at questions the agent found no answer to: often these are gaps in the knowledge base itself, and they are passed to the article authors. Agent errors found become tasks in the evaluation set."
   ]
  ]
 },
 "faq": [
  [
   "How many traces should be read by hand?",
   "As many as the owner can read carefully, usually a few dozen a week. The choice matters more than the number: the worst-rated, escalations, the most expensive and a few random successes. Random ones are needed to see errors nobody flagged. If reading consistently yields nothing, the sample can be reduced."
  ],
  [
   "Do I need a separate tracing service?",
   "For one small agent, writing traces to your own database and simple reports may be enough. When there are several agents with nested steps, a ready-made observability tool for LLM applications or a general monitoring system with OpenTelemetry support is more convenient. When choosing an external service, first check whether your rules allow sending trace data to it."
  ],
  [
   "Do I need complex infrastructure to scale an agent?",
   "Not necessarily. The key elements — a queue, state storage, idempotency keys, versions and monitoring — can be built with standard tools the team already has: a database, a message broker, version control. A complex platform is needed when there really are many agents, and it is best chosen once you understand your actual bottlenecks."
  ],
  [
   "Can n8n handle high volume?",
   "n8n has a queue mode with multiple workers that lets you distribute scenario runs. But scale isn’t limited only by n8n: the limits of the model provider and external systems don’t go away. If the agent inside a scenario becomes complex and heavy, it is often moved into a separate service, with n8n kept for integrations and routing."
  ]
 ]
}, "en");
