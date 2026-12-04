/* English lesson script and theory: ai-analytics-4-3 (translation of data/scripts/ai-analytics/4-3.js; q — check questions). */
Content.script("ai-analytics-4-3", {
 "lead": "A query that ran without errors is only the beginning. The dangerous queries aren’t the ones that fail but the ones that return a plausible yet wrong number. In this lesson we assemble a procedure for checking an SQL query written with AI: from reviewing the logic and control queries to reconciling with known totals and checking performance.",
 "hook": "A customer churn report went to the manager, and a campaign was planned based on it. A week later a colleague noticed that in the query, customers with no purchases in the last month didn’t land in any group. The query was neat, the model explained every line, and you read it and approved it. What needed checking wasn’t the text but the result.",
 "learn": [
  "Check a query’s result with control queries for duplicate keys, gaps and NULL",
  "Reconcile totals with an independent source and recalculate one object by hand end to end",
  "Use a second model or a new chat as a query reviewer and read the execution plan"
 ],
 "s": [
  [
   "Read a little, check a lot",
   "Reading a query carefully is useful but not enough: a logical error often looks natural. So the main check is on data. For each query, ask yourself three questions. What should the result’s granularity be? Which known number can the total be reconciled with? Which specific object can the result be recalculated on by hand? The answers turn into control queries."
  ],
  [
   "Checking granularity",
   "If the result should contain one row per customer, check it directly: group the result by customer key and find keys that occur more than once. An empty answer is a good sign. The same technique works for intermediate steps: run each CTE separately and compare the row count with the expected one. A jump in row count after a join immediately shows multiplication."
  ],
  [
   "Who got lost",
   "The second class of errors is missing rows. Compare the number of objects in the result with the number in the source: all active customers, all orders in the period. If the result has fewer customers, find those who didn’t make it with NOT EXISTS or a LEFT JOIN with a NULL check. Look at them: often they’re customers without orders, with an empty region or with a date exactly on the period boundary."
  ],
  [
   "Reconciling with a known total",
   "Most metrics have an independent source: a financial report, data from the CRM interface, a past report with a verified number. Take one period and compare. An exact match doesn’t always happen — accounting rules may differ. But a discrepancy must be explainable: “we don’t count refunds; they account for the difference.” An unexplained discrepancy is a reason to stop and look for the cause."
  ],
  [
   "One object end to end",
   "Choose one customer or one order and recalculate the result for it by hand: export all its rows from the source tables and calculate what the query should have calculated. Choose awkward objects: a customer with a refund, an order with several payments, a purchase on the last day of the period. One such object shows whether the query handles hard cases correctly."
  ],
  [
   "A model as reviewer",
   "Ask a model to check the query, but not in the same chat where it wrote it: there it tends to defend its version. Open a new chat or another model, such as Claude for a query from ChatGPT, and give it the schema, the question and the query. Frame the task as a review: find where the query might calculate something other than what was asked, and suggest control queries. A list of checks is worth more than a general verdict that “everything is correct.”"
  ],
  [
   "Performance",
   "A query can be correct but too heavy: a full scan of a huge table, a join without a date condition, a function on an indexed column in WHERE. Before running on the full period, look at the plan via EXPLAIN and show it to the model, asking what the most expensive part is. Remember that EXPLAIN ANALYZE in PostgreSQL actually executes the query, so for heavy queries start with plain EXPLAIN."
  ]
 ],
 "sx": [
  [
   "Tests for recurring queries",
   "If a query becomes part of a regular report, save the control queries next to it and run them after every change. Ask the model to write them so each returns an empty result when all is well and the offending rows when not. Data-testing tools like dbt tests use this approach, but you can start with an ordinary file of queries."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The order of checking a query",
   "steps": [
    "Granularity: no duplicate keys in the result",
    "Completeness: nobody lost compared with the source",
    "Reconcile the total with an independent report",
    "One awkward object recalculated by hand",
    "A review in a new chat and the plan via EXPLAIN"
   ]
  },
  {
   "kind": "code",
   "title": "Control queries: empty means all is well",
   "text": "-- 1. Duplicate keys in the result\nSELECT customer_id, COUNT(*) FROM report\nGROUP BY customer_id HAVING COUNT(*) > 1;\n\n-- 2. Active customers missing from the report\nSELECT c.id FROM customers c\nWHERE c.is_active\n  AND NOT EXISTS (SELECT 1 FROM report r WHERE r.customer_id = c.id);\n\n-- 3. Empty keys in the source\nSELECT COUNT(*) FROM orders WHERE customer_id IS NULL;"
  },
  {
   "kind": "split",
   "title": "Reviewing a query: in the same chat vs a new one",
   "bad": "In the same chat: “Check whether the query is correct.” Answer: “Yes, the query is correct,” plus a retelling of what it does.",
   "good": "A new chat, another model.\nGiven: the schema, the original question, the query.\nTask: find cases where the result won’t answer the question: duplicates, lost rows, NULL, date boundaries.\nFor each risk, give a control query.",
   "note": "A review helps when the reviewer has no reason to defend the solution and has a concrete list of risks."
  }
 ],
 "cs": {
  "title": "Example: a churn report before sending it to the manager",
  "before": "The model’s query split customers into groups by how long ago their last purchase was. The analyst read the explanation, agreed with the logic and was about to send the report.",
  "after": "He ran control queries: no duplicates, but the report had fewer customers than the active ones in the source. Searching for the lost ones with NOT EXISTS revealed customers with no purchases at all — the inner join had dropped them.",
  "result": "The query was rewritten with a LEFT JOIN and a separate “no purchases” group, and the total was reconciled with the number of active customers. The control queries were saved next to the report for future runs."
 },
 "err": [
  "Considering a query checked because it ran and the model explained it",
  "Asking the model to check its own query in the same chat",
  "Reconciling only the total and not looking for lost and duplicated objects",
  "Running EXPLAIN ANALYZE on a heavy query, forgetting that it actually executes"
 ],
 "why": "Errors in SQL are more often about meaning than syntax, and a meaning error is easy to miss when reading: the query text looks logical. Control queries check not the text but properties of the result — uniqueness, completeness, agreement with an independent number. Such checks don’t depend on who wrote the query and catch the errors of both the model and the person.",
 "q": [
  [
   "What’s the main way to check a query?",
   [
    "Check properties of the result on data: granularity, completeness, an independent total",
    "Read the query carefully once more, line by line, checking the syntax of every join it contains",
    "Ask the model whether it’s sure about the result and have it explain every line of the query in detail",
    "Run it twice and compare the results"
   ],
   0,
   "A logical error often looks natural in the text."
  ],
  [
   "How do you find customers who got lost from a report?",
   [
    "Sort the report by customer and scroll through it looking for gaps in the alphabet",
    "Compare with the source using NOT EXISTS or a LEFT JOIN with a NULL check",
    "Compare row counts before and after the changes",
    "Look at the chart by customer"
   ],
   1,
   "Often they’re customers without orders or with a date on the boundary."
  ],
  [
   "Why review a query in a new chat?",
   [
    "In a new chat the model sees more context about the query",
    "New chats respond faster and don’t use up the daily message limit",
    "In the same chat the model tends to defend its own version",
    "In old chats the model gradually loses the text of the query"
   ],
   2,
   "Ask for concrete risks and control queries, not a general verdict."
  ],
  [
   "What should you remember about EXPLAIN ANALYZE in PostgreSQL?",
   [
    "It only reads the plan, never the data",
    "It saves the plan to speed up the next run",
    "It only works with SELECT queries without joins",
    "It actually executes the query"
   ],
   3,
   "For heavy queries, start with plain EXPLAIN."
  ]
 ]
}, "en");
