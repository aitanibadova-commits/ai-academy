/* English lesson continuation (+5 min): claude-mastery-3-2 (translation of data/ext/claude-mastery/3-2.js). */
Content.ext("claude-mastery-3-2", {
 "s": [
  [
   "There can be more than one CLAUDE.md",
   "Besides the main file at the project root, a CLAUDE.md can be placed in a separate folder, for example next to the frontend or the payments module. Its rules are needed when the agent works on that part of the code. That way the root file stays short and module specifics live next to the modules. There is also a personal user-level file — for your habits that apply in all projects: the language of explanations, message style, favorite tools. Keep team rules in the repository and personal ones with you."
  ],
  [
   "When CLAUDE.md grows too big",
   "A memory file that rules have been added to for years turns into a long document where the important things get lost. Keep in it only what’s needed in almost every task: commands, structure, the main prohibitions. Details — an architecture description, database rules, a style guide — move into the project documentation, and leave a line in CLAUDE.md saying where to find them and when to read them. Every few months reread the file and delete rules that became outdated along with the code."
  ],
  [
   "Prohibitions in settings, not just text",
   "The agent usually follows a rule in CLAUDE.md, but it’s a request, not a lock. For actions that must never happen without a person — force-pushing to the remote, hard-resetting history, deleting branches, publishing — use Claude Code’s permission settings. They can be stored in the repository along with the project, so the restrictions are the same for the whole team. A text rule explains why something isn’t allowed, and a setting guarantees it won’t happen without confirmation."
  ],
  [
   "Merge conflicts",
   "When your branch and the main one changed the same place, git stops with a conflict. The agent helps sort it out well: “Explain each conflict: what was changed in my branch, what in main and why, judging by the commits. Propose a merge option, but don’t apply it without my confirmation.” The last part matters: a conflict often needs a decision about meaning, not a mechanical merge. After resolving, be sure to ask it to run the tests — the conflict may have been resolved syntactically correctly but logically wrong."
  ],
  [
   "Describing changes for people",
   "A good pull request description saves colleagues time on review. Ask the agent to prepare it from the branch’s changes: “Write a description: what problem the change solves, what was done point by point, how to check it manually, what the reviewer should pay attention to.” If the team has a description format or commit message rules, write them in CLAUDE.md and the agent will follow them itself. Reread the description before sending: the agent knows what it changed, but you know better why."
  ],
  [
   "Rolling back without panic",
   "If the agent did something wrong, the first reaction is to ask it to fix it. Sometimes it’s better to simply roll back. When changes aren’t committed yet, they can be discarded with git. When a commit has already been made, it’s safer to create a reverting commit that undoes the changes rather than rewriting history, especially if the branch has already been pushed to colleagues. Ask the agent to explain the rollback options for your situation and choose the safest one. Small commits pay off here: only the failed step gets rolled back."
  ]
 ],
 "walk": {
  "title": "Walkthrough: replacing an outdated function across the project",
  "task": "The project has an old function for formatting money amounts that was decided to be replaced with a new one from a shared library: the old one rounds some values incorrectly. There are several dozen calls to the old function in different modules. We need to replace them all, break nothing and make the changes easy to review.",
  "steps": [
   [
    "A branch and an inventory",
    "We ask the agent to create a separate branch and, without changing anything, find all calls to the old function: “Make a list of places, group them by module, mark calls with non-standard parameters.” We save the list to a plan file in the repository. This is our anchor: we’ll mark progress against it, and it will survive clearing the context if the work stretches over several sessions."
   ],
   [
    "Pin down behavior with a test",
    "Before changing the calls, we ask it to write a test that compares the old and new functions on characteristic values: whole amounts, cents, negatives, very large values, rounding boundary cases. The test will show where behavior really differs. It’s important to understand this in advance: somewhere in the code there may be a calculation that relied on the old rounding."
   ],
   [
    "Replace module by module",
    "We follow the plan module by module: “Replace the calls in the invoices module, run the module’s tests, commit with a message about the replacement in this module.” We mark the module as done in the plan file. Places with non-standard parameters are handled separately, with an explanation from the agent. Small commits let us roll back one module if a problem surfaces there, without touching the others."
   ],
   [
    "Remove the old one and lock in the rule",
    "When all calls are replaced, we ask it to confirm by search that the old function isn’t used anywhere and delete it. We run the full test suite. Then we add a rule to CLAUDE.md: “Format money amounts only with the function from the shared library.” Without this line, in future tasks the agent might write its own formatting based on old patterns in the code."
   ],
   [
    "Prepare for review",
    "We ask the agent to prepare a pull request description: why the replacement, what differs in behavior according to the test, the list of modules, how to check manually. Separately we ask it to list places where behavior changed noticeably for the user. The reviewer gets not a wall of changes but a sequence of clear commits with explanations and can review the work step by step."
   ]
  ]
 },
 "faq": [
  [
   "Can I let the agent push changes to the remote repository itself?",
   "You can, but decide deliberately. Pushing your working branch is usually safe: it will be reviewed through a pull request anyway. But direct pushes to the main branch and forced history rewrites are better left to a person only and locked in through permission settings. A convenient compromise: the agent commits locally and reports that it’s done, and you review the commits and push the branch yourself."
  ],
  [
   "What if not everyone on the team uses Claude Code?",
   "CLAUDE.md and saved commands don’t bother anyone: for others they’re ordinary text files in the repository. What’s more, a good CLAUDE.md is useful for people too — it’s a short cheat sheet of the project’s commands and rules for a newcomer. The main thing is that the agent’s work goes through the same process as people’s work: branches, review, tests. Then colleagues don’t care who wrote the code — what matters is that it’s been checked."
  ],
  [
   "The agent doesn’t follow a rule from CLAUDE.md. Why?",
   "Check how concretely it is worded: “write good code” isn’t a rule, while “format dates only via utils/formatDate” is. See whether it contradicts other lines or your request in the session. If the file is very long, the important part may have gotten lost — shorten it. And remember: a rule in text is an instruction, not a hard restriction. For critical prohibitions, use permission settings."
  ]
 ]
}, "en");
