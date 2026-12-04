/* English lesson script and theory: vibe-coding-5-2 (translation of data/scripts/vibe-coding/5-2.js; q — check questions). */
Content.script("vibe-coding-5-2", {
 "lead": "Code review is checking code changes before they become part of the project. In teams a colleague looks at the code; in vibe coding you become the first reviewer, and the second can be the AI itself in the role of a strict checker. We’ll look at how to read changes from the assistant, what to look at first and how to organize review so it takes minutes, not hours.",
 "hook": "You asked the assistant to add a date filter, and it managed. You accepted the changes without looking. A week later it turns out that along the way it renamed a database field, removed a “redundant” permission check and added a new library. Each edit looked reasonable on its own, but nobody saw them — and now it’s unclear which one broke the export.",
 "learn": [
  "Read the diff of AI changes and spot extras: edits outside the task, removed checks, new dependencies",
  "Check changes against a short checklist: task, security, errors, data, simplicity",
  "Use AI as a second reviewer with a separate role and review criteria"
 ],
 "s": [
  [
   "Review looks at changes",
   "In the first module we learned to read code as a whole. Review is a different skill: you look at the diff, the list of changes where removed lines are marked with a minus and added ones with a plus. Cursor and Claude Code show changes before you accept them, and git shows them after. The main question of review: what changed, why, and did it touch anything nobody asked to touch?"
  ],
  [
   "Small portions",
   "A thirty-line change can be honestly checked in a couple of minutes. A thousand-line change across twenty files can’t be checked — it’s accepted on faith. So give the assistant small tasks, accept them one at a time and commit after each checked portion. If AI produced a huge diff, ask it to split it into steps, or roll back and narrow the task."
  ],
  [
   "Edits outside the task",
   "The first thing we look for is changes you didn’t ask for. AI likes to rename, reformat, “improve” neighboring code or delete what it considered unnecessary along the way. Look especially carefully at removed lines: a vanished permission check or error handling doesn’t catch the eye. A rule in the task helps: “change only what’s needed for this task; list any other improvements separately.”"
  ],
  [
   "Security and data",
   "A separate pass covers the risks we discussed in the backend module. Are there keys and passwords in the code? Are permissions checked on the server in new endpoints? Are SQL queries built by concatenating strings? Does the change alter the database structure so that old data is lost? Do passwords and personal data end up in logs? These items take a minute to check and save you from the most expensive mistakes."
  ],
  [
   "New dependencies",
   "If a new library appeared in the changes, ask why it’s needed and whether you can do without it. Every dependency is someone else’s code in your project that has to be updated. Check that a package with that name really exists and is widely used: models sometimes invent plausible names, and attackers register names similar to popular ones. Compare the name with the official documentation."
  ],
  [
   "AI as a second reviewer",
   "Ask the model to check the diff in a separate session, without the history where it wrote this code: that way it’s less inclined to justify its own decisions. Give it a role and criteria: “You are a strict reviewer. Check the changes for bugs, security, unhandled errors and edits outside the task. For each problem, give the file, line, severity and why it’s a problem.” Check every comment yourself: the reviewer makes mistakes too."
  ],
  [
   "Questions instead of guesses",
   "If a line is unclear, don’t accept it silently. Ask the assistant: why is this condition here, what happens if the list is empty, why was this approach chosen. A good answer explains the reason; a muddled answer is a sign the code should be simplified. A rule for yourself: only code you can explain, at least in general terms, gets into the project."
  ]
 ],
 "sx": [
  [
   "Project rules for the assistant",
   "Recurring review comments are worth turning into project rules: Cursor and Claude Code have instruction files the assistant reads in every session. For example: don’t add dependencies without agreement, don’t change the database schema without a migration, check permissions in every endpoint. Then the same mistake appears less often, and review gets faster."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "A checklist for reviewing AI changes",
   "head": [
    "Question",
    "What we look for"
   ],
   "rows": [
    [
     "Does it do what was asked?",
     "The task scenario works, including empty and edge cases"
    ],
    [
     "Are there edits outside the task?",
     "Renames, removed checks, unrelated files"
    ],
    [
     "Is it secure?",
     "Keys in code, server-side permissions, concatenated SQL"
    ],
    [
     "What about errors and data?",
     "Failure handling, migrations, old records"
    ],
    [
     "Could it be simpler?",
     "Duplicates, extra dependencies, tangled conditions"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for an AI reviewer",
   "text": "You are a strict code reviewer. Below is a diff of changes.\nThe task it solves: add a date filter for tasks.\n\nCheck:\n1. Whether the task is solved, including empty and edge cases.\n2. Whether there are changes outside the task.\n3. Security: secrets, permission checks, SQL.\n4. Unhandled errors and risks to data.\n\nFor each problem: file, line, severity\n(critical / important / minor) and why. Don’t edit the code.\n<diff>...</diff>"
  },
  {
   "kind": "flow",
   "title": "Review at the rhythm of vibe coding",
   "steps": [
    "A small task with boundaries",
    "AI makes the changes",
    "You read the diff against the checklist",
    "An AI reviewer in a clean session looks for what was missed",
    "Fixes, a browser check and a commit"
   ]
  }
 ],
 "cs": {
  "title": "Example: a date filter in a task tracker",
  "before": "The assistant’s changes were accepted wholesale without review. Along with the filter, a renamed field, a removed owner check and a new date library got into the project.",
  "after": "They rolled back the change and narrowed the task. They read the diff against the checklist, then gave it to an AI reviewer in a new session, which pointed out an unhandled empty filter. The extra edits were moved into separate tasks.",
  "result": "The filter got into the project as a separate, clear commit, the permission check stayed in place, and the rule “don’t remove permission checks” was added to the project instructions."
 },
 "err": [
  "Accepting AI changes wholesale without opening the diff",
  "Looking only at added lines and missing removed checks and error handling",
  "Asking AI to review code in the same session where it wrote it and accepting comments unchecked",
  "Agreeing to a new library without checking its name and asking why it’s needed"
 ],
 "why": "AI writes code faster than a person can take it in, and confidently makes edits nobody asked for. Reviewing in small portions returns control: every change is visible, understandable and reversible. A second reviewer in a clean session looks without the author’s inertia, and a checklist keeps you from forgetting costly risks.",
 "q": [
  [
   "What should you look at especially carefully in an AI diff?",
   [
    "Removed lines — a vanished permission check or error handling is easy to miss",
    "Only added lines",
    "Only comments and new function names",
    "On the order of the changed files"
   ],
   0,
   "Edits outside the task often hide in deletions."
  ],
  [
   "Why give the assistant small tasks?",
   [
    "AI can’t handle big tasks and cuts its answer off halfway",
    "A small change can be honestly checked; a huge one is accepted on faith",
    "That way the assistant uses fewer tokens",
    "Small tasks build faster"
   ],
   1,
   "Commit after each checked portion."
  ],
  [
   "Why run the AI reviewer in a separate session?",
   [
    "A separate session costs less",
    "It’s faster: a new session doesn’t load the history and replies several times faster",
    "Without the history of writing the code, it’s less inclined to justify its own decisions",
    "The old session can no longer see the changed files"
   ],
   2,
   "Check every reviewer comment yourself."
  ],
  [
   "A new library appeared in the changes. What should you do?",
   [
    "Accept it if it’s popular",
    "Remove it and ask for a version without libraries",
    "Ignore it if the build passes and the tests stay green after the changes",
    "Ask why it’s needed and check the name against the official documentation"
   ],
   3,
   "Models sometimes invent plausible package names."
  ]
 ]
}, "en");
