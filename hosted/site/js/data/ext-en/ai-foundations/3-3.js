/* English lesson continuation (+5 min): ai-foundations-3-3 (translation of data/ext/ai-foundations/3-3.js). */
Content.ext("ai-foundations-3-3", {
 "s": [
  [
   "What one row means",
   "The most underrated question in spreadsheet analysis: what does one row represent? A whole order, a line item, a payment, or a day for a store? Everything depends on the answer. If a row is a line item, the number of rows isn’t the number of orders, and an average order value calculated by rows will be too low. The model doesn’t know this and will pick the most plausible interpretation. So start describing the data with a sentence like “one row is one order line; an order can have several rows with the same number”. That single sentence removes a whole class of errors."
  ],
  [
   "Define metrics before calculating",
   "Words like “active customer”, “revenue” or “churn” mean something different in every company. Revenue with or without tax, with or without returns, by order date or payment date. An active customer — one who bought in the last month or the last quarter. Without definitions, the model takes the common one and the number won’t match the finance team’s report. Before calculating, ask the model to write out definitions of all metrics it intends to use, and confirm or correct them. Only then ask for formulas or code."
  ],
  [
   "Decoding someone else’s formula",
   "Models are good at explaining inherited spreadsheets where someone before you wrote the formulas. Paste the whole formula with column names and ask for it to be broken down piece by piece in plain words, then for possible errors to be listed. Common findings: the range ends before the data does, a reference isn’t anchored and shifts when copied, a lookup function searches for an approximate match instead of an exact one. Also ask for an example row on which the formula gives a wrong result. Such an example convinces better than any explanation."
  ],
  [
   "Test a formula on a small example",
   "Before stretching a formula across thousands of rows, test it on five to ten rows for which you know the answer in advance. Boundary values are especially important. If a bonus is paid when the plan is met at a hundred percent or more, be sure to include a row exactly at plan, one just below and one just above. You can ask the model itself to build such a test set with expected answers. If a formula fails at the boundary, it is almost always “greater than” instead of “greater than or equal to”."
  ],
  [
   "Charts through code, with presentation rules",
   "If the service can run code, don’t just ask to “draw a chart” — ask for a chart with clear requirements. Label the axes and units, start bars at zero, use no more than five or six colors, make the title a conclusion rather than a data label. For example, not “Sales by month” but “Sales have grown for the third month running”. Ask to see the chart code: then you can tell what data is actually plotted. And check one point on the chart against the source table, as you check a key number."
  ],
  [
   "Save the calculation, not the answer",
   "If a report repeats every month, don’t start from scratch in a new chat each time. Once a calculation is debugged, save the code or formulas together with the data description and metric definitions. Next time you give the model the new file and the saved script, asking it to run the script and compare control figures with last month. The calculation becomes identical from month to month, and the model spends its effort on what’s new: anomalies, changes, commentary on the numbers."
  ]
 ],
 "walk": {
  "title": "Walkthrough: comparing an old and a new price list",
  "task": "A supplier sent a new price list with several thousand items. You need to see which prices went up and by how much, which items disappeared and which appeared. The two files were exported from different systems: columns are named differently, and SKUs are sometimes written with spaces and in different letter case.",
  "steps": [
   [
    "Describe both tables",
    "We give the model the column names and ten rows from each file, not the whole files. We explain: one row is one item, the matching key is the SKU, the price is per unit, including tax in the old list and excluding it in the new one. The last detail is critical: without it the model would show every price rising or falling when nothing of the sort happened."
   ],
   [
    "Normalize the key",
    "We ask for a formula or code that brings SKUs to one form: removes spaces and hyphens, converts to upper case. The normalized SKU goes into a separate column; the original stays untouched. We check for duplicates straight away: if one SKU appears twice after normalization, matching will be wrong, and that must be resolved before calculating."
   ],
   [
    "Match and split into groups",
    "Now we ask for code or formulas that sort items into three groups: in both lists, only in the old, only in the new. For shared items we calculate the price change after bringing both to the same tax basis. Control rule: shared items plus disappeared ones must equal the number of rows in the old list, and shared plus new must equal the rows in the new list."
   ],
   [
    "Check the suspicious",
    "We sort shared items by price change and look at the extremes. A several-fold rise or a drop to almost zero more often means an error than a real supplier decision: the unit changed, a pack instead of a single piece, a typo. Such items go on a separate list for manual checking. Two or three items from the middle are checked by hand against the source files."
   ],
   [
    "Prepare the conclusion for purchasing",
    "Only after the checks do we ask the model for a short summary: how many items went up, the most notable changes in product groups that matter to us, which items disappeared and what could replace them. Facts come from the calculated table, and the model writes questions for the supplier as a separate list. The code is saved: the next price list will be compared in minutes."
   ]
  ]
 },
 "faq": [
  [
   "What if a formula from the model returns an error?",
   "Don’t just ask it to “fix it”. Give the model the exact error text, the formula itself, which cell it is in and an example row of data. Specify the program and interface language: function names and separators depend on them. The cause is usually mundane: text instead of a number, an extra space in the key, a date recognized as a string. Ask the model for a check formula that shows the value type in the problem cell."
  ],
  [
   "How can I learn to understand formulas instead of copying them?",
   "Ask the model to explain each new formula piece by piece, from the innermost function outwards, and work through one example row with it. Then try modifying the formula yourself for a neighboring task and ask the model to check it. After a few weeks of this practice you will write basic lookup, condition and aggregation functions yourself, and keep the model for complex cases and checking."
  ],
  [
   "Can I ask the model for a sales forecast?",
   "Asking for a forecast in text is a bad idea: you get a plausible number with no clear logic. A good idea is to ask the model to propose a simple method for your data, explain its assumptions and write the code. You choose the method and assumptions: whether to account for seasonality, what to do with an anomalous month. Then test the method on the past: forecast an already known period and compare with the actual figures."
  ]
 ]
}, "en");
