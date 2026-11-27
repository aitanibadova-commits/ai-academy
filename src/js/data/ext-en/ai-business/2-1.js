/* English lesson continuation (+5 min): ai-business-2-1 (translation of data/ext/ai-business/2-1.js). */
Content.ext("ai-business-2-1", {
 "s": [
  [
   "What an hour really costs",
   "The savings formula includes an employee’s hourly cost, and it’s often taken as salary divided by working hours. That understates the calculation. The employer also pays payroll contributions and covers the workplace, vacation and training. Don’t invent a multiplier yourself: ask the finance department for the company’s accepted fully loaded hourly cost for that role. Then the calculation speaks the same language as the budget, and you won’t have to defend it against the question “where did this number come from.”"
  ],
  [
   "Freed-up time isn’t money yet",
   "Saved hours turn into money only if you’ve decided where they’ll go. There are three options. The team handles a larger flow without hiring new people. Employees take on tasks they used to postpone, such as calls to key customers. Or the company actually cuts costs. If none of these is planned, the time will dissolve into the work, and in six months no one will see an effect. So state plainly in the calculation which option you’re choosing."
  ],
  [
   "The point where the project stops paying off",
   "Besides three scenarios, it’s useful to find thresholds. At what checking time do savings drop to zero? At what error rate do losses eat up the gain? These values are easy to get in a spreadsheet by adjusting one assumption while keeping the others fixed. Thresholds give the pilot a clear target: if checking takes comfortably less than the threshold, the project is viable. And if the pilot comes right up against the threshold, that’s a signal to improve the prompt or reconsider the step itself."
  ],
  [
   "The first weeks of a pilot are misleading",
   "At the start of a pilot, employees check the model’s results more slowly than they will later: they don’t yet know where the model usually errs and reread everything. At the same time, the novelty effect kicks in: a new process is watched more closely than a familiar one. So don’t draw conclusions from the first week. Measure checking time week by week and look at the trend. Base the calculation on the period when the indicators stopped changing noticeably, not on the luckiest or the very first one."
  ],
  [
   "The cost of model calls",
   "API fees depend on the volume of text in and out. A long email with attachments and a detailed prompt costs more than a short request. Don’t estimate this by eye: take a dozen real inputs, run them and look at usage in the provider’s console. Multiply average usage by the number of operations per month and add a buffer for retries and failures. For most text operations this is noticeably less than the cost of human time, but for very long documents the calculation is worth doing honestly."
  ],
  [
   "A one-page calculation",
   "A manager needs not a file with formulas but a short document for the decision. A convenient structure: which step and what problem, what the baseline measurement showed, three scenarios with totals, key assumptions and thresholds, a pilot plan with a metric and timeframe, and the condition under which we stop the project. The last point is especially important: a stop criterion written in advance shows you’re testing a hypothesis, not selling it. You can ask the model for a draft of such a page from your spreadsheet and check the numbers by hand."
  ]
 ],
 "walk": {
  "title": "Walkthrough: is it worth automating email sorting",
  "task": "Customer requests arrive in a service company’s shared inbox, and an administrator manually sorts them by department: sales, support, accounting, complaints. The team wants to hand the sorting to a model via n8n. You need to estimate payback and plan a pilot before development.",
  "steps": [
   [
    "Measuring the baseline",
    "For a week the administrator logs in a simple table the time spent sorting each email and the cases when an email went to the wrong department and came back. Separately we count how many emails arrive per month from a mail export. That gives three reference numbers: volume, time per operation and the share of redirects, which already create waiting for the customer."
   ],
   [
    "Estimating time after",
    "We run fifty past emails through the model with a classification prompt and see how long the administrator takes to check each label. It turns out that on obvious emails they simply agree, but on ambiguous ones they spend almost as long as before. So checking time depends on the share of ambiguous emails, and that’s the calculation’s main assumption."
   ],
   [
    "Accounting for errors and maintenance",
    "A sorting error is cheap if it’s caught at checking, and more expensive if a complaint sits in sales for a week. So for complaints we add a separate rule: at the slightest doubt, route to a person. In costs we record the one-off setup of the n8n workflow, the owner’s monthly hours for investigating failures and model call fees measured on test emails."
   ],
   [
    "Calculating scenarios and thresholds",
    "We build three scenarios by varying the share of ambiguous emails and their checking time. We find the threshold: at what checking time savings drop to zero. Separately we record an effect we don’t convert into money — an email goes straight to the right department, and the customer waits less. The cautious scenario shows small but positive savings, so a pilot is justified."
   ],
   [
    "Fixing the pilot rules",
    "We agree on a timeframe of a few weeks, on metrics — sorting time, share of redirects and share of corrected labels — and on a stop criterion: if the share of corrections doesn’t fall after improving the prompt, we go back to manual sorting. Every administrator correction goes into a log: it’s both data for the final calculation and examples for improving the prompt."
   ]
  ]
 },
 "faq": [
  [
   "What if management demands a single bottom-line figure?",
   "Give it, but with a condition. Name the cautious scenario’s result as the main figure and state in one sentence which assumption it depends on most, for example checking time. Add that the pilot will confirm or change this figure by a specific date. That way you answer the manager’s question without committing to a promise that rests on an untested hypothesis."
  ],
  [
   "How do I calculate if the main effect is speed, not hours?",
   "Then the metric is waiting time for the result, not labor. Measure how long it currently takes from a request arriving to a reply, or from an order to its entry in the system, and compare in the pilot. Look for the link to money through business consequences: fewer lost requests, fewer repeat contacts. If that link can’t be supported by data, keep the effect in the report as a separate line without a monetary estimate."
  ],
  [
   "How often should payback be recalculated after launch?",
   "It’s convenient to check against the calculation once a quarter and at any noticeable change: the flow grew or shrank, the process changed, the model was updated, the service’s pricing changed. This doesn’t require a new study: the data is already in the edit log and the call report. If actual savings are consistently below the cautious scenario, that’s a reason to find out where the calculation diverged from reality."
  ]
 ]
}, "en");
