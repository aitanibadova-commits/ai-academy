/* English lesson script and theory: claude-mastery-5-1 (translation of data/scripts/claude-mastery/5-1.js; q — check questions). */
Content.script("claude-mastery-5-1", {
 "lead": "Over the course you’ve mastered the chat, projects, artifacts, Claude Code and the API. Now the task is to assemble a personal workflow from them: a clear system in which you know in advance which task you give Claude, through which tool and how you check the result. This lesson opens the final project: you’ll design your process, and in the next one you’ll automate one of its parts.",
 "hook": "You have Claude open all day, but you use it on a whim. Today you remembered and asked for help with an email; tomorrow you forgot and spent half an hour writing a report yourself. Each time you explain the context again, search for a good prompt from last week and aren’t sure where the model really saves time and where it only creates the appearance of work.",
 "learn": [
  "Audit your tasks and choose those where Claude brings tangible value",
  "Match each task to the right tool: chat, project, artifact, Claude Code or the API",
  "Describe your process as a set of repeatable scenarios with templates and a verification step"
 ],
 "s": [
  [
   "Start with an audit of your week",
   "Before setting anything up, write down the tasks you actually do during an ordinary week. Not “working with texts” but specifically: “answering customer questions about deadlines,” “preparing the Monday report,” “reading supplier contracts.” Next to each, note how often it repeats and how much time it takes. This list is the raw material for the process. Without it you’ll automate what’s pleasant rather than what’s important."
  ],
  [
   "Where Claude helps",
   "Good candidates are tasks with a clear input and output that repeat and where an error is easy to spot on review. Email drafts, summaries of long documents, comparing versions, first-pass code review, structuring notes. Poor candidates are decisions that require accountability and knowledge that’s neither in your text nor in the model. There Claude can help you think, but not do the work for you."
  ],
  [
   "Task to tool",
   "For each chosen task, decide on a tool. A one-off question — an ordinary chat. A task with persistent context, such as correspondence with one client — a project with instructions and knowledge. A result that needs refining and reusing — an artifact. Work with code and files — Claude Code. A stream of similar tasks without human involvement at every step — the API. The choice of tool determines how much context you’ll have to explain again."
  ],
  [
   "Projects as workspaces",
   "For regular tasks, set up separate projects in Claude: for example, “Reports,” “Client A,” “Contracts.” In the project instructions put what you’d otherwise repeat in every chat: role, format, tone, prohibitions. In knowledge — stable documents: templates, policies, examples of good results. Then a new chat inside the project starts not from scratch but from a ready context, and the request itself can be written in a line or two."
  ],
  [
   "A prompt library",
   "A good prompt that worked once is worth saving. Start a simple library: a note or document where each template has a name, when to use it, the text itself with placeholders and an example of a good result. Update a template when you find a better wording. In a month you’ll have a set of proven templates instead of trying to remember each time how you phrased it last time."
  ],
  [
   "The verification step is mandatory",
   "In every scenario, decide in advance how you check the result. For a summary — check key figures and names against the source. For an email — read it through the recipient’s eyes. For code — run the tests. Verification shouldn’t be “by eye, if there’s time”: it’s a separate step of the process. If checking takes as long as doing it yourself, the task isn’t suitable for Claude in its current form."
  ],
  [
   "Data and boundaries",
   "Decide in advance what data you pass to Claude and what you don’t. Check your company’s rules: customers’ personal data, trade secrets, passwords and keys require a separate decision. A handy technique is to keep the rule right in the scenario description: “contracts are uploaded without the parties’ details.” Then boundaries are kept by habit rather than memory."
  ],
  [
   "The process on one page",
   "The outcome of this lesson is a one-page document. It holds five to seven scenarios, each with: task, tool, template or project, verification method, data limits. This is your personal policy for working with Claude. Every few weeks, review it: what stuck, what was abandoned, which task repeats so often it’s time to automate it. You’ll take one such task into the next lesson."
  ]
 ],
 "sx": [
  [
   "How to tell the process works",
   "Without invented metrics, there’s a simple honest way. For each scenario, note how much time it took before Claude, and for a couple of weeks record how much it takes now, including checking and corrections. Separately note cases when the result had to be redone entirely. If a scenario doesn’t save time or regularly needs redoing, it’s worth restructuring or removing."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Which tool for which task",
   "head": [
    "Task type",
    "Tool",
    "What to prepare"
   ],
   "rows": [
    [
     "A one-off question, a draft",
     "Chat",
     "A good prompt from the library"
    ],
    [
     "Repeats with the same context",
     "Project",
     "Instructions and documents in knowledge"
    ],
    [
     "The result needs refining",
     "Artifact",
     "A description of structure and format"
    ],
    [
     "Code, files, a repository",
     "Claude Code",
     "A task description and project rules"
    ],
    [
     "A stream of similar tasks",
     "API",
     "A script, a request template, a check"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "How to build a personal process",
   "steps": [
    "Audit: the week’s tasks, frequency, time",
    "Selection: repeatable and checkable tasks",
    "A tool and a template for each task",
    "A verification method and data boundaries",
    "A one-page document and regular review"
   ]
  },
  {
   "kind": "code",
   "title": "A scenario card",
   "text": "Scenario: Monday report for the manager\nTool: the “Reports” project in Claude\nInput: the week’s task export and meeting notes\nTemplate: “Assemble the report using the structure in the project knowledge.\n  Put risks in a separate block. No more than one page.”\nCheck: verify deadlines and statuses against the task tracker\nData: no customer personal data\nAutomation candidate: yes, collecting the export"
  }
 ],
 "cs": {
  "title": "Example: a small team lead’s process",
  "before": "A team lead used Claude chaotically: sometimes for emails, sometimes for reports, explaining the context anew each time. Good prompts got lost, and the benefit wasn’t obvious.",
  "after": "He audited his week, chose five scenarios, set up projects for reports and for correspondence with a key client, built a template library and defined a check for each scenario.",
  "result": "Regular tasks start from a ready context, and checking has become a habitual step. The weekly report turned out to be the most frequent scenario, and it was chosen for automation."
 },
 "err": [
  "Starting by configuring tools without writing down the week’s real tasks",
  "Giving Claude tasks where checking takes as long as doing",
  "Keeping good prompts in chat history instead of a library with names and examples",
  "Not deciding in advance what data may be shared, and deciding it on the fly each time"
 ],
 "why": "Claude’s value gets lost in constant switching: remembering a prompt, explaining context, deciding how to check. A process moves these decisions up front and makes them once. Projects hold the context, the library holds the wording, and the scenario card fixes the check. In the end, each task is left with only the work itself.",
 "q": [
  [
   "What should building a personal process start with?",
   [
    "An audit of the real tasks of an ordinary week",
    "Configuring all the available tools and integrations",
    "With a long system prompt covering every case",
    "With switching to the most capable model"
   ],
   0,
   "Without it you’ll automate what’s pleasant rather than what’s important."
  ],
  [
   "Which task is a poor fit for Claude in its current form?",
   [
    "Drafting a routine email",
    "One where checking takes as long as doing it yourself",
    "Summarizing a long document for a manager before a meeting",
    "Structuring meeting notes into a task list with owners and due dates"
   ],
   1,
   "Verification is a separate, mandatory step of every scenario."
  ],
  [
   "A task repeats with the same context every time. Which tool fits?",
   [
    "A new chat each time with the same paste",
    "Go straight to API automation",
    "A project with instructions and knowledge",
    "Personal preferences in account settings"
   ],
   2,
   "A new chat inside a project starts from a ready context."
  ],
  [
   "Where should good prompts be kept?",
   [
    "In the chat history where they already worked",
    "In Claude’s memory, by asking it to remember",
    "Nowhere — write new ones for each specific task",
    "In a library with names, usage notes and examples"
   ],
   3,
   "Update a template when you find a better wording."
  ]
 ]
}, "en");
