/* English lesson continuation (+5 min): ai-agents-6-1 (translation of data/ext/ai-agents/6-1.js). */
Content.ext("ai-agents-6-1", {
 "s": [
  [
   "Passing context between agents",
   "The main difficulty of multi-agent systems is giving each agent what it needs to know. A worker that receives the task “analyze a competitor” doesn’t know why the review is needed or what has already been found. The manager must word the task as carefully as you write a prompt: goal, context, result format, boundaries. A poorly set task for a worker is a common cause of duplicates and off-target work."
  ],
  [
   "Shared memory or messages",
   "Agents can exchange results in two ways. Through messages: the manager passes a task, the worker returns the result. Through shared storage: workers put findings into a shared table or document, and the manager reads from there. Shared storage is convenient for large volumes and lets work resume after a failure, but it needs a clear record structure, or confusion quickly sets in."
  ],
  [
   "Workers in parallel",
   "If the workers’ tasks are independent — say, analyzing five competitors — they can be run at the same time. This greatly speeds things up but increases peak load and costs. Make sure workers don’t do the same thing: each gets its own clearly defined part. And think through what to do if one worker fails: retry, skip with a note or pass to a person."
  ],
  [
   "How to evaluate an autonomous system",
   "Evaluating an autonomous agent is harder than a chain: the path is different every time. Check both the result and the trajectory. The result — against a rubric: completeness, accuracy, sources present. The trajectory — from the log: is the plan sensible, were there loops, extra calls, drift. The evaluation task set should include cases where the correct answer is “not enough data.”"
  ],
  [
   "Signs the agent is lost",
   "There are typical symptoms. The agent repeats the same action with small variations. The plan grows but there are no results. The agent starts working on a topic far from the goal. The cost of the task is sharply higher than usual. These signs can be tracked automatically from the log, stopping the agent before it exhausts its limit and sending the task to a person with an explanation of what went wrong."
  ],
  [
   "Gradual autonomy",
   "You don’t have to give an agent full freedom right away. You can start with a mode where the agent drafts a plan and a person approves it. Then a mode where the agent executes the approved plan itself but changes it only with confirmation. And only later, on proven task types, full autonomy within limits. That way trust in the system grows based on real results."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an agent for preparing for negotiations",
  "task": "Before major meetings, the sales team wants a briefing on the client: what the company is, news, who will be at the meeting according to public data, interaction history from the CRM, likely questions. A manager currently spends half a day on the briefing. The task is varied, and the set of sources depends on the client.",
  "steps": [
   [
    "Decide whether autonomy is needed",
    "First we check whether a chain would do. Part of the work is fixed: CRM history, the briefing template. But searching for news and company information is different every time: some have a website and publications, others almost nothing. So we build a hybrid: fixed steps for internal data and a planning agent for external search."
   ],
   [
    "Set boundaries",
    "The search agent is allowed only web search and page reading, with no sending emails and no access to closed systems. The limit is twenty steps and a fixed budget per briefing. Information about people comes only from public professional sources and only work-related. Every fact must have a link. These rules are written in the prompt and checked by code."
   ],
   [
    "A plan for approval",
    "The agent drafts a search plan: what we look for and where. The manager sees it in the meeting card and can adjust it — for example, remove something unnecessary or add a specific question. Approval takes a minute but prevents off-target work. For repeat meetings with the same client, the plan can be approved automatically if it is similar to the previous one."
   ],
   [
    "Assembling the briefing",
    "Search results and CRM data are passed to an editor agent with the briefing template. The editor adds no information without a source and marks where data is thin. A separate step checks that every link in the briefing was actually obtained during the search and not made up. The briefing goes to the manager a day before the meeting."
   ],
   [
    "Evaluate and improve",
    "After meetings, managers note what in the briefing was useful and what was unnecessary or wrong. From the logs we review trajectories: where the agent wasted steps. After a month we remove searches from the plan that almost never yielded anything useful and add what managers asked about. The system gets cheaper and more useful on real data."
   ]
  ]
 },
 "faq": [
  [
   "How is a multi-agent system better than one agent with many tools?",
   "One agent with dozens of tools and a long prompt starts getting confused when choosing and loses focus. Splitting into agents with narrow roles simplifies each role and lets you give each one only the tools it needs. But you pay for this with coordination and passing context. If one agent copes, stay with it: add complexity only when you see problems."
  ],
  [
   "How do I cap an autonomous agent’s cost?",
   "Set several limits at once: a maximum number of steps, a token or money budget per task, a running time. Check them in code at every step, not in the prompt. When a limit is reached, the agent must stop and return a partial result with a note. And keep an eye on the average task cost: a sharp rise is a reason to look at the logs."
  ],
  [
   "Can an autonomous agent be trusted to send emails to customers?",
   "Not without a person’s confirmation, at least until you have a long history of error-free work on this type of task. Even then it’s sensible to keep a check for unusual cases. Autonomy works well for gathering and preparing information, while actions that can’t be undone are best always routed through a person."
  ],
  [
   "How do I understand why an agent made a strange decision?",
   "Keep a log: the plan, each action, the tool result and the agent’s reasoning before the next step. The log shows where the agent got unexpected data or misunderstood the task. Without a log, an autonomous system is a black box, and you have to fix it by guesswork. A log is a mandatory part of any system with planning."
  ]
 ]
}, "en");
