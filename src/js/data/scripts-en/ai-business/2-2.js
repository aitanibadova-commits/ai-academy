/* English lesson script and theory: ai-business-2-2 (translation of data/scripts/ai-business/2-2.js; q — check questions). */
Content.script("ai-business-2-2", {
 "lead": "Between the idea “let’s implement AI” and a working solution there’s a mandatory step — a pilot: a test on real tasks, limited in time and scale. A good pilot ends not with the impression “seems to work” but with a decision: scale, refine or stop. This lesson covers how to plan a pilot, measure the result and make a decision based on facts.",
 "hook": "A company has been “piloting” an AI assistant for lawyers for three months. Everyone says it’s useful, but no one can say how useful. Metrics weren’t recorded before the start, participants kept changing, and there’s nothing to compare against. Management asks whether to buy licenses for the whole department, and there’s nothing to answer but general impressions.",
 "learn": [
  "Plan a pilot: task, participants, timeframe, metrics and decision criteria",
  "Measure the result honestly — with a baseline before the start and a comparison",
  "Make a decision at the end: scale, refine or stop"
 ],
 "s": [
  [
   "A pilot is an experiment",
   "A pilot answers a specific question: does this solution deliver the expected effect in our conditions? So it has everything an experiment needs: a hypothesis, metrics, a timeframe, participants and the conditions under which the hypothesis is confirmed. Without these, a pilot turns into an open-ended “let’s try,” which can be neither finished nor evaluated. Write the plan on one page before the start."
  ],
  [
   "A narrow task",
   "Choose one narrow task for the pilot, not “AI for the whole department.” For example, drafting replies to standard customer questions about delivery, not all of support. A narrow task gives clear metrics, quick results and clear conclusions. If the pilot succeeds, you’ll add the next task later. If not, you’ll understand why instead of drowning in mixed results."
  ],
  [
   "The baseline",
   "The main mistake of pilots is not measuring how things were before. Before turning on AI, record current indicators: how much time the task takes, how many errors there are, what customer satisfaction is, how many requests are handled per day. Without a baseline, any final numbers hang in the air. If there’s no data, spend a week collecting it — it will pay off."
  ],
  [
   "Result and risk metrics",
   "You need two types of metrics. Result metrics: time saved, increased speed, the share of drafts accepted without edits. Risk metrics: the number of errors, complaints, cases where someone had to step in. It’s important to look at both at once: a one-third speedup is worth nothing if errors double. Choose two or three metrics of each type, no more, or the conclusions will drown in numbers."
  ],
  [
   "Decision criteria in advance",
   "Agree before the pilot starts on what results mean you scale the solution, refine it or stop it. For example: we scale if response time dropped noticeably and the error rate didn’t rise; we stop if there are more errors than before. Criteria written in advance protect against interpreting the results after the pilot however you’d like."
  ],
  [
   "Participants and comparison",
   "Choose a group of participants that resembles future users: not only enthusiasts but ordinary employees too. If possible, compare with a control group working the old way during the same period. This removes the influence of season, workload and other external factors. If there’s no control group, compare with the baseline, but keep in mind that the period may be atypical."
  ],
  [
   "Timeframe and feedback",
   "A pilot usually needs several weeks: in the first days people get used to the tool, and results are atypical. Set a fixed timeframe and a midpoint checkpoint to fix obvious problems. Collect not only numbers but also participant feedback: what gets in the way, where AI makes mistakes, what’s missing. This feedback often explains the numbers and suggests what to refine."
  ],
  [
   "The decision and the next step",
   "At the end of the pilot, compare the results with the criteria and make one of three decisions. Scale: a rollout plan for everyone, training, rules, monitoring. Refine: what exactly to change and a short repeat pilot. Stop: what you learned and why the solution doesn’t fit. Stopping is also a good result if it saved money on a rollout that wouldn’t have paid off."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A one-page pilot plan",
   "text": "Task: draft replies to delivery questions.\nHypothesis: response time will drop, errors no higher.\nParticipants: 6 operators, control — 6 operators.\nTimeframe: 4 weeks, checkpoint — week 2.\nBaseline: response time and error rate over a month.\nMetrics: response time, share of drafts without edits,\n  complaints, errors in replies.\nScale if: time noticeably lower, errors no higher.\nStop if: more errors than in the control group."
  },
  {
   "kind": "flow",
   "title": "The pilot life cycle",
   "steps": [
    "Plan: task, metrics, criteria",
    "Baseline before the start",
    "Pilot with a control group",
    "Checkpoint and fixes",
    "Decision by the criteria"
   ]
  },
  {
   "kind": "table",
   "title": "Three pilot outcomes",
   "head": [
    "Decision",
    "When",
    "What next"
   ],
   "rows": [
    [
     "Scale",
     "Success criteria met",
     "Rollout plan, training, monitoring"
    ],
    [
     "Refine",
     "There’s an effect, but problems get in the way",
     "Changes and a short repeat"
    ],
    [
     "Stop",
     "No effect or risks are higher",
     "Record the lessons, free up resources"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: an AI assistant for a legal department",
  "before": "Three months of piloting without a plan: participants change, there’s no baseline, and the outcome is a general impression of “useful” that can’t justify buying licenses.",
  "after": "A repeat pilot on one task — initial review of standard contracts — with a baseline, a control group, metrics for time and missed risks, and criteria written in advance.",
  "result": "A month later the decision was made on the numbers: the assistant is scaled to standard contracts, while non-standard ones keep manual review."
 },
 "err": [
  "Starting a pilot without a baseline and then having nothing to compare the result with",
  "Taking a broad task for the pilot instead of one narrow, measurable one",
  "Looking only at effect metrics without measuring errors and risks",
  "Defining success criteria after the pilot, fitting them to the result"
 ],
 "why": "Pilot participants’ impressions are distorted by novelty, expectations and individual vivid cases. A baseline, a control group and criteria written in advance turn impressions into comparable facts. And the mandatory choice among three outcomes keeps a pilot from dragging on forever and forces a decision.",
 "q": [
  [
   "What is the main mistake of most pilots?",
   [
    "Too few participants for the result to be statistically significant at all",
    "Not measuring how things were before, so there’s nothing to compare with",
    "Choosing a model that’s too new to have a track record",
    "Too short a timeframe for the pilot"
   ],
   1,
   "Without a baseline, any final numbers hang in the air and turn into impressions."
  ],
  [
   "Why are risk metrics needed alongside result metrics?",
   [
    "To make the report more detailed and convincing for management",
    "Management requires it; without risk metrics the pilot won’t be approved",
    "Speeding up is worthless if the number of errors grows",
    "To stop the pilot in time if it drags on"
   ],
   2,
   "A one-third speedup is worth nothing if errors double, so look at both types at once."
  ],
  [
   "When should success criteria be defined?",
   [
    "After the pilot, looking at the results",
    "At the midpoint checkpoint",
    "Once the first results are clear",
    "Before the pilot starts"
   ],
   3,
   "Criteria written in advance protect against interpreting results however you’d like."
  ],
  [
   "What does a control group give you?",
   [
    "It removes the influence of season, workload and other external factors",
    "Faster results than a regular pilot, because two groups are compared at once",
    "Lets you skip measuring the baseline",
    "More enthusiastic participants who are keener to try new things and give more feedback"
   ],
   0,
   "A group working the old way in the same period shows what would have happened without AI."
  ]
 ]
}, "en");
