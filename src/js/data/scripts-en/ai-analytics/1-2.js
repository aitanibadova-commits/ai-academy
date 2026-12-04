/* English lesson script and theory: ai-analytics-1-2 (translation of data/scripts/ai-analytics/1-2.js; q — check questions). */
Content.script("ai-analytics-1-2", {
 "lead": "A dashboard starts not with charts but with metrics. If you don’t agree on what exactly counts as a conversion or an active customer, the most beautiful report will be disputed from day one. In this lesson we build a metric tree, write a passport for each metric and use AI as an assistant that suggests options and catches holes in definitions.",
 "hook": "At the planning meeting, sales says conversion grew, and marketing says it fell. Both are right: one divides deals by the month’s leads, the other by all site visitors, and their periods differ. Half an hour goes into figuring out whose number is correct, and no decision is made.",
 "learn": [
  "Build a metric tree from the business’s target indicator down to levers the team influences",
  "Describe a metric with a passport: formula, numerator, denominator, period, filters and source",
  "Ask AI to suggest KPIs and check definitions for ambiguity and calculation traps"
 ],
 "s": [
  [
   "A metric and a KPI aren’t the same",
   "A metric is any measurable indicator: number of orders, average order value, support response time. A KPI, key performance indicator, is a metric with a target and an owner attached: “lead-to-payment conversion no lower than such a level; the sales team is responsible.” A company has hundreds of metrics, while a team should have a few KPIs. If a dashboard has twenty KPIs, none of them are key."
  ],
  [
   "A metric tree",
   "Start with one top indicator, such as revenue. Break it into factors: revenue equals the number of buyers times orders per buyer times average order value. Each factor breaks down further: buyers are traffic times conversion. At the bottom of the tree are levers a specific team actually influences. That way it’s clear whose KPI is which and how it connects to money."
  ],
  [
   "AI proposes a tree",
   "Give the model context: the type of business, the revenue model, what data exists. Ask it to break the target metric into a three-level tree and give a formula and an owning team for each node. ChatGPT, Claude or Gemini will quickly produce a draft. Your job is to check that the product of the factors really gives the top indicator and to cross out nodes you have no data for."
  ],
  [
   "A metric passport",
   "Every metric on a dashboard needs a passport. It contains the name, the business meaning in one sentence, the formula, what exactly is in the numerator and denominator, the period and the moment of capture, filters such as excluding test orders, the data source and the owner. A passport removes the dispute from our hook: two teams no longer calculate “conversion” differently, because there’s one written definition."
  ],
  [
   "Leading and lagging",
   "Quarterly revenue is a lagging metric: by the time it falls, it’s too late to change anything. Leading metrics move earlier: the number of new leads, the share of customers reaching the cart, activity in the first week after sign-up. A good KPI set combines both types. Ask AI to suggest two or three leading metrics for each lagging one and explain why the link is plausible, then check it on your own data."
  ],
  [
   "Guardrail metrics",
   "Any KPI can be improved to the business’s detriment. Conversion is raised with discounts at the cost of margin; support response time is cut with brush-off replies. So a guardrail metric is added to the key one: margin next to conversion, a quality rating next to speed. A guardrail isn’t a target but a boundary: its deterioration signals that growth was achieved dishonestly."
  ],
  [
   "Calculation traps",
   "The most common mistake is an average of averages. If you average daily conversions, a day with ten visitors weighs as much as a day with ten thousand. The right way is to divide the sum of numerators by the sum of denominators. The second trap is a different period for numerator and denominator: this month’s payments against last month’s leads. The third is division by zero in small segments. All three are worth spelling out in the passport."
  ],
  [
   "AI as a reviewer of definitions",
   "Give the model a metric passport and ask it to find ambiguities: what happens with returns, repeat orders, cancelled leads, time zones. A good request: “Ask ten questions this passport doesn’t answer.” Add the answers to the passport. That way the definition becomes robust before the first chart is built on it."
  ]
 ],
 "sx": [
  [
   "The metric in code, not in heads",
   "Once a passport is agreed, lock the calculation in one place: a database view, a shared model in the BI tool or a Python function. All reports take the metric from there rather than recalculating it with their own formulas. Ask AI to generate SQL from the passport, then reconcile the result with a manual calculation for one day or one segment."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From a business goal to a team KPI",
   "steps": [
    "Top metric: for example, revenue",
    "Break into factors: customers, frequency, order value",
    "Reach the levers the team influences",
    "Add leading and guardrail metrics",
    "Write a passport and lock the calculation in code"
   ]
  },
  {
   "kind": "code",
   "title": "Conversion per the passport: sum over sum, no average of averages",
   "text": "SELECT DATE_TRUNC('week', l.created_at) AS week,\n  COUNT(DISTINCT l.lead_id) AS leads,\n  COUNT(DISTINCT p.lead_id) AS paid_leads,\n  COUNT(DISTINCT p.lead_id) * 1.0\n    / NULLIF(COUNT(DISTINCT l.lead_id), 0) AS conversion\nFROM leads l\nLEFT JOIN payments p\n  ON p.lead_id = l.lead_id\n AND p.paid_at < l.created_at + INTERVAL '30 days'\nWHERE l.is_test = FALSE\nGROUP BY 1\nORDER BY 1;"
  },
  {
   "kind": "table",
   "title": "A metric passport: required fields",
   "head": [
    "Field",
    "Example"
   ],
   "rows": [
    [
     "Meaning",
     "What share of leads turns into payment"
    ],
    [
     "Formula",
     "Paid leads / all leads for the week"
    ],
    [
     "Window and period",
     "Payment within 30 days of the lead"
    ],
    [
     "Filters",
     "No test leads or duplicates"
    ],
    [
     "Source and owner",
     "Tables leads and payments; the sales team"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a dispute about conversion between sales and marketing",
  "before": "Two teams showed leadership different “conversions”: one by leads per calendar month, the other by all site visitors. The numbers diverged, and discussion turned into arguing about methodology.",
  "after": "The analyst asked the model to break revenue into a metric tree and draft passports for two conversions: visitor to lead and lead to payment. Then AI asked questions about ambiguities, and the answers were written into the passports.",
  "result": "Instead of one disputed “conversion,” there are two metrics with different owners and one SQL calculation. Discussion at the meeting shifted from methodology to the reasons for changes."
 },
 "err": [
  "Twenty KPIs on one screen — none of them is key anymore",
  "A metric without a passport: every report calculates it its own way",
  "Averaging daily conversions instead of dividing the sum of numerators by the sum of denominators",
  "A KPI without a guardrail metric — growth is bought with discounts or worse quality"
 ],
 "why": "A metric is an agreement, not a fact of nature. The tree links a team’s KPI to the business result, the passport removes differing interpretations, and a single calculation in code guarantees everyone sees one number. AI speeds up the draft and is good at finding missed cases because it runs through typical questions faster than a person, but the decision on the definition stays with the team.",
 "q": [
  [
   "What distinguishes a KPI from an ordinary metric?",
   [
    "It has a target and an owner attached",
    "It is always expressed as a percentage of plan",
    "It is calculated automatically, with no manual edits",
    "It is shown on the dashboard’s main screen"
   ],
   0,
   "A company has hundreds of metrics; a team should have a few KPIs."
  ],
  [
   "How should conversion be calculated across several days?",
   [
    "Average the daily conversions so that every day carries equal weight",
    "Divide the sum of numerators by the sum of denominators",
    "Take the conversion of the median day so outliers don’t skew the total",
    "Take the last day’s conversion as the most recent"
   ],
   1,
   "Otherwise a day with ten visitors weighs as much as a day with ten thousand."
  ],
  [
   "What is a guardrail metric for?",
   [
    "To have something to compare past-period KPIs against",
    "To replace the main KPI once it stops growing and the team loses its motivation",
    "To signal that the KPI’s growth was achieved to the business’s detriment",
    "To track how much the department spends on AI tools"
   ],
   2,
   "A guardrail is a boundary, not a target."
  ],
  [
   "How can AI help with a metric passport?",
   [
    "By choosing the final definition of the metric for the team to avoid wasting time on debates",
    "By inventing industry benchmarks that are handy to compare with",
    "Decide which old metrics are no longer needed",
    "By asking questions the passport doesn’t answer, like returns or time zones"
   ],
   3,
   "The decision on the definition stays with the team."
  ]
 ]
}, "en");
