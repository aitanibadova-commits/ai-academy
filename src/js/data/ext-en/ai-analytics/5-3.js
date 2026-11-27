/* English lesson continuation (+5 min): ai-analytics-5-3 (translation of data/ext/ai-analytics/5-3.js). */
Content.ext("ai-analytics-5-3", {
 "s": [
  [
   "A log instead of print",
   "Messages via print vanish as soon as the terminal window closes. A script running on a schedule needs a log. Python’s standard logging module writes messages to a file with a timestamp and a severity level. Info entries record steps, warnings flag suspicious but acceptable situations, and errors record what stopped the report. Ask the model to replace all print calls with logging and to write the log to a separate folder."
  ],
  [
   "Command-line parameters",
   "To rebuild last week’s report, you shouldn’t need to edit code. The argparse module accepts parameters at launch: the period start and end, the data path, a test-mode flag that skips sending. If no parameters are passed, the script calculates the default period. Here it’s worth telling the model explicitly what counts as last week: Monday to Sunday, or seven days back from today. These are different periods, and confusing them gives different numbers."
  ],
  [
   "Environment and dependencies",
   "A script that works today may break six months later after libraries are updated. So give it a separate virtual environment and a requirements.txt file with pinned package versions. Ask the model to compile this file from the imports in the code and explain how to rebuild the environment. Then the script will run on another computer or for a colleague the same way it does for you."
  ],
  [
   "Writing without half-finished files",
   "If the script crashes in the middle of writing Excel, a corrupted file is left where the report should be, and someone may open it. It’s more reliable to write the result to a temporary file and rename it to the final name only when everything is written and checks have passed. Same with sending: the email or message goes out as the last step, after all checks. Ask the model to order the steps this way and explain what happens on failure at each one."
  ],
  [
   "A failure notice",
   "A stopped report is useful only if someone finds out about it. Have the script send you a short notification on error: which period, at which step it stopped and why, where the log is. The channel is whatever you’re allowed to use: email or a work messenger. Ask the model to wrap the main function in exception handling that writes the error to the log and sends the notification rather than swallowing it silently."
  ],
  [
   "A regression check",
   "Before changing a working script, save the results for several past periods. After each change, run the script for the same periods and compare with the saved ones: the numbers must match to the cent unless you deliberately changed the logic. Ask the model to write a small function comparing two report files. Keep the code in version control, such as git, so you can always return to the last working version."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a monthly returns report",
  "task": "Every month an analyst assembles a report on product returns: the number and value of returns by category and reason, a comparison with the previous month, an Excel file for the quality department. The data is exported from the database with a query. We need to turn the manual process into a reliable script.",
  "steps": [
   [
    "Write down the manual process",
    "We list the steps as we do them by hand: run the query for last month, remove returns on test orders, merge minor reasons into “other,” calculate indicators, compare with last month, assemble a three-sheet Excel. We give the list to the model and ask it to question any steps described vaguely. Usually a couple of implicit rules surface that nobody had written down."
   ],
   [
    "Get a skeleton",
    "We ask for a script of functions: parameter parsing via argparse, loading via a database query, cleaning, calculation, checks, writing, notification. In the prompt we state the requirements right away: database access only through environment variables, a log via logging, the default period being the previous calendar month. We read the skeleton and check that each manual step found its function."
   ],
   [
    "Add emergency stops",
    "We discuss with the model what counts as suspicious specifically for returns: no data for the month, more returns than sales in a category, an empty reason on a noticeable share of rows, a sharp jump from last month above a threshold we set as a parameter. Each check gets a clear log message and a stop before the file is written."
   ],
   [
    "Format the result",
    "The file gets a name with the period. The first sheet holds a description: period, source, applied filters, build time. The following sheets hold the summary by category and reason. We ask the model to set column widths and number formats so the file doesn’t need manual touch-ups. We write to a temporary file, check, rename, and only then send."
   ],
   [
    "A parallel run",
    "For two or three months we assemble the report both by hand and by script and compare the totals. Each discrepancy is either a code error or an implicit rule we forgot to describe. When everything matches several months in a row, we schedule the script, and the saved reports from those months become the reference for regression checks."
   ]
  ]
 },
 "faq": [
  [
   "My colleagues don’t have Python installed. How will they use the report?",
   "They don’t need Python: they receive a finished Excel file. The script should run on a computer where the environment is set up — yours, a shared server or a corporate job-running platform if there is one. If someone else needs to be able to rebuild the report, write a short guide: how to activate the environment and which command to run with which parameters. The model will help draft it from the code."
  ],
  [
   "What happens if the source data format changes?",
   "If the script is built right, it stops with a clear error rather than quietly producing wrong numbers. For that, check the expected columns and their types at the start of loading. If a column disappeared or a type changed, the check aborts and says exactly what’s wrong. Ask the model to add such a schema check: it’s cheap and saves you from the nastiest surprises."
  ],
  [
   "Can I have the model inside the script categorize free-text return reasons?",
   "You can, via the API: the model receives the reason text and returns one category from a given list. But this step has the same requirements as any other. The category list is fixed, an answer outside the list counts as an error, and the results of the first runs are spot-checked by eye. And remember data rules: sending texts to an external service is only allowed if company policy permits it."
  ]
 ]
}, "en");
