/* English lesson script and theory: claude-mastery-3-2 (translation of data/scripts/claude-mastery/3-2.js; q — check questions). */
Content.script("claude-mastery-3-2", {
 "lead": "When Claude Code works in one project for weeks, it’s important that it knows the project’s rules and handles the change history carefully. In this lesson we set up project memory with a CLAUDE.md file, cover working with git — branches, commits, history — and learn to split large tasks so changes are easy to review and roll back.",
 "hook": "Every session you explain to the agent again that tests are run with a special command, that the project uses a particular import style and that the migrations folder must not be touched by hand. And one day the agent changes thirty files in one task, and you can’t tell which edit broke the build, because it all sits in one lump without commits.",
 "learn": [
  "Create and maintain a CLAUDE.md with the project’s commands, rules and prohibitions",
  "Run the agent’s work through branches and small commits that are easy to review and roll back",
  "Use git history and the agent to find the causes of bugs and get to know the code"
 ],
 "s": [
  [
   "CLAUDE.md is project memory",
   "CLAUDE.md is a file at the project root that Claude Code reads at the start of every session. It holds what the agent must always know: how to run the build and tests, where things are, what style rules are used, what must not be done. In essence these are project instructions, as in the lesson on projects in the app, only for code. The /init command will create a first version based on an analysis of the repository."
  ],
  [
   "What to write in CLAUDE.md",
   "A good CLAUDE.md is short and concrete. Commands: how to build, how to run tests, the linter. Architecture in two or three lines: where the frontend is, where the API is, where shared utilities are. Rules: code style, naming, how to write tests. And prohibitions: don’t touch generated files, don’t change migrations, don’t add dependencies without agreement. Don’t write the obvious — every line should change the agent’s behavior."
  ],
  [
   "Update it as you work",
   "The best source of rules is the agent’s mistakes. If it runs tests with the wrong command a second time or puts files in the wrong place, add a rule to CLAUDE.md. You can ask the agent directly: “Add a rule to CLAUDE.md: new components go in the features folder, not components.” Keep the file in the repository, and the whole team gets the rules, not just you."
  ],
  [
   "A branch per task",
   "Before the agent starts changing code, create a separate branch or ask it to: “Create a branch for the report export task.” The main branch stays clean, and if you don’t like the result, the branch can simply be deleted. This is especially important when you try a bold approach: an experiment in a separate branch costs nothing and breaks nothing."
  ],
  [
   "Small commits",
   "Ask the agent to record changes in small logical steps: “First add the export function with tests and commit. Then hook it up to the interface in a separate commit.” Claude Code will write a clear commit message describing the change itself. Small commits are easy to read, easy to review and easy to roll back if something went wrong at some step."
  ],
  [
   "History as a source of knowledge",
   "Git stores not just code but the reasons for changes. The agent can read the history: “Look at the history of the tax calculation file. When and why did the rounding logic change?” Or to find a regression: “A test broke after the latest commits. Find which commit broke it and explain why.” This is faster than going through the history by hand, especially in an unfamiliar project."
  ],
  [
   "Large tasks in parts",
   "A task for the whole evening shouldn’t be handed over in one request. First ask the agent to break it into steps, each of which can be checked separately, and save the plan to a file. Then carry out the steps one by one: step, tests, commit, your review. If the session gets long, clear the context and continue from the saved plan. A plan in a file survives clearing; session memory doesn’t."
  ],
  [
   "Recurring instructions",
   "If you regularly give the agent the same long instruction — prepare a release, update dependencies, review changes before a pull request — save it as a custom project command. Then the whole procedure runs with one short command and is carried out the same way every time. Like CLAUDE.md, such commands can be stored in the repository and shared with the team."
  ]
 ],
 "sx": [
  [
   "Several tasks in parallel",
   "Sometimes you want the agent to do two independent tasks at once. Separate working copies of the repository are handy for this — the git worktree mechanism: each copy on its own branch, each with its own Claude Code session running. The agents don’t get in each other’s way and don’t touch the same files. Start with two sessions: you’ll still have to review the results."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "An example CLAUDE.md",
   "text": "# Project: reporting service\n\n## Commands\n- Tests: npm test (one file: npm test -- path/to/file)\n- Linter: npm run lint, run before every commit\n\n## Structure\n- src/api — endpoints, src/features — UI modules\n\n## Rules\n- Format dates only via utils/formatDate\n- New code comes with tests next to the file\n- Don’t touch src/generated or migrations in db/migrations"
  },
  {
   "kind": "flow",
   "title": "A task in the repository step by step",
   "steps": [
    "A branch for the task",
    "A plan of steps saved to a file",
    "A step: edit and tests",
    "A commit with a clear message",
    "Your review and the next step"
   ]
  },
  {
   "kind": "split",
   "title": "One big lump vs small commits",
   "bad": "Build report export to CSV and Excel, update the interface and the docs.",
   "good": "Create a branch for the export.\nStep 1: a CSV export function with tests, commit.\nStep 2: an export button in the interface, commit.\nStep 3: Excel as a separate task after review.",
   "note": "Small steps are easy to review and roll back one at a time."
  }
 ],
 "cs": {
  "title": "Example: an agent in a project with special rules",
  "before": "In every session the agent ran tests with the wrong command, formatted dates its own way and once edited a generated file that gets overwritten at build time.",
  "after": "The team created CLAUDE.md with /init and added the commands, a rule on date formatting and a ban on generated files. Work moved to branches and small commits.",
  "result": "The agent follows the project rules from the first minute, and a wrong step is rolled back with one commit. New rules are added to CLAUDE.md after every repeated mistake."
 },
 "err": [
  "Writing generic words in CLAUDE.md instead of concrete commands, rules and prohibitions",
  "Letting the agent work directly in the main branch without a separate branch per task",
  "Piling up dozens of changes without commits — later you can’t find what broke the build",
  "Keeping a large task’s plan only in session memory and losing it after clearing"
 ],
 "why": "The agent doesn’t remember past sessions, so everything permanent must live in files: rules in CLAUDE.md, the plan in a task file. Git adds safety: branches isolate experiments, small commits make each step reviewable, and the history explains why the code became what it is.",
 "q": [
  [
   "What is CLAUDE.md for?",
   [
    "Store access keys for the project’s services",
    "A changelog for users: what’s new in each version, with dates and ticket numbers",
    "A project description for users on GitHub",
    "Project memory the agent reads every session: commands, structure, rules, prohibitions"
   ],
   3,
   "Every line should change the agent’s behavior."
  ],
  [
   "When should you add a rule to CLAUDE.md?",
   [
    "When the agent repeats the same mistake",
    "Before the project starts, as many as possible",
    "When the agent writes code in a different style",
    "Once a month, after review"
   ],
   0,
   "The best source of rules is the agent’s mistakes."
  ],
  [
   "Why ask the agent for small commits?",
   [
    "Without small commits the agent can’t roll back a mistake",
    "They are easy to read, review and roll back step by step",
    "That way the agent makes fewer code mistakes",
    "They save disk space and room in the repository history"
   ],
   1,
   "Only the failed step needs to be rolled back."
  ],
  [
   "Where should a large task’s plan be kept?",
   [
    "In the session’s memory until the task is done",
    "In the first message of the session",
    "In a file in the repository",
    "In the developer’s personal notes outside the repo"
   ],
   2,
   "A plan in a file survives clearing the context."
  ]
 ]
}, "en");
