/* English lesson script and theory: ai-agents-6-1 (translation of data/scripts/ai-agents/6-1.js; q — check questions). */
Content.script("ai-agents-6-1", {
 "lead": "Until now you defined the steps. The most autonomous level is when the agent drafts a plan for the goal itself, carries it out and changes it along the way. For large tasks the work is split among several agents with different roles. It’s powerful, but expensive and harder to control. This lesson covers how planning and multi-agent systems work and when they are really needed.",
 "hook": "A manager asks for a market review for a new product: competitors, prices, customer reviews, regulation. It’s unknown in advance which sources will be needed and how many competitors there will be. A rigid chain doesn’t fit here: each step depends on what the previous one found. You need a system that decides for itself what to do next.",
 "learn": [
  "Explain how an agent drafts a plan, executes it and revises it based on results",
  "Tell apart the main multi-agent system patterns and their cost",
  "Decide whether a task needs autonomy and set boundaries for it"
 ],
 "s": [
  [
   "The plan as a separate step",
   "An agent with planning first turns the goal into a list of steps: what data to collect, in what order, which tools to use. It helps if the plan is explicit — as text or a structure — rather than living only in the model’s head. An explicit plan can be shown to a person, checked for risks and saved as task state. If something goes wrong, you can see at which step."
  ],
  [
   "The plan changes along the way",
   "A good plan isn’t dogma. After each step the agent looks at the result and decides: continue as intended, add a step or change course. It found an unexpected major competitor — it adds a step to analyze it. A source turned out to be unavailable — it looks for another. It’s important to limit how far the agent can drift from the original plan, or it will get carried away by a side topic and spend the whole budget."
  ],
  [
   "The plan as code",
   "One strong technique is to ask the model to write the plan not in words but as code or a structure with tool calls, which a program then executes. Such a plan is more precise, can be checked before execution and doesn’t get lost in a long conversation. But code written by a model may only be run in an isolated environment with limited permissions: this is a security requirement, not a wish."
  ],
  [
   "Why several agents",
   "When a task is large and varied, it’s convenient to split it among agents with different roles: a researcher gathers sources, an analyst compares, an editor writes the result. Each has its own short prompt, its own tools and its own context. It’s like a team of people: specialization simplifies each role. But, as in a team, there are costs for coordination and passing information along."
  ],
  [
   "Interaction patterns",
   "Three patterns are most common. Sequential: agents pass work along a chain, like an assembly line. Hierarchical: a manager agent hands out tasks to workers and collects the results — a development of the orchestrator pattern. Free-form: agents exchange messages directly. The freer the pattern, the harder it is to predict behavior and cost, so for business tasks people usually start with the hierarchical one."
  ],
  [
   "The cost of autonomy",
   "An autonomous system uses more model calls than a chain, and its cost is harder to predict. It can loop, repeat work or wander off. So it must have hard limits: maximum steps, a per-task budget, a running time. When it hits a limit, the agent stops and returns what it managed, with an honest note that the work isn’t finished."
  ],
  [
   "A person at key points",
   "The more autonomy, the more important the points where a person decides. It’s convenient to show the person the plan before expensive work begins and the result before it’s used. Any irreversible action — sending emails, payments, changing data — requires confirmation. Autonomy is good for gathering and preparing information, while decisions with consequences stay with people."
  ],
  [
   "When it isn’t needed",
   "A multi-agent system with planning is the most complex solution of all we have covered. If a task can be solved with a chain or one agent with tools, choose those. Signs that autonomy is justified: the steps aren’t known in advance, the task is varied and large, and the value of the result exceeds the cost of calls and oversight. Start simple and add complexity only when you see a concrete limit."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "An agent with planning",
   "steps": [
    "Goal and constraints",
    "An explicit plan of steps",
    "Do a step, look at the result",
    "Adjust the plan",
    "Result or stop at the limit"
   ]
  },
  {
   "kind": "table",
   "title": "Multi-agent system patterns",
   "head": [
    "Pattern",
    "How it works",
    "When it fits"
   ],
   "rows": [
    [
     "Sequential",
     "Agents pass work along a chain",
     "The stages are known in advance"
    ],
    [
     "Hierarchical",
     "A manager hands out and collects tasks",
     "Large, varied tasks"
    ],
    [
     "Free-form",
     "Agents talk directly",
     "Research, rarely in production"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "Autonomy without and with boundaries",
   "bad": "The agent is given the goal “prepare a market review” and all tools with no limits. It spends the budget on side topics and produces a huge report without sources.",
   "good": "A goal, a list of allowed tools, step and budget limits.\nThe plan is shown to a person before starting.\nEvery conclusion comes with a source link.\nAt the limit — a stop with a note that it didn’t finish.",
   "note": "Boundaries make autonomy predictable in cost and outcome."
  }
 ],
 "cs": {
  "title": "Example: a market review for a new product",
  "before": "One rigid chain can’t cope: the number of competitors and the needed sources aren’t known in advance. A manual review takes an analyst a week.",
  "after": "A manager agent drafts a plan and shows it to the analyst, researchers gather data on competitors with sources, an editor assembles the review. Step and budget limits apply, and a person checks the result.",
  "result": "The analyst gets a draft review with sources in a day and spends time on checking and conclusions rather than data collection; the cost of each task is capped in advance."
 },
 "err": [
  "Building a multi-agent system where a chain or a single agent would do",
  "Giving an autonomous agent tools without step, time and budget limits",
  "Keeping the plan only in the model’s reasoning instead of an explicit structure",
  "Allowing irreversible actions without a person’s confirmation"
 ],
 "why": "Planning is needed where the steps can’t be set in advance: the agent decides what to do based on actual results. An explicit plan makes that decision visible and checkable, and splitting roles among agents narrows each one’s task. Limits and human decision points turn autonomy from unpredictable into manageable.",
 "q": [
  [
   "When is an agent with planning justified?",
   [
    "When the steps are fixed and known in advance, but there are many",
    "Whenever you need to save on model and tool calls",
    "When the steps aren’t known in advance and depend on what previous steps find",
    "When the agent must answer a single simple question"
   ],
   2,
   "If a chain or one agent with tools can solve the task, choose those."
  ],
  [
   "Why make the plan explicit?",
   [
    "A model with an explicit plan runs faster and uses fewer tokens",
    "Without an explicit plan the model can’t call tools",
    "With an explicit plan there’s no longer any need for step or budget limits",
    "It can be shown to a person, checked for risks and saved as task state"
   ],
   3,
   "If something goes wrong, you can see at which step."
  ],
  [
   "Which multi-agent pattern do teams usually start with for business tasks?",
   [
    "Hierarchical",
    "With a free-form one, where agents negotiate among themselves",
    "With a mesh, where every agent talks to every other",
    "Fully parallel without coordination"
   ],
   0,
   "The freer the pattern, the harder it is to predict behavior and cost."
  ],
  [
   "What should an autonomous agent do when it hits its budget limit?",
   [
    "Keep working quietly so the task still gets finished in the end",
    "Stop and return partial results with an honest note",
    "Restart the task with a simplified plan",
    "Raise its own limit if the task is almost finished"
   ],
   1,
   "Limits are checked in code at every step."
  ]
 ]
}, "en");
