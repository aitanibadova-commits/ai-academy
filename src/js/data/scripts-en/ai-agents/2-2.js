/* English lesson script and theory: ai-agents-2-2 (translation of data/scripts/ai-agents/2-2.js; q — check questions). */
Content.script("ai-agents-2-2", {
 "lead": "A single agent with a dozen tools and a long history starts to get confused: it forgets the goal, picks the wrong tool, drowns in its own intermediate results. The orchestrator–workers pattern divides the work: one agent plans and assembles the result, others solve narrow subtasks in a clean context. In this lesson we look at how to design such a setup and when it genuinely pays off.",
 "hook": "You built an agent that prepares a competitor review: it finds websites, reads pages, compares prices and writes a report. With three competitors it all works. With fifteen, the context is stuffed with excerpts from pages, the agent mixes up whose price is whose, and halfway through it loses the original plan. Adding more instructions doesn’t help — the problem is the architecture.",
 "learn": [
  "Tell apart chaining, routing, parallel runs and the orchestrator–workers pattern",
  "Design a worker’s assignment: goal, boundaries, tools and report format",
  "Decide when a multi-agent setup is justified and when one agent is enough"
 ],
 "s": [
  [
   "Simple patterns first",
   "Before building a system of agents, check the simpler patterns. A chain: steps run strictly in order, one call’s output is the next one’s input. Routing: a first call determines the request type and sends it down the right branch. A parallel run: several independent calls on parts of the task, then the results are combined. All three are processes drawn in advance, and in n8n or Make they are assembled without code. An orchestrator is needed where the plan can’t be drawn in advance."
  ],
  [
   "What the orchestrator does",
   "The orchestrator receives the whole task, decides how to break it into subtasks, hands them to workers, reads their reports and decides what next: assemble the result, clarify or launch another round. The key difference from a parallel run is that the model determines the number and content of subtasks while working. For a competitor review, the orchestrator itself decides how many companies to examine and on which features to compare them."
  ],
  [
   "A worker is a clean slate",
   "A worker’s main benefit is a separate context. It doesn’t see the orchestrator’s conversation, the twenty pages its neighbors read or other agents’ mistakes. It gets one assignment, works with its own tools and returns a short report. Everything it read along the way stays with it. Only the compressed result enters the orchestrator’s context, so the orchestrator can see even a large task through to the end."
  ],
  [
   "The worker’s assignment",
   "A worker knows only what is written in its assignment, so the assignment is written like a brief for a new employee. It contains the goal and why it matters, boundaries — what to do and what not to do, available tools, the definition of done and the report format. A vague “research the competitor” leads to two workers doing the same thing while a third wanders off. A clear assignment is the main quality lever of the whole setup."
  ],
  [
   "Reports in a structure",
   "An orchestrator works more easily with structured reports than with essays. Ask the worker to return JSON or set sections: facts found with sources, a confidence level, what couldn’t be established. The “couldn’t establish” item is especially important. Without it the orchestrator takes gaps for an absence of data and builds the result on an incomplete picture without knowing it."
  ],
  [
   "The worker as a tool",
   "Technically, a worker is often implemented as an ordinary tool of the orchestrator. The orchestrator calls a “delegate research” tool with the task parameters; your code launches a separate agent loop with its own system prompt and tools and returns its result as the tool result. To the orchestrator it is the same tool use as in the tools module — only what happens behind the call changes."
  ],
  [
   "When the setup pays off",
   "A multi-agent setup uses noticeably more tokens than one agent: every assignment, every report and every planning round is a separate call. It is justified when the task is broad and divides well into independent parts, when one agent’s context can’t handle the volume, and when parts can run in parallel. If subtasks depend heavily on each other and need a shared context, as when editing one document, a single agent usually works better."
  ]
 ],
 "sx": [
  [
   "Models for roles",
   "The orchestrator needs planning and judgment; a worker needs careful execution of a narrow task. So people often put a strong model on the orchestrator and a faster, cheaper one on workers. Test this on your own tasks: if workers regularly return incomplete reports, the savings are eaten up by extra rounds."
  ],
  [
   "Limiters",
   "An orchestrator needs hard limits in code, not just in the prompt: a maximum number of workers per task, a maximum number of rounds, an overall token and time budget. Without them, a planning error turns into dozens of unnecessary runs. When a limit is reached, the orchestrator must assemble the result from what it has and honestly note the gaps."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The orchestrator’s loop",
   "steps": [
    "Receive the task and plan subtasks",
    "Hand assignments to workers, often in parallel",
    "Workers operate in their own context",
    "Collect structured reports",
    "Decide: result, clarification or a new round"
   ]
  },
  {
   "kind": "code",
   "title": "A worker as an orchestrator tool",
   "text": "{\n  \"name\": \"delegate_research\",\n  \"description\": \"Delegate research on one company to a separate agent. Use one call per company.\",\n  \"input_schema\": {\n    \"type\": \"object\",\n    \"properties\": {\n      \"company\": {\"type\": \"string\"},\n      \"objective\": {\"type\": \"string\", \"description\": \"What to find out and why\"},\n      \"out_of_scope\": {\"type\": \"string\", \"description\": \"What not to do\"}\n    },\n    \"required\": [\"company\", \"objective\"]\n  }\n}"
  },
  {
   "kind": "table",
   "title": "Which pattern to choose",
   "head": [
    "Pattern",
    "When it fits"
   ],
   "rows": [
    [
     "Chain",
     "Steps are known and run in order"
    ],
    [
     "Routing",
     "Different request types need different handling"
    ],
    [
     "Parallel run",
     "Parts are known in advance and independent"
    ],
    [
     "Orchestrator and workers",
     "Parts are determined as work proceeds"
    ],
    [
     "Single agent",
     "Subtasks are tightly bound by shared context"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a supplier review for the purchasing team",
  "before": "One agent searched and read pages about every supplier in a row. By the middle of the list the context overflowed, different companies’ data got mixed up, and the report had to be rechecked line by line.",
  "after": "The orchestrator draws up the supplier list and comparison criteria, launches a worker for each with an assignment and a report schema, then combines the reports into a table and marks the gaps.",
  "result": "Companies’ data no longer gets mixed up, every fact has a source and gaps are visible at once. In exchange, token use and the time spent tuning assignments went up."
 },
 "err": [
  "Building an orchestrator where the process is known in advance and an n8n chain would do",
  "Giving a worker a one-line assignment — it can’t see the orchestrator’s context",
  "Accepting free text from workers without sources and a list of gaps",
  "Not limiting in code the number of workers, rounds and the overall budget"
 ],
 "why": "A model’s answer quality drops when its context is cluttered with irrelevant material. The orchestrator–workers pattern keeps each agent supplied with only what its step needs: a worker has one subtask and its materials, the orchestrator has the plan and compressed reports. The price is more model calls, so the pattern is chosen for broad, well-divisible tasks.",
 "q": [
  [
   "What distinguishes the orchestrator pattern from a parallel run?",
   [
    "The orchestrator uses a more expensive, smarter model than the workers",
    "Its subtasks always run strictly one after another",
    "Its workers can’t call tools",
    "The model decides the number and content of subtasks while working"
   ],
   3,
   "In a parallel run the parts are known in advance; an orchestrator determines them as it goes."
  ],
  [
   "What is the main benefit of a worker?",
   [
    "A separate, clean context — only its compressed result reaches the orchestrator",
    "A worker is always cheaper because it runs on a small model",
    "It talks to the user while the orchestrator is busy planning the next subtasks",
    "It keeps a shared history for all the other workers"
   ],
   0,
   "Everything the worker read stays with it, so the orchestrator’s context doesn’t overflow."
  ],
  [
   "Why include “what couldn’t be established” in a worker’s report?",
   [
    "So the report looks fuller and the orchestrator trusts its conclusions",
    "Otherwise the orchestrator takes gaps for an absence of data",
    "Without it the report won’t pass schema validation",
    "To grade the worker and penalise it for the gaps in its research"
   ],
   1,
   "Explicit gaps prevent a result built on an incomplete picture without anyone knowing."
  ],
  [
   "When does a single agent usually work better than a multi-agent setup?",
   [
    "When the task is broad and divides into independent parts",
    "When many companies must be researched and compared with each other in detail by metrics",
    "When subtasks are tightly bound by a shared context, like editing one document",
    "When parts of the task can run in parallel and independently"
   ],
   2,
   "Splitting tightly connected work loses the shared context it needs."
  ]
 ]
}, "en");
