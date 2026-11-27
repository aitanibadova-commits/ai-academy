/* English lesson continuation (+5 min): ai-analytics-3-1 (translation of data/ext/ai-analytics/3-1.js). */
Content.ext("ai-analytics-3-1", {
 "s": [
  [
   "The dollar sign decides everything",
   "A formula that’s correct in the first row can break when filled down. The cause is references. A relative reference A2 becomes A3, A4 and so on when copied down, while an absolute $A$2 stays put. A reference table, a threshold or an exchange rate must be locked, or the lookup range slides along with the formula. Add to the prompt: I’ll fill this formula down the column; lock everything that shouldn’t move, and explain why you locked exactly that."
  ],
  [
   "A table instead of letters",
   "If you turn a range into an Excel table, formulas can use column names instead of letters. Instead of D2:D5000 you get a reference like Orders[Amount]. Such a formula is easier to read for both you and the model, and new rows are included in the calculation automatically. Tell the model what your tables and columns are called and ask it to write structured references. It also removes the risk of someone inserting a column and shifting all the letters."
  ],
  [
   "Formulas that spill",
   "Modern versions of Excel and Google Sheets have functions that return a whole range at once: FILTER, UNIQUE, SORT. One formula in a cell produces, for example, a list of unique customers several rows down. It’s convenient, but if an occupied cell is in the way, an error appears instead of the list. When the model suggests such a function, check whether your version has it, and leave free space below the result."
  ],
  [
   "How to make sense of someone else’s formula",
   "Often a formula doesn’t need writing but understanding: the file came from a colleague, and the cell holds a chain of nested IFs. Copy the whole formula, describe what’s in the referenced columns and ask the model to explain it part by part in plain language. Then ask a second question: in which cases will this formula give a wrong result? That way you find old errors nobody knew about and decide whether to rewrite the formula."
  ],
  [
   "Checking piece by piece",
   "A long formula is conveniently checked in parts right in Excel. Select a fragment in the formula bar and press F9 — the program shows its value. Afterwards be sure to press Escape, or the fragment will be replaced with the calculated number. There’s also a built-in step-by-step formula evaluation tool. If a part’s result doesn’t match what the model described in its breakdown, you know exactly which piece to send back."
  ],
  [
   "Nested IFs and a threshold table",
   "Models readily write a ladder of five nested IFs for scales like discounts or bonuses. Such a formula works, but every time the scale changes it has to be rewritten in every cell. It’s better to move the thresholds into a small table on a separate sheet and ask for a lookup formula with approximate matching. Then the scale is changed in one place, and the formula itself stays short and clear."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a manager’s bonus by plan-completion scale",
  "task": "In a sales table, each manager has a monthly plan and actual figure. The bonus depends on the percentage of plan completed according to a stepped scale with several thresholds, and the scale changes from time to time. We need a formula that calculates the bonus for all managers and doesn’t break when the scale changes.",
  "steps": [
   [
    "Move the scale into a table",
    "First we decide where the scale lives. We create a Scale sheet with two columns: the lower completion threshold and the bonus for that threshold, in ascending order. The first row is a zero threshold with a zero bonus, so the formula always has an answer. We make this decision before talking to the model: otherwise it will almost certainly suggest nested IFs with numbers inside."
   ],
   [
    "Describe the task to the model",
    "We write: Excel with an English interface; sheet Sales, column B holds the plan, C the actual, data from row two. Sheet Scale: A — lower threshold of the completion share, B — the bonus, thresholds ascending. Needed: in column D the bonus per the scale, where completion is actual divided by plan. If the plan is empty or zero, show the text ‘no plan’. I’ll fill the formula down. Explain it part by part and list the assumptions."
   ],
   [
    "Read the answer and assumptions",
    "The model will most likely suggest XLOOKUP with a next-smaller match mode or VLOOKUP with approximate match. We look at the assumptions: the scale is sorted, the threshold is included in its step, division by zero is handled separately. If some assumption is missing from the list, we ask directly: what happens if completion exactly equals a threshold?"
   ],
   [
    "Check at the boundaries",
    "We choose control rows: completion below the first threshold, exactly at a threshold, just above a threshold, above the last threshold and a row with no plan. For each, we write the expected bonus from the scale in advance. The boundary catches the most errors: a formula may assign an exactly completed plan to the lower step. If even one row doesn’t match, we go back to the model with that row."
   ],
   [
    "Lock and fill down",
    "We check that the scale range is locked with dollar signs or referenced via an Excel table, and only then fill the formula down for all managers. The last check: change one threshold in the scale and see that bonuses recalculate without editing the formula. Next to it we add a counter of rows with the text ‘no plan’, so such cases don’t get lost."
   ]
  ]
 },
 "faq": [
  [
   "Can I just upload the file to the chat and ask for a formula?",
   "You can, if company rules allow sharing this data. In file analysis mode the model sees the real columns and formats, so there’s no need to describe the table in words. But note: the model often solves the task with Python code and returns finished numbers rather than a formula. If you need a formula for your own table, ask for it directly and still check it on control rows on your side."
  ],
  [
   "The model suggested a function I don’t have. What do I do?",
   "Say so directly: such-and-such function isn’t supported, I need an option without it. Almost every new function has a classic replacement: INDEX with MATCH instead of XLOOKUP, a helper column with filtering instead of FILTER. To avoid repeating this every time, add the program version to the permanent instructions of your project or chat."
  ],
  [
   "Should I ask the model for a macro instead of a formula?",
   "A macro is appropriate when you need an action: splitting data across sheets, formatting a report, repeating the same operation at the click of a button. For calculating values, formulas are better: they’re visible, can be checked cell by cell and recalculate themselves. If you do take a macro from the model, run it on a copy of the file first, because a macro’s actions usually can’t be undone."
  ],
  [
   "Why does the formula calculate correctly but the file has become slow?",
   "Common causes are whole-column references in heavy formulas repeated thousands of times, and functions that recalculate on any change, such as TODAY or OFFSET. Show the model the formula, describe the data volume and ask for a version with limited ranges or an Excel table. Sometimes it’s simpler to calculate an intermediate result once in a helper column."
  ]
 ]
}, "en");
