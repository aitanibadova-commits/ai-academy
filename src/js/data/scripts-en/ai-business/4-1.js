/* English lesson script and theory: ai-business-4-1 (translation of data/scripts/ai-business/4-1.js; q — check questions). */
Content.script("ai-business-4-1", {
 "lead": "Financial reporting is a place where AI can do harm especially easily: one wrong number, and trust in the report is gone. In this lesson you’ll learn to analyze a P&L with AI so that code does the calculating and the model does the explaining, and to assemble a management report that starts with the conclusion and passes an automatic number check.",
 "hook": "The CFO asks you to briefly explain by morning why margin fell last month. You load the export into a chat and get a beautiful text — and at the meeting it turns out the model added two expense lines incorrectly.",
 "learn": [
  "Analyze a P&L and variances from plan, assigning calculations to code rather than the model",
  "Separate facts from hypotheses when explaining financial results",
  "Prepare a management report for its reader, with a materiality threshold and a number check"
 ],
 "s": [
  [
   "How a P&L is structured",
   "The report is read top to bottom. Revenue minus cost of goods gives gross profit. Minus operating expenses gives operating profit. Then come interest, taxes and other items down to net profit. For analysis, this ladder is what matters: a drop in net profit can come from any step. So the first question to the model isn’t “what happened” but “at which step did the main difference arise and what is each step’s contribution.”"
  ],
  [
   "Code calculates, not the model",
   "A language model reasons about numbers well, but it’s unreliable at adding up columns in its head. If ChatGPT or Claude offers a data analysis mode that runs code, ask it to calculate through that and show the code. If not, calculate the variances in a spreadsheet yourself and give the model ready-made differences. A simple check: ask the model to first output the revenue and profit totals and reconcile them with the report. If they don’t match, stop there."
  ],
  [
   "Factor analysis of variances",
   "It’s useful to break a revenue variance into three factors: volume, price and sales mix. Volume — sold more or less. Price — sold at a higher or lower price. Mix — sales shifted between expensive and cheap products. Ask the model to run such an analysis by product group and show each factor’s contribution in a separate table. The logic for expenses is similar: the purchase volume changed, the unit price changed or a new line appeared."
  ],
  [
   "Fact separate from hypothesis",
   "The model sees numbers but doesn’t see the business. It knows marketing grew but doesn’t know it’s a prepayment for an annual trade show. So require two clearly separated blocks in the answer: what was calculated from the table and what explanations are possible. Each explanation comes with a question to ask the line’s owner. Such a list of questions is often more valuable than the text itself: it turns the analysis into a short conversation with the right people."
  ],
  [
   "The report starts with the conclusion",
   "An executive reads from the top and may stop at any moment. So the order is: the main conclusion in one or two sentences, then key metrics against plan, then material variances with causes, then risks and finally the decisions needed from the reader. Details and tables go to the appendix. This order is set once in the template and doesn’t change from week to week: it’s easier for the reader to find familiar things in a familiar place."
  ],
  [
   "The reader defines the report",
   "The same set of data is needed by different people in different ways. The CEO needs a few metrics and decisions. The head of sales needs a breakdown by manager and funnel. The CFO needs cash and variances from budget. Don’t make one report for everyone. Make one data source and several templates, and in the prompt state the reader and what decisions they make. The model will shift the emphasis itself."
  ],
  [
   "The materiality threshold",
   "A report in which everything is commented on doesn’t get read. Set a rule for what counts as material: a variance from plan above a set amount, a trend change several weeks in a row, a metric crossing a threshold value. This rule is best applied at the calculation stage, flagging the rows. Then the model comments only on flagged rows, and the rest stays in the appendix table."
  ],
  [
   "Automatic number check",
   "Even with the rule “only numbers from the table,” the model sometimes makes mistakes. Add a simple check: extract all numbers from the commentary text and compare them with the source table. If the text contains a number that isn’t in the data, the draft is flagged for manual review. It’s a few lines of code in a separate node, and it removes an executive’s main fear — that the report contains an invented figure."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "P&L analysis with AI",
   "steps": [
    "Clean export: lines × periods, one sign convention",
    "Totals check: reconcile with the report",
    "Variances and factors: calculated in code",
    "Anomalies above a set threshold",
    "Facts, hypotheses and questions for owners"
   ]
  },
  {
   "kind": "flow",
   "title": "A weekly report in n8n",
   "steps": [
    "Schedule: Monday morning",
    "Data collection from CRM, accounting and spreadsheets",
    "Code: metrics, variances, flags",
    "Model: commentary by template",
    "Number check, analyst review, distribution"
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: variance analysis",
   "text": "Role: financial analyst preparing an analysis for the COO.\nTask: compare the month’s actuals with plan. Find the 5 largest variances\nin operating profit and break revenue into volume, price and mix.\nCalculate with code and show it. First output the totals for reconciliation.\nData: <P&L.csv>, expenses are positive numbers, totals are marked “Total”.\nFormat: 1) variance table; 2) facts from the calculation;\n3) hypotheses of causes + a question for the line owner for each.\nDon’t invent causes that aren’t in the data."
  }
 ],
 "cs": {
  "title": "Example: monthly analysis at a coffee shop chain",
  "before": "A finance specialist manually compared actuals with plan for each location and wrote comments. Explanations boiled down to “expenses grew,” and the causes were figured out only at the meeting.",
  "after": "The export was brought to one format; the model calculates variances in code, breaks revenue into traffic, average check and mix, and produces a list of questions for location managers.",
  "result": "Location managers get specific questions before the meeting, and the meeting discusses decisions. The finance specialist spends time checking explanations rather than consolidating tables."
 },
 "err": [
  "Pasting a table with merged cells and subtotals — sums get double-counted",
  "Trusting arithmetic in the answer text without calculating in code and reconciling totals with the report",
  "Giving the model raw exports and asking it to “make a report” — numbers and structure differ every time",
  "One report for all readers instead of one data source and several templates"
 ],
 "why": "P&L analysis is precise calculation first, interpretation second. Code and spreadsheets guarantee the calculation, the model quickly structures variances and proposes explanations, and a person with business context confirms or discards them. This division of roles removes the main risk — plausible text built on wrong numbers.",
 "q": [
  [
   "Who should do the calculations in P&L analysis?",
   [
    "The model, right in the text of its answer",
    "A financial analyst by hand, with the model only writing text",
    "Code or a spreadsheet; the model explains",
    "The model, if asked to double-check the calculation"
   ],
   2,
   "A model reasons about numbers well but is unreliable at adding up columns in its head."
  ],
  [
   "What is the first check before analyzing variances?",
   [
    "Choosing a chart color and the report template for management",
    "Writing the conclusion for management on variances right away",
    "Ask the model to list the main variances",
    "Reconciling the model’s totals with the report"
   ],
   3,
   "If the revenue and profit totals don’t match the report, there’s no point going further."
  ],
  [
   "What three factors is a revenue variance broken into?",
   [
    "Volume, price and mix",
    "Seasonality, marketing and competitors",
    "Plan, actual, forecast",
    "Taxes, interest, depreciation"
   ],
   0,
   "Volume, price and mix show whether you sold more, at a different price or a different product set."
  ],
  [
   "What does the materiality threshold do?",
   [
    "Hides bad news from management in the final report",
    "Makes the model comment only on significant variances",
    "The model calculates variances faster and more accurately",
    "Replaces the number check"
   ],
   1,
   "A report in which everything is commented on doesn’t get read; the rest stays in the appendix."
  ]
 ]
}, "en");
