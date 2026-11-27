/* English lesson continuation (+5 min): ai-business-2-2 (translation of data/ext/ai-business/2-2.js). */
Content.ext("ai-business-2-2", {
 "s": [
  [
   "How to measure time savings",
   "Time savings are easy to overestimate if you just ask participants. It’s better to measure: the time from receiving a task to the result according to system data, or a sample measurement on several tasks before and during the pilot. Also account for the time spent checking and fixing AI output. Sometimes a draft is written instantly, but editing it takes as long as writing from scratch, and there are no savings."
  ],
  [
   "The novelty effect",
   "In the first weeks, participants may work differently simply because they’re being watched and the tool is new: some are excited, some are cautious. So don’t draw conclusions from the first days. Look at the trend: if the result holds or grows toward the end of the pilot, that’s a good sign. If there was a spike at the start and a decline later, the effect may have been due to novelty."
  ],
  [
   "Quality, not just speed",
   "A speedup is valuable only if quality didn’t drop. Assess quality on a sample: an expert blindly compares results with and without AI, not knowing which is which. This costs more than just counting time, but it protects against a situation where work became faster and worse. For customer-facing tasks, also look at repeat contacts and complaints: they show real quality."
  ],
  [
   "The cost of a full rollout",
   "A pilot shows the effect, but not the whole cost. Before deciding to scale, calculate: licenses or API calls for all users, integration with systems, maintaining the knowledge base, training, quality control, people’s time for checking. Compare with the value of the savings. Sometimes a pilot succeeds but a full rollout doesn’t pay off at the current scale, and that’s important to know in advance."
  ],
  [
   "What to record at the end",
   "Write up the pilot results as a short document: goal and hypothesis, participants and timeframe, metrics before and after, feedback, problems and how they were solved, cost, the decision and its justification. Such a document isn’t only for management. It becomes a template for future pilots and protects against repeating mistakes. A year later no one will remember the details, but the document will remain."
  ],
  [
   "Scaling step by step",
   "Even after a successful pilot, don’t turn the solution on for everyone at once. Expand step by step: the next department, then another, watching the metrics at each stage. New users may work differently from pilot participants, and problems that didn’t show up in a small group become visible in a large one. Step-by-step scaling lets you catch them before they affect the whole company."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a pilot of AI summaries for the purchasing department",
  "task": "The purchasing department spends a lot of time comparing supplier quotes: each arrives in its own format, and a manager manually consolidates the terms into a table. The proposal is to try AI that extracts the terms from quotes and prepares a comparison table.",
  "steps": [
   [
    "Formulate the hypothesis and metrics",
    "Hypothesis: AI will reduce the time to prepare a quote comparison without more errors in the terms. Result metrics: time from receiving the last quote to a finished table, the share of tables without corrections. Risk metrics: the number of errors in prices, deadlines and payment terms found during review. Criteria: we scale if time dropped noticeably and errors are no higher than with manual work."
   ],
   [
    "Collect the baseline",
    "For two weeks before the pilot, managers record the time for each comparison and the number of corrections the department head finds during review. It turns out manual work isn’t error-free either: several tables had typos in deadlines. This matters: AI should be compared not with an ideal but with the real error level."
   ],
   [
    "Run the pilot",
    "Four managers work with AI and four the old way, for a month. AI extracts the terms into a table, while totals and price comparison are calculated by a formula, not the model. The manager checks each row against the original quote. All corrections are logged with the error type: the model missed a term, misread it, or matched it incorrectly."
   ],
   [
    "The checkpoint",
    "After two weeks it’s clear that AI often confuses payment terms written in small print at the end of a document. We refine the prompt: look for the payment terms section separately and quote it. After the fix, errors of this type become noticeably fewer. We record the change in the pilot log so it’s taken into account when summing up."
   ],
   [
    "Result and decision",
    "By the end of the month, comparison preparation time in the AI group is noticeably lower than in the control group, and errors are no higher. Feedback: the savings are tangible, but checking is still needed. We calculate the cost of rolling out to the whole department and compare it with the savings. The decision: scale, with mandatory checking of every row and a monthly error review."
   ]
  ]
 },
 "faq": [
  [
   "How long should a pilot last?",
   "Long enough to get through the adjustment period and accumulate a noticeable number of tasks for comparison. For frequent tasks that may be a few weeks, for rare ones longer. The most important thing is to set the timeframe in advance and not extend the pilot indefinitely. If there’s little data by the end, that’s a sign the task chosen is too rare and should be reconsidered."
  ],
  [
   "What if there’s no control group?",
   "Compare with the pre-pilot baseline, but be careful: workload, season or the mix of tasks may have changed in the meantime. You can use an alternating design: participants work a week with AI, a week without, several times over. This partly removes the influence of external factors. In any case, describe in the results why the comparison may be imprecise."
  ],
  [
   "What if the pilot results are ambiguous?",
   "Look at where exactly there’s an effect and where there isn’t. AI often works well on one type of task and poorly on another. Then a sensible decision is to scale where the effect is confirmed and refine or drop it for the rest. If the ambiguity comes from too little data, a short repeat pilot is better than a decision by guesswork."
  ],
  [
   "Should skeptics be included in the pilot?",
   "Yes. If only enthusiasts take part, the results will be better than in a real rollout to everyone. Skeptics look for errors more carefully and speak more honestly about inconveniences. Their participation makes the conclusions more reliable and helps find problems early. And if the tool convinced a skeptic, that’s the best argument for the rest of the team."
  ]
 ]
}, "en");
