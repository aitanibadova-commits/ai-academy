/* English lesson script and theory: claude-mastery-3-4 (translation of data/scripts/claude-mastery/3-4.js; q — check questions). */
Content.script("claude-mastery-3-4", {
 "lead": "Code review is checking code changes before they get into the main branch. Claude is well suited to the role of first reviewer: it reads changes quickly and finds logic errors and missing checks. But a review that produces fifty minor comments is useless. In this lesson we learn to get a review from Claude that finds what matters.",
 "hook": "You ask Claude to check your code and get a long list: rename a variable, add a comment, split a function, extract a constant. Among twenty style comments, one real one gets lost: with an empty order list, the function crashes. You skim the list — and miss exactly that one.",
 "learn": [
  "Frame a review task focused on bugs rather than matters of taste",
  "Require a concrete failure scenario and a severity level for every finding",
  "Build Claude’s review into your process: before a commit and before a pull request"
 ],
 "s": [
  [
   "Review means finding bugs",
   "The goal of a review isn’t to make code prettier but to keep a problem out of the working branch. Tell the model this explicitly: “Look for bugs that will lead to incorrect behavior: logic, edge cases, error handling, security. No style comments — the linter checks those.” Without such a focus, the model tries to be helpful about everything and buries you in trivia."
  ],
  [
   "Give the context of the change",
   "A reviewer who doesn’t know why the code was written can only check syntax. Say what problem the change solves and what the constraints are: “This fixes double charging on repeated payment. A repeated request with the same ID must not create a second payment.” Now Claude checks not just the code but whether the code solves exactly this problem."
  ],
  [
   "A failure scenario for each point",
   "The most useful requirement for a review is to describe a concrete scenario for each comment: what input or state leads to what incorrect result. “A bug is possible” isn’t a finding. “If the cart is empty, the function divides by zero and returns a server error” is. Findings without a scenario often turn out to be false, while those with one are easy to verify."
  ],
  [
   "Severity levels",
   "Ask it to sort the findings by level: critical — will break functionality or security; important — a bug in a rare but real case; worth noting — worth fixing, but can wait. And to order them from most serious. Then you read the first points carefully and decide what to tackle now, rather than drowning in a uniformly formatted list."
  ],
  [
   "Review in Claude Code",
   "In Claude Code it’s convenient to review directly from the changes in the repository: “Look at my uncommitted changes and check them for bugs,” or “Check the changes in this branch against main.” The agent will read the changes itself and open related files to understand the context: where the changed function is called, which tests cover it. In a chat you’d have to pass all of this by hand."
  ],
  [
   "A fresh look",
   "If code was written with Claude in the same session, a review there is weak: the model sees its own reasoning and tends to consider the solution correct. For a check, open a new session with a clean context and provide only the changes and the task description. A fresh reviewer who doesn’t know how the author arrived at the solution more often notices missed cases. The same rule holds for people."
  ],
  [
   "Verify the findings",
   "The model can be wrong in a review too: mistake normal behavior for a bug or miss a check in another file. For serious findings, ask for proof: “Write a test that reproduces this failure.” If the test fails, the problem is real, and the test stays as protection against regression. If it doesn’t, the comment can be closed. That way a review turns into verified facts."
  ],
  [
   "Review in the team process",
   "Claude Code can be connected to GitHub so it checks pull requests and leaves comments right in them. It’s a good first filter: obvious bugs are found before a colleague opens the code. But responsibility for merging stays with people. Agree in the team that automated review supplements human review, and that the review criteria are written in the instructions Claude uses."
  ]
 ],
 "sx": [
  [
   "Your own review instructions",
   "If the project has typical mistakes — forgotten access checks, database queries in a loop, unhandled time zones — write them into review instructions or CLAUDE.md. Save the review request as a custom project command, which we discussed in the lesson on the repository and CLAUDE.md. Then every check follows one checklist, and the review becomes stable rather than dependent on wording."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A review request",
   "text": "Check the changes in this branch against main.\nThe change’s goal: a repeated payment with the same ID\nmust not create a second payment.\nLook only for behavior bugs: logic, edge cases,\nerror handling, security. Don’t comment on style.\nFor each finding: file and line, failure scenario\n(what data → what wrong result), severity.\nSort from critical down. If there are no bugs, say so."
  },
  {
   "kind": "split",
   "title": "A noisy review vs a review that matters",
   "bad": "Rename the variable data.\nAdd a comment to the function.\nExtract the number 100 into a constant.\nThe condition could be simplified.\nThere may be an error in the calculation.",
   "good": "Critical: with an empty cart, the discount calculation divides by zero — a request with an empty cart returns a server error.\nImportant: a repeated payment request within a second creates a second payment — there’s no ID check before writing.",
   "note": "A failure scenario and a severity make a finding verifiable."
  },
  {
   "kind": "flow",
   "title": "Review with Claude in the workflow",
   "steps": [
    "Describe the change’s goal and constraints",
    "Run the review in a new session with a clean context",
    "Get findings with failure scenarios and severity",
    "Confirm important findings with a test",
    "Send the pull request to a colleague for review"
   ]
  }
 ],
 "cs": {
  "title": "Example: reviewing a payments fix",
  "before": "A developer asked Claude to “check the code” in the same session where he wrote it. He got style comments and approval of the logic, and the repeated-payment bug went on to a colleague’s review.",
  "after": "He started running reviews in a new session: with the task description, a focus on behavior bugs, a failure scenario and severity. He confirmed critical findings with a test.",
  "result": "The repeated-request bug was found before the pull request, and the test for it stayed in the project. The colleague at review discusses architecture instead of catching obvious failures."
 },
 "err": [
  "Asking to “check the code” without a focus and drowning in style comments",
  "Not saying what problem the change solves and getting only a syntax check",
  "Reviewing in the same session where the code was written — the model defends its solution",
  "Taking findings on faith without confirming serious ones with a test"
 ],
 "why": "Without a frame, the model tries to improve everything at once, and the important gets lost in trivia. A focus on behavior bugs and the requirement of a failure scenario cut out matters of taste and false findings. A clean context removes the author’s bias, and a test turns the reviewer’s assumption into a verified fact.",
 "q": [
  [
   "What should a review request focus on?",
   [
    "Variable names, comments and consistent code style",
    "Behavior bugs: logic, edge cases, error handling, security",
    "On shortening the code and removing extras",
    "On formatting and indentation"
   ],
   1,
   "Style is checked by the linter."
  ],
  [
   "What makes a finding verifiable?",
   [
    "A “critical” label at the start of the comment",
    "A long, detailed explanation of why the code is bad and how it should be rewritten",
    "A concrete failure scenario: what input leads to what wrong result",
    "A link to the relevant docs section"
   ],
   2,
   "Findings without a scenario often turn out to be false."
  ],
  [
   "Why review in a new session?",
   [
    "New sessions use a better model that loads fresh updates and code-review rules",
    "Review costs less in a new session",
    "The old session no longer remembers the changes",
    "The model in the same session sees its own reasoning and tends to defend the solution"
   ],
   3,
   "A fresh reviewer more often notices missed cases."
  ],
  [
   "How do you confirm a serious finding?",
   [
    "Ask for a test that reproduces the failure",
    "Ask Claude how confident it is in the finding",
    "Ask for a second review in the same session",
    "Rerun the review and see if it comes up again"
   ],
   0,
   "If the test fails, the problem is real, and the test stays as protection."
  ]
 ]
}, "en");
