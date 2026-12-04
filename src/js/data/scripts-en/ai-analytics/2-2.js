/* English lesson script and theory: ai-analytics-2-2 (translation of data/scripts/ai-analytics/2-2.js; q — check questions). */
Content.script("ai-analytics-2-2", {
 "lead": "Most errors in reports are born not in formulas but in dirty data: extra spaces, numbers stored as text, dates in three formats, duplicates. AI is useful here in two roles: as an attentive auditor that finds problems from a sample of the data, and as the author of formulas to fix them. Decisions about what counts as an error remain yours.",
 "hook": "A CRM export of five thousand rows. The sum of the Payment column is somehow lower than in accounting, the city filter shows “London” and “london ” separately, and some dates sit at the left edge of the cell. Cleaning by hand is a day’s work, with no guarantee you found everything.",
 "learn": [
  "Get a list of data problems from the model using a small anonymized sample",
  "Turn each problem into a rule and a formula in a separate column, without touching the source",
  "Reconcile data before and after cleaning by row count, totals and number of fixes"
 ],
 "s": [
  [
   "Diagnosis first",
   "Don’t ask straight away to “clean the data” — the model will start fixing whatever it notices first. First ask for a diagnosis: here’s a description of the columns and twenty rows from the export; list all the quality problems you see, and for each give the column and an example row. The list of problems is the work plan. It can be discussed with colleagues and prioritized, and only then do you start fixing."
  ],
  [
   "A sample without extras",
   "For diagnosis the model doesn’t need the whole file. Headers and a couple of dozen rows chosen from different parts of the table are enough: the beginning, middle and end, where other formats often hide. Replace names, phone numbers and emails with made-up ones in the same format. If you work with the whole file in analysis mode, still make sure your company’s rules allow it."
  ],
  [
   "Typical table ailments",
   "Almost every export suffers from the same things. Leading and trailing spaces, as well as non-breaking spaces the ordinary TRIM function doesn’t remove. Numbers stored as text. Dates in different formats and as text. Different capitalization and spellings of the same value. Full and partial duplicates. Empty rows and total rows inside the data. Ask the model to check the sample against exactly this list."
  ],
  [
   "A rule, then a formula",
   "Phrase each problem as a rule: “cities are normalized to one spelling using a reference list,” “the amount is converted to a number with spaces removed.” You check the rule with your head and the formula on the data. Ask the model to write a formula for each rule separately. One huge formula that cleans everything at once is convenient only until the first error — then it’s impossible to untangle."
  ],
  [
   "Leave the source alone",
   "Put clean values in new columns next to the original ones or on a separate sheet. The original export must stay as it is: you’ll need to return to it when a new problem turns up or someone asks where a number came from. Once the formulas are checked, the clean columns can be pasted as values. But a copy of the raw data is always kept."
  ],
  [
   "Dates are a special zone",
   "The date “03.04.2025” can mean the third of April or the fourth of March — it depends on the system the export came from. The model doesn’t know this and will choose a default. State explicitly what format the dates are in at the source. And check the result on a row where the day is greater than twelve: there, a day-month mix-up will immediately show up as an error or an absurd date."
  ],
  [
   "Reconciling before and after",
   "Cleaning must not change the meaning of the data. Afterwards, reconcile three things: the row count — how many there were, how many were removed as duplicates and why; the total of the key numeric column before and after converting to numbers; the number of corrected values for each rule. If the total changed when you only removed spaces, some numbers weren’t being counted before — and that’s worth noting in the report."
  ]
 ],
 "sx": [
  [
   "When cleaning repeats",
   "If you clean the same export every week, formulas aren’t the best tool. Ask the model to describe the same rules for Power Query in Excel or for a Python script: then cleaning becomes one button. The list of rules you drew up in this lesson becomes the spec for such automation."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The order of cleaning with AI",
   "steps": [
    "Sample: headers and 20 anonymized rows",
    "Diagnosis: a list of problems with example rows",
    "Rules: what counts as an error and how to fix it",
    "Formulas in new columns, the source untouched",
    "Reconciliation: rows, totals, number of fixes"
   ]
  },
  {
   "kind": "code",
   "title": "Cleaning formulas, Excel in English",
   "text": "Remove ordinary and non-breaking spaces:\n=TRIM(SUBSTITUTE(B2,CHAR(160),\" \"))\n\nAmount stored as text “1,234.50” to a number:\n=VALUE(SUBSTITUTE(SUBSTITUTE(D2,CHAR(160),\"\"),\",\",\"\"))\n\nEmail to one form:\n=LOWER(TRIM(E2))\n\nFlag duplicates by email:\n=COUNTIF(F:F,F2)>1"
  },
  {
   "kind": "table",
   "title": "Reconciling before and after cleaning",
   "head": [
    "What we reconcile",
    "How",
    "What a discrepancy means"
   ],
   "rows": [
    [
     "Row count",
     "COUNTA by key before and after",
     "More removed than duplicates"
    ],
    [
     "Money total",
     "SUM of raw and clean column",
     "Some numbers were text"
    ],
    [
     "Fixes",
     "A counter per rule",
     "A rule touched too much"
    ],
    [
     "Empty values",
     "COUNTBLANK before and after",
     "A formula lost data"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a CRM customer export before a mailing",
  "before": "A marketer sent the export to the mailing as is. Some addresses differed only in case and spaces, so some customers got the email twice, and cities in the report split into several spellings.",
  "after": "He showed the model the headers and twenty anonymized rows, got a list of six problems, approved the rules and asked for a formula for each. Clean columns went next to the originals, and duplicates were flagged rather than deleted.",
  "result": "Before deleting duplicates, they reconciled the row count and looked at the flagged pairs by eye. Two pairs turned out to be different people sharing a work address — they were kept, and the rule was refined."
 },
 "err": [
  "Asking to “clean the data” without a diagnosis — the model fixes the first thing it notices",
  "Overwriting the original columns, after which you can’t check what changed",
  "Not stating the source date format and mixing up day and month",
  "Deleting duplicates automatically without looking at a few of the pairs found"
 ],
 "why": "The model recognizes typical defects from a sample well, because it has seen an enormous number of similar tables. But what counts as an error depends on your task. Splitting the work into diagnosis, rules and formulas leaves decisions with a person, and reconciling before and after turns cleaning from faith into a verifiable operation.",
 "q": [
  [
   "What should you ask the model for first?",
   [
    "To clean the whole file at once and return a finished table without notes",
    "A diagnosis: a list of problems with columns and example rows",
    "Charts of the main columns right away",
    "A short summary of what is in the data and the conclusions that can be drawn"
   ],
   1,
   "The list of problems is the work plan."
  ],
  [
   "Where should clean values go?",
   [
    "Over the original columns, so the table has no extra columns and no confusion",
    "In a different file, deleting the source as no longer needed",
    "In new columns or a separate sheet, keeping the raw data",
    "Into a separate copy that you later paste over the source"
   ],
   2,
   "You’ll need the source when a new problem turns up."
  ],
  [
   "How can you catch a day-month mix-up in dates?",
   [
    "Sort by year and look at the first and last rows of the table",
    "Filter out values that weren’t recognised as dates",
    "Ask the model whether it’s sure about the format",
    "Check a row where the day is greater than twelve"
   ],
   3,
   "State the source date format explicitly."
  ],
  [
   "The money total changed after you only removed spaces. What does it mean?",
   [
    "Some numbers were stored as text and weren’t counted before",
    "The sum formula is wrong and now counts some rows twice after the edit",
    "Some rows with amounts were accidentally deleted while cleaning spaces",
    "The spaces counted as zeros and shifted the total"
   ],
   0,
   "It’s worth noting in the report."
  ]
 ]
}, "en");
