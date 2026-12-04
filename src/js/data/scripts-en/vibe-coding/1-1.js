/* English lesson script and theory: vibe-coding-1-1 (translation of data/scripts/vibe-coding/1-1.js; q — check questions). */
Content.script("vibe-coding-1-1", {
 "lead": "To build apps confidently with AI, you don’t need to know how a neural network works inside. But you do need to understand how an AI assistant arrives at code: what it sees, what it relies on and where it most often goes wrong. This understanding turns “magic that sometimes breaks” into a tool you can control. And the five skills this lesson starts with will become the framework for the whole course.",
 "hook": "You asked the assistant to add a “Download PDF” button, and it confidently wrote code with a library that isn’t in the project. Another time it fixed one function and quietly broke the one next to it. It seems the AI is being capricious. In fact it works exactly as it’s built — and that behavior can be predicted.",
 "learn": [
  "Explain where an AI assistant gets its code and why it can be confidently wrong",
  "Tell apart a chat, an AI editor and an agent and choose the right mode for a task",
  "Give the assistant the project context it needs so it doesn’t fill in the gaps"
 ],
 "s": [
  [
   "Code is text too",
   "A language model is trained on a huge amount of text, including a lot of open-source code and documentation. When you ask it to write a function, the model picks the most likely continuation step by step, taking your request into account. That’s why typical tasks — a login form, a table, an API request — come out well: it has seen many similar examples. But whatever is specific to your project, it has to guess."
  ],
  [
   "Plausible doesn’t mean correct",
   "The model doesn’t run code in its head or check against reality unless it has tools for that. It may invent a function that doesn’t exist in a library, mix up syntax from different versions or name a nonexistent package. Such code looks convincing because it resembles the real thing. Hence the main rule of vibe coding: AI code is a draft until you’ve run and checked it."
  ],
  [
   "Context is everything AI sees",
   "The assistant knows about your project only what has entered its context: your message, the conversation history, files that are open or were found. Nothing else exists for it. If it hasn’t seen the database settings file, it will invent its own. Context is limited, and in a long conversation early details can get lost. So important agreements are worth repeating or writing into a separate project rules file."
  ],
  [
   "Chat, editor and agent",
   "There are three modes of work. In a chat you move code back and forth by hand — simple, but you gather the context yourself. An AI editor, such as Cursor, sees the project files and proposes edits right in them. An agent, such as Claude Code in the terminal, reads files itself, runs commands and fixes the errors it finds. The more independent the tool, the more carefully you need to look at what exactly it changed."
  ],
  [
   "A vibe coder’s five skills",
   "It helps to keep in mind five skills that AI development rests on. Thinking: before writing a request, understand exactly what you’re building and for whom. Frameworks: know which ready-made tools and libraries a product should be built on, and ask the assistant to use them. Checkpoints: save working versions so you can roll back if something breaks. Debugging: calmly work through errors with the AI rather than asking it to “fix everything.” Context: give the assistant the files, examples and requirements it needs. We’ll return to each of these throughout the course."
  ],
  [
   "App builders",
   "Services like Lovable and Replit assemble an app from a description right in the browser: they generate code, show a preview and help publish the result. It’s a fast start for a prototype. But under the hood it’s still code, and all the model’s limitations remain. A useful habit from day one is to look into the generated files and understand at least the general structure, not just the preview picture."
  ],
  [
   "The agent loop",
   "An agent works in a loop: read the task, looked at files, made an edit, ran a command, read the error, fixed it again. Feedback from a real run greatly reduces invented errors, because the model sees that the code doesn’t work. So it pays to give the agent a way to check itself: a run command, a build, tests. Without verification the agent will finish when the code seems right to it, not when it is right."
  ],
  [
   "You remain the author",
   "AI writes code faster than you, but you’re responsible for the result. It doesn’t know which data is sensitive, which trade-offs are acceptable and what matters to your users. Your role shifts from typing code to setting tasks, checking and making decisions. The next lessons of the module are devoted to this: how to formulate a coding task and how to read and check what the assistant wrote."
  ]
 ],
 "sx": [
  [
   "A project rules file",
   "Many tools can automatically add a file with project rules to the context: which stack is used, how to run the project, which code conventions apply. In Claude Code it’s the CLAUDE.md file; Cursor has its own project rules. Five to ten lines of such a file save you from repeating the same instructions and reduce the risk of the assistant choosing someone else’s library or style."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "How an agent takes a task to a result",
   "steps": [
    "Reads the task and project files",
    "Plans and makes edits",
    "Runs the code, build or tests",
    "Reads errors and fixes them",
    "Shows the changes for review"
   ]
  },
  {
   "kind": "table",
   "title": "Modes of working with AI",
   "head": [
    "Mode",
    "What it sees",
    "When it fits"
   ],
   "rows": [
    [
     "Chat",
     "Only what you pasted",
     "A question, an explanation, a small snippet"
    ],
    [
     "AI editor",
     "Project files",
     "Edits in your own code"
    ],
    [
     "Agent",
     "Files, commands, run errors",
     "Multi-file tasks with verification"
    ],
    [
     "App builder",
     "Its own project in the browser",
     "A quick prototype with a preview"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A minimal project rules file",
   "text": "# Project rules\nStack: React + Vite, TypeScript, Tailwind.\nRun: npm run dev. Check: npm run build.\nDon’t add new libraries without agreement.\nDon’t change files outside src unless explicitly asked.\nSecrets only in .env; don’t commit the .env file.\nBefore editing, briefly describe the plan."
  }
 ],
 "cs": {
  "title": "Example: an export button that didn’t work",
  "before": "In a chat they asked to “add table export to Excel.” The assistant wrote code with a library that wasn’t in the project and a function that doesn’t exist in its current version. The app stopped building.",
  "after": "They repeated the task in an editor with access to the project: stated that new libraries are only by agreement, asked for a plan first, and after the edit asked it to run the build and show the result.",
  "result": "The assistant proposed an option without a new dependency — a CSV export, which opens in Excel. The build passed, and the change touched one file that’s easy to review."
 },
 "err": [
  "Considering AI code finished because it looks confident and neat",
  "Expecting the assistant to know about files and settings it hasn’t seen",
  "Giving an agent freedom without a way to check itself: no run, build or tests",
  "Keeping one endless conversation in which early agreements have already been lost"
 ],
 "why": "The model generates the most likely code for the context it sees. When context is scarce, likely means typical, and sometimes invented. When the model has the project files, rules and feedback from runs, the range of plausible options narrows to those that actually work in your project.",
 "q": [
  [
   "Why can an AI assistant write code with a nonexistent function?",
   [
    "It deliberately invents functions so the code looks shorter",
    "Libraries hide some of their functions, and the assistant can see them while the docs can’t",
    "It only knows old versions of languages and libraries, so it confuses modern functions with obsolete ones",
    "It generates plausible code and doesn’t check it against reality without tools"
   ],
   3,
   "AI code is a draft until you’ve run and checked it."
  ],
  [
   "What does the assistant know about your project?",
   [
    "Only what has entered its context",
    "Everything on your computer and in your open programs",
    "Everything in your GitHub account",
    "Whatever it remembers from past sessions"
   ],
   0,
   "If it hasn’t seen the settings file, it will invent its own."
  ],
  [
   "What makes the agent loop reliable?",
   [
    "A longer, more detailed prompt describing the project",
    "A way to check itself: a run command, a build or tests",
    "More freedom in choosing an approach",
    "Turning off confirmations so the agent doesn’t stop at every step"
   ],
   1,
   "Feedback from a real run reduces invented errors."
  ],
  [
   "Which mode sees files, runs commands and reads errors?",
   [
    "A chat with the assistant",
    "Autocomplete in the editor",
    "Agent",
    "Planning mode"
   ],
   2,
   "The more independent the tool, the more carefully you check its changes."
  ]
 ]
}, "en");
