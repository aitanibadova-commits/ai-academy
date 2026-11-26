/* English lesson continuation (+5 min): claude-mastery-2-3 (translation of data/ext/claude-mastery/2-3.js). */
Content.ext("claude-mastery-2-3", {
 "s": [
  [
   "Checking against a checklist",
   "A common kind of analysis is checking a document against requirements: a contract against internal policy, a text against a style guide, an application against tender conditions. Give the model the checklist as a separate block and ask it to go through each item: met, not met or not applicable, with a supporting quote. It’s important to forbid skipping: “Answer every checklist item, even if the answer is not applicable.” Then you’ll see the full picture, not just what the model found interesting."
  ],
  [
   "Facts apart from guesses",
   "An analytical answer mixes three things: what the data says directly, what logically follows from it and what the model assumes. Ask it to separate them explicitly: “Split the conclusions into three groups: visible in the data, follows from the data, a hypothesis to be checked.” Hypotheses aren’t junk — they’re often the most useful. But it’s too early to make decisions based on them. This separation shows where you can act right away and where you should gather data first."
  ],
  [
   "When sources disagree",
   "If you analyze several sources — department reports, expert answers, market research — they inevitably contradict each other somewhere. Don’t ask the model to pick the right version right away. First: “Find the questions on which the sources disagree. For each, what each source says, with a quote.” Then discuss why this may have happened: different periods, different counting methods, different definitions. A discrepancy often has an explanation rather than meaning an error."
  ],
  [
   "Category definitions",
   "When labeling reviews or requests, the model may understand the same category differently in different parts of the set. Clear definitions help: “Delivery — everything about the timing and condition of the parcel. Doesn’t belong here: questions about paying for delivery; those go under payment.” For borderline cases, give one or two examples. After labeling, take twenty random rows and check them yourself. If you agree with almost all of them, you can trust the summary."
  ],
  [
   "Turning gaps into questions",
   "A good analysis ends not only with a conclusion but with a list of what’s missing. Ask the model to turn gaps into ready questions for the right people: “For each cell with the value not stated, write a question to the contractor. Group them by contractor and format them as a short polite email.” That way the analysis turns straight into action. The answers to these questions can later be uploaded into the same chat with a request to update the comparison table."
  ],
  [
   "A visual result",
   "A ten-row table is easier to take in if there’s a simple visual alongside. When code execution is available in the interface, Claude can build a chart from your data: a trend, a category comparison, a distribution. Ask specifically: “Build a bar chart of the number of reviews by category, sorted in descending order, with values labeled.” And if you need an interactive result to show colleagues, it’s convenient to make it an artifact — we covered those in the previous lesson."
  ]
 ],
 "walk": {
  "title": "Walkthrough: analyzing an employee survey",
  "task": "An HR head needs to analyze the results of an internal satisfaction survey: a table with ratings on several questions and a column of open answers. In two days there’s a meeting with leadership where she needs to show the main problems, what they’re based on and what to propose doing.",
  "steps": [
   [
    "Check the data",
    "We upload the table and ask it to describe it without analyzing anything: what columns, how many rows, are there empty values and odd entries. That way we make sure the model understood the structure correctly. Before uploading, we remove columns that could identify an employee: names, staff numbers, exact job titles in small teams. The survey’s anonymity matters more than convenience of analysis."
   ],
   [
    "Calculate ratings with code",
    "We ask it to calculate average ratings and their distribution for each question and by department using code execution, and to show a table. Separately we ask it to flag where a department has too few responses for conclusions. Without this caveat it’s easy to make a loud conclusion about a department where three people answered. We check the numbers by hand on one or two questions."
   ],
   [
    "Label the open answers",
    "We ask it to propose categories from a sample of fifty answers, adjust them and give definitions. Then we ask it to label all the answers and give three typical quotes for each category. We check twenty random rows. Quotes are especially valuable for the meeting: leadership responds better to employees’ own words than to an abstract “communication problems.”"
   ],
   [
    "Connect numbers and words",
    "Now we ask it to connect the two kinds of data: “Match the ratings by question with the categories of open answers. Where are low ratings backed by comments, and where not? Split the conclusions into visible in the data, follows from the data and hypotheses.” Then we add a pushback step: what alternative explanations does each conclusion have. This protects against presenting a hypothesis as fact at the meeting."
   ],
   [
    "Prepare the material for the meeting",
    "We ask it to put together a summary for leadership: three main problems, for each what the conclusion rests on, two quotes, one proposed action and what needs to be found out additionally. Separately, a chart of average ratings. We reread it, make sure no quote allows its author to be identified, and rephrase if needed. Decisions on actions stay with the people at the meeting."
   ]
  ]
 },
 "faq": [
  [
   "The model made a calculation error. What do I do?",
   "First check whether it calculated with code or in its head. If in its head, ask it to recalculate with code execution and show the calculation. If with code, check whether the data was read correctly: often the error is that a number was read as text, empty rows were skipped or columns were mixed up. Ask it to output a few of the source rows the calculation is based on and compare them with the file."
  ],
  [
   "Can documents in different languages be compared?",
   "Yes, Claude matches documents in different languages without prior translation. For an accurate comparison, set the answer language and ask for quotes in the original language with a translation alongside. Pay special attention to terms: the same concept in two languages can have a different scope, especially in legal and financial texts. For key concepts, ask it to show separately how each is defined in its own document."
  ],
  [
   "How do I avoid an analysis that just confirms my opinion?",
   "Word the question neutrally: not “why is this option better” but “compare the options by these criteria.” Don’t say in advance which option you like if you want an independent assessment. After the conclusion, always add a pushback step and ask it to name data that could refute it. And if the conclusion matched your expectation, check it especially carefully: that’s exactly where we tend to relax."
  ]
 ]
}, "en");
