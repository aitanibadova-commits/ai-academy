/* English lesson script and theory: ai-business-2-1 (translation of data/scripts/ai-business/2-1.js; q — check questions). */
Content.script("ai-business-2-1", {
 "lead": "Automation pays off not because “AI is faster” but because the full cost of a step after implementation is lower than before. In this lesson we’ll calculate that honestly: measure the baseline, account for time spent checking and maintaining the solution, build a cautious scenario and plan a pilot that will confirm or refute the calculation.",
 "hook": "A team presents an automation: the model writes a reply in seconds, while an employee used to spend ten minutes. A quarter later there are no visible savings. It turns out every draft still gets read and edited, the model misreads some requests, and the prompt and the n8n workflow are regularly fixed by one overloaded specialist.",
 "learn": [
  "Measure a process baseline: volume, time per operation, rework and waiting",
  "Calculate savings accounting for checking, errors and the cost of maintaining the solution",
  "Plan a pilot with a control group and a success criterion set in advance"
 ],
 "s": [
  [
   "Measure “before” first",
   "Without a baseline, any result will be disputable. Before a pilot, collect four numbers for the chosen step: how many times a month it’s performed, how long one operation takes, how often it’s redone and how long the result waits. Time is easiest to measure by sampling: ask the people doing the work to log the start and end of twenty to thirty operations for a week. An “eyeball” estimate almost always differs from a measurement."
  ],
  [
   "The savings formula",
   "The basic calculation is simple. From the operation time before implementation, subtract the time after: the model’s work plus human checking and edits. Multiply the difference by the number of operations and the employee’s hourly cost. The main trap is forgetting about checking. If the model produces a draft instantly but an employee spends five minutes reading and editing it, savings are counted from those five minutes, not from zero."
  ],
  [
   "The cost of errors and rework",
   "Some of the model’s results will be wrong. Estimate on a test sample what share that is and what one error costs — caught and missed. A caught error costs a minute to fix. A missed one, such as a misread quantity in an order, can turn into a repeat shipment or a conversation with an unhappy customer. These losses are subtracted from the savings, not hushed up."
  ],
  [
   "The full cost of the solution",
   "Costs include more than paying for a service or API. There’s one-off work: describing the process, writing and debugging the prompt, building the n8n workflow, preparing test examples. There’s ongoing work: monitoring quality, updating the prompt when rules change, investigating failures, training new employees. Write down who will own the solution and how many hours a month it will take them."
  ],
  [
   "Effects not measured in hours",
   "Not every benefit is measured in time saved. A request handled in minutes instead of a day means the customer gets an answer faster. Summaries of all calls sitting in the CRM mean a manager sees the picture without asking around. Record such effects separately and state which metric will show them: time to first response, share of filled fields, number of repeat requests. Don’t artificially convert them into money if you can’t justify it."
  ],
  [
   "Three scenarios instead of one",
   "A single savings figure creates false confidence. Calculate three scenarios — cautious, base and optimistic — by varying the key assumptions: error rate, checking time, volume of operations. Make the decision on the cautious scenario. If the project pays off even there, it’s a good candidate. If only in the optimistic one, pilot first, scale later."
  ],
  [
   "A pilot that proves something",
   "A pilot is an experiment, not a demo. Fix the metric, the success threshold and the timeframe in advance: for example, four weeks, request processing time and the share of corrected fields. If possible, compare two groups: part of the flow goes through AI and part the old way, under the same conditions. Record every human edit: it’s both data for the calculation and material for improving the prompt."
  ]
 ],
 "sx": [
  [
   "The model as a calculation helper",
   "Claude or ChatGPT can help put the calculation together, but shouldn’t invent the inputs. Give the model your measurements and ask it to build a table of three scenarios with explicit formulas you can move into a spreadsheet. Then ask it to find the assumptions the result is most sensitive to. Always recalculate the numbers themselves in the spreadsheet: the model can make arithmetic mistakes."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "How not to and how to calculate savings",
   "bad": "An employee spent 10 minutes, the model takes 10 seconds. So we save almost 10 minutes on every operation.",
   "good": "Before: 10 minutes per operation — measured.\nAfter: time to check and edit the draft — measure in the pilot.\nMinus the error rate and its cost.\nMinus the owner’s maintenance hours.\nDecide on the cautious scenario.",
   "note": "Savings are counted from checking time, not from the model’s speed."
  },
  {
   "kind": "code",
   "title": "The savings formula for one step",
   "text": "Monthly savings =\n  (T_before − T_model − T_check) × N × C_hour\n  − losses from missed errors\n  − maintenance hours × C_hour\n  − service fees\n\nT — time per operation, N — operations per month,\nC_hour — employee hourly cost.\nPayback, months = one-off costs / monthly savings"
  },
  {
   "kind": "table",
   "title": "Three calculation scenarios",
   "head": [
    "Assumption",
    "Cautious",
    "Base",
    "Optimistic"
   ],
   "rows": [
    [
     "Checking time",
     "As measured in the pilot",
     "Slightly lower once used to it",
     "Minimal"
    ],
    [
     "Error rate",
     "Upper bound of the test",
     "Test average",
     "Lower bound of the test"
    ],
    [
     "Volume of operations",
     "Current",
     "Current",
     "Including growth"
    ],
    [
     "Solution maintenance",
     "More hours",
     "As planned",
     "Fewer hours"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: the calculation for call summaries",
  "before": "The sales department justified automating summaries like this: a manager takes a long time to write a summary, the model does it instantly. There were no measurements, and time for checking and maintenance wasn’t counted.",
  "after": "For a week they measured the time of manual summaries, then in the pilot the time to check drafts. They calculated three scenarios, included the hours of the n8n workflow owner, and listed the “all calls described in the CRM” effect separately.",
  "result": "The decision was made on the cautious scenario, and it held up in the pilot. The manager saw which assumptions the result depended on and made checking time the main metric."
 },
 "err": [
  "Counting savings from the model’s speed and forgetting time for checking and edits",
  "Not measuring the baseline — later it’s impossible to prove things got better",
  "Ignoring maintenance: prompt updates, failure investigation, the solution owner’s hours",
  "Deciding on the optimistic scenario and a single bottom-line figure"
 ],
 "why": "The payback of automation is determined not by the model’s capabilities but by how much human time remains in the process after it. Measuring “before,” accounting for checking and errors, and using a cautious scenario turn an optimistic hypothesis into a testable claim. A pilot with a threshold set in advance protects against the temptation to fit conclusions to expectations.",
 "q": [
  [
   "What is the main trap when calculating automation savings?",
   [
    "Counting from the model’s speed and forgetting human checking and edit time",
    "Forgetting the monthly service fee and the cost of tokens under heavy load on the system",
    "Using a spreadsheet",
    "Measuring the baseline too carefully and over too long a period, which delays the pilot"
   ],
   0,
   "If an employee checks a draft for five minutes, savings are counted from those five minutes, not from zero."
  ],
  [
   "Which scenario should the decision be based on?",
   [
    "The optimistic one",
    "The cautious one",
    "The average of all three",
    "Whichever the manager likes"
   ],
   1,
   "If a project pays off even in the cautious scenario, it’s a good candidate; otherwise pilot first."
  ],
  [
   "Why measure the baseline before the pilot?",
   [
    "It’s a legal requirement",
    "To give the model example data so it can be trained on it",
    "Without it, it’s impossible to prove that things got better",
    "To reduce API costs"
   ],
   2,
   "An eyeball estimate almost always differs from a measurement, and any result becomes disputable."
  ],
  [
   "What makes a pilot an experiment rather than a demo?",
   [
    "A beautiful presentation of results for management with quotes from the happiest participants",
    "Using the newest model",
    "Running it on the most successful and illustrative examples, picked by the project team in advance",
    "A metric, success threshold and timeframe set in advance, ideally with a control group"
   ],
   3,
   "A threshold fixed in advance protects against fitting conclusions to expectations."
  ]
 ]
}, "en");
