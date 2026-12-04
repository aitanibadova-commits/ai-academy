/* English lesson script and theory: ai-analytics-3-1 (translation of data/scripts/ai-analytics/3-1.js; q — check questions). */
Content.script("ai-analytics-3-1", {
 "lead": "ChatGPT, Claude and Gemini write formulas for Excel and Google Sheets faster than you can find the right function in the help. But the model doesn’t see your table. It doesn’t know where the columns are, which version of the program you have or what’s in the empty cells. In this lesson we look at how to describe a task so the formula works the first time, and how to make sure it calculates correctly.",
 "hook": "You ask: “write a formula to pull in the account manager for each customer.” The model answers with a VLOOKUP using commas. Your localized Excel throws an error, so you swap the commas for semicolons. The formula works, but a third of the customers come up empty: in the reference sheet the codes are stored with spaces. The model knew nothing about the spaces — and neither did you, until you checked.",
 "learn": [
  "Describe the table structure, program version and function language so the formula works without edits",
  "Ask for a formula together with a breakdown by parts and a list of assumptions",
  "Check a formula on control rows and edge cases before filling it down the whole column"
 ],
 "s": [
  [
   "The model doesn’t see the table",
   "When you write “pull in the manager for each customer,” the model invents everything else: which sheet the reference is on, which column holds the code, whether there are headers. So the first rule is to describe the table in words. Name the sheet, the column letters, what’s in them and which row the data starts on. For example: sheet Orders, column A holds the customer code, column D the amount, data from row two."
  ],
  [
   "Show a few rows",
   "The description is usefully supplemented with three to five rows of data copied straight from the table. From them the model sees the format: dates as text or as dates, amounts with or without spaces, codes with leading zeros. If the data contains personal information, replace names and phone numbers with made-up ones — the format matters for the formula, not the real values."
  ],
  [
   "Version and function language",
   "Excel and Google Sheets are similar but not identical. In localized versions of Excel, functions have local names and arguments may be separated by semicolons instead of commas. Newer functions like XLOOKUP aren’t available in every version of Excel. So state in one phrase in the prompt: the program, the version, the interface language. This removes the most common cause of errors when pasting."
  ],
  [
   "The task through the result",
   "Describe not the function but the result: what should appear in the cell and what to do in special cases. Not “write a VLOOKUP” but “column E needs the manager’s name from the Customers sheet; if the customer isn’t in the reference, show the text ‘not in reference’ rather than an error.” That way the model picks a suitable function itself and handles the exceptions you thought of in advance."
  ],
  [
   "Ask for a breakdown of the formula",
   "Add a request to the prompt: explain the formula part by part and list the assumptions. The breakdown isn’t for learning but for control. If the assumptions say “I assume customer codes are unique,” you immediately know that needs checking. If the model can’t clearly explain part of the formula, that’s a reason to simplify it or ask for another option."
  ],
  [
   "Control rows",
   "Before filling a formula down ten thousand rows, check it on three to five rows whose answer you know. Pick an ordinary row, a row with an empty value, a row with a duplicate and a row with an unusual format. Calculate the result by hand or find it with a filter. If even one control row doesn’t match, don’t fill the formula further — go back to the model with the specific example."
  ],
  [
   "IFERROR hides problems",
   "Models love wrapping formulas in IFERROR — it makes the table look clean. But along with the expected errors, unexpected ones vanish too: a typo in a range, text instead of a number, a shifted column. It’s better to handle the specific case, for example with XLOOKUP’s fourth “if not found” argument. And separately count how many rows fell into the placeholder: if there are many, the problem is in the data."
  ]
 ],
 "sx": [
  [
   "Long formulas and LET",
   "If a formula stretches over three lines and repeats the same expression, ask the model to rewrite it with the LET function, if your version of Excel or Google Sheets has it. LET gives intermediate values names, and the formula becomes readable. The alternative is helper columns: they’re more visual and easier to check one by one."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A formula request: a topic vs a task",
   "bad": "Write a formula to pull in the manager for each customer.",
   "good": "Excel 365, English interface.\nSheet Orders: A — customer code, data from row 2.\nSheet Customers: A — code, C — manager.\nNeeded: in Orders!E the manager’s name; if the code is missing, the text ‘not in reference’.\nExplain the formula part by part and list the assumptions.",
   "note": "The second prompt answers every question the model would otherwise decide at random."
  },
  {
   "kind": "code",
   "title": "Formulas for Excel and Google Sheets",
   "text": "Excel, English interface:\n=XLOOKUP(TRIM(A2),Customers!A:A,Customers!C:C,\"not in reference\")\n\nTotal of a customer’s orders since the start of 2025:\n=SUMIFS(Orders!D:D,Orders!A:A,A2,Orders!B:B,\">=\"&DATE(2025,1,1))\n\nLocalized Excel versions may use semicolons as separators:\n=SUMIFS(Orders!D:D;Orders!A:A;A2;Orders!B:B;\">=\"&DATE(2025;1;1))"
  },
  {
   "kind": "table",
   "title": "Control rows before filling down",
   "head": [
    "Case",
    "What to check"
   ],
   "rows": [
    [
     "An ordinary row",
     "The result matches a manual calculation"
    ],
    [
     "An empty cell",
     "No error and no false zero"
    ],
    [
     "A duplicate key",
     "Which value is taken and whether it’s the right one"
    ],
    [
     "Spaces, text instead of a number",
     "The match is found, the sum is calculated"
    ],
    [
     "The key isn’t in the reference",
     "The placeholder fires, not an error"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: account managers in a sales report",
  "before": "An analyst asked the model to “pull in the manager” and got a VLOOKUP with commas. After fixing the separators, some rows still showed errors, and he wrapped the formula in IFERROR — the empty cells stopped catching the eye.",
  "after": "In a new prompt he described both sheets and the Excel version and pasted five example rows. The model suggested XLOOKUP with TRIM and an explicit placeholder, and noted in its assumptions that codes must be unique.",
  "result": "The check on control rows found two codes with extra spaces and one duplicate in the reference. The duplicate was fixed at the source, and the number of placeholder rows became visible with a separate counter."
 },
 "err": [
  "Not stating the Excel version and language — the formula fails on function names or separators",
  "Describing a function (“write a VLOOKUP”) instead of the result and special cases",
  "Wrapping everything in IFERROR and not counting how many rows fell into the placeholder",
  "Filling a formula down the whole column without checking it on control rows"
 ],
 "why": "A formula is a precise instruction for a specific data structure. The model knows functions well, but can only guess the structure and format of your data. Describing the sheets, sample rows and the program version turns guessing into translating a requirement into formula language, and control rows catch what neither you nor the model knew.",
 "q": [
  [
   "What should a formula request always include?",
   [
    "Only the name of the function you need and the desired result in one line",
    "The sheet and column layout, a few sample rows, the program version and language",
    "A sample formula copied from another sheet",
    "Nothing extra — the model can see the open table in full, with all of its sheets"
   ],
   1,
   "The model doesn’t see your table and would otherwise guess."
  ],
  [
   "Why ask the model to list assumptions?",
   [
    "To make the answer more detailed and convincing for colleagues who read it",
    "Without a list of assumptions the formula won’t pass syntax checking",
    "Each assumption, like “codes are unique,” tells you what to check",
    "So the formula needn’t be tested on data"
   ],
   2,
   "If the model can’t explain part of the formula, simplify it."
  ],
  [
   "What’s the risk of wrapping everything in IFERROR?",
   [
    "The formula slows down noticeably on large tables with thousands of rows",
    "This function doesn’t work in Google Sheets and breaks the file when opened",
    "It hides errors only when printing, not on screen",
    "Unexpected errors vanish along with expected ones"
   ],
   3,
   "Handle the specific case and count rows in the placeholder."
  ],
  [
   "When should a formula be filled down the whole column?",
   [
    "After it passes on a few control rows with known answers",
    "Straight away, to see results on every row and spot errors by eye",
    "Once the model confirms that the formula is correct",
    "As soon as the formula works on the first row"
   ],
   0,
   "Include an empty value, a duplicate and an unusual format among the control rows."
  ]
 ]
}, "en");
