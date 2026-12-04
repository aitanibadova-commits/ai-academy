/* English lesson script and theory: ai-analytics-6-3 (translation of data/scripts/ai-analytics/6-3.js; q — check questions). */
Content.script("ai-analytics-6-3", {
 "lead": "The course’s final project is an independent analytical study: from a vague business question to verified facts. Everything we’ve covered comes together here: spreadsheets, SQL, pandas, visualization and metrics. In this lesson we build a research plan, a hypothesis tree and a working process in which AI speeds up every step but doesn’t replace verification.",
 "hook": "You’re given the task “figure out why repeat purchases are falling.” You export everything there is, build dozens of slices, and a week later you’re drowning in charts, each of which shows something. To the question “so why?” there’s no answer, because the study started from the data, not from the question.",
 "learn": [
  "Turn a business request into a research question with a metric, a period and boundaries",
  "Build a hypothesis tree and an analysis plan where every hypothesis has a matching check",
  "Run the study reproducibly: data audit, a log of steps and review of AI-written code"
 ],
 "s": [
  [
   "From request to question",
   "“Why are repeat purchases falling” is not yet a research question. Pin down the metric from its passport: the share of customers who placed a second order within 90 days of the first. Pin down the period and the comparison: the last two quarters versus the previous two. Pin down the decision that will be made based on the results. Ask AI to put clarifying questions to you about the client’s request, and turn the answers into a one-sentence question."
  ],
  [
   "The hypothesis tree",
   "Break the possible causes into branches that don’t overlap and together cover the picture. The customer mix changed: channels, regions, first products. The customer experience changed: delivery, quality, support. External conditions changed: season, competitors, prices. Ask the model to propose a tree for your question, then remove hypotheses your data can’t test and mark the most likely ones."
  ],
  [
   "The analysis plan",
   "For each hypothesis, write down what data is needed, what calculation tests it, and what result will confirm or refute it. For example: if the cause is the channel, the drop should be concentrated in one or two channels, while the metric within channels stays stable. A plan with criteria set in advance protects against the researcher’s main trap — fitting an explanation to whatever chart comes out."
  ],
  [
   "Data audit",
   "Before calculating, check what you’re calculating on. How many rows and for what period, are there gaps and duplicates, did the recording logic change mid-period, do the totals match the official report. A switch of accounting system can look like a metric drop. Ask AI to write audit code for your table, and be sure to look at the outputs yourself, not just at the fact that the code ran without errors."
  ],
  [
   "The big picture first",
   "Start with the dynamics of the metric as a whole, then test hypotheses by segmentation: break the metric down by channel, region and first-order cohort. Look for where the change is concentrated. If the metric fell equally in all segments, the cause is most likely common. If only in one, dig there. Separately check the mix effect: the overall metric can fall simply because the share of a weak segment grew."
  ],
  [
   "AI in data exploration",
   "Exploratory analysis is where the model saves the most time. Describe the table structure to it and ask for pandas or SQL code for a specific check from the plan, not “analyze the data.” Read the code before running it: which rows are filtered out, how gaps are handled, which field the grouping uses. Double-check key figures another way, for example with a pivot table or a separate query."
  ],
  [
   "The research log",
   "Keep a short log: date, hypothesis, what you did, what the result was, and the conclusion — confirmed, refuted or not enough data. Keep the code in a notebook or scripts that can be rerun from scratch to get the same numbers. You’ll need the log in the next steps of the project: from it you’ll assemble conclusions and recommendations, and at the defense you’ll show how you arrived at each fact."
  ],
  [
   "When to stop",
   "A study isn’t endless. Stop when the main question has an answer with a clear degree of confidence, or when the remaining hypotheses can’t be tested with the data you have. In the second case that’s a result too: you state what data is needed or what experiment to run. Set yourself a deadline in advance and check against the plan once a day, not against whichever slice is more interesting."
  ]
 ],
 "sx": [
  [
   "Cohorts instead of the calendar",
   "For retention and repeat-purchase metrics, it’s useful to group customers by the month of their first order, that is, by cohort, and compare cohorts on the same horizon. A calendar metric mixes new and old customers, while a cohort metric shows whether things got worse specifically for new ones. Ask AI to build a cohort table and check that the latest cohorts’ observation horizon hasn’t closed yet — it’s too early to compare them."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The course of an analytical study",
   "steps": [
    "Question: metric, period, comparison, decision",
    "Hypothesis tree and test criteria",
    "Data audit before the first calculations",
    "Segmentation and hypothesis testing per plan",
    "Log: what’s confirmed, what’s refuted"
   ]
  },
  {
   "kind": "code",
   "title": "Where the drop is concentrated: comparing periods by segment",
   "text": "import pandas as pd\n\n# clients: client_id, channel, first_order_date, repeat_90d (0/1)\nclients['period'] = (clients['first_order_date'] >= '2025-07-01').map({True: 'after', False: 'before'})\ng = clients.groupby(['channel', 'period'])['repeat_90d']\nrate = g.mean().unstack('period')  # share of 0/1 = sum / count\nrate['n_after'] = g.size().unstack('period')['after']\nrate['delta'] = rate['after'] - rate['before']\nprint(rate.sort_values('delta').round(3))"
  },
  {
   "kind": "table",
   "title": "Hypothesis testing plan",
   "head": [
    "Hypothesis",
    "Check",
    "What confirms it"
   ],
   "rows": [
    [
     "Channel mix shifted",
     "Metric and customer share by channel",
     "Metric stable within channels"
    ],
    [
     "Delivery got worse",
     "Repeats by delivery time",
     "Drop stronger for slow deliveries"
    ],
    [
     "First product changed",
     "Metric by first-order category",
     "Growing share of low-repeat categories"
    ],
    [
     "Data recording changed",
     "Audit: duplicates, gaps, logic change",
     "Jump coincides with the change date"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: investigating a drop in repeat purchases",
  "before": "An analyst exported every table and spent a week building slices without a plan. There were lots of charts and several explanations, and none had been tested well enough to defend.",
  "after": "The request was narrowed to the 90-day repeat-purchase metric, AI proposed a hypothesis tree, and a check and criterion were written for each. The data audit and segmentation followed the plan, and everything was recorded in the log.",
  "result": "Two hypotheses were refuted, one was confirmed in the channel breakdown, and one lacked data — that became a separate recommendation. Every figure can be reproduced from the notebook."
 },
 "err": [
  "Starting by exporting all the data without formulating a question and hypotheses",
  "Not setting in advance what will confirm a hypothesis, and fitting the explanation to the chart",
  "Skipping the data audit and mistaking an accounting change for a change in customer behavior",
  "Running AI code without reading its filters, gap handling and groupings"
 ],
 "why": "Research driven by a question and hypotheses narrows the search space: you calculate what can refute an explanation, not everything at once. Criteria written in advance protect against fitting, the audit filters out data artifacts, and the log makes the result reproducible. AI speeds up writing code and generating hypotheses, but the quality of conclusions is determined by the discipline of the process.",
 "q": [
  [
   "Where does an analytical study begin?",
   [
    "With exporting all available data, so something interesting can be found in it later",
    "With choosing attractive charts and a report template that the data will later fill in",
    "With a precise question: metric, period, comparison and the decision at stake",
    "With choosing a model for the analysis"
   ],
   2,
   "A study that starts from data drowns in slices; one that starts from a question narrows the search."
  ],
  [
   "Why write down in advance what will confirm a hypothesis?",
   [
    "To make the report longer, with a methodology section for the manager",
    "So the model knows what answer is expected",
    "So you can skip checking data once the criterion exists",
    "To guard against fitting an explanation to whatever chart comes out"
   ],
   3,
   "A criterion written before the calculation can’t be quietly adjusted to a convenient result."
  ],
  [
   "What can look like a metric drop even though customer behavior didn’t change?",
   [
    "A switch of accounting system or data recording logic",
    "A seasonal promotion run by competitors in the same month",
    "A new report design with different colors and block order",
    "A rise in catalogue prices"
   ],
   0,
   "That’s why the data audit comes before the first calculations: an accounting artifact is easy to mistake for a finding."
  ],
  [
   "What is the mix effect?",
   [
    "The same change in the metric within each segment taken separately",
    "A change in the overall metric due to shifting segment weights",
    "A calculation error from averaging averages",
    "A seasonal fluctuation of the metric"
   ],
   1,
   "The overall share can fall just because a weak segment’s share grew, while everything within segments is stable."
  ]
 ]
}, "en");
