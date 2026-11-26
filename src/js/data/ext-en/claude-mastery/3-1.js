/* English lesson continuation (+5 min): claude-mastery-3-1 (translation of data/ext/claude-mastery/3-1.js). */
Content.ext("claude-mastery-3-1", {
 "s": [
  [
   "Anatomy of a good task",
   "A task for the agent has four parts. Goal: what should change for the user or system. Location: where to look, if you know — module, file, function. Constraints: what must not be touched, which approaches don’t fit. Done criterion: how to tell the task is solved. Compare “add form validation” with “in the registration form, check the email format and a password length of at least eight characters, use the existing validation module, don’t change the design, done when the form tests pass.” The agent will carry out the second without unnecessary guessing."
  ],
  [
   "Point to files directly",
   "The agent can search the code itself, but if you know where the problem is, save it the trip. In Claude Code you can reference a file with the @ symbol and a path — the file’s contents go straight into the context. For example: “Look at @src/cart/discount.ts — the discount is calculated twice here.” Then the agent starts in the right place and doesn’t spend time and context reading half the project. If you don’t know where — on the contrary, ask it to first find and show the relevant places."
  ],
  [
   "How to read proposed edits",
   "Before an edit is confirmed, the agent shows exactly what will change. Don’t confirm without looking, but don’t read every line as if in an exam either. Check three things. The file and place being changed are the ones discussed. There are no unexpected changes nearby — removed checks, renames, edits in other functions. The size matches the task: if fixing one condition changes a hundred lines, stop and ask why. An unexpected size is the main sign the agent understood the task differently."
  ],
  [
   "The full error text",
   "When something fails on your side rather than the agent’s, give it the error in full: the message, the stack trace, the command you ran. A paraphrase like “there’s some database error” loses the key things — the file name, the line number, the exact cause. Even better if the agent can reproduce the error itself: “Run npm test and figure out why the checkout test fails.” Then it sees the error first-hand and can verify its fix."
  ],
  [
   "Safety on your computer",
   "The agent runs commands with your permissions, so a few rules are always worth following. Run it in the project folder, not your home folder. Don’t keep plain passwords and access keys in the project; if they’re needed, store them in files that don’t go into the repository, and don’t ask the agent to show them. Read carefully any commands that delete files, change system settings, send something over the network or publish. Don’t grant permission without confirmation for such actions."
  ],
  [
   "Single-command mode",
   "Claude Code can be called not only for a dialog but for a one-off task right from the terminal. The claude command with the -p flag and the request text will carry out the task and print the result. You can feed it another program’s output: for example, pass an error log and ask it to explain the cause. This is handy for short questions and scripts. The full list of options, including continuing a previous session, is shown by claude --help — worth looking at once after installing."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a failing test in an unfamiliar project",
  "task": "A developer was brought onto someone else’s project, and on the very first day the delivery-cost test started failing after the rate data was updated. He’s seeing the code for the first time, and the module’s author is on vacation. Using Claude Code, he needs to understand why the test fails, fix the cause and not break anything else.",
  "steps": [
   [
    "Get oriented without edits",
    "We launch Claude Code at the project root and ask: “Explain how the delivery cost calculation works: where the entry point is, where the rates come from, which tests check it. Don’t change anything.” We get a route through the files. We compare it with what we see ourselves, at least briefly. If the agent refers to nonexistent files or functions, it misunderstood something, and we clarify before moving to edits."
   ],
   [
    "Reproduce the error",
    "We ask the agent to run only the failing test and show the output. We confirm the test command — it’s a safe action and can be allowed for the session. Now the agent and we have the same picture: which test, what expected value and what actual one. This matters more than any guess: from here the conversation is about a specific discrepancy, not “some bug.”"
   ],
   [
    "Find the cause via a plan",
    "We turn on plan mode and ask: “Find the cause of the discrepancy and propose fix options. Separately assess: is the error in the calculation code, or is the test outdated after the rate update?” This is the key question: sometimes the right solution is to update the expectation in the test, not the code. The agent studies the data changes and the logic and proposes a plan. We read it and choose an option, understanding why it’s right."
   ],
   [
    "Fix and check more broadly",
    "We approve the plan and look at the proposed edits: is it the right file, is there anything extra? After the edit, we ask it to run not just this test but all delivery module tests, and then the full suite. If the fix affected something else, we find out right away. We ask the agent to briefly describe what the cause was and what was changed — that’s ready text for the commit message and for the module’s author."
   ],
   [
    "Close the task cleanly",
    "Before finishing, we ask for the final list of changed files and make sure no debugging code or temporary files are left. We save the short explanation of the cause for the module’s author. We clear the context with /clear before the next task. Along the way we note what was missing for a quick start — for example, the command to run a single test. These are candidates for project memory, which we’ll cover in the next lesson."
   ]
  ]
 },
 "faq": [
  [
   "Can the agent accidentally delete important files?",
   "The agent works with your user’s permissions, so in theory it can run any command you’ve allowed. Protection is built in several layers: confirmations for changes and commands, running only in the project folder, and version control in which every change can be rolled back. Don’t allow deletion or system commands without confirmation, and don’t run the agent in folders with data that has no backup."
  ],
  [
   "Do I need to know programming to use Claude Code?",
   "To start, basic terminal skills are enough: going to a folder and running a command. The agent will explain the project’s structure itself and carry out many tasks. But to check its work and understand whether it’s taking the project in the wrong direction, programming knowledge helps a lot. For learning and personal projects you can learn along the way: ask the agent to explain each change in plain words."
  ],
  [
   "The agent says everything is done, but it doesn’t work for me. Why?",
   "Usually the agent checked the wrong thing or checked differently from how you do. It may have run only some of the tests, checked the code without running the application or not accounted for your environment. Don’t argue in words — give a fact: the command you run and the full output. And in future, include a done criterion in the task that matches your real check: “done when the app starts and on the cart page the discount is applied once.”"
  ]
 ]
}, "en");
