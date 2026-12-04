/* English lesson script and theory: prompt-engineering-3-1 (translation of data/scripts/prompt-engineering/3-1.js; q — check questions). */
Content.script("prompt-engineering-3-1", {
 "lead": "When a task needs several logical steps — calculating, comparing, applying rules, weighing options — an answer given “straight away” often turns out wrong. Step-by-step reasoning, or chain of thought, is the technique where the model first works through the task step by step and only then gives a conclusion. In this lesson we look at how to ask for such reasoning, when it helps and how to use it for checking.",
 "hook": "You ask a model to pick the best of three commercial offers, taking into account price, delivery times and penalties. It confidently names the second one. You recalculate by hand and see that the model ignored the late-delivery penalty. The answer sounded convincing, but there was no way to check the reasoning — it simply wasn’t in the answer.",
 "learn": [
  "Identify tasks where step-by-step reasoning improves the answer and tasks where it is unnecessary",
  "Set the structure of reasoning: steps, criteria, a separate final conclusion",
  "Use the visible chain of reasoning to find and fix the model’s mistakes"
 ],
 "s": [
  [
   "Why the instant answer goes wrong",
   "A model produces text sequentially, word by word. If the conclusion is in the first line, it is formed before the model has calculated or compared anything, and the rest of the text merely justifies a choice already made. When the steps come first, the conclusion rests on them: the intermediate results are already written down and available to the model at the moment of answering."
  ],
  [
   "A simple request to think step by step",
   "The minimal version of the technique is the phrase “First reason step by step, then give the answer.” It already changes the order: reasoning before the conclusion. But such a request leaves the model to decide which steps to take. For work tasks that isn’t enough: the model may skip exactly the step where people and models usually go wrong — accounting for penalties or exceptions, for example."
  ],
  [
   "Set the steps yourself",
   "Reasoning with steps you set works better: “1. List the price, delivery time and penalty terms for each offer. 2. Calculate the total cost including the risk of late delivery. 3. Compare against the criteria. 4. Draw a conclusion.” You effectively hand the model your method of work. This is especially useful when your field has an accepted order of analysis."
  ],
  [
   "Reasoning separate from the answer",
   "If you need the reasoning for checking but the reader needs only the result, separate them. Ask: “first write the reasoning in an Analysis block, then in a Summary block give only the recommendation in two sentences.” You keep the benefit of step-by-step thinking and can easily take the final part. Tags from the second module make such blocks even more reliable."
  ],
  [
   "When it isn’t needed",
   "For simple tasks — rewriting a paragraph, coming up with a headline, translating an email — step-by-step reasoning only lengthens the answer and the wait. It pays off where there are calculations, logic, several conditions, comparison of options or application of rules to a specific case. A simple test: if you would solve the task on scrap paper yourself, the model needs scrap paper too."
  ],
  [
   "Models with a reasoning mode",
   "Claude, ChatGPT and Gemini have models or modes that reason before answering on their own, without being asked. With them, “think step by step” adds little. But the rest still matters: list the criteria, name the steps that mustn’t be skipped, and ask for key intermediate results to be shown in the answer so you can check them."
  ],
  [
   "Reasoning as a checking tool",
   "A visible line of thought is your way to find an error. Read not only the conclusion but the steps: at which one did a wrong number appear or a condition get missed? Then fix it precisely: “At step 2 you didn’t account for the 0.1 percent daily penalty. Recalculate from that step.” This is faster and more reliable than asking to redo everything."
  ],
  [
   "A self-check after the answer",
   "It helps to add a separate check step at the end: “Check the calculations and make sure the conclusion follows from the table. If you find an error, fix it and note what changed.” Models often notice their own slips when they look at a finished solution as if it were someone else’s. But plausible reasoning isn’t the same as correct reasoning, so check the key numbers yourself anyway."
  ]
 ],
 "sx": [
  [
   "Reasoning doesn’t always reflect the process",
   "Written steps are useful, but don’t treat them as an exact record of how the model actually arrived at its answer. Sometimes the reasoning text looks smooth while the conclusion doesn’t depend on it or contains an error. So use the reasoning as a draft for checking facts and calculations, not as proof of correctness."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "An instant answer vs. reasoning with set steps",
   "bad": "Which of the three supplier offers is better? Answer in one word.",
   "good": "Compare three supplier offers.\n1. List the price, delivery time and penalty for each.\n2. Calculate the total cost including the penalty.\n3. Compare on price and reliability of delivery.\nAnalysis block — steps 1–3.\nSummary block — a two-sentence recommendation.",
   "note": "The second version is longer, but every number in it can be checked."
  },
  {
   "kind": "table",
   "title": "When to ask for step-by-step reasoning",
   "head": [
    "Task",
    "Reasoning"
   ],
   "rows": [
    [
     "Calculation, budget, price comparison",
     "Needed: intermediate figures"
    ],
    [
     "Applying rules to a case",
     "Needed: which rule and why"
    ],
    [
     "Choosing among several options",
     "Needed: criteria and a rating of each"
    ],
    [
     "Translation, summary, headline",
     "Unneeded: only lengthens the answer"
    ],
    [
     "A short text following a sample",
     "Unneeded: examples and format matter more"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "Working with the model’s reasoning",
   "steps": [
    "Set the steps and criteria of analysis",
    "Separate analysis from the final conclusion",
    "Check the steps, not just the conclusion",
    "Fix from a specific step",
    "Ask for a final self-check"
   ]
  }
 ],
 "cs": {
  "title": "Example: checking a return request against the rules",
  "before": "The prompt “Can this return be approved under our rules?” gave a confident yes or no with no explanation, and disputed decisions had to be rechecked from scratch.",
  "after": "The model was asked to go step by step: note the purchase date and the item’s condition, find the relevant rule, check exceptions, then give a verdict in a separate block citing the rule.",
  "result": "Errors became visible immediately: the steps show which rule was applied and where the model misread a date. Fixes came down to clarifying one step."
 },
 "err": [
  "Asking for the conclusion in the first line and the justification after — the conclusion is already a guess",
  "Demanding reasoning for simple tasks where it only lengthens the answer",
  "Stopping at “think step by step” without naming critical steps and criteria",
  "Trusting smooth reasoning without checking key numbers and facts"
 ],
 "why": "A model chooses each next word taking into account everything already written. When intermediate calculations and comparisons are written in the text, the final conclusion rests on them rather than on a first impression. Steps you set add a method, and visible steps make errors findable.",
 "q": [
  [
   "Why does a conclusion given in the first line often go wrong on multi-step tasks?",
   [
    "It is formed before anything has been calculated or compared",
    "Models write first lines carelessly and work more carefully towards the end of an answer",
    "The first line is limited in tokens",
    "At the start of the answer the model sees the data less well"
   ],
   0,
   "When steps come first, the conclusion rests on intermediate results already written down."
  ],
  [
   "Which task gains least from step-by-step reasoning?",
   [
    "Comparing three offers with penalties",
    "Translating a short email",
    "Applying return rules to a case",
    "Calculating a budget across several items"
   ],
   1,
   "For simple tasks reasoning only lengthens the answer; it pays off for calculations, rules and comparisons."
  ],
  [
   "What makes reasoning more useful than a bare “think step by step”?",
   [
    "Asking for a longer answer that spells out every reasoning step in great detail",
    "Asking the model to think harder and check itself after every sentence of the answer",
    "Naming the steps and criteria yourself, including the ones that mustn’t be skipped",
    "Add “this is very important” at the end"
   ],
   2,
   "Steps you set hand the model your method and protect against skipping critical checks."
  ],
  [
   "You found an error at step 2 of the model’s reasoning. What is the most efficient fix?",
   [
    "Ask it to redo everything from scratch, starting at step one",
    "Start a new chat with the same prompt and compare the two resulting answers with each other",
    "Fix the conclusion by hand and move on",
    "Point to the step and ask it to recalculate from there"
   ],
   3,
   "A precise correction from a specific step is faster and more reliable than starting over."
  ]
 ]
}, "en");
