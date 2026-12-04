/* English lesson script and theory: ai-analytics-4-2 (translation of data/scripts/ai-analytics/4-2.js; q — check questions). */
Content.script("ai-analytics-4-2", {
 "lead": "As soon as data lives in several tables, joins appear — combining tables — along with aggregates: sums, counts, averages by group. This is exactly where queries most often fail silently: no error message, just a number bigger or smaller than the real one. We’ll look at what to tell the model about your tables so it joins them correctly, and which traps to check in every query.",
 "hook": "You ask the model to calculate revenue by region taking order lines and payments into account. The query looks neat, runs, and the result is pretty. Only the revenue came out almost double last month’s — because orders with two payments were counted twice.",
 "learn": [
  "Describe table granularity and relationships to the model so joins don’t multiply rows",
  "Recognize the LEFT JOIN, COUNT and NULL traps in queries AI writes",
  "Ask for queries that aggregate before joining via CTEs and check them step by step"
 ],
 "s": [
  [
   "Table granularity",
   "The most important thing the model must know about a table is what one row means. In orders one row is an order, in order_items an order line, in payments a payment, and an order can have several. This is called the table’s granularity, or grain. Write it in the schema next to each table. Without it, the model can’t know that joining orders with payments will multiply rows."
  ],
  [
   "Row multiplication",
   "When the orders table is joined with a table that has several rows per order, each order repeats as many times as it has lines or payments. The sum of amount from orders grows after such a join. Join with both lines and payments at once, and the repeats multiply. This is the most common silent error in analytical queries, and models make it when they don’t know the relationships."
  ],
  [
   "Aggregate before joining",
   "A reliable technique is to first roll the detailed table up to the grain of the main one, and then join. Sum the lines by order_id in a separate subquery, the payments in another, and only then join to orders one to one. Ask the model to write this explicitly with CTEs — common table expressions, WITH blocks at the start of the query. Each block can be run and checked separately."
  ],
  [
   "When LEFT becomes INNER",
   "LEFT JOIN keeps all rows of the left table, even without a match on the right. But if you then put a condition on a right-table column in WHERE, rows without a match, which have NULL there, are filtered out, and the query effectively becomes an ordinary INNER JOIN. For example, customers without orders disappear from the report. A condition on the right table belongs in ON. This is worth checking separately in every query from the model."
  ],
  [
   "COUNT comes in kinds",
   "COUNT(*) counts rows, COUNT(column) counts rows where the value isn’t NULL, and COUNT(DISTINCT column) counts unique values. After a join with order lines, COUNT(*) returns the number of lines, not orders. In the prompt, say exactly what needs counting: “the number of unique orders,” “the number of customers with at least one order.” Then the model picks the right form itself."
  ],
  [
   "NULL in aggregates",
   "SUM and AVG skip NULL. The average discount across orders where half have no discount filled in will be an average over the filled ones only — and higher than if empty discounts were counted as zero. Decide what NULL means in your data and tell the model. If empty means zero, you need COALESCE(discount, 0). If empty means “unknown,” such rows are better shown separately."
  ],
  [
   "WHERE and HAVING",
   "WHERE filters rows before grouping, HAVING filters groups after. “Regions with revenue over a million” is HAVING SUM(amount) > 1000000. “Only paid orders” is WHERE status = 'paid'. Put the status filter after grouping or the sum condition before it, and the query either won’t run or will calculate something else. When reviewing a query, check where each condition sits."
  ]
 ],
 "sx": [
  [
   "Window functions",
   "Sometimes you need not to roll rows up but to add an aggregate to each: an order’s share of a customer’s revenue, a purchase number, a running total. Window functions do this — SUM() OVER, ROW_NUMBER() OVER with PARTITION BY. They don’t reduce the number of rows, so they neither multiply nor lose data. If the model suggests a subquery with a self-join for such a task, ask for a window version — it’s usually simpler and faster."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A filter on the right table: in WHERE or in ON",
   "bad": "SELECT c.id, COUNT(o.id)\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.status = 'paid'\nGROUP BY c.id;\n-- customers without paid orders disappeared",
   "good": "SELECT c.id, COUNT(o.id) AS paid_orders\nFROM customers c\nLEFT JOIN orders o\n  ON o.customer_id = c.id AND o.status = 'paid'\nGROUP BY c.id;\n-- all customers present, some with 0 orders",
   "note": "A condition on the right table in WHERE turns a LEFT JOIN into an INNER JOIN."
  },
  {
   "kind": "code",
   "title": "Aggregating before joining via a CTE",
   "text": "WITH pay AS (\n  SELECT order_id, SUM(paid_amount) AS paid\n  FROM payments\n  GROUP BY order_id\n)\nSELECT c.region,\n       COUNT(DISTINCT o.id)      AS orders,\n       SUM(COALESCE(p.paid, 0))  AS paid_total\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nLEFT JOIN pay p  ON p.order_id = o.id\nGROUP BY c.region;"
  },
  {
   "kind": "table",
   "title": "Join and aggregate traps",
   "head": [
    "Trap",
    "Symptom",
    "Fix"
   ],
   "rows": [
    [
     "One-to-many",
     "Totals bigger than real",
     "Aggregate before the join"
    ],
    [
     "A WHERE condition after LEFT",
     "Unmatched rows disappeared",
     "Move the condition into ON"
    ],
    [
     "COUNT(*) after a join",
     "Lines counted instead of orders",
     "COUNT(DISTINCT key)"
    ],
    [
     "NULL in AVG and SUM",
     "An average over part of the rows",
     "COALESCE or a separate group"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: revenue by region including payments",
  "before": "The model joined orders, lines and payments in one query and summed amount from orders. Orders with several lines and payments were counted many times, and revenue by region came out heavily inflated.",
  "after": "The analyst added each table’s granularity to the schema and asked for lines and payments to be aggregated by order_id in separate CTEs and then joined one to one. He ran each CTE separately and reconciled the row counts.",
  "result": "The row count after the join matched the number of orders, and the total matched the sum from the orders table without joins. The granularity description stayed in the schema template for future queries."
 },
 "err": [
  "Not stating table granularity — a one-to-many join multiplies totals",
  "Putting a condition on the right table in WHERE after a LEFT JOIN and losing rows",
  "Using COUNT(*) after joining order lines instead of COUNT(DISTINCT order id)",
  "Not deciding what NULL means and getting an average over the filled rows only"
 ],
 "why": "A join doesn’t know what tables mean — it mechanically matches rows by key. If one side has several matches, rows multiply, and aggregates faithfully add up the repeats. The model writes correct syntax, but only you know the meaning of the relationships. Granularity in the schema and aggregating before joining carry that knowledge into the query.",
 "q": [
  [
   "What is a table’s granularity?",
   [
    "Its size in megabytes on the server’s disk",
    "The number of columns and their data types",
    "The order in which rows are sorted by key",
    "What one row of the table means"
   ],
   3,
   "Write it next to each table in the schema."
  ],
  [
   "Why do totals inflate after joining orders with payments?",
   [
    "Orders with several payments repeat, and the sums add up the repeats",
    "Payments are stored in another currency and converted at the rate during the join",
    "The database is slow to refresh aggregates, so old and new values get summed together",
    "Rows with NULL get into the join and count as zeros"
   ],
   0,
   "Aggregate the detailed table before joining."
  ],
  [
   "A condition on the right table in WHERE after a LEFT JOIN does what?",
   [
    "Speeds up the query because the filter is applied before the tables are joined",
    "Removes unmatched rows, effectively making it an INNER JOIN",
    "Adds rows with NULLs on the left",
    "Nothing changes: LEFT JOIN keeps all left rows"
   ],
   1,
   "Move such a condition into ON."
  ],
  [
   "After joining order lines, how do you count orders?",
   [
    "COUNT(*)",
    "SUM(1)",
    "COUNT(DISTINCT order id)",
    "COUNT(item id)"
   ],
   2,
   "COUNT(*) would count lines, not orders."
  ]
 ]
}, "en");
