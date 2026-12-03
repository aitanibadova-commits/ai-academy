/* English lesson continuation (+5 min): ai-analytics-1-2 (translation of data/ext/ai-analytics/1-2.js). */
Content.ext("ai-analytics-1-2", {
 "s": [
  [
   "Where the target value comes from",
   "A KPI without a target is just a metric, but targets are often set by eye. It’s more reliable to start from history: calculate the metric for past periods, look at seasonality and the usual spread, and only then decide what shift is realistic. Don’t ask the model to name a “normal conversion for the industry”: it will confidently produce a number with no source behind it. Ask something else: “Here’s my metric by week for a year. Suggest a way to set a target accounting for seasonality and explain the logic.”"
  ],
  [
   "How much a metric fluctuates on its own",
   "Before celebrating growth, find out how the metric fluctuates without any changes. Take weekly values for a calm period and see what corridor they usually move in. If the new value is inside the corridor, it’s most likely noise, not the team’s success. Ask AI to write a query or code that shows the metric’s usual range over past weeks next to it. Then the “did it grow or not” argument at a meeting is settled in a second."
  ],
  [
   "Immature periods",
   "Imagine a lead-to-payment conversion passport in which a payment counts if it arrives within thirty days of the lead. For leads from the last few weeks the window hasn’t closed yet: some customers will pay later. On a chart this looks like a drop at the end, even though nothing happened. Such periods are called immature. Mark them in the passport and on the chart: show them dashed, label them or exclude them from comparison. Ask the model to add a flag to the SQL showing whether the window has closed for each week."
  ],
  [
   "Share and volume side by side",
   "A share metric hides scale. Conversion may rise simply because traffic fell and only the most interested visitors remained. So next to every share, keep its numerator and denominator: leads and payments, not just their ratio. The same rule protects against conclusions in small segments, where one deal moves the share noticeably. Ask AI to output three columns in every calculation: numerator, denominator and share."
  ],
  [
   "Vanity metrics",
   "Some indicators grow almost always and are therefore pleasant in a report: cumulative sign-ups of all time, total views, number of uploaded files. They don’t suggest what to do. The test is simple: if the metric drops by half, what decision will we make? If there’s no answer, it isn’t a KPI. Ask the model to go through your metric list with this question and propose a working replacement for each vanity metric, such as weekly active customers."
  ],
  [
   "Reviewing the KPI set",
   "A KPI set isn’t carved in stone. Once a quarter, check: which metrics were used for decisions in that time, which nobody opened, which stopped reflecting the goal after a product or process change. Remove the excess as boldly as you add. Record a change of definition in the passport with a date, and keep the old calculation for a while: otherwise a step appears on the chart that will later be mistaken for a real change."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a KPI set for a support team",
  "task": "The head of support at an online store asks for “proper KPIs instead of the number of closed tickets.” There’s an export of tickets: creation and closing time, channel, topic, repeat contact on the same topic and the customer’s rating after the reply. We need to propose three or four KPIs with passports and guardrail metrics.",
  "steps": [
   [
    "Set the top goal",
    "First we agree on what support works for: the customer quickly gets a solution and doesn’t come back with the same problem. We give the model this wording and a description of the export fields and ask for a three-level metric tree. The number of closed tickets immediately drops to the bottom of the tree: it grows both from good work and from problems not being solved the first time."
   ],
   [
    "Choose candidates",
    "The model suggests many nodes: time to first response, time to resolution, share resolved on first contact, customer rating, share of repeat contacts. We cross out what has no data and keep one metric for speed and one for quality. For each, we ask AI for two or three leading metrics and an explanation of the link, and then check the link on the export."
   ],
   [
    "Write passports",
    "For the first-contact resolution share, we clarify everything that can be interpreted differently. What counts as a repeat contact: the same topic within seven days, or any following message? How do we handle weekends in response time? Do we exclude spam and auto-replies? We ask the model to pose ten questions to the draft passport and write the answers into it."
   ],
   [
    "Add guardrails",
    "To response speed we add guardrail metrics — the customer rating and the share of repeat contacts: otherwise speed is easily bought with short brush-off replies. To first-contact resolution — time to resolution, so tickets aren’t kept open for nice statistics. We record that a guardrail metric is a boundary, not a target."
   ],
   [
    "Check on history",
    "We calculate each metric by week for the past year: we look at the spread, seasonal peaks and immature weeks where a repeat contact may not have happened yet. We reconcile the calculation for one week by hand. Only after that, together with the head of support, do we choose target values, based on our own history rather than someone else’s norms."
   ]
  ]
 },
 "faq": [
  [
   "Can I ask AI for average KPI values in my industry?",
   "It’s better not to rely on such answers. The model doesn’t see current industry data and may confidently name a plausible but unsupported number. If an external benchmark is really needed, look for it in a source you can open and cite, and check whether its metric definition matches your passport. Most often it’s more useful to compare yourself with yourself: with the past period and other segments."
  ],
  [
   "What if there’s no data for a metric I need?",
   "Put it in the tree anyway and mark that there’s no data. That’s an honest map: it shows which lever isn’t measured yet. Then pick the closest available substitute and explicitly call it a substitute in the passport. In parallel, formulate which event needs to start being recorded for the metric to appear. The model will help describe data-collection requirements for developers."
  ],
  [
   "How do I reach agreement if teams understand a metric differently?",
   "Don’t pick a winner. Often both teams are right and are simply talking about different metrics, as in the example with two conversions. Separate them: give them different names, their own passports and their own owners. If it really is one metric, bring a draft passport to the meeting with a list of disputed questions prepared with AI, and settle them one by one, writing down each answer."
  ],
  [
   "How many KPIs should one team have?",
   "There’s no strict number, but the guideline is as many as the team actually discusses at every meeting and can keep in mind. Usually that’s a few key metrics plus their guardrails. If there are so many KPIs that only half get looked at in a meeting, the set needs trimming. The other metrics don’t disappear: they live on diagnostic dashboards and are needed when a KPI moves and the cause must be found."
  ]
 ]
}, "en");
