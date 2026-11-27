/* English lesson continuation (+5 min): ai-analytics-4-2 (translation of data/ext/ai-analytics/4-2.js). */
Content.ext("ai-analytics-4-2", {
 "s": [
  [
   "Keys that don’t match",
   "A join can lose rows not only because of logic but because of the keys themselves. NULL equals nothing, not even another NULL, so rows with an empty key never join. A customer code may be a number in one table and text with leading zeros or spaces in another. Before a complex query, ask the model to write a check: how many keys on each side found no match. If there are many, the problem is in the data, not the query."
  ],
  [
   "Reconciling two sources",
   "When you need to compare two tables, such as orders in the CRM and payments in the payment system, a full outer join, FULL OUTER JOIN, helps. It keeps rows from both sides, even without a match. The result splits into three groups: in both sources, only in the first, only in the second. Ask the model to add a group label column and a comparison of amounts for matched rows. You get a ready discrepancy report that’s easy to work through in order."
  ],
  [
   "Joining by period",
   "Sometimes a match is found not by equality but by date: the tariff in effect at the time of the order, the exchange rate on the payment day, the manager assigned to the customer in that period. The join condition then looks like the order date is greater than or equal to the start of validity and less than its end. The danger is overlapping periods: if two reference records are valid at once, the order doubles. Ask the model to check the reference for overlaps first."
  ],
  [
   "Conditional aggregation",
   "Often you need several indicators with different conditions from one table: paid, cancelled and refunded orders by region. There’s no need to write three queries and join them. A condition can go inside the aggregate: SUM with CASE WHEN, and in PostgreSQL also the FILTER clause. Ask the model to build such a pivot in one pass over the table. The query becomes shorter, and all indicators are guaranteed to be calculated over the same set of rows."
  ],
  [
   "Division that lies",
   "Shares and ratios in SQL hide two traps. The first is integer division: in PostgreSQL and some other databases, an integer divided by an integer gives an integer, and a share turns into zero. One of the numbers must be cast to a fractional type. The second is division by zero, which crashes the query. The standard solution is NULLIF in the denominator, so the result is empty rather than an error. Add both rules to your prompt template."
  ],
  [
   "Medians and dialects",
   "An average is easily skewed by large orders, so analysts often look at the median. But it’s not in the standard set of aggregates, and every database writes it differently: in PostgreSQL percentile_cont with WITHIN GROUP, in ClickHouse the quantile family of functions. Here it’s especially important to tell the model the dialect. And a median is easy to check: on a small group of a few rows, calculate it by hand."
  ]
 ],
 "walk": {
  "title": "Walkthrough: the share of repeat buyers by region",
  "task": "For each region we need to calculate, for a quarter, the number of buyers, the number who bought more than once and the share of repeat buyers. The data is in the orders, order lines and customers tables. The region is stored in the customer record, and an order can have many lines.",
  "steps": [
   [
    "Define the granularity",
    "We write down each table’s grain: in orders a row is an order, in order_items an order line, in customers a customer. Order lines aren’t needed at all for this question: a customer’s order count comes from orders. This is the first thing we tell the model. If order_items is left in the schema without explanation, the model may join it too, and the order count will grow by the number of lines."
   ],
   [
    "Roll up to the customer",
    "We ask for the first WITH block: for each customer, the number of paid orders in the quarter from orders, with a half-open date condition. This block’s result is one row per customer. We run it separately and check: the row count equals the number of unique customer_id values among the quarter’s paid orders, with no duplicate keys."
   ],
   [
    "Join with the reference",
    "The second step joins the customer block to the customers reference to get the region. The join is one to one, so the row count must not change. We don’t lose customers without a region: we use LEFT JOIN and show them as a separate “region not specified” group. We ask the model to add a control row count before and after the join."
   ],
   [
    "Calculate shares without traps",
    "The final block groups by region: COUNT for all buyers, conditional aggregation for those with more than one order, and the share. In the share we cast the numerator to a fractional type and put NULLIF in the denominator. We check where the conditions are: the status and date filter is in the first block, before grouping, not in the final query’s HAVING."
   ],
   [
    "Reconcile the result",
    "The sum of buyers across all regions, including the no-region group, must match the row count of the first block. We check one customer with two orders and one with a single order by hand in the orders table. If everything matches, we save the query with comments on the definitions: “repeat means two or more paid orders in the quarter.”"
   ]
  ]
 },
 "faq": [
  [
   "Why not just add DISTINCT if rows doubled?",
   "DISTINCT removes identical rows from the result but doesn’t fix the cause. If sums were already calculated after multiplication, DISTINCT won’t fix them. And if two different orders happen to match on all selected columns, it will merge them into one, and you’ll lose data. When the model suggests DISTINCT as a cure, ask where the repeats came from and fix the join or aggregate before it."
  ],
  [
   "Are CTEs slower than subqueries?",
   "It depends on the database and its version. In many modern databases the optimizer can inline CTEs and execute them like subqueries, but there are cases where a block is computed separately. Don’t choose a query’s form based on rumors. Write it in whatever way is easiest to check, and if the query is slow, look at the execution plan with EXPLAIN and show it to the model."
  ],
  [
   "How do I explain relationships to the model if the database has no foreign keys?",
   "In analytics warehouses foreign keys are often not declared, and the model won’t see relationships in CREATE TABLE output. Describe them in words next to the schema: orders.customer_id references customers.id, a customer has many orders, an order has many lines. Add which keys are guaranteed unique. And check that with a query: the assumption “the code is unique” is violated in analytical data more often than it seems."
  ]
 ]
}, "en");
