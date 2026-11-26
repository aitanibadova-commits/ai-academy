/* English lesson continuation (+5 min): claude-mastery-5-3 (translation of data/ext/claude-mastery/5-3.js). */
Content.ext("claude-mastery-5-3", {
 "s": [
  [
   "A rhythm of reviews",
   "One final review is useful, but the process lives longer than the course. Agree with yourself on a rhythm: a short look at the manual queue and logs once a week and a full review against the four criteria once a month or after any noticeable change. A noticeable change is a model switch, a major prompt edit, a new type of incoming data. Put the review in your calendar like an ordinary meeting, or it will only happen when something breaks."
  ],
  [
   "The manual queue as a source of tests",
   "The most valuable material for improvements is already collecting itself — the manual queue. Every request that ended up there shows a case where the automation couldn’t cope or hesitated. After a person handles it, the case has a correct answer, and it’s worth adding to the test set. That way the set grows from real difficulties rather than invented examples and with each cycle reflects your stream more accurately."
  ],
  [
   "Switching models without surprises",
   "Sooner or later you’ll want to move to a new model, or be forced to when the old one is retired. The procedure is always the same. Change the model name in the single setting. Run the test set and compare with the previous run. Look not only at correctness but at format, answer length and token spending in usage. If something got worse, fix the prompt first, and only then switch production."
  ],
  [
   "A project you can hand over",
   "Check whether a colleague could maintain your project without you. For that, next to the code there should be: the task spec, the test set, a guide to handling the manual queue, the prompt’s change history and a description of where the key is stored, without the key itself. Try a simple test: give these materials to a colleague and ask them to run the test set. Every question they ask is a gap in the documentation."
  ],
  [
   "An improvement that made things worse",
   "Sometimes an edit that fixes one error breaks something elsewhere. You added a rule for English emails, and some non-English ones started going to the wrong category. So after every improvement, compare the whole test set, not just the cases the edit was for. If the overall result got worse, roll back to the previous prompt version and look for more precise wording. Version history makes such a rollback a one-minute job."
  ],
  [
   "Where to go next",
   "After the course you have a foundation on which more complex things rest. The next step in the API is chains of several requests where one step prepares data for another, and agents that plan the sequence of tool calls themselves. In Claude Code — custom commands and project rules for recurring coding tasks. But start anything new the same way as in this module: with a real task, a spec, a test set and verification."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a monthly review of the automation",
  "task": "The request-sorting script has been running for a month. We need to carry out a scheduled review in one working hour: gather facts on the four criteria, find the main cause of problems and come out with a short plan rather than a feeling that everything is fine.",
  "steps": [
   [
    "Gather the facts",
    "Before the review we export from the month’s logs: the number of requests processed, the share that went to the manual queue, total tokens and the share of cache reads. We run the test set on the current prompt version. We open the manual queue and write out the last fifteen to twenty cases with the person’s decision. With these facts the review takes an hour; without them it becomes an exchange of impressions."
   ],
   [
    "Find recurring causes",
    "We sort the manual-queue cases by cause: an unclear category, an email in another language, an empty email, a network failure. Usually one or two causes cover most cases. That’s where the effort should go. We note one-off strange emails but don’t try to close each with a rule: an instruction that grows for the sake of exceptions starts confusing the model on ordinary cases."
   ],
   [
    "Check security and costs",
    "We check whether new actions without a person appeared over the month and whether the set of data going to the model changed. We check that the key is still stored only in an environment variable and hasn’t ended up in the logs. On costs, we check whether the cache-read share dropped and whether input length grew. Any unexpected change is written down as a question."
   ],
   [
    "Write the month’s plan",
    "We choose two or three improvements and write them as checkable actions. For example: add a description of the differences between two confused categories, with examples, to the instruction; add all manual-queue cases with the person’s decision to the test set; set up a notification if the queue grows faster than usual. For each item we state how we’ll know it worked."
   ],
   [
    "Record the outcome",
    "We write a short review report into the process document: date, facts, causes found, plan and prompt version at the time of review. Next time we start by checking the previous plan: what was done and whether it helped. Such a chain of reports shows how the process changes over time and keeps the same problem from quietly coming back."
   ]
  ]
 },
 "faq": [
  [
   "What if the review shows the automation doesn’t pay off?",
   "That’s a valuable result too. Look at what exactly doesn’t pay off: perhaps the problem is in one part, such as validation that’s too strict, sending half the requests to a person. Then that part is worth reworking. But if the task turned out too rare or too varied, honestly return it to a manual scenario with a good template in a Claude project. The experience with the spec and test set won’t be lost."
  ],
  [
   "How do I know the test set is big enough?",
   "There’s no exact number. The guideline: the set should represent all categories and all types of hard cases you’ve met in practice, each with more than one example. If test-set runs are consistently good but new errors appear in the live stream, the set doesn’t cover reality and needs topping up from the manual queue. The set grows along with the process."
  ],
  [
   "What from the course is worth rereading first?",
   "It depends on where you go wrong most often. If results are unstable, go back to the lessons on projects, context and working with documents. If you work with code, review the lessons on Claude Code and code review. If you’re building automation, revisit the whole fourth module: the request, tools and caching are the foundation of any reliable script. And keep the course map from this lesson at hand."
  ]
 ]
}, "en");
