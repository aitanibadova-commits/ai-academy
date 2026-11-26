/* English lesson continuation (+5 min): ai-agents-1-1 (translation of data/ext/ai-agents/1-1.js). */
Content.ext("ai-agents-1-1", {
 "s": [
  [
   "A goal you can check",
   "An agent works as well as its goal is formulated. “Deal with the leads” isn’t a goal but a wish: it is unclear what counts as a finished result. A strong goal names the artifact and the definition of done. For example: “For each new lead in the last 24 hours, determine its type and owner, record this on the card and send the chat a list of leads missing data.” Now both the model and you can check whether the work is done, and the stop condition follows from the goal by itself."
  ],
  [
   "Three outcomes, not one",
   "Beginners expect only one outcome from an agent — a successful answer. In practice a good agent has three. The task is done, and the agent returns the result. The task is impossible, and the agent says honestly why: no access, no data, contradictory conditions. And the third outcome — a person is needed: the agent stops and asks a specific question. Spell out all three in the instructions. Otherwise the model will strive for success at any cost and fill in what it doesn’t know."
  ],
  [
   "A plan before the first action",
   "An error at the first step sends the whole route astray. Cheap insurance is to ask the agent to write a short plan before its first tool call: what data is needed, in what order to get it, how to know the task is solved. The plan needn’t be final — the agent can revise it as it observes. But the log immediately shows where it misunderstood the task, before it has changed anything in your systems."
  ],
  [
   "The log as a history of decisions",
   "An agent’s log is worth reading not as a list of calls but as a history of decisions. At each step ask three questions. What did the model know at that moment? Why did it choose this particular action? What did it see in the result and how did that change the plan? Most often the failure is found not where the agent obviously erred but a couple of steps earlier: a tool returned an ambiguous answer, and the model interpreted it its own way. That is the place to fix."
  ],
  [
   "An agent inside a frame",
   "Between a rigid workflow and a completely free agent there is a convenient middle. The workflow sets the frame: where the task comes from, which checks are mandatory, where the result goes. Inside the frame the agent chooses its steps freely, but only with a limited set of tools and within limits. This design gives flexibility where the path is unknown and keeps input and output predictable. Most working agents are built this way."
  ],
  [
   "The unexpected-input test",
   "You can tell whether you have an agent or a workflow with a model by a simple test. Give the system a task that requires a step nobody planned for. For example, a lead has no customer name but does have an order number. A workflow will follow its hard-coded path and fail or write an empty field. An agent will notice the customer is missing, find them by order number and carry on. The same test is useful for judging quality: a good agent copes with deviations, not just with typical input."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an agent for stalled support requests",
  "task": "The head of support wants an agent to find, every morning, requests that have gone unanswered for more than a day, work out the reason for the delay and suggest an action: whom to hand it to, what to ask the customer, which draft reply to send. The agent must not send anything to customers itself.",
  "steps": [
   [
    "Formulate the goal and definition of done",
    "We write a goal with an artifact: “For each request unanswered for more than a day, determine the reason for the delay and suggest one action. The result is a table: number, reason, action, draft reply if needed.” Done is clear: there is a row for every request found. We also set the other two outcomes right away: if the reason can’t be established, the agent writes “needs a person” and explains what was missing."
   ],
   [
    "Choose the tools",
    "We list what the agent needs to know: the list of stalled requests, the conversation for a request, the customer’s history, the order status. All four tools are read-only. A fifth tool writes a row to the suggestions table. Sending an email to a customer isn’t in the set at all: that decision stays with people. The fewer tools that change things, the more calmly the agent can be given freedom in choosing steps."
   ],
   [
    "Set the state and stop",
    "The state here is simple: the list of requests and a mark for which have been handled. The agent takes a request, gathers data, writes a row, moves on. The semantic stop is when every request on the list has been handled. The technical one is a step limit per request and an overall limit per run. If the limit is reached on one request, the agent marks it “needs a person” and doesn’t hold up the rest."
   ],
   [
    "Set control points",
    "We turn on a log of every step: which request, which tool, what came back. Draft replies go only into the table, and an employee sends them after reading. We add a simple code check of the result: each row has a reason and an action, and the request number exists. A row without a reason doesn’t count as done, and the agent gets a message saying so."
   ],
   [
    "Run it and read the log",
    "The first runs use yesterday’s data, and we compare the agent’s suggestions with what employees actually did. We read the log for requests where the agent went wrong: where it misread the reason, which tool result confused it. Most often the fix is clarifying a tool description or adding a rule to the instructions, such as “if the customer is waiting for a refund, check the order status first.”"
   ]
  ]
 },
 "faq": [
  [
   "Is ChatGPT or Claude in the ordinary interface already an agent?",
   "When the app decides on its own to search the web, run code or read a file and continues working based on the result, an agent loop really is running inside. But that agent is limited to the tools the app gives it and has no access to your systems. In this course we build agents whose tools are your CRM, spreadsheets and databases, and whose goals and rules you set."
  ],
  [
   "How is an agent different from classic robotic process automation?",
   "Classic automation robots replay a recorded sequence of actions in interfaces and break when something changes: a field moved, a different kind of document arrived. An agent works through tools and chooses steps by meaning, so it tolerates deviations better. On the other hand, it is less predictable. They are often combined: a deterministic robot or workflow handles the routine, and an agent sorts out the exceptions."
  ],
  [
   "If the model made a mistake at a step, will the agent notice by itself?",
   "Only if the mistake is visible in the results. If a tool returned an error or an empty list, the agent will see it and may adjust the plan. But if the model misinterpreted a correct answer, it will move on confidently. That is why it matters to make tool results unambiguous and add code checks at the output. On its own, the model doesn’t know it was wrong."
  ]
 ]
}, "en");
