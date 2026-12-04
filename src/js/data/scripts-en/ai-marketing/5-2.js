/* English lesson script and theory: ai-marketing-5-2 (translation of data/scripts/ai-marketing/5-2.js; q — check questions). */
Content.script("ai-marketing-5-2", {
 "lead": "The positioning, USP and tone we assembled in the positioning module are still hypotheses. Only the behavior of real people can confirm them. AI won’t tell you which variant will win, but it’s excellent at helping formulate a hypothesis, prepare honest test variants, plan the test and analyze the results without self-deception.",
 "hook": "The team argues about which headline to put on the landing page: about saving time or about peace of mind. Someone suggests asking ChatGPT “which will work better.” The model confidently picks one and even explains why. It sounds convincing, but it’s an opinion, not data. A month later no one remembers why that one was chosen or whether it worked.",
 "learn": [
  "Formulate a marketing hypothesis with a reason, a change and a success metric",
  "Prepare A/B test variants that differ in exactly one element",
  "Analyze test results with AI and keep a hypothesis log"
 ],
 "s": [
  [
   "A hypothesis isn’t an idea",
   "An idea sounds like “let’s try a peace-of-mind headline.” A hypothesis answers four questions: what we change, whom it affects, what result we expect and why. A handy template: “If we make such-and-such change for such-and-such segment, then such-and-such metric will grow, because of such-and-such insight.” The reason is mandatory: it’s what ties the test to research and explains what we learned, even if the hypothesis isn’t confirmed."
  ],
  [
   "The model turns ideas into hypotheses",
   "Give the model the team’s list of ideas together with the insights and message hierarchy and ask: “Rephrase each idea using the hypothesis template. If the reason can’t be tied to any insight, flag it.” Some ideas will drop out immediately: it will turn out there’s nothing behind them but taste. The rest will become testable, with a clear metric."
  ],
  [
   "Prioritizing with ICE",
   "There are always more hypotheses than resources to test them. ICE scoring is often used for selection: impact, confidence and ease, each on a scale of one to ten. The model can suggest draft scores with explanations, but the team assigns the final ones: only you know what a change costs and how strong the data is. The value of the score isn’t precision but that the argument turns into a discussion of concrete points."
  ],
  [
   "One test, one change",
   "In an A/B test, the audience is randomly split between control variant A and new variant B. If variant B changed the headline, the image and the button, then even with a clear difference you won’t know what worked. Ask the model to prepare variants with a strict constraint: “Change only the headline. The subheadline, structure and call to action stay as in the control.” Then give it both variants and ask it to list all the differences: a quick check that nothing extra slipped in."
  ],
  [
   "The test plan before launch",
   "Before launch, write down: the primary metric, the segment and channel, the duration and stopping condition, and what you’ll do for each outcome. The required traffic volume depends on the current conversion rate and the difference you want to detect; it’s calculated with a sample size calculator, not by eye. The model will help draw up such a plan and ask the uncomfortable questions you missed."
  ],
  [
   "Don’t peek and don’t stop early",
   "One of the most common mistakes is stopping a test as soon as one variant pulls ahead. At the start of a test, the difference between variants fluctuates a lot due to chance, and an early leader often turns out to be a fluke. Stick to the duration and volume in the plan. Check statistical significance with a calculator or code, not from a chart. If you ask the model to calculate, have it do so in code with the raw data, and you check the input."
  ],
  [
   "Analyzing results",
   "Give the model the raw numbers, the test plan and the hypothesis and ask it to analyze: was the hypothesis confirmed, how confidently, what alternative explanations are there. For example, a coincidence with holidays, an ad account glitch or a different traffic mix. A good prompt adds: “Don’t draw a stronger conclusion than the data allows.” This protects against the desire to see success where there is none."
  ]
 ],
 "sx": [
  [
   "The hypothesis log",
   "Every test, even a failed one, is knowledge about the audience. Keep a log: hypothesis, reason, variants, metric, outcome, conclusion and next step. Once a quarter, load it into the model and ask what patterns are visible: which types of promises work for which segments. Over time, the log becomes marketing’s most valuable document."
  ],
  [
   "Pre-screening with AI",
   "The model doesn’t replace a test, but it helps weed out weak variants before one. Ask it, in the role of a customer from the persona, to read the variants and say what’s unclear or raises distrust. Clearly confusing wording is better fixed before launch. You can’t choose a winner from such a survey: it’s a check for clarity, not behavior."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A hypothesis and test plan template",
   "text": "Hypothesis: if on the landing page’s first screen we replace the headline\nabout saving time with a headline about peace of mind when filing reports\nfor the segment “filing on my own for the first time,” sign-up conversion will grow,\nbecause in reviews the main barrier is the fear of making a mistake.\n\nPrimary metric: sign-up conversion.\nWe change: only the headline. Everything else as in the control.\nDuration and volume: per the sample size calculator, no early stopping.\nIf confirmed: carry the promise over to ads.\nIf not: explore the barrier in interviews."
  },
  {
   "kind": "flow",
   "title": "The hypothesis testing cycle",
   "steps": [
    "Team idea → hypothesis with a reason and a metric",
    "Prioritization with ICE",
    "Variants with one change",
    "Test plan and launch without peeking",
    "Analysis, conclusion and a log entry"
   ]
  },
  {
   "kind": "split",
   "title": "Ask the model or test",
   "bad": "Which of the two headlines will work better on our landing page?",
   "good": "Here are the hypothesis, the test plan and the final data for the two variants.\nCalculate the significance of the conversion difference in code.\nName alternative explanations for the result.\nDon’t draw a stronger conclusion than the data allows.",
   "note": "The model doesn’t predict people’s behavior, but it helps read data about it honestly."
  }
 ],
 "cs": {
  "title": "Example: a headline test on an online bookkeeping landing page",
  "before": "The team changed the landing page by feel: a new headline, image and button at the same time. Results were judged from a chart of the first few days, and the reasons for changes weren’t recorded.",
  "after": "Ideas were rewritten as hypotheses with reasons from reviews, selected with ICE, a variant with one changed headline was prepared and the test plan was written down in advance. The analysis was done with the model on the raw data.",
  "result": "The team got a conclusion it could trust and a log entry with the reason. Even an unconfirmed hypothesis produced the next question for interviews."
 },
 "err": [
  "Asking the model which variant will win and passing its answer off as a test",
  "Changing several elements at once in the test variant",
  "Stopping a test as soon as one variant pulls ahead",
  "Not recording hypotheses and results — and repeating the same tests"
 ],
 "why": "The model relies on texts, not on your customers’ behavior, so it can’t predict a winner. But it’s good at structuring thinking: it makes you name a reason and a metric, keeps the discipline of one change, calculates in code and looks for alternative explanations. The decision stays with the data.",
 "q": [
  [
   "What makes a hypothesis different from an idea?",
   [
    "A hypothesis is always data-based; an idea isn’t",
    "It’s approved by management and included in the marketing team’s quarterly plan",
    "It states what changes, for whom, what result is expected and why",
    "It always comes true if an experienced marketer with data has formulated it"
   ],
   2,
   "The reason ties the test to research and explains what was learned even if it fails."
  ],
  [
   "Why change only one element in an A/B test?",
   [
    "To save time on preparing the variants for launch",
    "Platforms don’t allow changing more than one element",
    "A one-change test collects data faster",
    "Otherwise you won’t know what caused the difference"
   ],
   3,
   "If the headline, image and button all changed, a difference can’t be attributed to any of them."
  ],
  [
   "Why not stop a test as soon as one variant pulls ahead?",
   [
    "Early on, the difference fluctuates due to chance, and the leader may be a fluke",
    "It’s against platform rules: a test can’t be stopped before the paid period ends",
    "Stopping the test resets the campaign’s learning",
    "The leader will win anyway, so wait for the report"
   ],
   0,
   "Stick to the duration and volume from the plan and check significance with a calculator or code."
  ],
  [
   "Can the model predict which headline will win?",
   [
    "Yes, it knows marketing and has seen millions of ad headlines",
    "No — it relies on texts, not your customers’ behavior",
    "Yes, if you give it past test data",
    "Yes, if you ask it to explain its choice"
   ],
   1,
   "The model helps formulate and analyze tests, but the decision rests on data."
  ]
 ]
}, "en");
