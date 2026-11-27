/* English lesson continuation (+5 min): ai-business-4-1 (translation of data/ext/ai-business/4-1.js). */
Content.ext("ai-business-4-1", {
 "s": [
  [
   "Vertical analysis: shares of revenue",
   "Comparing absolute amounts is misleading: if revenue grew, expenses almost always grow with it. So next to the amounts it’s useful to look at shares — each line as a part of revenue. Ask the model to calculate in code the share of cost of goods, each group of operating expenses and profit at each step for both periods. Then the main thing becomes visible: marketing grew in money, but its share didn’t change, whereas logistics’ share has been creeping up for the third month in a row. That’s the question for analysis."
  ],
  [
   "Fixed and variable costs",
   "To understand whether expense behavior is normal, split costs into variable ones, which follow volume, and fixed ones, which hardly depend on volume. The model can propose a classification of lines into these groups, but the final classification is approved by the finance specialist: rent with a rate tied to turnover, for example, doesn’t fit a simple scheme. With such a classification, the conversation changes. Variable costs are compared with sales volume, fixed ones with the budget. Growth in fixed costs while revenue falls is the first signal for an executive."
  ],
  [
   "One-off items and normalization",
   "One large one-off payment can distort the whole month: legal costs, inventory write-offs, a year-end bonus. Ask the model to list separately the items that look one-off and show profit in two versions: as reported and without those items. It’s important that the final decision on what counts as one-off is made by a person. Otherwise it’s convenient to declare everything unpleasant one-off. The normalized figure doesn’t replace the reported one but helps you see how the business performs in normal mode."
  ],
  [
   "Which metrics go into the report",
   "Reports often grow because everything that can be calculated gets added. A useful filter: for each metric, it should be clear what decision the executive will make if it changes. If there’s no such decision, the metric belongs in the appendix. Ask the model to go through the list of metrics and propose for each the decision it supports. Metrics with a far-fetched answer are candidates for removal. The final list is approved by the report’s reader, not the analyst."
  ],
  [
   "Leading and lagging indicators",
   "Revenue and profit are lagging indicators: by the time they change, it’s too late to influence them. Leading indicators change earlier: the number of new leads, conversion at the early funnel stages, the volume of build-to-order shipments, overdue receivables. A good report contains both. Ask the model to propose which leading indicators for your business are linked to the key outcome metrics, then check with managers that these indicators can actually be calculated regularly and reliably."
  ],
  [
   "Cause or coincidence",
   "The most dangerous phrase in a commentary is an explanation of causes without grounds. The model sees that advertising grew and sales grew and writes “sales grew thanks to advertising.” Add a vocabulary rule to the prompt: if the cause is confirmed in the data provided or in the owner’s comment, write “because of”; if it’s only a coincidence in time, write “at the same time as” or “against the backdrop of.” It’s a small change, but it changes how the executive reads the report and protects against decisions based on a false cause."
  ]
 ],
 "walk": {
  "title": "Walkthrough: why gross margin fell for the quarter",
  "task": "A manufacturing company sells three product groups. Quarterly revenue grew, but gross margin as a percentage fell. Before the meeting, the CFO needs to understand what happened: raw materials got more expensive, prices fell or the sales mix changed. There’s a sales export by group with quantity, revenue and cost of goods for both quarters.",
  "steps": [
   [
    "Preparing and reconciling the data",
    "We bring the export into one table: product group, quarter, quantity, revenue, cost of goods. We ask the model to calculate in code the totals for each quarter and reconcile them with the report. Then we ask for the average unit price and unit cost by group. If an average price looks odd somewhere, we first check the units of measure: pieces and packs in one column are a common cause of false conclusions."
   ],
   [
    "Breaking margin into factors",
    "We ask for the change in gross profit to be broken into four factors: volume, selling price, unit cost and sales mix. We fix the calculation order right away: first volume at the previous prices and costs, then mix, then price, then cost. The order determines how the contribution is split between factors, so it must be the same from quarter to quarter, and the model must show the code."
   ],
   [
    "Looking at the mix",
    "Suppose the analysis showed that a noticeable part of the decline came from mix: sales of the cheapest, lowest-margin group grew. We ask the model to show each group’s share of revenue and of gross profit for both quarters. Such a table is clear for a meeting: you can see that the company sells more but earns less from it, because it’s selling something different."
   ],
   [
    "Formulating hypotheses and questions",
    "Now we ask for explanations, but each with a question to a specific person. Why did sales of the cheap group grow: was there a promotion, did a large customer come in, or did a competitor leave the market? That’s a question for the sales director. Why did unit cost grow in the middle group: raw materials, exchange rate, a new batch? That’s a question for purchasing. The model proposes explanations; people confirm them."
   ],
   [
    "Preparing the conclusion for the director",
    "We assemble a short summary: the change in margin, each factor’s contribution from the table, confirmed causes and open questions. Before sending, we reconcile every number in the text with the calculation table. Separately we ask the model to suggest which decisions to discuss: repricing the cheap group or revisiting terms for the large customer. But the choice of decisions is left to the meeting."
   ]
  ]
 },
 "faq": [
  [
   "Can I upload a full-year P&L by month and all divisions at once?",
   "Yes, if a data analysis mode with code execution is enabled: then the table is processed by a program rather than read by the model’s eye. But it’s better to ask a narrow question: one period against another, one profit step, one division. A broad request to “analyze everything” produces a general text about everything at once. Start with the totals and large variances, then drill into details where the difference is material."
  ],
  [
   "What if there’s no plan to compare against?",
   "Compare with the previous period and with the same period last year: the latter is especially important for a seasonal business. You can also compare with the average of several previous months to smooth out random spikes. A good side benefit of the analysis is that it makes drafting a first plan easier: you already see which lines are stable and which fluctuate and need special attention."
  ],
  [
   "The model writes the same boilerplate phrases every week. What should I do?",
   "A repeating structure is good; repeating empty phrases is not. Add a ban on generic words like “the trend remains stable” without a number to the prompt, and require every sentence to contain a specific number or a specific change. If nothing changed, let the model say so: “no material variances.” A short honest report is better than a long one written for the sake of length."
  ],
  [
   "Can the report be sent to a messenger instead of email?",
   "Yes, and for short summaries it’s often more convenient. n8n has nodes for popular messengers. But the format will need adapting: the first screen is the conclusion and two or three key metrics, and the rest is a link to the full report in a spreadsheet or document. Consider access too: many people see a work chat, so sensitive figures are better sent in direct messages or only as a link with restricted access."
  ]
 ]
}, "en");
