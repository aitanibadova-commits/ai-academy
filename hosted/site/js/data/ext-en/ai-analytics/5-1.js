/* English lesson continuation (+5 min): ai-analytics-5-1 (translation of data/ext/ai-analytics/5-1.js). */
Content.ext("ai-analytics-5-1", {
 "s": [
  [
   "Exploration before calculation",
   "Before calculating indicators, ask the model to write a short data-exploration block. The describe method shows minimum, maximum and quartiles of numeric columns: a negative amount or a date far in the future is immediately visible. The value_counts method with dropna=False shows categories together with gaps. The nunique method tells you whether a key is really unique. Five minutes of such exploration often saves an hour of hunting for an error in a finished report."
  ],
  [
   "groupby drops gaps",
   "By default, pandas groupby doesn’t include rows where the grouping key is empty. If some orders have no region filled in, their revenue simply disappears from the by-region table, and you won’t see any error. There are two fixes: pass dropna=False to groupby or fill gaps beforehand with an explicit label like “not specified.” Ask the model to always do one of the two and reconcile the sum after grouping with the sum before it."
  ],
  [
   "pivot_table averages",
   "The pivot_table function resembles an Excel pivot, but with one easily missed difference. If you don’t specify aggfunc, it calculates the mean by default, not the sum. A revenue table by month and region will look plausible but show average order value instead of the total. Require the model to always specify the aggregate explicitly and to label columns so their names make clear what was calculated."
  ],
  [
   "No loops over rows",
   "Models sometimes write processing as a loop over rows or with apply calling a function per row. On small data it goes unnoticed, but on a million rows the code will run for a very long time. In pandas almost everything can be done with whole-column operations: arithmetic, conditions via numpy.where, string methods via .str, dates via .dt. If you see iterrows in the code, ask the model to rewrite it in vectorized form and compare the result with the old version."
  ],
  [
   "The full error text",
   "When code fails, Python prints a traceback — a chain of calls ending with a line naming the error type. Copy the whole traceback to the model, not just the last line, and add the code fragment it failed on. If the error is data-related, attach a few problem rows. Also say which pandas version you have: the model may have suggested a method that’s deprecated or not yet available in your version."
  ],
  [
   "Large files",
   "If a file doesn’t fit in memory or reads too slowly, there are several techniques. The usecols parameter reads only the needed columns, and dtype sets compact types right at read time. The chunksize parameter lets you process the file in parts. And if you work with the same data constantly, save it in parquet format: it stores column types and usually reads noticeably faster than CSV. Describe the file size to the model, and it will pick a suitable option."
  ]
 ],
 "walk": {
  "title": "Walkthrough: customer segments by recency, frequency and value",
  "task": "The retention team wants to split customers into segments by three attributes: how many days since the last purchase, how many purchases in the year and for what total. There’s a year’s export of orders in CSV. We need pandas code that can be rerun every month.",
  "steps": [
   [
    "Describe the data",
    "We load the file and paste the info and head output into the prompt, plus two raw lines of the file. We write that one row is a paid order and the customer key is customer_id. We specify the calculation date: recency is counted from the first day of the current month, not from today. Otherwise the result would change depending on which day the code is run."
   ],
   [
    "Aggregate to the customer",
    "We ask for step-by-step code: grouping by customer_id with named aggregates — last order date, number of unique orders, total. Then a recency column in days. After the step, assert checks: as many rows as unique customers, the sum by customer equals the sum by order, and no empty customer_id values, or they’re explicitly counted and excluded."
   ],
   [
    "Set segment boundaries",
    "The model may suggest splitting customers into equal groups via quantiles. It’s convenient, but the boundaries would change every month, and segments couldn’t be compared. We discuss clear thresholds with the retention team: for example, recency up to a month, up to a quarter and beyond. We ask for pd.cut with explicit boundaries and labels, and for the model to check that each boundary value belongs to exactly one segment."
   ],
   [
    "Look at segment sizes",
    "We output a table: segment, number of customers, total revenue. We check that the sum of customers across segments equals the overall number and that there are no empty segments, which would indicate a boundary error. We take two or three customers and check by hand from their orders that they landed in the right segment — especially those whose values sit exactly on a boundary."
   ],
   [
    "Save and parameterize",
    "We move the calculation date and segment boundaries to the top of the code as parameters. We save the result to a file with the calculation date in its name, and next to it a table of segment sizes. A month later the code is rerun, and the tables can be compared: how many customers moved from active to dormant. We’ll discuss turning such code into a regular report in the automation lesson."
   ]
  ]
 },
 "faq": [
  [
   "Which is better for work: a Jupyter notebook or a script file?",
   "For exploration and one-off tasks, a notebook is more convenient: you can run code cell by cell and see tables right away. For what will run regularly, an ordinary script is better: it’s easier to schedule and to keep in version control. A common path: understand the data in a notebook, then ask the model to assemble the verified code into a script with functions."
  ],
  [
   "The model uses a method that gives a deprecation warning. Is that bad?",
   "The code works now, but future versions of the library may remove the method, and the script will break on upgrade. Show the model the warning text and ask for the modern variant. To reduce this, state your environment’s pandas version in the prompt right away. Models learn from code written over many years, so they sometimes suggest solutions that were popular several years ago."
  ],
  [
   "Can I work with pandas knowing almost no Python?",
   "You can start, but with no grasp of the basics it will be hard to check the code. The minimum worth learning: how a dataframe and a column work, filtering, grouping, merge and what info and head show. Ask the model to explain each step and ask about lines you don’t understand. After a few tasks you’ll start reading code fluently, and that’s the key skill for checking."
  ]
 ]
}, "en");
