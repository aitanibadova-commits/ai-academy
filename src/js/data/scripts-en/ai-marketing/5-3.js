/* English lesson script and theory: ai-marketing-5-3 (translation of data/scripts/ai-marketing/5-3.js; q — check questions). */
Content.script("ai-marketing-5-3", {
 "lead": "A marketing report isn’t for showing your work but for making a decision about money. In this lesson you’ll learn to write a report that starts with the answer and speaks the language of business, and to reallocate budget across channels using marginal cost, scenarios and rules rather than feelings.",
 "hook": "The monthly report is twelve pages of charts from the ad account. The manager leafs through them and asks one thing: “Where should we add money, and where should we cut?” The report has no answer, and the decision is again made by eye.",
 "learn": [
  "Build a marketing report from conclusion to numbers and write it in business language",
  "Understand average and marginal cost per result and notice channel saturation",
  "Prepare budget allocation scenarios with a goal, constraints and rules"
 ],
 "s": [
  [
   "Start with the answer",
   "A manager reads a report to make a decision, so the conclusion comes first. This principle is called the pyramid: the main idea first, then the arguments, then the details. The first line answers “how are things” in one sentence: “The campaign is meeting the lead target, but cost per lead rose because of mobile traffic; we propose reallocating budget.” Everything else in the report justifies that line."
  ],
  [
   "The report’s four blocks",
   "A convenient skeleton for a regular report is four blocks. What happened: key numbers against plan. Why: two or three main causes backed by data. What we’re doing: concrete steps with owners and dates. What we need from the manager: a decision, approval, a resource. If the last block is empty, say so — that’s information too. Ask the model to assemble the draft strictly in these blocks."
  ],
  [
   "Business language, not ad-account language",
   "A manager isn’t obliged to know what CPM or an attribution window is. Ask the model to rewrite the report in business language: instead of “CTR declined” — “the ads attract attention less often,” instead of “CPA rose” — “each lead costs more.” Terms can stay in parentheses. Check that precision wasn’t lost in simplifying: the word “more” must be accompanied by a number."
  ],
  [
   "Bad news directly",
   "If something didn’t work, it should be in the first lines, not hidden in the middle. A working formula: what happened, why, what we’re already doing, when to expect results. Models often soften negatives beyond recognition, so the prompt can ask directly: “Name problems plainly, without softening or excuses.” A manager who learned about a problem from your report trusts you more than one who found out on their own."
  ],
  [
   "Average and marginal cost",
   "The main trap in optimization is looking at the average cost per lead. The marginal cost matters more: what the next lead will cost if you add money to this channel. Almost every channel saturates: first the ads find the most interested people, then reach expands to less interested ones, and each subsequent lead gets more expensive. So the channel with the lowest average cost isn’t necessarily the best place for new money."
  ],
  [
   "Goal and constraints",
   "Optimization without a goal becomes shuffling money around. Formulate what you’re maximizing: the number of leads at a fixed budget, revenue, return on investment, or volume at a cost per lead no higher than a set amount. Add constraints: the minimum budget below which a campaign doesn’t learn, commitments to brand advertising, seasonality, lead quality for the sales team. Without constraints, the model will propose a mathematically elegant but unrealistic plan."
  ],
  [
   "Scenarios instead of one answer",
   "Don’t ask the model for “the optimal allocation” — ask for several scenarios. For example, a cautious one with a small budget shift, a moderate one and an aggressive one betting on a single channel. For each — the expected result, the assumptions it rests on and the main risk. That way you see not one number but a space of decisions and the cost of error, and the discussion with the manager is about assumptions, not tastes."
  ],
  [
   "Rules instead of manual decisions",
   "Regular optimization is convenient to formalize. Ask Claude to help draw up a set of rules: under what condition we increase a campaign’s budget and by what step, when we decrease it, when we stop it, what we do with new campaigns. Have the model check the rules for contradictions and run them on historical data: what decisions would they have made last month. Rules take emotion out of daily decisions."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Report structure for a manager",
   "steps": [
    "The main conclusion in one sentence",
    "What happened: numbers against plan",
    "Why: two or three causes with data",
    "What we’re doing: steps, owners, dates",
    "What we need from the manager: a decision or a resource"
   ]
  },
  {
   "kind": "split",
   "title": "Deciding by average versus marginal cost",
   "bad": "Channel A has the lowest average cost per lead — we move the whole budget there.",
   "good": "Channel A’s average cost is low, but in weeks when spending grew, leads got more expensive.\nWe add budget in steps and after each step look at the cost of the additional leads.\nWe keep the other channels no lower than the learning threshold.",
   "note": "New money brings marginal leads, not average ones."
  }
 ],
 "cs": {
  "title": "Example: a monthly paid traffic report",
  "before": "The report was a copy of the dashboard: a dozen charts by channel with no conclusions. Every time, the manager asked again whether it was good or bad and what was needed from them.",
  "after": "They switched to one page in four blocks with the main conclusion in the first line. Claude assembles the draft from a saved template, and all numbers are checked against a list with sources.",
  "result": "The report takes a couple of minutes to read, budget decisions are made in messages without a separate meeting, and the charts moved to an appendix for those who need them."
 },
 "err": [
  "Starting with data and methodology instead of the main conclusion and the decision needed",
  "Showing numbers without comparison to plan and the previous period",
  "Looking only at average cost per lead and ignoring channel saturation",
  "Drawing conclusions about campaigns in their learning period or from a handful of conversions"
 ],
 "why": "A manager has little time and many decisions, so they read from the top and stop as soon as they’ve understood the main point. A report that goes from conclusion to details matches this way of reading. The model speeds up assembly and translation into business language, while constraints in the prompt and number checks keep it from covering missing data with smooth phrasing.",
 "q": [
  [
   "What should a marketing report start with?",
   [
    "With the method and data sources",
    "A list of all the report’s charts with descriptions",
    "The history of the campaign and how the idea came about",
    "The main conclusion in one sentence"
   ],
   3,
   "A manager reads from the top and stops as soon as they’ve understood the main point."
  ],
  [
   "What is the marginal cost per lead?",
   [
    "What the next lead will cost if you add money to the channel",
    "The average cost per lead over a month across all of the company’s channels",
    "The lowest lead price over the period",
    "The cost per click in the auction"
   ],
   0,
   "Because channels saturate, each additional lead usually gets more expensive."
  ],
  [
   "Why ask the model for several scenarios instead of “the optimal allocation”?",
   [
    "So management picks the scenario itself",
    "You see the space of decisions, the assumptions and the cost of error",
    "The model can’t optimize and always splits the budget equally",
    "Scenarios are easier to check with a formula"
   ],
   1,
   "Discussion then focuses on assumptions rather than tastes."
  ],
  [
   "How should bad news appear in a report?",
   [
    "In an appendix with the details",
    "Softened as much as possible and surrounded by good news so the impression isn’t spoiled",
    "In the first lines: what happened, why, what we’re doing, when to expect results",
    "At the end, after conclusions and plans"
   ],
   2,
   "A manager who learns about a problem from your report trusts you more."
  ]
 ]
}, "en");
