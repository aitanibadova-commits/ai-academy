/* English lesson continuation (+5 min): claude-mastery-3-3 (translation of data/ext/claude-mastery/3-3.js). */
Content.ext("claude-mastery-3-3", {
 "s": [
  [
   "A skill from a successful conversation",
   "A good way to create a skill is not to write it from scratch but to extract it from a conversation where the task went well. After a successful release or review, ask Claude: “Describe the procedure we just went through as a skill: when to apply it, the steps, the checks, the mistakes we avoided.” Then edit the result: remove the incidental details of this particular time and keep what will repeat. That way the skill rests on real practice."
  ],
  [
   "Testing a skill",
   "Before sharing a skill with the team, test it on several tasks. Does it trigger when needed, and not trigger when it isn’t? Are all the steps carried out? Try phrasing the task in different words, as colleagues would. If the skill isn’t picked up, fix the description. If it’s picked up but does the wrong thing, fix the instructions."
  ],
  [
   "Several skills together",
   "A task may need several skills at once: for example, a release skill and a documentation formatting skill. Claude can use them together, but the instructions must not contradict each other. Keep each skill focused on one area and don’t duplicate the same rules in several skills. General project rules are better kept in the project memory file we discussed earlier."
  ],
  [
   "Your own subagent with a role",
   "Besides one-off assignments, you can describe a permanent subagent with a role: for example, a code reviewer who checks changes for your team’s typical mistakes, or a researcher who only reads and answers questions about the codebase. In the description, set the role, what it does, which tools it has and in what format it answers. Claude will turn to it when a task fits."
  ],
  [
   "Subagents working in parallel",
   "Several subagents can work simultaneously on independent parts of a task: one explores the payments module, another the notifications module. This speeds up exploring large projects. But the main Claude will still combine their findings, so ask subagents to return results in the same format. And don’t let parallel subagents change the same files: that’s a direct road to conflicts."
  ],
  [
   "Skills beyond code",
   "Skills aren’t only useful to programmers. They can be used for any recurring work with Claude: formatting reports to a company template, preparing emails in a house style, analyzing data by a standard method. The principle is the same: a description of when to apply it, short instructions and templates if needed. If you’ve explained the same thing three times, it’s a candidate for a skill."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a skill and a subagent for reviewing changes",
  "task": "In a team of four developers, review often misses the same problems: no tests for a new function, secrets in configuration, unhandled errors when calling external services. We want Claude to do a first-pass review before a person looks at the code.",
  "steps": [
   [
    "Collect the criteria",
    "We look through comments from recent reviews and write out the recurring ones: no tests, secrets in code, ignored network errors, functions that are too large, no input validation in the API. Each comment becomes a criterion with a short note on why it matters for the project. We end up with a list of eight points."
   ],
   [
    "Describe a reviewer subagent",
    "We create a subagent with the reviewer role: it receives the list of changed files, reads them, checks them against the criteria and returns a table of comments with file, line, criterion and suggestion. We give it only read and code-search tools. It can’t change files, so its work is safe even on other people’s branches."
   ],
   [
    "Wrap it in a skill",
    "We create a “first-pass review” skill: when the user asks to check changes before review, get the list of changed files, pass them to the reviewer, then show a summary and offer to fix what was found. In the skill’s folder we put a script that prints the list of changes relative to the main branch, so this step is always done the same way."
   ],
   [
    "Test on past changes",
    "We run the skill on several old branches where reviewers found problems. We check whether the reviewer finds the same problems and doesn’t flood us with trivia. It turns out it complains about function length in tests too often; we refine the criterion. After two edits, the result matches people’s comments on the main points."
   ],
   [
    "Put it into use",
    "We add the skill and the subagent description to the repository so the whole team has them and they go through review when changed. We agree that the first-pass review runs before a merge request. A month later we check whether there are fewer recurring comments from people and add new typical problems to the criteria."
   ]
  ]
 },
 "faq": [
  [
   "How is a skill different from the project memory file?",
   "The project memory file is always loaded and contains general rules: project structure, commands, code style. A skill is loaded only when a task fits and contains the procedure for a specific type of work. If a rule is needed in almost every task, put it in project memory. If it’s needed only for releases or reviews, put it in a skill."
  ],
  [
   "Is a subagent more expensive than just asking Claude?",
   "A subagent uses its own model calls, so the total cost of a task may be higher. But it saves the main conversation’s context, and that often pays off: the main Claude isn’t overloaded with details and handles the main task better. For small questions a subagent isn’t needed; it’s useful when side work requires a lot of reading."
  ],
  [
   "Can skills be used in an ordinary Claude chat, not just Claude Code?",
   "Skills are available in various Claude products, but the set of capabilities and how they’re connected may differ and change over time. Check the current documentation for the product you use. The idea itself is the same everywhere: a description by which Claude decides when to apply a skill, plus instructions and materials."
  ],
  [
   "How can I tell a subagent did a good job?",
   "Ask it to return not just a conclusion but its support: the files and lines the answer is based on. Then the main Claude and you can spot-check. If a subagent regularly makes mistakes, refine its description: goal, boundaries, format. Remember it doesn’t see the main conversation, so everything needed must be in the task passed to it."
  ]
 ]
}, "en");
