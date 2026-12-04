/* English lesson script and theory: ai-analytics-2-1 (translation of data/scripts/ai-analytics/2-1.js; q — check questions). */
Content.script("ai-analytics-2-1", {
 "lead": "A conclusion can’t be more reliable than the data it rests on. Before cleaning and calculating, an analyst finds out where the data came from, who collected it and how, what each field means and whether it can be trusted. This lesson covers how to quickly assess a data source and its quality, and how AI helps find problems invisible to the eye.",
 "hook": "You built a revenue report by region, and one region turned out twice as high as the others. The manager is ready to hold it up as an example when it turns out that in this region orders are exported twice: once on checkout and again on payment. The data was there, the calculation was correct, but the conclusion wasn’t.",
 "learn": [
  "Assess a data source: who collected it, how, why and how fresh it is",
  "Check data quality for completeness, accuracy, consistency and timeliness",
  "Use AI to profile data and find anomalies while keeping the verification yourself"
 ],
 "s": [
  [
   "Where the data comes from",
   "The first question for any data is its origin. The company’s own data from an accounting system, an export from an ad dashboard, open data, a customer survey — each source has its own strengths and distortions. Find out who collected it, for what purpose and how. Data collected for accounting answers accounting questions and may be a poor fit for marketing ones."
  ],
  [
   "A field dictionary",
   "Every field should have a clear definition. What is “order date” — checkout, payment or delivery? “Revenue” — with or without tax, before or after returns? Find the field descriptions or ask the people who run the system, and record them in a dictionary. The model can help draft a dictionary from column names and sample values, but its guesses must be confirmed by the data owner."
  ],
  [
   "Four properties of quality",
   "Data quality is conveniently checked by four properties. Completeness: are there gaps in important fields or missing periods? Accuracy: are values plausible, with no negative ages or billion-dollar prices? Consistency: are the same things recorded the same way, and do data from different tables agree? Timeliness: how fresh is the data, and when was it last updated?"
  ],
  [
   "A data profile",
   "A quick way to see problems is a profile: for each column, the number of rows, gaps, unique values, minimum, maximum and most frequent values. Ask the model to write code or formulas for such a profile, or better, load the data into a tool where the model runs code itself. A profile immediately reveals a column that’s half empty or a city written five different ways."
  ],
  [
   "Anomalies and duplicates",
   "Duplicates are one of the most common and insidious problems: one order recorded twice inflates every total. Check whether the record ID is unique and whether there are fully identical rows. Look for anomalies too: sharp jumps on particular days, values far outside the usual range. An anomaly isn’t always an error — sometimes it’s a real event — but each must be explained before drawing conclusions from the data."
  ],
  [
   "Reconciling with a known figure",
   "A reliable quality test is reconciling with a number you know from another source. Total monthly revenue from the export should match the accounting reports, and the number of customers should match the CRM. If it doesn’t match, investigate before analyzing: an incomplete export, different definitions or duplicates. One such reconciliation often catches more problems than an hour of staring at a table."
  ],
  [
   "Bias in data",
   "Even accurate data can give a distorted picture. A survey answered only by the most satisfied customers. Reviews written mostly by angry ones. Data only about those who reached a purchase, without those who left earlier. Ask yourself: who or what is missing from this data? It can’t always be fixed, but it must be accounted for in the conclusions."
  ],
  [
   "A dataset passport",
   "The result of the check is a short passport: source, period, owner, a dictionary of key fields, problems found and how they were handled, and the reconciliation result. The passport accompanies the analysis and protects the conclusions: when someone asks whether a number can be trusted, you have an answer. It’s also handy to pass to the model as context in further work with this data."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Checking data quality",
   "head": [
    "Property",
    "Question",
    "How to check"
   ],
   "rows": [
    [
     "Completeness",
     "Any gaps or missing days?",
     "Profile, row counts by date"
    ],
    [
     "Accuracy",
     "Are values plausible?",
     "Minimum, maximum, anomalies"
    ],
    [
     "Consistency",
     "Is the same thing recorded the same way?",
     "Unique values, duplicates"
    ],
    [
     "Timeliness",
     "How fresh is the data?",
     "Latest date, update schedule"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A request to the model for a data profile",
   "text": "Here are the first 20 rows of an order export and the column descriptions.\nWrite Python (pandas) code that for each column\nprints: number of missing values, unique values, minimum,\nmaximum and the five most frequent values.\nSeparately check: is order_id unique, are there fully\nidentical rows, are there days with no orders.\nDon’t fix the data, just show the problems."
  },
  {
   "kind": "flow",
   "title": "From source to data passport",
   "steps": [
    "Origin and owner of the data",
    "Field dictionary",
    "Profile and duplicate search",
    "Reconciliation with a known figure",
    "A passport with the problems found"
   ]
  }
 ],
 "cs": {
  "title": "Example: revenue by region",
  "before": "The report is built straight from the export. One region shows double the revenue, and this nearly becomes a basis for decisions.",
  "after": "A data profile shows non-unique order IDs in one region, reconciliation with accounting reveals a discrepancy, and the system owner confirms the double export.",
  "result": "Duplicates are removed before analysis, the total matches the reports, and the data passport records why and how that region’s values were corrected."
 },
 "err": [
  "Starting to calculate without finding out where the data came from and what each field means",
  "Not checking record uniqueness and getting totals inflated by duplicates",
  "Accepting the model’s guesses about field meanings without confirmation from the data owner",
  "Not reconciling final figures with known values from another source"
 ],
 "why": "Errors in data are invisible in the final chart: it looks convincing even if built on duplicates or gaps. Checking origin, a field dictionary, a profile and reconciliation with a known figure bring such errors to the surface before analysis. AI speeds up profiling, but the meaning of fields and the acceptability of the data are confirmed by a person.",
 "q": [
  [
   "Which quality property asks whether the same things are recorded the same way?",
   [
    "Consistency",
    "Completeness",
    "Timeliness",
    "Accuracy"
   ],
   0,
   "Check unique values and duplicates."
  ],
  [
   "Why check whether the record ID is unique?",
   [
    "To sort and filter the table by its key more quickly",
    "One record counted twice inflates every total",
    "Without a unique key you can’t build a pivot table",
    "To find the newest record for every customer"
   ],
   1,
   "Duplicates are one of the most common and insidious problems."
  ],
  [
   "What’s a reliable quality test?",
   [
    "Spend an hour carefully looking through the table row by row by eye",
    "Ask the model whether the data looks fine and request a list of problems it found",
    "Reconciling a total with a figure known from another source",
    "Check that the row count matches what you expected"
   ],
   2,
   "One reconciliation often catches more problems than an hour of looking."
  ],
  [
   "How should the model’s guesses about field meanings be treated?",
   [
    "Accepted as fact if they sound plausible",
    "Ignored entirely",
    "Accept them if the model explained its guess",
    "Confirmed with the data owner"
   ],
   3,
   "A draft dictionary from AI is a starting point, not the answer."
  ]
 ]
}, "en");
