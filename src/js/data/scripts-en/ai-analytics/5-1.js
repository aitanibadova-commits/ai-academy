/* English lesson script and theory: ai-analytics-5-1 (translation of data/scripts/ai-analytics/5-1.js; q — check questions). */
Content.script("ai-analytics-5-1", {
 "lead": "pandas is Python’s main library for working with tables: everything you did in Excel and SQL is done here with code that can be rerun on new data. Models write pandas code confidently, but, as with SQL, they don’t see your data. In this lesson we learn to describe a dataframe for the model, get readable step-by-step code and build checks into it.",
 "hook": "You ask the model to “calculate monthly revenue from a CSV.” The code fails on the first line: the file uses a semicolon separator and commas as decimal marks. The model fixes it and the code runs, but after joining with the customers table there are more rows than there were orders, and nobody noticed.",
 "learn": [
  "Describe a dataframe to the model through info and head output and file parameters",
  "Get pandas code as readable steps with clear intermediate results",
  "Build checks into the code: types, gaps, row counts after merge and reconciliation of totals"
 ],
 "s": [
  [
   "Describe the dataframe",
   "The model needs to know what you see after loading the data. Run df.info() — column names, types and the number of non-null values — and df.head() — the first rows. Paste both outputs into the prompt. It immediately shows that a date loaded as text and an amount as object, meaning strings. This is faster and more reliable than any verbal description, and it doesn’t require sending the model the whole file."
  ],
  [
   "File parameters",
   "Half the problems arise while reading the file. Exports from many European and regional systems use a semicolon as the separator, a comma as the decimal mark and a non-UTF encoding. pandas’ read_csv function has the sep, decimal and encoding parameters for this. Tell the model where the file comes from and how it looks in a text editor — the first two lines as they are. Then the reading code will work the first time."
  ],
  [
   "Steps instead of a one-liner",
   "Models love compact chains of ten methods. They work well but are hard to check. Ask for the solution to be broken into steps with clear variable names: loading, filtering, new columns, grouping. After each step you can look at the size and a few rows. Once everything is checked, the steps can be put back into a chain — but now knowing that each one works."
  ],
  [
   "Explicit types",
   "Convert dates to datetime explicitly with pd.to_datetime and a format, rather than relying on automatic recognition: it can mix up day and month. Use errors='coerce' so unrecognized values become empty rather than crashing the code. And immediately count how many empties resulted: if there are many, the format is wrong. Ask the model to always add this count."
  ],
  [
   "A safe merge",
   "Joining tables in pandas is the same join with the same traps. The merge method has a validate parameter: the value many_to_one means the key on the right must be unique, and a duplicate in the reference will stop the code with an error. Add a check that the row count didn’t change after a left join, and count the rows without a match. Ask the model to write every merge this way."
  ],
  [
   "Checks in code",
   "Checks aren’t a separate stage but lines in the code itself. The assert statement stops execution if a condition is false: for example, the sum after grouping equals the sum before it, the key column has no gaps, dates fall within the expected period. Ask the model to add such checks after every significant step. The code gets a little longer, but silent errors become loud ones."
  ],
  [
   "Where to run the code",
   "ChatGPT, Claude and Gemini can run Python on uploaded files themselves. It’s convenient for one-off data exploration: the model sees real errors and fixes them itself. For work tasks, move the final code into your own Jupyter notebook or script and run it on the full data yourself. That way the result is reproducible, and the data doesn’t leave your environment if company rules require it."
  ]
 ],
 "sx": [
  [
   "pandas warnings",
   "If a SettingWithCopyWarning appears when you run code, don’t ignore it. It usually means you’re modifying a copy of a filtered table, and the change may not reach the original dataframe. Show the model the warning and the line of code. The typical fix is an explicit .copy() after the filter or assignment via .loc. Tidy code without warnings is easier to maintain."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "Loading, explicit types and monthly revenue",
   "text": "import pandas as pd\n\ndf = pd.read_csv('orders.csv', sep=';', decimal=',', thousands=' ', encoding='cp1251')\ndf['created_at'] = pd.to_datetime(df['created_at'], format='%d.%m.%Y', errors='coerce')\nprint('Unrecognized dates:', df['created_at'].isna().sum())\n\npaid = df[df['status'] == 'paid'].copy()\npaid['month'] = paid['created_at'].dt.to_period('M')\nmonthly = (paid.groupby('month')\n               .agg(revenue=('amount', 'sum'), orders=('order_id', 'nunique'))\n               .reset_index())\nassert abs(monthly['revenue'].sum() - paid['amount'].sum()) < 0.01"
  },
  {
   "kind": "code",
   "title": "A safe join with checks",
   "text": "before = len(paid)\nmerged = paid.merge(customers[['customer_id', 'region']],\n                    on='customer_id', how='left',\n                    validate='many_to_one')\n\nassert len(merged) == before, 'merge multiplied rows'\nprint('Orders with no customer in the reference:',\n      merged['region'].isna().sum())"
  },
  {
   "kind": "split",
   "title": "How to describe data to the model",
   "bad": "I have a CSV of orders; calculate monthly revenue in pandas.",
   "good": "The first two lines of the file as they are:\norder_id;created_at;status;amount\n1001;03.04.2025;paid;1 250,00\nOutput of df.info() and df.head(): …\nNeeded: revenue and order count by month for status = paid.\nCode in steps, with a size check and an assert on totals after each step.",
   "note": "Raw file lines and info show the model the separator, date format and types — what it would otherwise guess."
  }
 ],
 "cs": {
  "title": "Example: a monthly order report from an export",
  "before": "An analyst asked for code without describing the file. The first version failed on reading; the second ran, but after joining with customers there were more rows: the customer reference had duplicates, and part of the revenue was doubled.",
  "after": "He pasted two raw lines of the file and the info and head output into the prompt and asked for step-by-step code with validate in the merge and asserts on totals. The model added counts of unrecognized dates and unmatched rows.",
  "result": "On the very first run, validate stopped the code and revealed duplicates in the reference. They were removed at the source, the total after the join matched the total before it, and the code became a template for the monthly report."
 },
 "err": [
  "Not showing the model info and the first lines of the file — code breaks on reading and types",
  "Accepting a long chain of methods without intermediate checks",
  "Merging without validate and without comparing row counts before and after",
  "Leaving date recognition automatic and not counting unrecognized values"
 ],
 "why": "pandas code does exactly what’s written, on data the model never saw. The info output and raw file lines give it the real structure, steps make the logic checkable, and assert and validate turn the model’s assumptions into conditions the code checks itself on every run.",
 "q": [
  [
   "What’s the best way to describe your dataframe to the model?",
   [
    "Describe in words which columns it has and roughly what each of them means",
    "Send just the column names on one line",
    "Upload the whole file into the chat",
    "Paste the output of df.info() and df.head() plus a couple of raw file lines"
   ],
   3,
   "This shows the real structure without sending the whole file."
  ],
  [
   "What does validate='many_to_one' in merge do?",
   [
    "Stops the code if the key on the right isn’t unique",
    "Speeds up the merge of large tables using an index",
    "Removes duplicate keys from the right table automatically before merging",
    "Keeps only rows whose key was found on the right"
   ],
   0,
   "Also check that the row count didn’t change."
  ],
  [
   "Why use errors='coerce' with pd.to_datetime and then count empties?",
   [
    "To hide bad dates so they don’t distract anyone in the report",
    "So unrecognized values become empty instead of crashing, and many empties reveal a wrong format",
    "So dates are automatically converted to one time zone",
    "Without it pandas can’t read Russian dates"
   ],
   1,
   "Specify the date format explicitly."
  ],
  [
   "What does assert do in analysis code?",
   [
    "Prints a message to the log if the condition is false and carries on running",
    "Checks column types and fixes them",
    "Stops execution if a condition, like matching totals, is false",
    "Saves an intermediate file with the check result to compare by hand later"
   ],
   2,
   "Silent errors become loud ones."
  ]
 ]
}, "en");
