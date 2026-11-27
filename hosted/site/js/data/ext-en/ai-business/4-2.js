/* English lesson continuation (+5 min): ai-business-4-2 (translation of data/ext/ai-business/4-2.js). */
Content.ext("ai-business-4-2", {
 "s": [
  [
   "Start with unit economics",
   "Before building a three-year model, calculate the economics of one unit: one order, customer or shift. How much it brings in, how much it costs to acquire, how much it costs to serve, how long it takes to pay back. Ask AI to help choose the unit for your business and list what makes up its revenue and costs. If one unit loses money, scaling will only increase the loss, and a big model isn’t needed. If it’s profitable, these drivers will later become the basis of the full model."
  ],
  [
   "The break-even point",
   "A classic question for a financial model: how much do you need to sell to cover all costs. For this, costs are split into fixed and variable. The difference between price and variable cost per unit is the contribution margin. Fixed costs divided by the unit contribution margin give the break-even volume. Ask AI to write this formula with references to the assumptions sheet, not numbers. Then when price or rent changes, the break-even point recalculates itself, and it can be shown right at the meeting."
  ],
  [
   "Step costs",
   "Not all costs grow smoothly. One warehouse worker handles a certain number of shipments per day, then you need a second. One warehouse holds a limited volume, then you need to rent another. If you model such costs as a share of revenue, the model will show a nice smooth growth in margin that won’t happen in real life. Describe the capacity threshold to AI and ask for a formula where headcount equals volume divided by the norm, rounded up. That way costs grow in steps, as in reality."
  ],
  [
   "Growth and seasonality",
   "A common mistake is spreading sales evenly: the annual plan divided by twelve. For a seasonal business this produces a false cash flow: in a strong month there won’t be enough stock, and in a weak one not enough money for salaries. If there’s sales history, ask AI to calculate monthly seasonal coefficients in code and put them on the assumptions sheet. If there’s no history, the coefficients are set by a person who knows the market, and AI only helps plug them into the formulas."
  ],
  [
   "A checks sheet",
   "A good model has a separate checks sheet: formulas that should return zero or TRUE if everything is in order. The sum across months equals the annual total. Revenue by product adds up to total revenue. The cash balance at the end of the month equals the opening balance plus receipts minus payments. Ask AI to propose a set of such checks for your structure and formulas for them. If an error lights up after an edit, you’ll know immediately, not at the meeting."
  ],
  [
   "A model needs instructions",
   "A model only its author understands stops working when the author is busy. Ask AI to write a short guide from the formula export and the assumptions sheet: what the model calculates, where to change assumptions, how to switch scenarios, which checks to watch and what not to touch. Be sure to read the guide yourself: if AI described the logic differently from what you intended, that’s a reason to check the formulas, not just the text. Such a guide also works as one more review."
  ]
 ],
 "walk": {
  "title": "Walkthrough: will hiring two sales managers pay off",
  "task": "The head of sales asks to hire two managers. The owner wants to understand when they’ll start paying for themselves and how much money is needed until then. The salaries, approximate deal cycle length, average check and data on how quickly past newcomers reached plan are known.",
  "steps": [
   [
    "Listing the drivers",
    "We ask AI to list the task’s drivers with units of measure. We get roughly this list: payroll with taxes, workplace costs, deals per month for an experienced manager, time to full productivity, deal cycle length, average check, gross margin, customer payment terms. Each driver goes on the assumptions sheet with a source and owner."
   ],
   [
    "Modeling the ramp-up",
    "A newcomer doesn’t sell at full capacity from day one. We ask for a formula where productivity grows month by month from zero to full over a set period, and the first deals appear only after the deal cycle length. These are two separate assumptions, and both are in cells. We check one manager by hand: in which month the first revenue appeared and whether that matches our expectations."
   ],
   [
    "Calculating cash, not just profit",
    "We add a cash flow block: salaries are paid every month from day one, while money from customers arrives after the payment term. We ask AI to show the cumulative cash result by month and the lowest point. That point is the answer to the owner’s question of how much money needs to be invested before the hiring starts paying for itself."
   ],
   [
    "Testing sensitivity",
    "We build a sensitivity table for the two most uncertain drivers: ramp-up time and average check. We ask AI to suggest a reasonable range of values to test, but the bounds are approved by the head of sales based on past newcomers’ experience. If payback worsens sharply with a small delay in ramp-up, that’s the decision’s main risk."
   ],
   [
    "Preparing the answer for the owner",
    "We ask AI to write a short explanation: the payback month in the base and cautious scenarios, the amount of money needed, the two key assumptions and what’s needed for them to hold. For example, an onboarding plan and a ready customer base for newcomers. All numbers are taken from the output cells, not from the chat reply text, and checked against the spreadsheet before sending."
   ]
  ]
 },
 "faq": [
  [
   "The model gives formulas, but the spreadsheet shows an error. Why?",
   "Most often it’s about language and regional settings. In some localized versions of spreadsheets, function names are translated and arguments are separated by semicolons rather than commas. The model may write English names by default. Tell it directly which program and interface language you’re using. If the error remains, paste the formula and the error text back into the chat: the model usually finds the cause quickly."
  ],
  [
   "Can I ask AI to forecast sales from history?",
   "You can ask it to help, with caveats. A model with code execution can calculate the trend and seasonality from history and show how it did it. But a forecast based on the past doesn’t know about new competitors, price changes or the company’s plans. Use it as a baseline, on top of which a person adds what they know about the future. And keep the forecast on the assumptions sheet with a note on how it was obtained."
  ],
  [
   "How many scenarios are needed and how should they differ?",
   "Three are usually enough: base, cautious and optimistic. It’s important that a scenario is a consistent set of assumptions, not just the bottom line plus or minus. In the cautious scenario, sales grow more slowly, customers pay later and supplier prices are higher — all together. Ask AI to check that each assumption in a scenario fits logically with the others rather than contradicting them."
  ]
 ]
}, "en");
