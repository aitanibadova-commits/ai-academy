/* English lesson continuation (+5 min): ai-business-5-1 (translation of data/ext/ai-business/5-1.js). */
Content.ext("ai-business-5-1", {
 "s": [
  [
   "How to estimate value without inventing",
   "Estimating an initiative’s value often turns into beautiful but made-up numbers. Rely on what’s measurable: how many hours a month the task takes now, what an employee hour costs, how many errors there are and what they cost. Give a range, not an exact number, and note the assumptions. For prioritization, what matters isn’t precision to the cent but comparing initiatives with each other on the same basis."
  ],
  [
   "Complexity isn’t only about technology",
   "When assessing complexity, account for everything that needs to change. Data: does it exist and in what state. Integrations: which systems need connecting. Processes: what changes in people’s work. People: is training needed, is there resistance. Risks: personal data, regulation. A technically simple project often turns out complex because of a process change that affects several departments."
  ],
  [
   "Build, buy or wait",
   "Every initiative has three paths. Buying a ready service is fast but offers less flexibility and creates vendor dependence. Building your own solution on models via API is flexible but needs people and maintenance. Waiting is sometimes sensible if the needed capabilities will soon appear in tools you already use. Choosing the path is part of the strategy, not just a technical question."
  ],
  [
   "In-house competencies",
   "A strategy requires people who understand AI: not necessarily developers, but employees who can set tasks for models, assess results and build them into processes. Include training in the roadmap and possibly an AI lead role in each department. Without in-house competencies, the company depends on contractors and can’t tell a good offer from a bad one."
  ],
  [
   "How to talk about the strategy with leadership",
   "Leadership cares not about technology but about business impact. Present the strategy through the company’s goals, the expected effect with ranges, costs, risks and a first-quarter plan with concrete results. Show how you’ll know things are going well and when you’ll revisit the plan. One page with these points persuades better than a long presentation on AI’s possibilities."
  ],
  [
   "Signs the strategy isn’t working",
   "Watch for warning signals. Projects run for months without measurable results. Departments keep buying services that bypass the shared rules. Business owners of initiatives aren’t involved, and everything rests on IT. Employees don’t use the tools that were rolled out. Each such signal is a reason for a conversation at the quarterly review, not for quietly carrying on with the plan."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an AI strategy for a clinic chain",
  "task": "A small chain of private clinics wants to understand how to use AI next year. The company’s goals: reduce appointment wait times, lighten the load on administrators and retain patients. Departments already have scattered experiments. You need to prepare a strategy and roadmap within a month.",
  "steps": [
   [
    "Tie to goals",
    "For each goal we look for processes. Appointment wait time means administrators’ work with phone calls and messages. Administrator load means answering standard questions, confirming appointments, documents. Retention means reminders about follow-up visits and feedback. Medical decisions are deliberately left out of the strategy: that’s the domain of doctors and strict requirements."
   ],
   [
    "Inventory and risks",
    "We find that marketing already uses a text generator, and one administrator uses a personal chatbot to answer patients, pasting their data into it. This immediately goes on the risk list: medical data must not be sent to unapproved services. The first item of the foundation becomes rules on patient data and an approved tool."
   ],
   [
    "The portfolio",
    "We gather ten initiatives and assess them. Quick wins: answers to standard questions about test preparation from the clinic’s knowledge base with administrator review, drafts of follow-up visit reminders. Big bet: a booking assistant via messages, connected to the schedule. We drop the idea of “AI diagnosis by symptoms” — high risk and not our domain."
   ],
   [
    "The roadmap",
    "First quarter: patient data rules, an approved service, administrator training, a pilot of answers to standard questions. Second: scaling answers to all clinics, a reminders pilot, preparing integration with the schedule. Third and fourth: the booking assistant in stages. Each initiative has an owner: the senior administrator, the head of marketing, the COO."
   ],
   [
    "Governance and review",
    "We create a working group: the COO, the senior administrator, IT, a lawyer. Meetings once a month, a roadmap review once a quarter. Metrics: appointment wait time, requests per administrator, share of follow-up visits. After a quarter, the group looks at the pilot results and decides whether to speed up the booking assistant or first improve the knowledge base."
   ]
  ]
 },
 "faq": [
  [
   "Does a small company need a separate AI strategy?",
   "Not necessarily a big separate document, but a short plan is useful to any company: which tasks we solve with AI, with which tools, under what rules and who is responsible. For a small company this can be one page. It protects against a chaos of random services and data risks and helps focus on what really matters."
  ],
  [
   "Who should own the AI strategy?",
   "Ideally a business leader with support from IT, security and legal. If only IT owns the strategy, it often turns into choosing technologies with no link to goals. If only the business, risks with security and integrations arise. You need an alliance: the business decides what matters, and technical specialists decide how to do it reliably."
  ],
  [
   "How often should the roadmap be updated?",
   "Usually once a quarter — often enough to see initiatives’ results and account for new opportunities, but not so often that the plan turns into chaos. Between reviews, make changes only for serious reasons: a failed pilot, a new risk, a sharp change in company goals. Record every change with its reason."
  ],
  [
   "What if resources are scarce?",
   "Narrow the portfolio to two or three initiatives most closely tied to the company’s main goal, and keep the foundation minimal: one approved service, short rules, training for a small group. It’s better to bring one or two initiatives to a result than to start ten and finish none. Successful results will later help secure resources for the next ones."
  ]
 ]
}, "en");
