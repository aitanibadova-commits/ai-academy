/* English lesson script and theory: ai-analytics-5-3 (translation of data/scripts/ai-analytics/5-3.js; q — check questions). */
Content.script("ai-analytics-5-3", {
 "lead": "A weekly report you assemble by hand is the first candidate for automation. The pieces from previous lessons — cleaning, pandas calculations, checks and charts — combine into a script that builds the report itself. AI helps write the skeleton of such a script quickly. Your job is to make it reliable: with parameters, checks, clear errors and no secrets in the code.",
 "hook": "Every Monday you spend an hour exporting data, cleaning it from memory, refreshing the pivot and copying numbers into an email. One day you’re on vacation, a colleague assembles the report and forgets to filter out test orders. The manager sees a record week that never happened.",
 "learn": [
  "Give the model a report-script task with a structure: load, calculate, check, export",
  "Make the report parameterized and reproducible: the period as a parameter, no manual steps",
  "Build in checks that stop the report before it’s sent if the data looks suspicious"
 ],
 "s": [
  [
   "Describe the manual process",
   "Before asking for a script, write down what you do by hand, step by step: where you get the data, which rows you throw out, what you calculate, where you put the result and whom you send it to. Give this list to the model and ask it to turn it into a script structure. Implicit steps like “I remove test orders” often surface at this stage — exactly the ones colleagues forget."
  ],
  [
   "A script made of functions",
   "Ask the model to split the script into functions with one task each: load the data, clean it, calculate indicators, check, save. The main function calls them in turn. Such a script is easy to read and change: if the data source changes, you rewrite one function. And each function can be tested separately on small data."
  ],
  [
   "The period as a parameter",
   "Report dates shouldn’t be written into the code. Make the period a parameter: by default the last full week or last month, calculated from today’s date, and if needed any period from the command line. Then the report can be rerun for any past week to check or rebuild it. Rerunning for the same period must give the same result."
  ],
  [
   "Emergency-stop checks",
   "In a manual report you notice oddities by eye. A script has to do it itself. Ask the model to add checks that abort with a clear message: there’s no data for the period, the export contains test orders, revenue differs from last week by more than a set threshold, key columns have gaps. A report that wasn’t sent is better than a report with a wrong number."
  ],
  [
   "Exporting the result",
   "The result is usually needed in Excel. pandas can write several sheets to one file via ExcelWriter: raw data, summary, breakdowns. Put the period in the file name so files don’t overwrite each other. Save charts as images alongside or insert them into the file. Ask the model to add a description sheet to the report: period, source, filters, build time."
  ],
  [
   "Secrets and access",
   "If the script connects to a database or email, passwords and tokens mustn’t sit in the code. Store them in environment variables or a separate settings file that doesn’t go into the shared repository. Tell the model this in the prompt — otherwise, for simplicity, it will put the password right in the connection string. And never paste real passwords into a chat with the model under any circumstances."
  ],
  [
   "Running on a schedule",
   "Once the script works reliably when run manually, it can be scheduled: cron on Linux and macOS, Task Scheduler on Windows, or an orchestrator if your company has one. Add a log entry for each run: time, period, row count, final indicators, check results. If the report doesn’t arrive one day, the log will show at which step and why it stopped."
  ]
 ],
 "sx": [
  [
   "Text commentary from the model",
   "It’s tempting to have the model write a text commentary for the report via the API. It’s possible, with a rule: all numbers are calculated by code, and the model receives a finished table of indicators and only phrases the text. A check in the script should compare the numbers in the text with the table, and for the first few weeks the commentary should be read before sending. The model must not calculate anything itself."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The structure of a report script",
   "steps": [
    "Parameters: the default period or from the command line",
    "Load and clean by the same rules as by hand",
    "Calculate indicators and breakdowns",
    "Checks: empty, test orders, jumps, gaps — stop",
    "Excel with sheets and a description, a log entry"
   ]
  },
  {
   "kind": "code",
   "title": "A skeleton: period, checks, export to Excel",
   "text": "import pandas as pd\n\ndef build_report(start, end):\n    df = pd.read_csv('orders.csv', parse_dates=['created_at'])\n    period = df[(df['created_at'] >= start) & (df['created_at'] < end)]\n    if period.empty:\n        raise ValueError(f'No data for {start:%Y-%m-%d}–{end:%Y-%m-%d}')\n    if period['is_test'].any():\n        raise ValueError('The export contains test orders')\n    by_region = period.groupby('region', as_index=False)['amount'].sum()\n    with pd.ExcelWriter(f'report_{start:%Y-%m-%d}.xlsx') as xw:\n        period.to_excel(xw, sheet_name='data', index=False)\n        by_region.to_excel(xw, sheet_name='regions', index=False)"
  },
  {
   "kind": "table",
   "title": "A manual report vs a script",
   "head": [
    "Step",
    "By hand",
    "By script"
   ],
   "rows": [
    [
     "Filters",
     "From memory",
     "In code, the same every time"
    ],
    [
     "Period",
     "Chosen manually",
     "A parameter; the past can be rebuilt"
    ],
    [
     "Checking",
     "By eye, if not tired",
     "Emergency stops with a clear message"
    ],
    [
     "Access",
     "A password in your head or a file",
     "Environment variables"
    ],
    [
     "History",
     "None",
     "A run log"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a weekly sales report",
  "before": "The report was assembled by hand: export, cleaning, pivot, email. The step of removing test orders wasn’t written down anywhere, and when someone else assembled the report, test orders ended up in revenue.",
  "after": "The analyst wrote down the manual process step by step and asked the model to turn it into a script of functions with a period parameter, emergency-stop checks and Excel export. The database password moved into an environment variable.",
  "result": "For several weeks the script ran in parallel with the manual report, and the totals were reconciled. After they matched, it was scheduled, and the test-order check once stopped the report before it was sent."
 },
 "err": [
  "Writing report dates into the code — it can’t be rebuilt for another period",
  "Automating without checks: the script confidently sends wrong numbers",
  "Leaving the database password in code the model generated for simplicity",
  "Scheduling the script without a parallel reconciliation with the manual report"
 ],
 "why": "A manual report rests on a person’s memory and attention, and they fail at the worst moment. A script turns implicit steps into explicit code that runs the same way every time. AI speeds up writing that code, while checks and parameters make the result reproducible and protect against silent errors in the data.",
 "q": [
  [
   "What should you give the model before asking for a report script?",
   [
    "Just the totals from the last report",
    "A step-by-step description of the manual process, including implicit steps",
    "Database access, so the model can figure it out",
    "Only a screenshot of the finished report so the model can copy its look exactly"
   ],
   1,
   "Implicit steps like removing test orders often surface here."
  ],
  [
   "Why make the period a parameter?",
   [
    "It makes the code look professional and easier to show colleagues at review or in a portfolio",
    "Dates can’t be stored directly in script code because it causes errors at runtime",
    "So the report can be rebuilt for any past period with the same result",
    "So the script loads data faster"
   ],
   2,
   "Rerunning for the same period must give the same result."
  ],
  [
   "What should a script do if revenue jumps far beyond last week?",
   [
    "Send the report anyway with a warning attached",
    "Replace the outlier with last week’s value",
    "Average the numbers with last week",
    "Stop with a clear message before sending"
   ],
   3,
   "A report not sent beats a report with a wrong number."
  ],
  [
   "Where should the database password live?",
   [
    "In environment variables or a settings file outside the repository",
    "Directly in the script code, but encoded with base64",
    "In the chat with the model so it can connect to the database itself",
    "In a comment at the top of the script"
   ],
   0,
   "Never paste real passwords into a chat with the model."
  ]
 ]
}, "en");
