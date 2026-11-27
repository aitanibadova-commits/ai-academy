/* English lesson continuation (+5 min): ai-analytics-2-1 (translation of data/ext/ai-analytics/2-1.js). */
Content.ext("ai-analytics-2-1", {
 "s": [
  [
   "Primary and secondary data",
   "Primary data is what you collect yourself for your question: a survey, an experiment, an observation. Secondary data was collected by someone else for another purpose: an accounting system, an industry report, open statistics. Secondary data is cheaper and more plentiful, but it answers other people’s questions, and its definitions may not match yours. Primary data fits the task more precisely but takes longer to collect. Often the best option is a combination."
  ],
  [
   "Open data and its pitfalls",
   "Open data from government agencies, industry associations and international organizations is a valuable source for comparison and context. But read the methodology: how it was calculated, what’s included, when definitions changed. A series where the methodology changed midway may show a jump that never really happened. And always keep the source link and download date — data is sometimes revised retroactively."
  ],
  [
   "Data from several systems",
   "When data comes from several systems, such as orders from a store and customers from a CRM, the main problem is the key used to link them. One customer may have different IDs, be recorded with a typo or with a different phone number. Check what share of records links up and look at those that don’t. If only part links, conclusions from the combined data apply only to that part."
  ],
  [
   "Changes in the accounting system",
   "Data changes not only because the business changes but because the system changes. A new field, a different checkout flow, a move to new software — all of these cause jumps on charts. Ask the data owners what changes happened during the analysis period and mark them on charts. Many “trends” turn out to be the result of a system update rather than customer behavior."
  ],
  [
   "Personal data during checks",
   "When profiling, you don’t need to send the model the whole table with names, phone numbers and addresses. For most checks, the column structure, a few anonymized rows and aggregates are enough. If you use a tool where the model runs code on your data, make sure it’s approved at your company for such data. Personal fields can be replaced with IDs before analysis."
  ],
  [
   "Quality isn’t only cleanliness",
   "Data can be perfectly clean and still unsuitable for the question: too short a period, the wrong granularity, a missing breakdown. For example, monthly data won’t answer a question about the effect of the day of the week. Assess not only errors but fitness: is there enough data to answer the question from the brief? If not, better to say so before analyzing."
  ]
 ],
 "walk": {
  "title": "Walkthrough: checking data before a churn analysis",
  "task": "An analyst needs to find out which customers leave a subscription service. He was given three exports: customers from the CRM, payments from the payment system and support tickets. Before building a churn model, he needs to make sure the data can be trusted.",
  "steps": [
   [
    "Find out the origin",
    "The analyst asks the owners of each system: how is the data collected, what period does the export cover, were there changes? It turns out the payment system changed six months ago, and before that payments were recorded in a different format. He writes this into the passport: churn analysis before the system change must be done carefully, or the period limited."
   ],
   [
    "Build a dictionary",
    "With the model’s help he drafts a field dictionary from column names and samples. Then he confirms the non-obvious with the owners: is “cancellation date” the date the button was clicked or the end of the paid period? It turns out to be the latter. This matters: the definition determines when a customer counts as gone. The dictionary is saved with the passport."
   ],
   [
    "Profile and duplicates",
    "The model writes profiling code for all three tables. Problems emerge: some CRM customers have duplicate records with differently spelled emails, payments include refunds with negative amounts, and a third of tickets have an empty topic. The analyst decides how to handle each and records the decisions in the passport rather than fixing things silently."
   ],
   [
    "Link the tables",
    "He checks what share of CRM customers is found in payments and tickets. Almost all link up in payments, but only some in tickets, because support records customers by phone. The analyst decides to link by email and phone and checks on a sample that the links are correct. He marks unlinked tickets separately."
   ],
   [
    "Reconcile and passport",
    "He reconciles the number of active subscribers at month-end with the figure from the leadership report. There’s a small discrepancy, explained by CRM duplicates. After removing them, the figures match. The passport is ready: sources, periods, dictionary, problems and decisions, the reconciliation result. Now he can move on to cleaning and analysis, knowing what the conclusions rest on."
   ]
  ]
 },
 "faq": [
  [
   "How much time should I spend checking quality?",
   "It depends on the cost of an error and how familiar you are with the data. For new data and an important decision, checking may take a noticeable share of the whole analysis, and that’s normal. For familiar data you’ve already checked, a quick profile and a reconciliation of totals are enough. The main thing is never to skip the check entirely: a data error found after the presentation costs far more."
  ],
  [
   "Can I ask the model to fix all the data problems itself?",
   "The model can suggest and write fix code, but decisions about what to do with duplicates, gaps and anomalies are the analyst’s. Deleting a row, filling a gap with the average or leaving it as is — each option affects conclusions differently. Record these decisions in the data passport so they can be checked and revisited."
  ],
  [
   "What if the data doesn’t match official reports?",
   "Don’t continue the analysis until you understand the cause. Common explanations: different definitions, such as revenue with and without tax; different periods or time zones; duplicates or gaps in the export; returns handled differently. Investigate together with the data owners. A small explainable discrepancy can remain, but it must be described in the passport."
  ],
  [
   "How do I know there’s enough data for an answer?",
   "Go back to the question from the brief and check: are the needed period, breakdown and granularity there, and are there enough observations in each group to compare? If a group has only a dozen customers, conclusions about it are unreliable. If data is lacking, tell the requester honestly and suggest narrowing the question, finding an indirect indicator or starting to collect the missing data."
  ]
 ]
}, "en");
