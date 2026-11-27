/* English lesson continuation (+5 min): ai-marketing-5-3 (translation of data/ext/ai-marketing/5-3.js). */
Content.ext("ai-marketing-5-3", {
 "s": [
  [
   "One chart, one conclusion",
   "If a report needs a chart, it should have one task: proving a specific idea. The chart title is written as a conclusion, just like the report’s first line: not “Leads by week” but “Leads grew after launching search and are holding at the new level.” Ask the model to suggest for each conclusion in the report whether a chart is needed at all, and which kind: a line for trends, bars for comparison. Often one number against plan is more convincing than any diagram."
  ],
  [
   "A forecast as a range",
   "A manager almost always asks what will happen next. A single precise forecast number creates a false sense of certainty and later turns into a promise. Give a range and assumptions: “If the budget stays the same, we expect between this and that number of leads, provided cost per lead stays at the level of recent weeks.” Ask the model to build such a forecast in code from your data and list the assumptions explicitly. If an assumption breaks, you’ve explained in advance why the forecast will change."
  ],
  [
   "A bridge from marketing to money",
   "A CEO thinks about revenue and profit, not leads. If you have the lead-to-sale conversion rate and average order value, the report can go a step further: how much revenue ad leads brought and how that compares to spending. Ask the model to show the calculation chain transparently, step by step, with the source of each number. If some data is missing, such as sales conversion by channel, state that honestly and don’t replace it with the model’s estimate."
  ],
  [
   "Acceptable cost per lead",
   "Before optimizing, you need to know what cost per lead is acceptable at all. It’s calculated from the economics: the average profit per sale multiplied by the share of leads that become sales. That’s the ceiling above which advertising loses money. Ask the model to assemble this calculation step by step with your numbers and indicate where there are assumptions: for example, if the share of sales is estimated by eye. The target cost per lead is set below the ceiling, with a margin for error in the assumptions."
  ],
  [
   "A simulator spreadsheet",
   "The scenarios from the main lesson are easier to discuss in a spreadsheet where you can change assumptions yourself. Ask the model to design a spreadsheet structure with formulas: budget by channel, expected cost per lead at that budget, sales conversion, profit. Put the assumptions in separate cells. Then at the meeting you don’t argue about the forecast; you change one cell and see how the result changes. Check the formulas the model suggests on a couple of simple examples by hand."
  ],
  [
   "One change at a time",
   "If you change budgets, creatives and audiences on the same day, a week later you can’t tell what had an effect. Change one lever at a time, and record all changes in a log: date, what was changed, why, what result we expect. You then give the log to the model together with the export, and it can link metric changes to specific decisions. Without a log, any analysis relies on memory, and after a month of work memory is unreliable."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a quarterly content marketing report",
  "task": "The head of the department asks whether to keep investing in the blog and the newsletter. There’s web analytics data for the quarter, the plan, the team’s notes and a list of published materials. You need to prepare a one-page report that allows a decision to be made about the next quarter.",
  "steps": [
   [
    "Formulating the manager’s question",
    "First we clarify which question the report answers: keep investing in content or not. So the main conclusion must speak about content’s contribution to leads and sales, not article views. We ask the model, based on our data, which metrics relate to this question directly and which only indirectly, and move the indirect ones to the appendix."
   ],
   [
    "Gathering facts against plan",
    "We give the model a table with the plan, actuals and the previous quarter and ask for the “what happened” block: leads involving content, newsletter subscribers, the share of materials that brought at least one lead. Every number is against plan. We require a list of all numbers with sources at the end and check it against the table ourselves."
   ],
   [
    "Describing attribution honestly",
    "Content is rarely the last touch before a lead, so under last-click attribution its contribution is understated. We ask the model to explain this in the report briefly and in simple words and to show which attribution model we used. We neither exaggerate nor understate the contribution, but clearly mark the limits of what we can claim."
   ],
   [
    "Proposing a decision with options",
    "We format the “what we need from you” block as a choice: continue at the same level, cut back and focus on topics that bring leads, or scale up. For each option — the expected effect as a range and the assumptions. Our recommendation comes first, with one sentence of justification. It’s easier for a manager to choose from clear options than to approve one with no alternatives."
   ],
   [
    "Checking and shortening",
    "We ask the model, in the role of the manager, to ask three questions after reading, and add the answers to the report. Then we make a four-sentence version for messaging. The final check: we read the first line on its own — if it makes clear whether content works and what we propose, the report is ready to send."
   ]
  ]
 },
 "faq": [
  [
   "What if there’s little or incomplete data for the period?",
   "Say so directly and at the start, not in a footnote. Formulate what’s known for certain, what can be estimated and with what confidence, and when complete data will be available. In the prompt, explicitly forbid the model to fill gaps with plausible numbers. An honest “it’s too early to conclude; we’re waiting until such-and-such date” inspires more trust than a confident conclusion that later has to be withdrawn."
  ],
  [
   "Can the model be trusted with conclusions and recommendations?",
   "The model can suggest wording and options, but conclusions are your responsibility. You know context that isn’t in the data: agreements, sales plans, team constraints. A good scheme: you formulate the conclusions and recommendations, at least as bullet points, and the model turns them into clear text and checks whether the table’s numbers support them."
  ],
  [
   "Can budget allocation be left to a platform’s automated strategies?",
   "Within one platform, automated strategies often handle allocation between ads and audiences well: they have more signals than you do. But they optimize what you’ve given them and don’t see other channels, margin or lead quality. So you set the goal and constraints, and the decision between channels stays with you. Check that the strategy’s goal matches the business goal."
  ],
  [
   "What if there’s almost no data for a channel?",
   "Then the channel can’t be judged by the general rules, and that’s normal. Give it a test budget, write down the duration and success criterion in advance, and don’t draw conclusions before they’re reached. Ask the model to help plan the test so that by the end there’s enough data for at least a rough estimate. New channels judged by their first days almost always lose to proven ones."
  ]
 ]
}, "en");
