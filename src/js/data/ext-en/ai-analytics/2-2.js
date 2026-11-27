/* English lesson continuation (+5 min): ai-analytics-2-2 (translation of data/ext/ai-analytics/2-2.js). */
Content.ext("ai-analytics-2-2", {
 "s": [
  [
   "A spelling reference list",
   "When one city is written five ways, a formula with LOWER and TRIM won’t help: “NYC” and “New York” remain different words. A mapping reference works here. Get the list of unique values in the column with their counts, give it to the model and ask it to group variants that clearly mean the same thing. The result is a two-column table: as written and as it should be. You check it, and a lookup formula pulls in the correct spelling."
  ],
  [
   "Invisible characters",
   "Sometimes values look identical but formulas treat them as different. Besides the non-breaking space, cells hide line breaks, tabs and other non-printable characters from old systems. The CLEAN function removes control characters with low codes but doesn’t touch the non-breaking space, so it’s combined with SUBSTITUTE. To find the culprit, compare LEN for two cells that look identical and show the model where the lengths differ."
  ],
  [
   "Gaps are a decision",
   "An empty cell can’t simply be “cleaned.” You need to decide what it means: the value is unknown, the value is zero, or the field doesn’t apply to this row. The action depends on the decision: leave it empty, fill with zero, exclude the row from a specific calculation or flag it. Ask the model to suggest options for each column with gaps and the consequences of each for the final figures. Filling gaps with the average without good reason isn’t worth it: it creates data that didn’t exist."
  ],
  [
   "Impossible values",
   "Cleaning isn’t only about format but meaning. A negative quantity of goods, an order date in the future, a discount larger than the price, a three-digit customer age. Describe the columns to the model and ask it to formulate allowed-value rules for each. Then build check columns from these rules that set a flag rather than fixing the value. A negative amount may turn out to be a refund, and deleting it would distort revenue."
  ],
  [
   "A key for finding duplicates",
   "Duplicates rarely match exactly. One customer may appear twice with a differently cased email or a phone number in a different format. So first build a comparison key: the email in lowercase without spaces, the phone digits only, in a single country-code format. Ask the model to propose a key for your data and formulas for it. Look for duplicates by the key, not the original columns. And remember: a matching key is a candidate duplicate, not a verdict."
  ],
  [
   "A cleaning log",
   "In a month nobody will remember why forty rows disappeared from the export. Keep a separate log sheet in the file: the rule, the column, how many values were affected, who decided and why. The model can help phrase the rules briefly and uniformly. The log isn’t bureaucracy: it answers “where did this number come from,” and it becomes a ready spec if cleaning is to be automated."
  ]
 ],
 "walk": {
  "title": "Walkthrough: merging customers from two systems",
  "task": "There are two customer exports: from the CRM and from the online store. We need a single list without repeats to count how many customers buy in both channels. Emails and phone numbers are recorded differently, and some customers have only one of the two.",
  "steps": [
   [
    "Diagnose both exports",
    "We take twenty anonymized rows from each export and ask the model to compare them: which columns correspond, and how the formats of email, phone, name and dates differ. An important question in the prompt: which fields can be used as a matching key, and how reliable are they? We get a list of differences from which we build rules."
   ],
   [
    "Bring them to a common form",
    "For each export we create new columns next to the originals: the email lowercased without spaces, the phone digits only in a single format. We ask the model for formulas, stating the program version and examples of the original values. In Google Sheets REGEXREPLACE is handy for phone numbers; in Excel the model may suggest a SUBSTITUTE chain or processing in Power Query."
   ],
   [
    "Match on two keys",
    "First we look for matches by normalized email, then for the rest by phone. The order matters: email is usually more reliable, while a shared phone can belong to a family or an office. We ask the model for a formula that returns, for each CRM row, the found pair and the method it was found by. This “match method” column helps a lot in checking later."
   ],
   [
    "Look at disputed pairs",
    "We pick several pairs found by phone, and all cases where the email matched but the names are completely different. We look at them by eye. If we find a shared work address or a reception phone, we refine the rule: for example, such pairs aren’t merged automatically. The model is useful here as a second look: show it the disputed pairs without personal data and ask what features distinguish them."
   ],
   [
    "Reconcile the result",
    "We check the arithmetic: customers only in the CRM, plus only in the store, plus in both channels should equal the number of unique customers in the merged list. Separately we count how many rows couldn’t be matched because of empty keys. All decisions go into the cleaning log, and the original exports are kept unchanged."
   ]
  ]
 },
 "faq": [
  [
   "Can I give the model the whole file and ask it to clean it?",
   "Technically, in file analysis mode the model will do it and return a clean file. But you’ll get a result that’s hard to check: it’s unknown what decisions it made on disputed values. If company rules allow uploading, use this mode for diagnosis and ask for a list of all changes with the number of affected rows. You still approve the rules yourself."
  ],
  [
   "What do I do with values that can’t be fixed?",
   "Don’t guess. If a record doesn’t make clear which city or date it is, keep the original value and set an “unrecognized” flag. Count how many such rows there are and what amount they cover. If there are few, it’s a note in the report. If there are many, it’s a question for the source system’s owner: it needs fixing there, or the problem will return with the next export."
  ],
  [
   "How often does the model get the diagnosis wrong?",
   "The model sees typical problems well, but works only with the sample you gave it. If a rare date format occurs in one row in a thousand, it may not make it into a twenty-row sample. So supplement the diagnosis with simple counters across the whole file: how many values don’t convert to a number, how many dates aren’t recognized, how many unique spellings each column has."
  ]
 ]
}, "en");
