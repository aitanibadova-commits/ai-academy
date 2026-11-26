/* English lesson continuation (+5 min): ai-agents-2-3 (translation of data/ext/ai-agents/2-3.js). */
Content.ext("ai-agents-2-3", {
 "s": [
  [
   "Reflection for code",
   "In coding tasks reflection is especially effective because the critic has an objective signal. The agent writes a function, then code runs the tests, and the error messages are passed to the model along with the code: “Test such-and-such failed with this error; fix it.” This is far more reliable than asking the model to “check its code”. If there are no tests, you can ask the model to write them first, and then the code that passes them."
  ],
  [
   "Scoring with a rubric",
   "For texts it helps for the critic to score each criterion separately rather than give one overall score. For example: matches the data, length, tone, mandatory elements — each yes or no with an explanation. Such an answer is easy for a program to process: if every item is yes, the text is ready; if not, it is clear what to fix. A rubric makes the critic’s work transparent and comparable across iterations."
  ],
  [
   "Reflection can make things worse",
   "Sometimes a text gets worse after revision: fixing one remark, the generator breaks something else, or the critic mistakes a good phrase for a violation. So compare versions: check the revised one against the same criteria as the draft and keep whichever has fewer violations. If a revision didn’t improve the score, there is no point accepting it just because it is newer."
  ],
  [
   "Human edits as criteria",
   "The best source of criteria for a critic is the edits people make to the agent’s work. Collect an editor’s corrections over a couple of weeks and see which repeat: a forgotten warning, unnecessary adjectives, a wrong price format. Each recurring correction becomes a criterion. The critic gradually learns to see what an experienced person sees, and the number of edits falls."
  ],
  [
   "The cost of reflection",
   "Reflection increases the number of model calls per task two- or threefold. To make it pay off, you don’t have to run it every time: only for tasks where simple code checks found suspicious spots, or only for texts going to publication. A fast, inexpensive model is sometimes enough for the critic if the criteria are clear. Count the cost together with the people’s time saved."
  ],
  [
   "Reflection before action",
   "A special case is checking a plan before the agent does something irreversible. The agent draws up a plan of actions, and a critic checks it for risks: does it delete too much, send an email to the wrong recipient, exceed its permissions? Only then is the plan executed. This is cheap, because the text of the plan is checked rather than its consequences, and it protects against errors that are hard to fix later."
  ]
 ],
 "walk": {
  "title": "Walkthrough: SQL queries for managers’ questions",
  "task": "The analytics team wants an agent to answer managers’ questions about sales by writing SQL queries against the database itself. Early tests showed that about a third of the queries either fail with an error or count the wrong thing — for example, including cancelled orders. Reflection needs to be built in.",
  "steps": [
   [
    "A draft query",
    "The agent receives the manager’s question and a description of the tables with notes on the fields: what each order status means, what units amounts are in. It writes an SQL query and a short explanation of what the query counts. The explanation matters: the critic and a person use it to check the meaning, not just the syntax. The query isn’t shown to the manager yet."
   ],
   [
    "Run on a test database",
    "The query runs on a copy of the database with limits on time and number of rows. If it fails, the error message goes to the generator: fix the query, here is the error text. This is the first and most objective signal. Most syntax errors and wrong field names are fixed right here, without the critic."
   ],
   [
    "The critic checks the meaning",
    "If the query ran, the critic receives the manager’s question, the query, the explanation and the first rows of the result. Its criteria: are only completed orders counted, does the period match the question, is the data grouped correctly, are there no duplicates from table joins? It answers “no remarks” or lists violations with a concrete fix."
   ],
   [
    "Revision and a limit",
    "The generator revises the query according to the remarks, and the loop repeats. At most two iterations. If the critic still sees a problem after them, the manager gets the answer “needs an analyst’s review”, and the analyst gets the question, the query and the remarks. The manager doesn’t receive a wrong figure, and the analyst doesn’t have to start from scratch."
   ],
   [
    "A question set for testing",
    "We collect fifty typical manager questions with correct answers calculated by analysts by hand. We run the system with and without reflection. We compare how many answers are correct in each version and what each costs. If reflection noticeably improves accuracy, we keep it; the set is then used for testing after any change."
   ]
  ]
 },
 "faq": [
  [
   "How is reflection different from asking “check yourself” in the same prompt?",
   "A request in the same prompt makes the model check a result it is still writing, and it rarely notices its own mistakes. A separate call sees the finished result as a whole and has its own job — finding violations. Most importantly, external checks can be added between calls: running code, comparing with data. That is why a separate step works noticeably better."
  ],
  [
   "Does the critic need a stronger model?",
   "Not necessarily. If the criteria are clear and the check is mostly mechanical, a fast model is enough. If meaning has to be judged — for example, whether a query actually answers the question — a strong model is usually more reliable. Test on your own task set: compare critics and see which finds more real problems and nitpicks less without reason."
  ],
  [
   "Can the critic and the generator be the same model?",
   "Yes, it is a common and workable option: one model with different prompts. What matters is that the critic’s prompt sets a different role and clear criteria. Sometimes using a different model for critique helps reduce the risk of shared blind spots, but it isn’t required. The essentials of reflection are a separate step and good criteria."
  ],
  [
   "How do I know reflection has stopped helping?",
   "Watch two things: how often the critic finds violations and how often revision actually removes them. If the critic almost always answers “no remarks”, the generator may already cope on its own, and reflection can run less often. If revisions don’t reduce the number of violations, the problem is in the generator or the criteria, and the approach needs changing rather than more iterations."
  ]
 ]
}, "en");
