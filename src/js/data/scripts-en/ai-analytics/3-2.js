/* English lesson script and theory: ai-analytics-3-2 (translation of data/scripts/ai-analytics/3-2.js; q — check questions). */
Content.script("ai-analytics-3-2", {
 "lead": "A pivot table answers “how much, broken down by what” in a few clicks. The difficulty isn’t the clicks but correctly translating a work question into a layout: what goes into rows, what into columns, what into values and how to aggregate it. AI helps make this translation, prepare the data and check that the pivot’s total matches the source.",
 "hook": "The manager asks: “Which categories are growing online?” You build a pivot, drag fields around, get a table with forty columns by day and still can’t answer. And when a colleague builds her own pivot, her total is different — she counted orders, while you counted rows.",
 "learn": [
  "Translate a work question into a pivot layout: rows, columns, values, filters and aggregation type",
  "Prepare data for a pivot: one row per event, no totals or merged cells",
  "Reconcile pivot totals with source data and notice the traps of averages and counting"
 ],
 "s": [
  [
   "The question before the layout",
   "Before opening the pivot builder, phrase the question in one sentence and ask the model to break it into a layout. For example: “Which product categories are growing in the online channel by month this year?” The model will answer: categories in rows, months in columns, sum of revenue in values, channel in the filter. This breakdown takes a minute and removes endless random dragging of fields."
  ],
  [
   "Data in long format",
   "A pivot table works with a flat list where one row is one event: an order, an order line, a visit. Each column is one attribute, with a single header row, no merged cells and no Total rows inside the data. If your table is already pivoted, with months in columns, ask the model to explain how to unpivot it back into long format. In Excel, Power Query works for this."
  ],
  [
   "What one row means",
   "The most common cause of discrepancies is a different understanding of what’s being counted. If a row in the data is an order line, then “count” in the pivot shows the number of lines, not orders. Tell the model directly what one row means in your data and ask how to get the count you need. For the number of unique orders, Excel has a distinct count through the data model, and Google Sheets has the COUNTUNIQUE aggregate."
  ],
  [
   "Aggregation type",
   "Sum, count, average, minimum — the choice of aggregation changes the meaning of the answer. Average order value can’t be obtained as the average of stores’ average order values: stores with few orders will distort the result. The right way is total revenue divided by total number of orders. Ask the model to check your layout for exactly this: “are there indicators here that can’t be averaged or summed directly?”"
  ],
  [
   "Dates and grouping",
   "If a date is in the rows or columns, the pivot may show each day separately. You need grouping by month, quarter or week. Check that the date in the source really is a date and not text, or grouping won’t work — a common echo of the cleaning lesson. For weeks, check with the model which day the week starts on: it differs between systems."
  ],
  [
   "Shares and comparisons",
   "Raw totals rarely answer “what’s growing.” You need the share of a row or column total, the difference from the previous period, the percentage change. In Excel and Google Sheets pivots, this is set through the show-values-as mode. Describe to the model which comparison you need and ask it to name the right mode. Then check one value with a calculator."
  ],
  [
   "Reconciling with the source",
   "The pivot’s grand total must match a simple sum of the source column with the same filters. If it doesn’t, look for the cause: a filter, empty values in the row field, text instead of numbers, an outdated source range. Rows added below the original range won’t be seen by the pivot. Turn the data into an Excel table — then the range expands by itself, and the pivot only needs refreshing."
  ]
 ],
 "sx": [
  [
   "A pivot as a formula",
   "In Google Sheets, the same pivot can be described with a QUERY formula in a language similar to SQL. This is convenient when the result must recalculate automatically and be used further in formulas. The model easily writes such queries if you give it the range and column names. It’s also a good bridge to the next module on SQL."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Question → pivot layout",
   "head": [
    "Part of the question",
    "Where in the pivot",
    "Example"
   ],
   "rows": [
    [
     "“Which categories”",
     "Rows",
     "Product category"
    ],
    [
     "“by month”",
     "Columns, grouped by month",
     "Order date"
    ],
    [
     "“are growing”",
     "Values: sum, difference from previous",
     "Revenue"
    ],
    [
     "“online”",
     "Filter",
     "Channel = Online"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "Average order value: average of averages vs an honest calculation",
   "bad": "Pivot: average order value by store, then the average of that column as the “chain’s average order value.” A small store weighs as much as a large one.",
   "good": "Pivot: by store, sum of revenue and number of unique orders.\nChain average order value = total revenue / total number of orders.\nStore averages are only for comparing stores with each other.",
   "note": "Averages and shares don’t add up or average directly — recalculate them from sums and counts."
  },
  {
   "kind": "code",
   "title": "A pivot with a QUERY formula in Google Sheets",
   "text": "Data on sheet Sales: A — date, B — category,\nC — channel, D — order number, E — revenue.\n\n=QUERY(Sales!A:E, \"select B, sum(E) where C = 'Online' group by B order by sum(E) desc label sum(E) 'Revenue'\", 1)\n\nReconciling the total with the source:\n=SUMIF(Sales!C:C,\"Online\",Sales!E:E)"
  }
 ],
 "cs": {
  "title": "Example: a sales-channel report for a manager",
  "before": "An analyst built a pivot at random: forty columns by day, and “count” of order lines instead of orders. His total didn’t match his colleague’s, and half an hour went into arguing about whose table was right.",
  "after": "He phrased the question in one sentence, asked the model to break it into a layout and stated that a row in the data is an order line. The model suggested grouping by month and counting unique order numbers.",
  "result": "The pivot total was reconciled with the source column sum under the same filter — it matched. The discrepancy with the colleague was explained: she counted orders, while he had counted lines. Now the report states what exactly is being counted."
 },
 "err": [
  "Building a pivot without a question, dragging fields until something plausible appears",
  "Counting rows instead of unique orders when a row in the data is an order line",
  "Averaging average order values and adding up shares instead of recalculating from sums",
  "Not refreshing the source range — new rows don’t get into the pivot"
 ],
 "why": "A pivot table is grouping and aggregation, the same as GROUP BY in SQL. Errors in it are almost always logical: the wrong counting unit, the wrong aggregation, the wrong range. The model is good at breaking a question into dimensions and measures, and reconciling the grand total with the source catches most logical slips with a single check.",
 "q": [
  [
   "What should you do before opening the pivot builder?",
   [
    "Drag fields around in the builder until the result looks like the report you need",
    "Add every column to the pivot so nothing is missed",
    "Phrase the question in one sentence and break it into rows, columns, values and filters",
    "Sort the data by date and remove empty rows"
   ],
   2,
   "This removes random dragging of fields."
  ],
  [
   "A row in the data is an order line. What does “count” in a pivot show?",
   [
    "The number of unique orders in the period",
    "The number of customers who placed orders",
    "The total of all items in the orders",
    "The number of lines, not orders"
   ],
   3,
   "For unique orders use a distinct count."
  ],
  [
   "How should a chain’s average order value be calculated?",
   [
    "Divide total revenue by total number of orders",
    "Average the average order values of all the chain’s stores",
    "Take the value of the largest store as the most representative",
    "Add up the stores’ average checks and divide by their number"
   ],
   0,
   "Averages and shares don’t average directly."
  ],
  [
   "The pivot total doesn’t match the source sum. What’s a likely cause?",
   [
    "The pivot is too big, so the program rounds the intermediate subtotals by row",
    "A filter, empty values, text instead of numbers or an outdated source range",
    "The pivot rounds values to whole numbers",
    "The pivot doesn’t refresh until the file is saved"
   ],
   1,
   "An Excel table makes the range expand by itself."
  ]
 ]
}, "en");
