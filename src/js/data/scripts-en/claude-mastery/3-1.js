/* English lesson script and theory: claude-mastery-3-1 (translation of data/scripts/claude-mastery/3-1.js; q — check questions). */
Content.script("claude-mastery-3-1", {
 "lead": "Claude Code is a coding agent that runs in the terminal right in your project folder. Unlike a chat, it reads files itself, searches the code, runs commands and makes edits, asking permission for actions. In this lesson we cover the first launch, the working modes and the working cycle in which the agent brings value rather than chaos.",
 "hook": "You copy a chunk of code into the chat, Claude suggests a fix, you paste it back, run it — an error in another file the model didn’t know about. You copy again, paste again. An hour later there are twenty code fragments in the chat, and you feel like a courier between the model and your editor.",
 "learn": [
  "Launch Claude Code in a project folder and ask your first questions about unfamiliar code",
  "Manage permissions and plan mode so the agent doesn’t act blindly",
  "Work in a cycle: explore, plan, make the edit, check the result"
 ],
 "s": [
  [
   "How an agent differs from a chat",
   "In a chat you decide which code to show the model. Claude Code works differently: it sees the whole project and decides itself which files to open, what to search for and which command to run. You state the task in words, and the agent goes all the way to the result: reads code, edits files, runs tests. Your role changes: you don’t ferry fragments, you set tasks and check results."
  ],
  [
   "Installation and first launch",
   "Installation takes a couple of minutes: the method for your system is described in the official Claude Code documentation. After installing, open a terminal, go to the project folder and run the command claude. On first launch you’ll need to sign in to your account. Launch the agent from the project root: the folder it started in determines which files it can access by default."
  ],
  [
   "Start with questions",
   "The first minutes are better spent getting acquainted than making edits. Ask: “What does this project do and how is it structured? Name the main folders and entry points.” Or: “How is user authentication set up here?” The agent will go through the files itself and explain. It’s safe, changes nothing and immediately shows whether it understands the code correctly before you trust it with changes."
  ],
  [
   "Permissions",
   "Before changing a file or running a command, Claude Code asks for permission. You see exactly what it intends to do and can agree, refuse or explain how to do it differently. For safe repetitive actions, such as running tests, you can allow them without confirmation. Don’t allow everything on an unfamiliar project: confirmations are your way of seeing what’s happening."
  ],
  [
   "Plan mode",
   "For tasks bigger than a single edit, use plan mode. In it the agent only explores the code and proposes a plan: which files to change, in what order, what might break. Nothing changes until you approve the plan. For example: “We need to add CSV export for a report. First study how reports work and propose a plan.” Fixing a plan is cheaper than rolling back a failed implementation."
  ],
  [
   "Verification built into the task",
   "The agent works better when it can check the result itself. Include the check right in the task wording: “Fix the error in the discount calculation, then run the cart module tests and make sure they pass.” If there are no tests, ask it to first write a test that reproduces the error. Then the agent doesn’t just edit code but takes the job through to a confirmed result."
  ],
  [
   "Managing context",
   "Claude Code remembers the whole current session: files read, commands, discussions. When you move to a new task, clear the context with the /clear command so old details don’t interfere. If a session is long and you need to keep the gist, the /compact command will compress the history into a summary. If the agent went the wrong way, interrupt it and clarify the task without waiting for it to finish."
  ],
  [
   "Where else Claude Code lives",
   "The terminal is the main way to work, but not the only one. Claude Code integrates with popular code editors, and there’s a desktop app and a web version. It can also be run non-interactively with a single command, for example in a script or an automated check. The principles are the same everywhere: the agent sees the project, acts within permissions and works best with a clear task and a way to verify."
  ]
 ],
 "sx": [
  [
   "Choosing a model in Claude Code",
   "In Claude Code you can change the model right in the session. The same logic as in the course’s first lesson applies: for routine edits and code search a fast or all-round model is enough, while for architecture decisions and complex debugging the top-tier one is better. A convenient scheme is to plan on a more powerful model and carry out the approved plan on a faster one."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The working cycle with Claude Code",
   "steps": [
    "Explore: the agent reads code and explains the structure",
    "Plan: a plan of changes in plan mode",
    "Execute: edits with your confirmations",
    "Verify: tests, build, run",
    "Clear the context before a new task"
   ]
  },
  {
   "kind": "split",
   "title": "A task without verification vs a task with it",
   "bad": "Fix the discount bug in the cart.",
   "good": "In the cart, the discount is applied twice with a promo code plus a sale.\nFirst write a test that reproduces the bug.\nThen fix the code and run the cart module tests.\nShow which files you changed and why.",
   "note": "A way to verify turns “I think I fixed it” into a confirmed result."
  },
  {
   "kind": "code",
   "title": "First requests in an unfamiliar project",
   "text": "What does this project do? Name the main folders and entry points.\n\nHow are tests and the build run here?\n\nHow does authentication work? Trace a request from entry to the database.\n\nWhere is order payment handled?\nDon’t change anything, just explain and show the files."
  }
 ],
 "cs": {
  "title": "Example: adding CSV export",
  "before": "A developer copied the report module’s files into the chat one by one. The model didn’t know about the shared date format in another module, and the export broke dates.",
  "after": "He launched Claude Code in the project, asked it to study the report module, then got a plan in plan mode. He adjusted it and asked for the implementation with a test for the date format.",
  "result": "The agent found the shared date-formatting function itself and used it. The test confirmed the format, and the developer reviewed the plan and the final changes instead of copying files."
 },
 "err": [
  "Asking for big changes right away without checking how the agent understands the project",
  "Allowing all actions without confirmation on an unfamiliar project",
  "Setting a task without a way to verify and taking “done” on faith",
  "Running different tasks in one session without clearing the context"
 ],
 "why": "The agent gets access to what a chat lacks: the whole project and the results of commands. It can find related code itself and see whether tests pass. The plan and permissions leave control with you, and built-in verification gives the agent feedback without which it would work blind.",
 "q": [
  [
   "What should your first requests in an unfamiliar project be?",
   [
    "With a small edit, to test the agent",
    "With deleting unused files",
    "Questions about how the project is structured, without changes",
    "Updating all dependencies to their latest versions"
   ],
   2,
   "It’s safe and shows whether the agent understands the code."
  ],
  [
   "What does plan mode do?",
   [
    "Executes changes faster because it doesn’t ask for permission at every step of the work",
    "Lets the agent change code without confirmations",
    "Deletes the session history and starts working on the task with a clean context",
    "Explores code and proposes a plan without changing anything until you approve"
   ],
   3,
   "Fixing a plan is cheaper than rolling back a failed implementation."
  ],
  [
   "How do you make the agent confirm its result?",
   [
    "Include a check in the task, such as running the relevant tests",
    "Ask it whether it’s sure and has checked everything",
    "Ask in the prompt to “check everything very carefully”",
    "Read the agent’s final summary of what it did"
   ],
   0,
   "If there are no tests, ask it to first write one that reproduces the error."
  ],
  [
   "You’re moving to a new task in the same session. What should you do?",
   [
    "Nothing: the agent will separate the tasks itself",
    "Clear the context with /clear",
    "List in a message which files to forget",
    "Restart the terminal"
   ],
   1,
   "Old details shouldn’t interfere with the new task."
  ]
 ]
}, "en");
