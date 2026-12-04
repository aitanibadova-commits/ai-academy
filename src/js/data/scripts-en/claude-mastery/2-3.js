/* English lesson script and theory: claude-mastery-2-3 (translation of data/scripts/claude-mastery/2-3.js; q — check questions). */
Content.script("claude-mastery-2-3", {
 "lead": "Comparing two versions of a contract, three commercial proposals or a stack of reviews — these are tasks where Claude saves hours. But a comparison without criteria turns into a retelling, and analysis without checking turns into confident but unverified conclusions. In this lesson we learn to set a comparison framework, analyze tables and check the model’s conclusions using the model itself.",
 "hook": "You received three proposals from contractors, each ten pages long and in its own format. You ask Claude to compare them and get three neat retellings in a row. Reading got easier, but you still can’t decide whom to choose: deadlines are described differently, warranties are hidden in appendices, and prices are given in different units.",
 "learn": [
  "Set comparison criteria in advance and get a table you can make a decision from",
  "Find differences between document versions with quotes from both versions",
  "Check the model’s analytical conclusions: counterarguments, calculations and weak spots"
 ],
 "s": [
  [
   "Criteria before comparing",
   "A comparison starts not with documents but with a question: by what parameters will you choose. Deadlines, cost including all payments, warranties, termination terms, risks. List the criteria in the request and ask for a table: rows are criteria, columns are options. If you’re not sure the criteria are enough, ask first: “What other criteria matter when choosing a contractor for a project like this?”"
  ],
  [
   "A name for each document",
   "When there are several documents, the model must clearly understand which is which. Upload them with clear names or wrap them in tags: “Proposal A,” “Proposal B.” In the request, require that each table cell rests on a specific document and, where possible, a quote. An empty cell marked “not stated” is useful here too: the absence of warranties is important information for the choice."
  ],
  [
   "Bring them to a common denominator",
   "Documents often describe the same thing differently: deadlines in working days and in weeks, price per hour and per project, a warranty on work and on materials. Ask the model to normalize the data: “Convert deadlines to calendar days and cost to the full project total. Show how you recalculated.” The requirement to show the calculation is important: that way you’ll see the assumptions and can correct them."
  ],
  [
   "What changed between versions",
   "Two versions of the same document need a different request: not a comparison by criteria but a search for changes. “Compare the old and new versions of the contract. List all changes in meaning: what was added, removed, reworded. For each, give a quote from both versions and assess whose favor the change is in.” Ask it to separately flag small edits that change meaning, such as “may” instead of “shall.”"
  ],
  [
   "Analyzing tables and data",
   "Claude can analyze exports and tables, and when code execution is available in the interface, it calculates with code rather than in its head. This matters: eyeballed calculations over a long table are unreliable. Frame the task as you would for an analyst: “Here is a sales export. Find the three most noticeable changes compared with last quarter and explain which data rows each conclusion is based on.”"
  ],
  [
   "Reviews and unstructured text",
   "Hundreds of reviews, survey responses or support requests are excellent material for analysis. First ask it to propose categories from a sample, adjust them to your task, then label the whole set by the approved categories. For each category, ask for two or three typical quotes. Quotes bring the analysis to life and protect against categories the model invented on its own."
  ],
  [
   "Ask it to push back",
   "The model tends to agree with how you framed the question. If you asked “why is option B better,” you’ll get arguments for B. For an honest analysis, add a critique step: “Now give the strongest arguments against this conclusion. What data could refute it?” Asking it to assess the conclusion from the position of a skeptical CFO works even better."
  ],
  [
   "The decision stays with you",
   "Claude is good at laying out options, calculating and finding what you might have missed. But only you know the weight of the criteria: sometimes a reliable contractor matters more than a cheap one. Ask the model to state explicitly what assumptions it made and what information is missing for a confident choice. This list is often more valuable than the recommendation itself: it shows what else needs to be found out."
  ]
 ],
 "sx": [
  [
   "A weighted assessment",
   "When there are many criteria, give them weights: “Deadlines are the main criterion, cost is second, the rest are secondary.” Ask it to score each option on each criterion with a short justification and calculate the total. Then ask it to check whether the winner changes if the two main criteria are swapped. If it does, the choice is sensitive to priorities, and they’re worth discussing with the team."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A prompt for comparing proposals",
   "text": "Compare three commercial proposals: the files “Proposal A,” “B,” “C.”\nCriteria: full project cost, deadline in calendar days,\nwarranties, termination terms, risks.\nFormat: a table, rows are criteria, columns are proposals.\nIn each cell, a value and a short supporting quote.\nIf there’s no data, write “not stated.”\nShow recalculations separately below the table.\nAt the end: what data is missing for a confident choice."
  },
  {
   "kind": "split",
   "title": "A retelling instead of a comparison",
   "bad": "Compare these three proposals.",
   "good": "Compare the three proposals by criteria: cost, deadlines, warranties, termination.\nPut it in a table with quotes.\nConvert deadlines to calendar days.\nNote what’s missing for a decision.",
   "note": "Criteria turn three retellings into one table for a decision."
  },
  {
   "kind": "flow",
   "title": "Analysis you can trust",
   "steps": [
    "Set criteria or categories before the analysis",
    "Ask for support from quotes and data rows",
    "Calculate with code, not by eye",
    "Ask for the strongest arguments against the conclusion",
    "Write out assumptions and missing data"
   ]
  }
 ],
 "cs": {
  "title": "Example: choosing a contractor for an office renovation",
  "before": "An office manager asked for three estimates to be compared and got three retellings. Deadlines were in different units, and one contractor’s warranty was found only in an appendix.",
  "after": "He set criteria, asked for a table with quotes, deadlines converted to calendar days and the full cost. Then he asked for arguments against the leader and a list of missing data.",
  "result": "He got a table that shows the differences and a short list of questions for the contractors. The decision was made after their answers, not on first impressions."
 },
 "err": [
  "Asking to “compare” without criteria and getting document retellings in a row",
  "Trusting eyeballed calculations over a large table without code execution",
  "Wording the question with a ready answer — “why is B better” — and getting confirmation",
  "Accepting the model’s recommendation without looking at its assumptions and data gaps"
 ],
 "why": "Without criteria, the model picks the most generic way to compare — retelling. Criteria and a shared table set the structure, quotes tie conclusions to the text, and code execution replaces approximate counting with exact counting. The pushback step offsets the model’s tendency to agree with how the question is framed.",
 "q": [
  [
   "What turns three retellings into a usable comparison?",
   [
    "A request to make the summaries shorter",
    "Uploading all three documents as one file",
    "Asking for a recommendation first, and only then an explanation of why that option was chosen",
    "Criteria set in advance and a table with options in columns"
   ],
   3,
   "Rows are criteria, columns are options, cells are backed by quotes."
  ],
  [
   "Why ask the model to show its recalculations?",
   [
    "To see its assumptions and correct them if needed",
    "To make the answer longer and look more thorough to the reader",
    "Otherwise it can’t calculate and gives random numbers instead of totals",
    "Otherwise the model won’t show intermediate values in the table"
   ],
   0,
   "Normalizing units always involves assumptions."
  ],
  [
   "How should numbers in a large table be calculated?",
   [
    "By eye, right in the answer text",
    "With code execution, when available",
    "By asking twice and averaging the two results",
    "Ask the model to calculate only the total rows"
   ],
   1,
   "Eyeballed calculations over a long table are unreliable."
  ],
  [
   "You asked “why is option B better.” What’s the risk?",
   [
    "The answer will be too short and lack detail",
    "The model will refuse a leading question and ask you to rephrase it neutrally",
    "The model will tend to confirm your framing and argue for B",
    "The model will compare options by its criteria, not yours"
   ],
   2,
   "Add a step asking for the strongest arguments against the conclusion."
  ]
 ]
}, "en");
