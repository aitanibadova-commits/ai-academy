/* English lesson continuation (+5 min): ai-analytics-6-3 (translation of data/ext/ai-analytics/6-3.js). */
Content.ext("ai-analytics-6-3", {
 "s": [
  [
   "Which hypothesis to test first",
   "There are usually more hypotheses in the tree than time. Rate each by three questions: how plausible it is, how much testing it costs, and whether the result will change the client’s decision. Start with cheap checks that cut off a whole branch at once. For example, an audit for an accounting change and a breakdown by channel take an hour and can close half the tree. Ask the model to rank your hypotheses by these three criteria and explain its ratings, then correct it with your knowledge of the business."
  ],
  [
   "Mix or behavior",
   "When an overall share has changed, it helps to split the change into two parts. The mix effect: segment weights changed — there are more customers from a channel where repeats are lower anyway. The behavior effect: the metric itself changed within segments. For each segment you calculate the change in weight times the old share, and the old weight times the change in share, plus a small interaction remainder. Ask AI to write this calculation and check that the parts sum to the total change."
  ],
  [
   "Testing on a quiet period",
   "Before believing a finding, run the same calculation where there should be no effect. Compare two quiet quarters of last year with the same code: if one channel stands out sharply there too, your finding may be a quirk of the data or ordinary fluctuation rather than a new event. Such a dry run quickly catches code errors and false discoveries. Ask the model to wrap the analysis in a function that takes dates as input so you can run it on any period."
  ],
  [
   "Small segments",
   "The most striking changes are usually in the smallest segments: there, a couple of customers move the share noticeably. So next to every share, print the number of observations, following the “share and volume side by side” rule from the metrics lesson, and agree in advance on a minimum segment size for conclusions. Combine small segments into an “other” group. If an important change does turn up in a small segment, check it with a statistical test: ask the model to choose a test for your data and explain what the result means, and show the conclusion to a colleague who knows statistics well."
  ],
  [
   "A research brief for AI",
   "A long study doesn’t fit into one conversation: the model loses details of early messages, and a new chat starts from a blank slate. Keep a short brief and paste it at the start of every new conversation: the research question, the metric passport, the table structure, decisions made such as excluding test orders, and the current status of hypotheses. The brief also serves as a condensed version of the log. Update it at the end of each working day."
  ],
  [
   "Data and confidentiality",
   "Research often runs on data about real customers. To write code, the model needs the table structure, field types and a few made-up rows, not an export with names and phone numbers. If you need to discuss results, share aggregates: shares and counts by segment. Follow company rules on which services may be used with work data. This isn’t a formality: a data leak wipes out the benefit of even the most accurate analysis."
  ]
 ],
 "walk": {
  "title": "Walkthrough: why the average order value fell",
  "task": "A client reports that an online store’s average order value last quarter was noticeably lower than the previous one and asks you to find the cause. There’s an orders table with amount, date, channel, product category and a flag for the customer’s first order. You need to plan the study and run the first checks in two days.",
  "steps": [
   [
    "Clarifying the question",
    "We ask the model to pose clarifying questions about the request and answer them. Average order value is the total of orders divided by their number, excluding cancellations and returns. We compare the last quarter with the previous one and with the same quarter last year to separate out seasonality. The decision based on the results: whether to change the assortment and promotion rules."
   ],
   [
    "Building and sorting hypotheses",
    "AI proposes a tree: the order mix by channel changed, the share of new customers with small first orders grew, demand shifted between categories, discounts grew, the recording of amounts changed. We rate the hypotheses by plausibility, cost of testing and impact on the decision. First come the accounting audit and the breakdown by channel and new customers."
   ],
   [
    "Running the audit",
    "We ask the model to write audit code: orders per week, duplicate numbers, gaps in amounts, share of zero orders. We look at the result with our own eyes. We find that from mid-quarter, zero-amount orders — gift shipments — started appearing in the table. We exclude them per the passport and recalculate: the drop in order value becomes smaller but doesn’t disappear."
   ],
   [
    "Decomposing the change",
    "Average order value is also a ratio, so we split its change into mix and behavior by the “new or returning customer” segment. We ask AI for decomposition code and check that the parts add up to the total change. We see that most of it comes from the growing share of new customers, while the order value within each group barely changed."
   ],
   [
    "Recording and verifying",
    "We write in the log: accounting — partially confirmed, customer mix — confirmed, discounts and categories — not yet tested. We run the same code on two quiet quarters of last year and make sure there was no such mix shift there. We update the AI brief and plan for day two a check of the channels the new customers came from."
   ]
  ]
 },
 "faq": [
  [
   "Where do I get data for the course project if I can’t use work data?",
   "Open datasets with clear field descriptions will do: there are many on open data portals and in educational repositories. Choose a dataset with dates, segments and an event you can turn into a metric. Synthetic data generated with AI is fine for practicing code but not for research: the patterns in it were put there by you or the model, and you’ll find exactly what was put in."
  ],
  [
   "Do I have to write in Python if Excel and SQL are more comfortable?",
   "No. A study is judged by its line of reasoning and verifiability, not by the language. What matters is that the calculation can be repeated: saved SQL queries with comments or a spreadsheet with formulas, not values pasted by hand. Python is handier for repeatable checks and decompositions, and the model will help translate ready logic from queries into pandas when you need it."
  ],
  [
   "What if none of the hypotheses was confirmed?",
   "First check whether it’s an error in the data or in the question itself: maybe the change in the metric is within normal fluctuations. If not, go back to the tree and ask yourself and the model which branch wasn’t covered. If you’ve run out of hypotheses, that’s a result too: you honestly describe what has been ruled out and state what data or what experiment is needed for an answer."
  ],
  [
   "How do I know my hypothesis tree is complete enough?",
   "Check two things. Branches must not overlap, otherwise one check counts twice. And together they must cover the main groups of causes: who came, what happened to them, what changed around them, how it’s recorded in the data. Ask the model to find missing branches and explain why they might matter for your question. The last branch, about data recording, is the one most often forgotten."
  ]
 ]
}, "en");
