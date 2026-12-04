/* English lesson script and theory: vibe-coding-1-3 (translation of data/scripts/vibe-coding/1-3.js; q — check questions). */
Content.script("vibe-coding-1-3", {
 "lead": "You don’t need to be able to write code from scratch to check AI code. But you do need to be able to read it: understand the structure, find where the main things happen and notice dangerous spots. This skill separates a person who directs the assistant from a person who hopes for luck.",
 "hook": "The assistant reports: “Done, everything works.” You open the app — and indeed, the button works. A week later it turns out that in the same edit it removed an access check in a neighboring file, and the payment service key ended up right in the code that went into a public repository.",
 "learn": [
  "Read AI changes through a diff and understand exactly what changed in the project",
  "Ask the assistant to explain code in a way that makes the explanation checkable",
  "Check the result with a short checklist: run, scenarios, edge cases, security"
 ],
 "s": [
  [
   "Read changes, not files",
   "After the assistant’s edit, look at the diff — a list of changes where removed and added lines are marked in different colors. Cursor, Claude Code and other tools show changes before you accept them, and in your own project they’re always visible through git. The main question for a diff: does everything that changed relate to the task? If you asked to fix a button and five files changed, find out why before accepting."
  ],
  [
   "A project map first",
   "Before reading code line by line, understand the structure. Ask: “describe the project structure: which folders are responsible for what, where the entry point is, where data is stored, where external services are called.” Then open those places yourself and compare with the description. After a few such checks you’ll start finding your way around the project and know where to look when something breaks."
  ],
  [
   "An explanation tied to lines",
   "Ask it to explain a specific fragment: what the function takes, what it returns, what happens with empty input. A good wording is “explain step by step, with references to lines, and separately list the inputs on which this code can break.” The explanation can be wrong too, so check it by running: if it says an empty field is handled, try submitting an empty one."
  ],
  [
   "Run it and go through the scenarios",
   "The most reliable check is running it. Go through the scenarios from the done criteria, then try to break it: empty fields, very long text, double-clicking a button, reloading the page in the middle of an action. Open the browser’s developer console: red errors there are a warning sign, even if everything looks fine on the surface."
  ],
  [
   "Red flags in code",
   "Some changes always need special attention. Keys and passwords right in the code. New dependencies you didn’t ask for: check that such a package exists and is widely used, since the model can invent a name. Removed checks, error handling or tests. An empty error-handling block that quietly swallows a failure. If you see this, ask the assistant why it was done and decide yourself."
  ],
  [
   "Secrets don’t live in code",
   "API keys, database passwords and tokens are kept in environment variables, usually in a .env file that’s added to .gitignore and doesn’t go into the repository. If a key has ever ended up in a commit or another public place, removing it from the code isn’t enough: the key must be revoked and a new one issued in the service’s dashboard. And remember: anything sent to the browser can be read by any visitor."
  ],
  [
   "An error is a hint",
   "When something doesn’t work, don’t just write “it doesn’t work” to the assistant. Give it the full error text from the console or terminal, the steps that led to it and what you expected to see. Ask it to first name the likely cause and a way to verify it, rather than rewriting code right away. We’ll cover debugging in detail in the quality module, but this habit is needed from day one."
  ]
 ],
 "sx": [
  [
   "A second opinion",
   "A useful technique is to ask the assistant to check code as a reviewer, preferably in a new conversation: “find errors, security problems and places where behavior differs from the task in these changes.” A fresh context doesn’t push the model to defend a solution it already wrote. It’s no substitute for your own check, but a good way to find what you missed."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "A checklist for reviewing AI changes",
   "head": [
    "What to check",
    "How"
   ],
   "rows": [
    [
     "Scope of changes",
     "Diff: does everything relate to the task"
    ],
    [
     "Works per scenario",
     "Run it and go through the done criteria"
    ],
    [
     "Edge cases",
     "Empty input, long text, repeated clicks"
    ],
    [
     "Secrets and access",
     "No keys in code, .env in .gitignore"
    ],
    [
     "Dependencies",
     "New packages are real and actually needed"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: explain changes before accepting",
   "text": "Explain the changes in this diff for a beginner:\n1. Which files changed and why, for each.\n2. What each changed function does — with line references.\n3. On what inputs the code could break.\n4. Are there new dependencies, secrets in code\n   or removed checks?\nDon’t fix anything — just explain."
  },
  {
   "kind": "code",
   "title": "A secret in code vs in an environment variable",
   "text": "// Bad: the key will end up in the repository\nconst apiKey = 'sk_live_example';\n\n// Good: the key is read from the environment on the server\nconst apiKey = process.env.PAYMENT_API_KEY;\nif (!apiKey) throw new Error('PAYMENT_API_KEY is not set');\n\n// .gitignore should contain the line: .env"
  }
 ],
 "cs": {
  "title": "Example: a “quick” login form fix",
  "before": "They asked the assistant to stop the error message on the login form from flickering. It replied that everything was done, and the form indeed stopped flickering.",
  "after": "In the diff they noticed that along with the animation, the empty-password check was removed, and the request address was changed in another file. They asked it to explain each change and revert everything unrelated to the task.",
  "result": "The edit shrank to a single stylesheet file. The password check stayed in place, and the team got into the habit of looking at the diff before accepting any changes."
 },
 "err": [
  "Accepting changes wholesale without looking at the diff and the list of affected files",
  "Believing the assistant’s explanation without checking it by running on the same data",
  "Letting new dependencies through without checking that the package exists and is needed",
  "Removing a leaked key from the code without revoking it in the service’s dashboard"
 ],
 "why": "AI code errs not randomly but typically: extra edits, invented packages, missed edge cases, simplification at the expense of security. The diff shows where to look, running shows the facts, and a checklist covers blind spots. Together they let you check code faster than writing it yourself.",
 "q": [
  [
   "What’s the main question to ask of a diff?",
   [
    "Is the code nicely written?",
    "Does everything that changed relate to the task?",
    "How many lines were added and removed in each file?",
    "Did the build pass without warnings?"
   ],
   1,
   "If five files changed for a button fix, find out why before accepting."
  ],
  [
   "How should you check an assistant’s explanation of code?",
   [
    "Trust it if it sounds confident, detailed and has no caveats",
    "Ask the same question in a new chat and compare",
    "Run the code on the inputs the explanation mentions",
    "Ask the assistant to comment every line"
   ],
   2,
   "The explanation can be wrong too."
  ],
  [
   "A key ended up in a public commit. What must you do?",
   [
    "Delete it from the code with a new commit — that’s enough to stay protected",
    "Make the repository private later",
    "Rewrite history so the commit disappears",
    "Revoke the key and issue a new one in the service’s dashboard"
   ],
   3,
   "Once a key is public, removing it from code isn’t enough."
  ],
  [
   "Which change is a red flag?",
   [
    "A new dependency you didn’t ask for",
    "A renamed CSS class in one file of the project",
    "A fixed typo in a comment on the payment function",
    "A changed import order in one file"
   ],
   0,
   "Check that the package exists and is widely used — the model can invent names."
  ]
 ]
}, "en");
