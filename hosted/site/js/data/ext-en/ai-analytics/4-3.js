/* English lesson continuation (+5 min): ai-analytics-4-3 (translation of data/ext/ai-analytics/4-3.js). */
Content.ext("ai-analytics-4-3", {
 "s": [
  [
   "Small data for a test",
   "Checking logic on the real database can be hard: the awkward case you need may not occur. Then create test data right in the query. In a WITH block, VALUES defines a mini-table of five to ten rows: an order with two payments, a customer with no orders, a purchase in the last second of the period. Ask the model to generate such rows for your query and to write in advance what result should come out. Substitute them for the real tables and compare."
  ],
  [
   "Two independent implementations",
   "A strong technique is to ask for a second query that solves the same task differently. For example, the first calculates via grouping and joins, the second via window functions. It’s better if the second is written by another model in a new chat without seeing the first. If both queries give the same result, the probability of a shared error is noticeably lower. If they differ, you immediately know where to dig, and that’s cheaper than looking for an error after the report is sent."
  ],
  [
   "Comparing with EXCEPT",
   "You can compare two results by eye only if they have a dozen rows. For large results, most databases have the EXCEPT operator: it returns rows of the first query that aren’t in the second. Run the comparison in both directions. If both are empty, the sets of rows match. Note that plain EXCEPT removes repeats, so it won’t show duplicates — compare row counts separately. The same technique helps when the model “optimizes” a query: the old and new results must match."
  ],
  [
   "Data freshness",
   "A query can be perfect while the data is incomplete. If loading into the warehouse lags, the last day of the period will be empty or half filled, and the report will show a drop that never happened. Before calculating, look at the maximum date in key tables and the row counts for recent days. Ask the model to add such a check at the start of the query or to the set of control queries you run before a report."
  ],
  [
   "Checking on neighboring periods",
   "Run the query not only for the needed month but for several previous ones. A sharp jump in one month is either a real event or an error, and it’s worth finding out which. The second test is additivity: if an indicator can be summed, the sum over days must match the monthly calculation, and the sum over regions must match the grand total. A mismatch usually points to a problem with period boundaries or lost rows without a region."
  ],
  [
   "A query passport",
   "A verified query is worth accompanying with a short header comment: what question it answers, what definitions it uses, what the total was reconciled with and which control queries go with it. Ask the model to draft such a passport from your conversation. Six months later a colleague or you will open the query, and instead of an investigation you’ll see what each number means and how to re-check it. This is especially important for queries that feed regular reports."
  ]
 ],
 "walk": {
  "title": "Walkthrough: checking a monthly cohort query",
  "task": "The model wrote a query for a retention table: customers are grouped by the month of first purchase, and for each following month it shows how many of them bought something again. The table will go into a leadership presentation. We need to make sure it calculates correctly.",
  "steps": [
   [
    "Check the shape of the result",
    "First, granularity. The result should have one row per pair of “cohort month and number of months after first purchase.” We group the result by this pair and look for repeats. Then we check that the month number is never negative: a customer can’t return before their first purchase. If such rows exist, the query has mixed up dates or defined the first purchase incorrectly."
   ],
   [
    "Check the internal logic",
    "In month zero, the month of first purchase, every customer in the cohort is active — so this number must match the cohort size. In no later month can there be more active customers than in the cohort. And the sum of all cohort sizes must equal the number of customers who ever made a paid purchase. Each of these checks is one short control query that should return an empty result."
   ],
   [
    "A test on mini-data",
    "We ask the model in a new chat to compose a test set of several customers: with one purchase, with a purchase every month, with a two-month gap, with two purchases on the same day, with a purchase on the last day of the month. For each, we write by hand where it should appear in the table. We substitute the set into the query via VALUES and compare the result with the expectation."
   ],
   [
    "A review and a second implementation",
    "We give the schema, question and query to another model as a reviewer, tasked with finding cases where the result won’t answer the question. In parallel, we ask it to write an independent calculation. We compare the two results with EXCEPT in both directions. A discrepancy in one cohort turns out to be the most useful finding: it shows which rule one of the queries interprets differently."
   ],
   [
    "Recent cohorts and a passport",
    "We look separately at fresh cohorts: not enough months have passed for them, and empty cells mean missing data, not zero retention. We ask for them to be marked explicitly so a false drop doesn’t appear on the slide. Finally, we write the query passport: definitions, checks and the reconciliation date, and save the control queries next to it."
   ]
  ]
 },
 "faq": [
  [
   "How much time should I spend checking?",
   "In proportion to the cost of an error. A one-off query for your own curiosity needs only a granularity check and one reconciliation of the total. A query that will drive a decision or go to leadership deserves the full set: control queries, one object end to end, a review. The good news is that control queries are written once and then run in seconds with every refresh."
  ],
  [
   "What if the discrepancy with finance’s report is small?",
   "Don’t write it off as noise until you’ve found the cause. A small discrepancy is often explained by clear things: the time zone, order date versus payment date, how refunds are counted. Find the specific orders that create the difference — a FULL OUTER JOIN across the two sources will show them. If the cause is clear and both numbers are correct by their own rules, say so in a note to the report."
  ],
  [
   "Do simple queries need checking?",
   "Even a simple single-table query can go wrong on a period boundary, a status filter or empty values. But the check for it is simple too: look at a couple of result rows and reconcile the total with one known number. The minimal ritual takes a couple of minutes and saves you from the most embarrassing errors. Checking doesn’t have to be heavy; it has to be a habit."
  ]
 ]
}, "en");
