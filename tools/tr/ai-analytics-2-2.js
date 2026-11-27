S({
 lead: "Most errors in reports are born not in formulas but in dirty data: extra spaces, numbers stored as text, dates in three formats, duplicates. AI is useful here in two roles: as an attentive auditor that finds problems from a sample of the data, and as the author of formulas to fix them. Decisions about what counts as an error remain yours.",
 hook: "A CRM export of five thousand rows. The sum of the Payment column is somehow lower than in accounting, the city filter shows “London” and “london ” separately, and some dates sit at the left edge of the cell. Cleaning by hand is a day’s work, with no guarantee you found everything.",
 learn: [
  "Get a list of data problems from the model using a small anonymized sample",
  "Turn each problem into a rule and a formula in a separate column, without touching the source",
  "Reconcile data before and after cleaning by row count, totals and number of fixes"
 ],
 s: [
  ["Diagnosis first", "Don’t ask straight away to “clean the data” — the model will start fixing whatever it notices first. First ask for a diagnosis: here’s a description of the columns and twenty rows from the export; list all the quality problems you see, and for each give the column and an example row. The list of problems is the work plan. It can be discussed with colleagues and prioritized, and only then do you start fixing."],
  ["A sample without extras", "For diagnosis the model doesn’t need the whole file. Headers and a couple of dozen rows chosen from different parts of the table are enough: the beginning, middle and end, where other formats often hide. Replace names, phone numbers and emails with made-up ones in the same format. If you work with the whole file in analysis mode, still make sure your company’s rules allow it."],
  ["Typical table ailments", "Almost every export suffers from the same things. Leading and trailing spaces, as well as non-breaking spaces the ordinary TRIM function doesn’t remove. Numbers stored as text. Dates in different formats and as text. Different capitalization and spellings of the same value. Full and partial duplicates. Empty rows and total rows inside the data. Ask the model to check the sample against exactly this list."],
  ["A rule, then a formula", "Phrase each problem as a rule: “cities are normalized to one spelling using a reference list,” “the amount is converted to a number with spaces removed.” You check the rule with your head and the formula on the data. Ask the model to write a formula for each rule separately. One huge formula that cleans everything at once is convenient only until the first error — then it’s impossible to untangle."],
  ["Leave the source alone", "Put clean values in new columns next to the original ones or on a separate sheet. The original export must stay as it is: you’ll need to return to it when a new problem turns up or someone asks where a number came from. Once the formulas are checked, the clean columns can be pasted as values. But a copy of the raw data is always kept."],
  ["Dates are a special zone", "The date “03.04.2025” can mean the third of April or the fourth of March — it depends on the system the export came from. The model doesn’t know this and will choose a default. State explicitly what format the dates are in at the source. And check the result on a row where the day is greater than twelve: there, a day-month mix-up will immediately show up as an error or an absurd date."],
  ["Reconciling before and after", "Cleaning must not change the meaning of the data. Afterwards, reconcile three things: the row count — how many there were, how many were removed as duplicates and why; the total of the key numeric column before and after converting to numbers; the number of corrected values for each rule. If the total changed when you only removed spaces, some numbers weren’t being counted before — and that’s worth noting in the report."]
 ],
 sx: [
  ["When cleaning repeats", "If you clean the same export every week, formulas aren’t the best tool. Ask the model to describe the same rules for Power Query in Excel or for a Python script: then cleaning becomes one button. The list of rules you drew up in this lesson becomes the spec for such automation."]
 ],
 viz: [
  {kind: "flow", title: "The order of cleaning with AI", steps: ["Sample: headers and 20 anonymized rows", "Diagnosis: a list of problems with example rows", "Rules: what counts as an error and how to fix it", "Formulas in new columns, the source untouched", "Reconciliation: rows, totals, number of fixes"]},
  {kind: "code", title: "Cleaning formulas, Excel in English", text: 'Remove ordinary and non-breaking spaces:\n=TRIM(SUBSTITUTE(B2,CHAR(160)," "))\n\nAmount stored as text “1,234.50” to a number:\n=VALUE(SUBSTITUTE(SUBSTITUTE(D2,CHAR(160),""),",",""))\n\nEmail to one form:\n=LOWER(TRIM(E2))\n\nFlag duplicates by email:\n=COUNTIF(F:F,F2)>1'},
  {kind: "table", title: "Reconciling before and after cleaning", head: ["What we reconcile", "How", "What a discrepancy means"], rows: [["Row count", "COUNTA by key before and after", "More removed than duplicates"], ["Money total", "SUM of raw and clean column", "Some numbers were text"], ["Fixes", "A counter per rule", "A rule touched too much"], ["Empty values", "COUNTBLANK before and after", "A formula lost data"]]}
 ],
 cs: {
  title: "Example: a CRM customer export before a mailing",
  before: "A marketer sent the export to the mailing as is. Some addresses differed only in case and spaces, so some customers got the email twice, and cities in the report split into several spellings.",
  after: "He showed the model the headers and twenty anonymized rows, got a list of six problems, approved the rules and asked for a formula for each. Clean columns went next to the originals, and duplicates were flagged rather than deleted.",
  result: "Before deleting duplicates, they reconciled the row count and looked at the flagged pairs by eye. Two pairs turned out to be different people sharing a work address — they were kept, and the rule was refined."
 },
 err: [
  "Asking to “clean the data” without a diagnosis — the model fixes the first thing it notices",
  "Overwriting the original columns, after which you can’t check what changed",
  "Not stating the source date format and mixing up day and month",
  "Deleting duplicates automatically without looking at a few of the pairs found"
 ],
 why: "The model recognizes typical defects from a sample well, because it has seen an enormous number of similar tables. But what counts as an error depends on your task. Splitting the work into diagnosis, rules and formulas leaves decisions with a person, and reconciling before and after turns cleaning from faith into a verifiable operation.",
 q: [
  ["What should you ask the model for first?", ["To clean the whole file", "A diagnosis: a list of problems with columns and example rows", "A dashboard", "A summary of the data"], 1, "The list of problems is the work plan."],
  ["Where should clean values go?", ["Over the original columns", "In new columns or a separate sheet, keeping the raw data", "In a different file without the source", "Nowhere — only in charts"], 1, "You’ll need the source when a new problem turns up."],
  ["How can you catch a day-month mix-up in dates?", ["Check a row where the day is greater than twelve", "Sort by year", "Count the rows", "Ask the model if it’s sure"], 0, "State the source date format explicitly."],
  ["The money total changed after you only removed spaces. What does it mean?", ["The formula is wrong", "Some numbers were stored as text and weren’t counted before", "Rows were deleted", "Nothing"], 1, "It’s worth noting in the report."]
 ]
});
X({
 s: [
  ["A spelling reference list", "When one city is written five ways, a formula with LOWER and TRIM won’t help: “NYC” and “New York” remain different words. A mapping reference works here. Get the list of unique values in the column with their counts, give it to the model and ask it to group variants that clearly mean the same thing. The result is a two-column table: as written and as it should be. You check it, and a lookup formula pulls in the correct spelling."],
  ["Invisible characters", "Sometimes values look identical but formulas treat them as different. Besides the non-breaking space, cells hide line breaks, tabs and other non-printable characters from old systems. The CLEAN function removes control characters with low codes but doesn’t touch the non-breaking space, so it’s combined with SUBSTITUTE. To find the culprit, compare LEN for two cells that look identical and show the model where the lengths differ."],
  ["Gaps are a decision", "An empty cell can’t simply be “cleaned.” You need to decide what it means: the value is unknown, the value is zero, or the field doesn’t apply to this row. The action depends on the decision: leave it empty, fill with zero, exclude the row from a specific calculation or flag it. Ask the model to suggest options for each column with gaps and the consequences of each for the final figures. Filling gaps with the average without good reason isn’t worth it: it creates data that didn’t exist."],
  ["Impossible values", "Cleaning isn’t only about format but meaning. A negative quantity of goods, an order date in the future, a discount larger than the price, a three-digit customer age. Describe the columns to the model and ask it to formulate allowed-value rules for each. Then build check columns from these rules that set a flag rather than fixing the value. A negative amount may turn out to be a refund, and deleting it would distort revenue."],
  ["A key for finding duplicates", "Duplicates rarely match exactly. One customer may appear twice with a differently cased email or a phone number in a different format. So first build a comparison key: the email in lowercase without spaces, the phone digits only, in a single country-code format. Ask the model to propose a key for your data and formulas for it. Look for duplicates by the key, not the original columns. And remember: a matching key is a candidate duplicate, not a verdict."],
  ["A cleaning log", "In a month nobody will remember why forty rows disappeared from the export. Keep a separate log sheet in the file: the rule, the column, how many values were affected, who decided and why. The model can help phrase the rules briefly and uniformly. The log isn’t bureaucracy: it answers “where did this number come from,” and it becomes a ready spec if cleaning is to be automated."]
 ],
 walk: {
  title: "Walkthrough: merging customers from two systems",
  task: "There are two customer exports: from the CRM and from the online store. We need a single list without repeats to count how many customers buy in both channels. Emails and phone numbers are recorded differently, and some customers have only one of the two.",
  steps: [
   ["Diagnose both exports", "We take twenty anonymized rows from each export and ask the model to compare them: which columns correspond, and how the formats of email, phone, name and dates differ. An important question in the prompt: which fields can be used as a matching key, and how reliable are they? We get a list of differences from which we build rules."],
   ["Bring them to a common form", "For each export we create new columns next to the originals: the email lowercased without spaces, the phone digits only in a single format. We ask the model for formulas, stating the program version and examples of the original values. In Google Sheets REGEXREPLACE is handy for phone numbers; in Excel the model may suggest a SUBSTITUTE chain or processing in Power Query."],
   ["Match on two keys", "First we look for matches by normalized email, then for the rest by phone. The order matters: email is usually more reliable, while a shared phone can belong to a family or an office. We ask the model for a formula that returns, for each CRM row, the found pair and the method it was found by. This “match method” column helps a lot in checking later."],
   ["Look at disputed pairs", "We pick several pairs found by phone, and all cases where the email matched but the names are completely different. We look at them by eye. If we find a shared work address or a reception phone, we refine the rule: for example, such pairs aren’t merged automatically. The model is useful here as a second look: show it the disputed pairs without personal data and ask what features distinguish them."],
   ["Reconcile the result", "We check the arithmetic: customers only in the CRM, plus only in the store, plus in both channels should equal the number of unique customers in the merged list. Separately we count how many rows couldn’t be matched because of empty keys. All decisions go into the cleaning log, and the original exports are kept unchanged."]
  ]
 },
 faq: [
  ["Can I give the model the whole file and ask it to clean it?", "Technically, in file analysis mode the model will do it and return a clean file. But you’ll get a result that’s hard to check: it’s unknown what decisions it made on disputed values. If company rules allow uploading, use this mode for diagnosis and ask for a list of all changes with the number of affected rows. You still approve the rules yourself."],
  ["What do I do with values that can’t be fixed?", "Don’t guess. If a record doesn’t make clear which city or date it is, keep the original value and set an “unrecognized” flag. Count how many such rows there are and what amount they cover. If there are few, it’s a note in the report. If there are many, it’s a question for the source system’s owner: it needs fixing there, or the problem will return with the next export."],
  ["How often does the model get the diagnosis wrong?", "The model sees typical problems well, but works only with the sample you gave it. If a rare date format occurs in one row in a thousand, it may not make it into a twenty-row sample. So supplement the diagnosis with simple counters across the whole file: how many values don’t convert to a number, how many dates aren’t recognized, how many unique spellings each column has."]
 ]
});
Q([
 ["О чём сначала попросить модель?", ["Почистить весь файл", "О диагнозе: списке проблем со столбцами и строками-примерами", "О дашборде", "О пересказе данных"], 1, "Список проблем — это план работ."],
 ["Куда класть чистые значения?", ["Поверх исходных столбцов", "В новые столбцы или на отдельный лист, сохраняя сырые данные", "В другой файл без исходника", "Никуда — только в графики"], 1, "Исходник понадобится, когда найдётся новая проблема."],
 ["Как поймать путаницу дня и месяца в датах?", ["Проверить строку, где день больше двенадцати", "Отсортировать по году", "Посчитать строки", "Спросить модель, уверена ли она"], 0, "Явно указывайте формат дат в источнике."],
 ["Сумма по деньгам изменилась, хотя вы только убирали пробелы. Что это значит?", ["Формула ошибочна", "Часть чисел была сохранена текстом и раньше не считалась", "Строки удалились", "Ничего"], 1, "Это стоит отдельно отметить в отчёте."]
]);
