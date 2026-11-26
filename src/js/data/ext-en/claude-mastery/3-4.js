/* English lesson continuation (+5 min): claude-mastery-3-4 (translation of data/ext/claude-mastery/3-4.js). */
Content.ext("claude-mastery-3-4", {
 "s": [
  [
   "A separate security pass",
   "A review of “everything at once” often misses vulnerabilities: the model is busy with logic. Make a separate pass with a narrow focus and concrete questions. Where does user data come from, and is it validated before use? Is there an access check on every new action? Do passwords, keys or personal data end up in code, logs and server responses? Are there database queries assembled from strings with user input? A narrow question gets a more attentive answer than a general one."
  ],
  [
   "Reviewing someone else’s pull request",
   "When you review a colleague’s code, you first need to understand the change and only then look for bugs. Ask Claude to walk you through it: “Explain what this pull request does, in what order to read the files and where the main logic change is.” Then: “What questions should I ask the author to understand decisions that aren’t obvious from the code?” Such questions are often more valuable than comments: the author will explain context that neither you nor the model has."
  ],
  [
   "Check the tests too",
   "Tests in a change also need checking: a test that always passes is worse than no test, because it creates false reassurance. Ask: “Do these tests check the behavior stated in the task? Which of them would pass even if the fix didn’t work? Which important cases aren’t covered?” A good check is to ask the agent to temporarily break the fixed code and confirm the new test really fails, then restore everything."
  ],
  [
   "Large changes in parts",
   "A change of hundreds of lines across twenty files is hard to check as a whole for both a person and a model: attention spreads and details get lost. Split the review: first the big picture and architecture, then separate passes over groups of files — data models, business logic, interface. Each group gets its own request with context. And if such large changes appear regularly, it’s a reason to discuss in the team how to split tasks into smaller pull requests."
  ],
  [
   "False findings go into the instructions",
   "The model sometimes repeats the same false comment: for example, demanding a check that in your project is done centrally at the routing level. Don’t argue anew each time. Write into the review instructions: “Authorization is checked in the shared route handler; a separate check in each handler isn’t needed.” That way the review instructions learn from mistakes, like CLAUDE.md, and week by week there’s less noise and more trust in the findings."
  ],
  [
   "The tone of comments",
   "The model’s findings are worded for you, not for a colleague. Before moving them into a pull request, ask it to rewrite: “Phrase these findings as comments to a colleague: friendly, with the reason explained, a question where I might be wrong, and a suggested fix.” A comment like “there’s a division by zero with an empty cart here — maybe add a check before the calculation?” lands better than “critical: bug.” A good review improves both the code and the team’s relationships."
  ]
 ],
 "walk": {
  "title": "Walkthrough: reviewing an access-rights change",
  "task": "A colleague sent a pull request: the documents service gained the ability to share a document with another user for reading or editing. The change touches the data model, request handlers and the interface. We need to review it with Claude Code, find real problems and give the author useful feedback.",
  "steps": [
   [
    "Understand the change",
    "In a new Claude Code session, we switch to the colleague’s branch and ask: “Explain what the change in this branch does relative to main, in what order to read the files, where the key permission-check logic is.” We read the pull request description and compare: does what the author claimed match what the agent sees? A discrepancy between the description and the code is already a first finding."
   ],
   [
    "Review the logic with context",
    "We give the agent the change’s goal and constraints: “A user with read access must not be able to edit or reshare the document. The owner can revoke access at any time.” We ask it to find behavior bugs with failure scenarios and severity, without style comments. For access rights the scenario is especially important: who, what action, what wrong result."
   ],
   [
    "A separate security pass",
    "With a second request we ask it to check only security: is the permission checked on the server in every handler, not just by hiding a button in the interface; can someone else’s document ID be substituted into a request; what happens to access after a user or document is deleted. We ask for every “critical” finding to be confirmed with a test that reproduces the problem."
   ],
   [
    "Check the author’s tests",
    "We ask it to evaluate the tests in the pull request: are the scenarios of revoking access, attempting to edit with read access and attempting to share someone else’s document covered? We ask it to list uncovered cases. If the agent wrote a reproducing test for a critical finding, we save it as a suggestion for the author: the test shows the problem immediately and will stay as protection after the fix."
   ],
   [
    "Write up the feedback",
    "We gather the confirmed findings, sort them by severity and ask for them to be rewritten as friendly comments with an explanation and a suggestion. We add questions for the author about non-obvious decisions. We decide ourselves what blocks the merge and what can be fixed later. The final decision and the tone of communication are ours: Claude prepared the material, and the reviewer remains a person."
   ]
  ]
 },
 "faq": [
  [
   "Will Claude replace reviews by colleagues?",
   "No, and it shouldn’t. Claude is good at finding logic errors, missing checks and uncovered cases, quickly and without fatigue. But a colleague knows what isn’t in the code: product plans, team agreements, the history of past decisions, user expectations. The best scheme is Claude as a first filter that removes obvious problems, and a person who discusses architecture, meaning and trade-offs."
  ],
  [
   "Can I give code under a confidentiality agreement for review?",
   "That’s a question of your company’s rules, not technical possibility. Before using Claude Code on work code, find out which tools are allowed, under which account and on what terms data is processed. Regardless, don’t keep passwords and access keys in code: if they got into the repository, that’s a problem for any review, and they need to be removed and rotated."
  ],
  [
   "Why does the review find different things each time?",
   "The model’s answers aren’t deterministic, and with a broad task it chooses what to pay attention to each time. Make the review more stable: save the request as a project command, list in the instructions the specific classes of bugs to check, and do separate passes with a narrow focus. If an important finding appeared in only one run, that’s no reason to ignore it: confirm or refute it with a test."
  ]
 ]
}, "en");
