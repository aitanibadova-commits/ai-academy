/* English lesson script and theory: claude-mastery-3-3 (translation of data/scripts/claude-mastery/3-3.js; q — check questions). */
Content.script("claude-mastery-3-3", {
 "lead": "When you work with Claude Code every day, the same instructions start repeating: how to write tests in this project, how to prepare a release, how to check security. Skills turn such knowledge into reusable sets of instructions that Claude loads when they’re needed. Subagents let you hand off a separate task to a helper with its own context. This lesson covers how to use both mechanisms.",
 "hook": "Every time a release needs preparing, you explain the order to Claude again: bump the version, compile the changelog, run the tests, check the build. Sometimes you forget a step and the release has to be redone. And when you ask it to make sense of a large unfamiliar module, the main conversation fills with hundreds of lines of someone else’s code, and Claude starts losing the thread of the original task.",
 "learn": [
  "Explain what a Skill is and how Claude decides when to use it",
  "Create your own Skill with a clear description, instructions and supporting files",
  "Hand off tasks to subagents to keep the main context clean"
 ],
 "s": [
  [
   "What a Skill is",
   "A Skill is a folder with an instructions file and, if needed, supporting materials: templates, scripts, examples. At the top of the file is a short name and description: when this skill is needed. Claude sees the descriptions of all available skills and loads the full text only when a task fits. That way dozens of instructions don’t sit in the context at once, but the right one is at hand."
  ],
  [
   "The description decides everything",
   "Claude chooses a skill by its description, so it must answer the question “when should I be used.” “Helps with releases” is weak. “Use when you need to prepare a release: bump the version, compile the changelog, check the build before publishing” is strong. A good description names the situations and the words a user usually phrases such a task with. If a skill doesn’t trigger, fix the description first."
  ],
  [
   "The instructions inside",
   "Write the main text of a skill like instructions for a capable colleague: the goal, the order of steps, checks, typical mistakes. There’s no need to explain common knowledge — Claude knows it. What’s needed is what’s specific to your team: where the changelog lives, which command runs the build, which checks are mandatory. A short, precise skill works better than a long guide to everything."
  ],
  [
   "Scripts and materials",
   "You can put scripts in a skill’s folder that Claude runs instead of writing code again, plus document templates and examples. For example, a script that checks the changelog format or a release description template. A script does its job the same way every time, and Claude just calls it. This makes the result more stable and saves context: the script’s code doesn’t need to be read in full."
  ],
  [
   "Project skills and personal ones",
   "Skills can be shared across a project — stored in the repository and available to everyone who works with it — or personal, applying in all your projects. Put team rules like the release procedure in the project so they change along with the code and go through review. Keep personal preferences, such as how you like to format notes, with you."
  ],
  [
   "Subagents: a helper with a clean slate",
   "A subagent is a separate instance of Claude with its own context, its own instructions and, if you like, a limited set of tools. The main Claude hands it a task, the subagent works and returns the result. Everything it read along the way stays with it. This is useful for tasks that require a lot of reading but produce a short result: exploring a module, finding all the places a function is used, checking code for typical mistakes."
  ],
  [
   "When to call a subagent",
   "Subagents are good when a task can be clearly stated and separated: “find all the places we call the payment API and list them with files and lines.” They fit poorly for tasks that need the whole context of the main conversation or a constant dialog with you. Describe the task to a subagent as carefully as a prompt: goal, boundaries, answer format. It doesn’t see your conversation."
  ],
  [
   "Limits and safety",
   "A subagent can be given only the tools it needs: for example, only reading files, without the right to change them or run commands. For skills with scripts, remember: a script runs with your permissions. Don’t install skills from unverified sources, and read what their scripts do. A skill is code and instructions that get access to your project."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A release skill skeleton",
   "text": "---\nname: release\ndescription: Use when you need to prepare a release:\n  bump the version, compile the changelog,\n  check the build before publishing.\n---\n# Preparing a release\n1. Determine the type of changes from commits since the last tag.\n2. Bump the version following semver rules.\n3. Update CHANGELOG using the template templates/changelog.md.\n4. Run scripts/check_release.sh and fix any errors.\n5. Show the result and don’t publish without confirmation."
  },
  {
   "kind": "table",
   "title": "Skill or subagent",
   "head": [
    "",
    "Skill",
    "Subagent"
   ],
   "rows": [
    [
     "What it is",
     "Instructions and materials",
     "A helper with its own context"
    ],
    [
     "When it helps",
     "A recurring sequence of actions",
     "Heavy reading, a short result"
    ],
    [
     "Context",
     "Loaded into the main one",
     "Separate, doesn’t clutter the main one"
    ],
    [
     "Example",
     "The release procedure",
     "Find all payment API calls"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "How Claude uses a skill",
   "steps": [
    "Sees the names and descriptions of all skills",
    "The task matches a description",
    "Loads the skill’s full text",
    "Carries out the steps and runs scripts"
   ]
  }
 ],
 "cs": {
  "title": "Example: releases in a small team",
  "before": "The release procedure is explained anew each time, steps get forgotten, and the changelog is formatted differently each time. Exploring someone else’s module fills the main conversation with code.",
  "after": "A release skill in the repository with a changelog template and a check script. For exploring modules — a read-only subagent that returns a short map.",
  "result": "Releases are prepared in one order and pass the script check, and the main conversation stays focused on the task while the subagent digs into the details."
 },
 "err": [
  "Writing a vague skill description, so Claude doesn’t understand when to apply it",
  "Turning a skill into a long guide to everything instead of short, specific instructions",
  "Installing skills with scripts from unverified sources without reading them",
  "Giving a subagent a task without context, forgetting it doesn’t see the main conversation"
 ],
 "why": "The model’s context is limited, and everything in it affects the answer. Skills solve this with on-demand loading: the context holds descriptions, and the full text appears when needed. Subagents solve the same problem from the other side: heavy side work is done in a separate context, and only the result returns to the main one.",
 "q": [
  [
   "How does Claude decide to use a skill?",
   [
    "By matching the task to the skill’s description",
    "It loads every skill in full at the start of each task",
    "Only when you explicitly name the skill",
    "Based on which files are open in the project"
   ],
   0,
   "That’s why the description must say when to use the skill."
  ],
  [
   "A skill doesn’t trigger when it should. What do you fix first?",
   [
    "The scripts inside the skill",
    "The description",
    "The skill’s folder name",
    "The model the session runs on"
   ],
   1,
   "A good description names the situations and the words users phrase them with."
  ],
  [
   "When is a subagent a good fit?",
   [
    "For a constant back-and-forth dialog with you, over the whole session",
    "For every small question about the code",
    "For a well-defined task with lots of reading and a short result",
    "When it needs the full main conversation with all its decisions"
   ],
   2,
   "Everything it reads stays in its own context."
  ],
  [
   "What must a subagent’s task include?",
   [
    "Nothing — it sees the whole conversation and will work out what’s needed and in what form",
    "Only the file names",
    "A list of all project files",
    "Goal, boundaries and answer format, since it doesn’t see your conversation"
   ],
   3,
   "Describe the task as carefully as a prompt."
  ]
 ]
}, "en");
