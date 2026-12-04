/* English lesson script and theory: ai-marketing-5-1 (translation of data/scripts/ai-marketing/5-1.js; q — check questions). */
Content.script("ai-marketing-5-1", {
 "lead": "Ad accounts output dozens of columns of numbers, and the main difficulty isn’t calculating but understanding what matters. ChatGPT and Claude are good at helping read exports: finding anomalies, comparing segments, asking uncomfortable questions. But they don’t always calculate accurately and easily invent explanations. Let’s look at how to analyze metrics with AI without falling into the trap of confident but false conclusions.",
 "hook": "You upload a month’s campaign export to the chat and ask: “What’s wrong?” The model confidently replies that CTR fell because of creative fatigue and advises replacing the creatives. Sounds logical. Later it turns out the model mixed up two columns, and the drop happened on a single day — when the landing page link broke.",
 "learn": [
  "Prepare the export and context so the model analyzes data rather than guesses",
  "Break down the funnel by metric and find the stage dragging results down",
  "Check calculations and separate facts in the data from the model’s hypotheses"
 ],
 "s": [
  [
   "Metrics along the funnel",
   "Before calling on AI, agree on a language. Metrics are conveniently laid out along the funnel. Impressions and reach — how many people saw the ad. CTR, the share of clicks from impressions — how well the creative grabs attention. CPC — the cost per click. Site conversion — the share of clickers who took the target action. CPA — the cost of that action. ROMI or ROAS — the return on investment. Each metric answers its own question, and a problem is looked for at the stage where it arose."
  ],
  [
   "Preparing the data",
   "The model sees only what you’ve given it. Export the data as a table with clear column names, for one period and in one currency. Add a glossary: what each column means and how conversion is calculated. Remove customers’ personal data — it isn’t needed for campaign analysis, and uploading it to external services is risky. And be sure to describe the context: what changed during the period — creatives, bids, the landing page, the season."
  ],
  [
   "Let code calculate, not the model",
   "Language models can make arithmetic mistakes, especially on large tables. If your service has a data analysis mode where the model writes and runs code, use it: the calculation becomes reproducible. If there’s no such mode, ask it to show formulas and intermediate results, and double-check key numbers in your own spreadsheet. The rule is simple: every number in a conclusion must be traceable to the source data."
  ],
  [
   "Finding the bottleneck",
   "A good first request isn’t “what’s wrong” but a step-by-step funnel breakdown. “Compare the two weeks at each stage: impressions, CTR, CPC, site conversion, CPA. State which stage’s change had the greatest impact on the final cost per lead.” If CTR is stable but site conversion fell, the problem is more likely on the page or in the offer, not in the creatives. That way AI helps locate the problem instead of guessing about it."
  ],
  [
   "Segments and anomalies",
   "Averages hide the main thing. Ask the model to slice the data by segment: platforms, devices, creatives, audiences, days of the week. Often an overall decline is created by one segment — for example, mobile traffic after a landing page update. Separately ask it to find anomalies: days with a sharp spike or drop. Each anomaly is a reason to find out what happened then, before drawing conclusions about a trend."
  ],
  [
   "Facts separate from hypotheses",
   "The model readily explains any fluctuation, and the explanations sound convincing. Require the answer to be split into two blocks: what’s visible in the data, with numbers, and what hypotheses there are, with how to check each one. “The creatives are fatigued” is a hypothesis. The check: is frequency per person rising, and is CTR falling specifically for the old creatives? And remember: if two metrics change together, it doesn’t mean one caused the other."
  ],
  [
   "Careful with small numbers",
   "When there are few conversions, chance easily looks like a trend. The difference between five and eight leads a week may well be noise. Ask the model to flag conclusions based on a small number of events, and don’t make drastic decisions based on them. Comparing variants in tests requires a statistical significance check — we’ll cover it in the next lesson, on A/B tests."
  ],
  [
   "Alternative explanations",
   "The last step of the analysis is to check whether the same change is explained by something else. Ask the model to go through a list: seasonality and holidays, changes in conversion tracking, technical failures on the site, competitor activity, other channels working on the same audience. For each factor — are there signs in the data, and what to look at to rule it out. Often the main cause turns out to be exactly the forgotten factor."
  ]
 ],
 "sx": [
  [
   "Attribution and conversion windows",
   "Different systems count conversions differently: the ad account, web analytics and the CRM often give mismatched numbers. The reasons are different attribution models, conversion windows, blockers and data loss between systems. Before comparing channels, fix which source and attribution model you’re counting by, and tell the model in the prompt. Otherwise you’ll be comparing incomparable numbers."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Funnel metrics and the questions they answer",
   "head": [
    "Metric",
    "What question it answers"
   ],
   "rows": [
    [
     "Impressions, reach",
     "How many people saw the ad"
    ],
    [
     "CTR",
     "How well the creative grabs attention"
    ],
    [
     "CPC",
     "How much it costs to bring a person to the site"
    ],
    [
     "Site conversion",
     "Do the page and offer persuade"
    ],
    [
     "CPA, ROMI",
     "How much a result costs and whether it pays off"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "A question that invites speculation and a question for analysis",
   "bad": "Here’s the export. Why did the campaign get worse?",
   "good": "Compare the weeks by funnel stage and find the stage with the biggest impact on CPA.\nSlice by device and creative.\nSeparate facts in the data from hypotheses.\nFor each hypothesis, suggest a way to check it.",
   "note": "The first question asks for an explanation, the second for analysis. The model will always come up with an explanation."
  },
  {
   "kind": "code",
   "title": "A prompt for analyzing an export",
   "text": "Role: performance marketing analyst.\nData: the table below, two weeks, column glossary attached.\nContext: in the second week we updated the landing page and added two creatives.\nTask: compare the weeks by funnel stage and find the stage\nthat changed CPA the most. Slice by device and creative.\nRun calculations in code, show the formulas.\nFormat: 1) facts with numbers; 2) hypotheses and how to check each;\n3) flag conclusions based on few conversions separately."
  }
 ],
 "cs": {
  "title": "Example: cost per lead rising after a site update",
  "before": "A marketer asked the model why leads had become more expensive and got advice to refresh the creatives: the model blamed everything on creative fatigue.",
  "after": "The export was supplemented with a column glossary and a list of changes during the period, and they asked for a funnel-stage breakdown with calculations in code and a slice by device.",
  "result": "It became clear that CTR hadn’t changed, and conversion fell only on mobile after the landing page update. They fixed the form on the site, not the creatives."
 },
 "err": [
  "Uploading an export without a column glossary and without a list of changes during the period",
  "Taking the model’s calculations on faith without double-checking key numbers",
  "Treating the model’s hypothesis as an established cause and changing the campaign right away",
  "Drawing conclusions from a few conversions, where the difference may be random"
 ],
 "why": "A language model is good at noticing patterns and formulating explanations, but it doesn’t distinguish a plausible explanation from a proven one. Funnel breakdown, calculations in code and separating facts from hypotheses leave the model its strength — fast searching and phrasing — and neutralize its weakness: a tendency to confidently fill in gaps.",
 "q": [
  [
   "Why ask for a funnel-stage breakdown instead of “what’s wrong”?",
   [
    "It makes the answer shorter",
    "It locates the stage where the problem arose instead of inviting a guess",
    "Models don’t understand a vague “what’s wrong” question and reply to it with a refusal",
    "It’s required by ad accounts when statistics are exported to a model for analysis"
   ],
   1,
   "If CTR is stable but site conversion fell, the problem is on the page, not in the creatives."
  ],
  [
   "How should calculations on large tables be done?",
   [
    "Trust the model’s mental arithmetic if it shows the intermediate steps of the calculation",
    "Round intermediate values to whole numbers",
    "Use a data analysis mode with code or check formulas in your own spreadsheet",
    "Ask the model to compute only the total rows"
   ],
   2,
   "Every number in a conclusion must be traceable to the source data."
  ],
  [
   "What is “the creatives are fatigued”?",
   [
    "An established fact that needs no checking",
    "A separate metric in the ad dashboard",
    "A signal to change the bidding strategy",
    "A hypothesis that needs checking via frequency and CTR of old creatives"
   ],
   3,
   "Require the answer to separate facts in the data from hypotheses with ways to check them."
  ],
  [
   "Why be careful with conclusions based on a few conversions?",
   [
    "With few events, chance easily looks like a trend",
    "Dashboards don’t show conclusions for a small number of events",
    "Few conversions means a setup error",
    "They’re expensive to count: ad accounts charge for detailed conversion statistics"
   ],
   0,
   "Five versus eight leads a week may well be noise."
  ]
 ]
}, "en");
