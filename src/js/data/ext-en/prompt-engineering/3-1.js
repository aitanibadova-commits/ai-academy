/* English lesson continuation (+5 min): prompt-engineering-3-1 (translation of data/ext/prompt-engineering/3-1.js). */
Content.ext("prompt-engineering-3-1", {
 "s": [
  [
   "Start with what is known",
   "A good first step in almost any reasoning is an inventory. Ask the model to first list what data is given, what must be found and what is missing. For example: “Step 1: list the source data from the email. Step 2: list what is missing for a solution and which assumptions you are making.” This catches the most common error: the model silently plugs a plausible value in where there is no data and then calculates confidently on top of it."
  ],
  [
   "Options before choosing",
   "When a solution must be chosen, a model tends to grab the first idea and then defend it. An order helps: first list all the options, then for each name its strengths and weaknesses against the same criteria, and only then choose. Add: “don’t draw a conclusion until you have evaluated all options.” That way the last option on the list gets as much attention as the first."
  ],
  [
   "Arithmetic isn’t a strong point",
   "Even careful reasoning doesn’t protect against calculation errors: models can slip when multiplying multi-digit numbers or adding a long column. If something depends on a calculation, ask for the formula and the substituted values to be written out so you can recalculate. Better still, ask the model to write a spreadsheet formula or, if the service can run code, to calculate with it. Then the model builds the method and a tool does the counting."
  ],
  [
   "Two paths to one answer",
   "A simple way to check a complex conclusion is to solve the task differently. Ask: “solve the task a second way, starting from the other end, and compare the results.” Or run the same prompt several times in new chats and see whether the answers agree. If different runs reach the same conclusion, that is a good sign. If results diverge, the point of divergence is exactly what you should check yourself."
  ],
  [
   "How much to reason",
   "Reasoning without limits can stretch to a page where important steps drown in restating the conditions. Limit it: “each step — one or two lines, without repeating the task conditions.” If you set the steps, this is easy. Longer reasoning isn’t always better than short: what matters is that every intermediate result the conclusion depends on is written down, not that there is a lot of text."
  ],
  [
   "Sub-questions instead of one question",
   "A complex question like “should we switch to a new accounting system” is often answered superficially. Ask the model to break it into sub-questions first: what changes in processes, what is needed for the transition, what the risks are, what happens if nothing changes. Then answer each separately and only after that assemble an overall conclusion. You can edit the sub-questions yourself, adding what matters to your team specifically."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a holiday schedule under team rules",
  "task": "A summer holiday schedule is needed for a team of six. The rules: no more than two people off at the same time, the two on-call specialists can’t be off on the same dates, and everyone has date preferences. On the first try the model produced a schedule that looked neat but broke one of the rules.",
  "steps": [
   [
    "List the data and rules",
    "The first reasoning step: “List the employees and their date preferences, and number all the rules separately.” We add straight away: “if a preference is ambiguous, such as the second half of July, state how you interpret it.” This brings assumptions into the open, and we can correct the interpretation before the whole schedule is built on it."
   ],
   [
    "Find conflicts before solving",
    "The second step: “Find pairs and groups of preferences that conflict with the rules and list them.” The model finds, for example, that three people want the same week off and both on-call specialists want early August. Importantly, conflicts are found before the schedule is built: the model doesn’t hide them inside a finished solution but shows us where choices will have to be made."
   ],
   [
    "Propose a solution step by step",
    "The third step: “For each conflict, propose one or two shifts with the least deviation from preferences and pick one, explaining why in one line.” We set the choice criterion explicitly: the fewest days shifted, with priority for those who had less time off last year. Without a criterion, the model will resolve conflicts at random."
   ],
   [
    "Check against every rule",
    "The fourth step is the check: “For the finished schedule, go through every week of the summer and write down who is on holiday; mark weeks where any rule is broken.” Such a week-by-week check is mechanical and dull, but it is exactly what catches the error invisible in an overall list of dates. If a violation is found, we ask to return to step three for that conflict only."
   ],
   [
    "Separate the result",
    "The last step is the result in a separate block: a table of employee — holiday dates — difference from the preference. The reasoning stays above, for us, and the table can go straight to the team. Before sending, we spot-check a couple of the busiest weeks ourselves: the model could have slipped in the check too, and the cost of an error here is a ruined holiday."
   ]
  ]
 },
 "faq": [
  [
   "Can I trust calculations in the reasoning?",
   "Trust the method and check the numbers. Reasoning makes an error findable but doesn’t rule it out: the model may choose the right formula and slip when substituting values. Ask for formulas and intermediate values to be shown, recalculate key numbers in a calculator or spreadsheet, and for large volumes of computation use spreadsheets or code execution if the service supports it."
  ],
  [
   "What if the conclusion contradicts the reasoning?",
   "It happens: the steps point one way and the conclusion says another. Point it out directly: “at step 3 you found option B is cheaper, but in the conclusion you recommend A. Explain the discrepancy and fix it.” To reduce the risk, ask for the conclusion to reference specific steps: “in the summary, state which steps the choice is based on.” Then a mismatch is visible at once."
  ],
  [
   "Won’t the answer be too long for colleagues?",
   "The reasoning is for you; colleagues need the result. So separate them: reasoning in one block, the result in another, and forward only the result. If colleagues need to understand the logic, ask for a short justification as well: “add the three main arguments to the summary, one line each.” That isn’t the whole draft, just its essence."
  ]
 ]
}, "en");
