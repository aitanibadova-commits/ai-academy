/* English lesson continuation (+5 min): ai-agents-6-2 (translation of data/ext/ai-agents/6-2.js). */
Content.ext("ai-agents-6-2", {
 "s": [
  [
   "Which process to choose first",
   "For a first agent, choose a process where a mistake is cheap and noticeable, not a rare and critical one. Good signs: many similar cases, work with text a person currently reads, data available via API, a result that’s easy to check and a mistake that’s easy to fix. Bad signs: few cases and each one special, an irreversible mistake, process rules that live only in one employee’s head. The first project should teach the team, not risk its reputation."
  ],
  [
   "Access before development",
   "Many projects get stuck not on the model but on data. At the spec stage, check whether the needed systems have APIs, who issues service keys and what data may be passed to the model under company rules. Open real records and look at data quality: empty fields, mixed formats, outdated directories. An agent won’t fix dirty data — it will confidently build a wrong decision on it."
  ],
  [
   "A system prompt from the spec",
   "The spec translates into the system prompt almost directly. First the goal and the agent’s place in the process: what came before it and what comes after. Then the process rules in your own words, with the reasons. Then the explicit handoff cases. Finally the result format. Add a few worked real cases as examples, including one hard one. A prompt written from a spec is easier to discuss with the process owner and easier to check."
  ],
  [
   "An honest ROI calculation",
   "When comparing an agent with manual work, account for everything. On the agent side — the cost of calls, people’s time reviewing drafts and confirmations, handling escalations, support and improvement. On the people side — the time per task and the cost of their mistakes. Often an agent wins not on task cost but on reply speed and on employees switching to complex cases. Agree on which of these gains matters to the business."
  ],
  [
   "The process’s people are allies",
   "The employees who do the work now know all the exceptions and see the agent’s mistakes best. Involve them from the start: let them help assemble the task set and evaluate drafts in shadow mode. Explain that the agent takes the routine while complex decisions stay with them. Their edits to drafts are the most valuable material for improvement, and without their trust even a good agent won’t take root."
  ],
  [
   "An operating guide",
   "Before launch, write a short guide for those who will live with the agent. How to tell the agent is working wrongly. How to quickly stop it or switch it to draft mode. Whom to contact about a problem and who the owner is. How to return tasks to manual processing. Where to look at traces and the action log. This page will come in handy on the very first day something doesn’t go to plan."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an agent for internal IT support",
  "task": "Employees write to IT support about problems with access, hardware and software. Requests arrive in a shared channel and the ticketing system; specialists sort them by hand, ask for missing details and solve standard issues using guides. We are designing an agent that will take over part of this work.",
  "steps": [
   [
    "Walk through real requests",
    "Together with the specialists we walk through several dozen recent requests from start to finish. We see the main flow: password resets, folder access requests, questions about configuring software. And the exceptions: an urgent problem for an executive, a message with no details, a complaint about an outage affecting many people at once. We write down what the specialist does in each case and in which systems."
   ],
   [
    "Separate rules from judgment",
    "Receiving the request, creating a ticket, finding the employee in the directory — these are rules, and they stay in the n8n scenario. Understanding what the person is asking for, finding the right guide, requesting missing details, preparing a reply — that’s work for the agent. We don’t let the agent grant access: it prepares the request, and a specialist or a separate scenario executes it after confirmation by the resource owner."
   ],
   [
    "Write the spec",
    "Goal: analyze a request and either resolve it using a guide or prepare a ticket for a specialist with everything needed. Tools: guide search, employee record, ticket creation, a question to the user. On its own: answers from guides. With confirmation: access requests. Always to a person: mass outages and anything without a guide. A step budget per request."
   ],
   [
    "Prepare evaluation and shadow mode",
    "From the requests we walked through we assemble a task set with correct outcomes: which guide to give, what to ask, whom to hand it to. We run the agent, read trajectories, fix the prompt and tool descriptions. Then we switch on shadow mode: the agent processes the real flow, but only specialists see its replies and mark whether they agree."
   ],
   [
    "Plan the stages",
    "We agree on transitions with the head of support. First the agent writes reply drafts and a specialist sends them. When there are almost no edits on standard topics, the agent answers password and guide questions itself and prepares the rest for a specialist. We appoint an owner for the agent, write the operating guide and review the metrics together once a week."
   ]
  ]
 },
 "faq": [
  [
   "What if the process owner wants full autonomy right away?",
   "Show what’s at risk and offer a short path to the goal. Shadow mode on the real flow doesn’t take long and gives numbers on which authority can be expanded with confidence. Agree on the transition metrics in advance: then autonomy arrives as soon as the agent shows them, not after long arguments."
  ],
  [
   "How do I tell a process isn’t suitable for an agent?",
   "Warning signs: even experienced employees can’t state the correct outcome, cases are few and unlike each other, the data isn’t in the systems or is unreliable, and a mistake is expensive and hard to fix. In that case it’s better to start with an assistant that prepares materials for a person, or with ordinary automation without a model."
  ],
  [
   "Build the agent in n8n or in code?",
   "It depends on complexity and the team. If the agent is one step inside a scenario with a few tools, n8n or Make let you build it quickly and visually. If you need complex loops, your own state storage, fine-grained control of context and tests, code gives more control. A common working option is a scenario for integrations and an agent in code that the scenario calls."
  ]
 ]
}, "en");
