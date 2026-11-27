/* English lesson continuation (+5 min): ai-analytics-3-2 (translation of data/ext/ai-analytics/3-2.js). */
Content.ext("ai-analytics-3-2", {
 "s": [
  [
   "The calculated field trap",
   "In an Excel pivot you can add a calculated field, such as “Price times Quantity.” But such a field is calculated not row by row but from already summed values. You get the sum of prices times the sum of quantities — a meaningless number. For ratios like revenue per order this is actually correct, but for products it isn’t. The rule is simple: anything calculated row by row should be added as a column in the source data. Ask the model which of the two options suits your indicator."
  ],
  [
   "Referencing a pivot cell",
   "When you type an equals sign and click a pivot cell, Excel often inserts not an address but the GETPIVOTDATA function. Many people find it annoying, but it has a plus: it finds the value by field and item names, not by position. If the pivot layout changes, a plain address reference starts showing someone else’s number, but this function doesn’t. Ask the model to explain its arguments on your example, and you can build summary reports on it."
  ],
  [
   "Two tables without VLOOKUP",
   "If revenue is in the orders table and region is in the customer reference, people usually pull the region into orders with VLOOKUP. There’s another path: add both tables to Excel’s data model and link them by customer code. Then the pivot can use fields from both tables at once. Calculations in the data model are written as measures in DAX, which models handle well. Describe both tables, the link and exactly what needs to be calculated, such as the number of unique customers."
  ],
  [
   "The “(blank)” row",
   "If a “(blank)” row appears in a pivot, it’s not a formatting detail but a signal. It means the field you’re grouping by has unfilled values. Don’t hide this row with a filter until you understand how much money or how many orders are in it. Sometimes it holds a third of the revenue, and the question is no longer about the pivot but about the data source. Go back to the rules from the cleaning lesson and decide what to do with gaps in this field."
  ],
  [
   "Slicers for the reader",
   "If other people will look at the pivot, filters in the header are inconvenient: they’re not visible, and it’s easy to forget something is filtered. Slicers and timelines show selected values as buttons right on the sheet. One slicer can be connected to several pivots built on the same source, and then they all filter together. Ask the model which fields to turn into slicers for your reader’s questions — usually two or three are enough."
  ],
  [
   "Reading a pivot with the model",
   "You can show the model a finished pivot: copy the values with headers and describe what’s in the rows, columns and values. Ask not for conclusions but for hypotheses and checks: what looks unusual here, which breakdowns are worth adding, what could have distorted the picture. The model may notice, for example, that a category’s growth coincides with a new store opening. But it can’t explain causes from one table — you test the hypotheses against the data."
  ]
 ],
 "walk": {
  "title": "Walkthrough: sales structure by region for a manager",
  "task": "A manager asks to be shown monthly how the share of product categories in each region’s sales changes. The data is a flat export of order lines with date, region, category and amount. We need a pivot that can be refreshed once a month without rebuilding.",
  "steps": [
   [
    "Formulate the question",
    "We write the question in one sentence: what share of each region’s revenue do categories provide in the last month, and how did it change from the previous one? We give the sentence to the model with the list of columns and ask for a layout. The expected answer: regions in rows, categories in columns, sum in values shown as a share of the row total, month in a filter or slicer."
   ],
   [
    "Prepare the source",
    "We turn the export into an Excel table so new months get into the pivot after a refresh. We check that the date is a date and the amount a number, and that there are no total rows inside the data. Separately we look for empty regions: otherwise a “(blank)” row appears in the pivot, and its shares won’t tell anyone anything."
   ],
   [
    "Build and set up shares",
    "We build the pivot per the layout and turn on show-values-as share of row total. Here it’s worth asking the model how share of row total, column total and grand total differ, and which one answers our question. We need the share within a region, so each row should add up to exactly one whole."
   ],
   [
    "Reconcile the numbers",
    "We check two things. The pivot’s grand total in sum mode matches the source column sum with the same month filter. And we recalculate one share by hand: the category’s revenue in the region divided by the region’s revenue. If the numbers match, we switch the display back to shares, confident there are correct sums behind them."
   ],
   [
    "Make it easy to read",
    "We sort regions by revenue rather than alphabetically, add a month slicer and rename fields in plain language. Next to it, using GETPIVOTDATA, we output two or three key numbers for the email to the manager. Next month we only need to add the data, refresh the pivot and pick the new month in the slicer."
   ]
  ]
 },
 "faq": [
  [
   "Which is better: a pivot or SUMIFS formulas?",
   "A pivot is faster for exploration: in a minute you can change breakdowns and look at the data from different angles. Formulas are better for a report with a fixed form, where cells must stay in place and feed further calculations. A common combination: find the answer with a pivot, and build the regular report with formulas. The model will help translate a pivot layout into a set of formulas."
  ],
  [
   "Why won’t the pivot group dates by month?",
   "Almost always because the date column contains at least one value that isn’t a date: text, an empty string with a space, a date in another format. Filter the column and find such values, or count with a formula how many cells aren’t numbers. Fix them using the rules from the cleaning lesson, refresh the pivot, and grouping will work."
  ],
  [
   "Can the model build a pivot in my file itself?",
   "In file analysis mode the model usually calculates such a table with code and returns a finished result, not an interactive pivot with filters. That’s convenient for a quick answer, but for a regular report it’s more reliable to get the layout from the model and build the pivot yourself. That way you control the source, filters and refresh, and the file stays clear to colleagues."
  ]
 ]
}, "en");
