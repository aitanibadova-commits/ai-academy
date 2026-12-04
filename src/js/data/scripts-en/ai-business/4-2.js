/* English lesson script and theory: ai-business-4-2 (translation of data/scripts/ai-business/4-2.js; q — check questions). */
Content.script("ai-business-4-2", {
 "lead": "A financial model answers the question “what if”: if we raise the price, hire two more managers, open a new location. Building it in a chat is pointless — the model must live in a spreadsheet. But AI is excellent at helping design the structure, write and check formulas, describe assumptions and find errors that take a person hours.",
 "hook": "You ask a chatbot to calculate the payback of a new line of business and get a neat table with a bottom line. A week later the CFO asks where the average check came from and why salaries don’t grow as sales grow. There’s nothing to answer: the numbers lived in the text of the reply, the assumptions weren’t written down anywhere, and the scenario can’t be recalculated.",
 "learn": [
  "Design a model’s structure with AI: drivers, calculations and output metrics",
  "Get spreadsheet formulas from the model and check them for errors and hard-coded numbers",
  "Build scenarios and sensitivity analysis, explicitly documenting every assumption"
 ],
 "s": [
  [
   "The model lives in a spreadsheet",
   "The main rule of the lesson: AI designs and checks, and the spreadsheet calculates. In Excel or Google Sheets every formula is visible, you can change an assumption and immediately see the result, and a colleague can check the logic. A chatbot’s answer with ready numbers is a snapshot, not a model. So ask Claude or ChatGPT not to “calculate the payback” but to “propose a sheet structure and formulas for calculating the payback.”"
  ],
  [
   "Drivers, calculations, outputs",
   "Any operating model consists of three layers. Drivers are input assumptions: number of customers, conversion, average check, rates, payment terms. Calculations are formulas that turn drivers into revenue, costs and cash flow. Outputs are what the model is built for: profit, cash balance, break-even point, payback period. Ask the model to first list the drivers for your task and the links between them — before a single formula."
  ],
  [
   "The assumptions sheet",
   "All input numbers go on a separate assumptions sheet: one number per cell, with the unit of measure, source and date next to it. Formulas on the other sheets refer only there. If a bare number sits inside a formula somewhere, it’s a hard-coded value, and when the scenario changes it will stay old. Ask the model to draw up an assumptions table with a “source” column and a “needs checking” flag for everything it proposed itself."
  ],
  [
   "Formulas from the model",
   "A model writes formulas well if it knows the sheet layout. Describe it precisely: on the “Assumptions” sheet, B3 holds the average check and B4 the conversion; on the “Calculation” sheet, months run across columns starting at C. Ask for a formula for one cell, an explanation of its logic and instructions on how to fill it across the row. Check one month by hand: if a calculator recalculation matches, the formula can be replicated."
  ],
  [
   "Profit and cash are different",
   "The most common mistake in small-business models is mixing up profit and cash flow. The customer pays with a delay, we pay the supplier in advance, equipment is bought at once but expensed in parts. As a result, a project profitable on paper may end up with no money in the account. Ask the model to add a separate cash flow block that accounts for payment terms and shows the month with the lowest balance."
  ],
  [
   "Scenarios and sensitivity",
   "One forecast isn’t enough. Make three scenarios — base, cautious and optimistic — switchable with a single cell on the assumptions sheet. Then sensitivity analysis: how the output changes if each key driver is shifted up and down. The model will help choose which drivers to test and build a data table. It often turns out the result depends almost entirely on one or two assumptions — those are the ones to refine."
  ],
  [
   "AI as a model reviewer",
   "It’s useful to hand a finished model over for review. Export the formulas as text, for example through the show-formulas mode, and ask the model to find: hard-coded numbers, references to the wrong period, inconsistent units such as monthly and annual rates in one formula, and totals that don’t add up. The model won’t find everything, but it will quickly give a list of places a person should look at."
  ]
 ],
 "sx": [
  [
   "Assumptions are an area of responsibility",
   "The model knows general patterns but doesn’t know your market, your customers or your contracts. Any number it proposes as an assumption is a starting point for discussion, not data. A good practice is to name an owner for each assumption: sales is responsible for conversion, purchasing for supplier prices, finance for payment terms."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "How we build a model together with AI",
   "steps": [
    "The model lists drivers and links",
    "Assumptions sheet: value, source, owner",
    "Formulas based on the described sheet layout",
    "Cash flow and scenarios",
    "Formula review by the model and a check by a person"
   ]
  },
  {
   "kind": "split",
   "title": "A model in a chat and a model in a spreadsheet",
   "bad": "Calculate the payback of a new sales location over 2 years.",
   "good": "Propose a structure for a payback model of a new sales location.\n1) List the drivers with units of measure.\n2) Describe the sheets: Assumptions, Monthly Calculation, Cash, Outputs.\n3) Give formulas for the first row of each block, referring only to the Assumptions sheet.\n4) Flag assumptions we need to verify ourselves.",
   "note": "The first request gives a number; the second gives a model that can be recalculated and checked."
  },
  {
   "kind": "table",
   "title": "A financial model review checklist",
   "head": [
    "Check",
    "What we look for"
   ],
   "rows": [
    [
     "Hard-coded numbers",
     "Bare values inside formulas"
    ],
    [
     "Units",
     "Monthly and annual rates mixed together"
    ],
    [
     "Periods",
     "A reference to the neighboring month instead of the current one"
    ],
    [
     "Cash",
     "Payment delays and advances not accounted for"
    ],
    [
     "Scenarios",
     "The switch doesn’t change all drivers"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a model for opening a second warehouse",
  "before": "The calculation lived in one table without formulas: numbers were copied from a chat, assumptions weren’t recorded, and the question “what if rent is higher” meant recalculating everything from scratch.",
  "after": "With the model they designed drivers and sheets, got formulas based on the layout, added a cash flow with customer payment delays and three scenarios, then handed the formulas over for review.",
  "result": "The review found a hard-coded rent value and an annual rate in a monthly formula. Management discussed not the bottom line but the two assumptions it depended on most."
 },
 "err": [
  "Taking ready numbers from a chat reply instead of spreadsheet formulas that can be recalculated",
  "Hiding assumptions inside formulas — when the scenario changes, some values stay old",
  "Calculating profit and forgetting cash flow: payment delays, advances, equipment purchases",
  "Accepting assumptions proposed by the model as data, without a source and owner"
 ],
 "why": "A financial model is valuable for its transparency: every number can be traced to an assumption, and every assumption to a source. A language model speeds up design and error-finding, but the spreadsheet provides the transparency. When calculation and assumptions are separated, AI helps faster, and errors are visible rather than hidden in text.",
 "q": [
  [
   "What is AI’s role in building a financial model?",
   [
    "Calculating the final numbers right in the chat, with no spreadsheet, as a yearly forecast",
    "Supply industry profitability benchmarks for the assumptions",
    "Forecast demand from general knowledge of the market",
    "Designing the structure, writing and checking formulas, while the spreadsheet calculates"
   ],
   3,
   "A chat reply with ready numbers is a snapshot, not a model that can be recalculated."
  ],
  [
   "What is a hard-coded value?",
   [
    "A bare number inside a formula that won’t change when the scenario changes",
    "A number on the assumptions sheet that feeds several formulas at once",
    "A value copied from another sheet as text",
    "A total pinned to the top of the sheet"
   ],
   0,
   "All input numbers belong on the assumptions sheet, and formulas refer only there."
  ],
  [
   "Why can a profitable project end up without money?",
   [
    "Because of an error in the profit formula that leaves out part of the costs",
    "Profit and cash flow differ: payment delays, advances, equipment purchases",
    "Because of taxes paid in advance",
    "If profit was calculated without depreciation"
   ],
   1,
   "A separate cash flow block shows the month with the lowest balance."
  ],
  [
   "What does sensitivity analysis show?",
   [
    "The model’s color scheme, sheet formatting and tab order",
    "Who owns the model and who last edited each formula",
    "How much the output depends on each key driver",
    "How the total changes from month to month"
   ],
   2,
   "The result often depends almost entirely on one or two assumptions — those are the ones to refine."
  ]
 ]
}, "en");
