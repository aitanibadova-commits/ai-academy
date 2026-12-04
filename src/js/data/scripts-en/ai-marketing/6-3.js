/* English lesson script and theory: ai-marketing-6-3 (translation of data/scripts/ai-marketing/6-3.js; q — check questions). */
Content.script("ai-marketing-6-3", {
 "lead": "A campaign ends twice: when you defend the strategy before launch and when you review the results afterward. This lesson covers how to build a presentation where every headline is a conclusion, and how to run an honest review: plan versus actual, a verdict on each hypothesis and a backlog for the next cycle.",
 "hook": "The strategy was approved after a forty-slide presentation, but a month later no one could remember which hypotheses were being tested. When the campaign ended, the team got together, said “it was fine overall” and went their separate ways — and the next launch repeated the same mistakes.",
 "learn": [
  "Build a strategy presentation from a storyline, with every slide headline a conclusion",
  "Review campaign results: plan versus actual and a verdict on each hypothesis",
  "Separate decisions from luck and turn conclusions into a backlog for the next cycle"
 ],
 "s": [
  [
   "Storyline first, then slides",
   "Don’t open the presentation editor first. Start with the story: what’s the situation, what’s the problem or opportunity, what we propose, why it will work, what we need from the audience. Ask Claude: “Here’s the campaign document. Suggest a ten-step storyline for a board presentation, one idea per step.” Discuss the storyline with the model and a colleague before making a single slide."
  ],
  [
   "The headline is a conclusion",
   "The most effective technique is to write each slide headline as a full sentence stating a conclusion, not a topic. Not “Audience” but “Our best customers are small studios that lack time for bookkeeping.” Not “Channels” but “Search gives the cheapest leads; video brings new customers.” Ask the model to rewrite the headlines so each one can be verified by the slide’s content."
  ],
  [
   "One idea per slide",
   "Each slide proves its headline and only its headline. If a slide has three charts and five bullets, the audience won’t know where to look. Ask the model to suggest one main piece of evidence for each slide: a number, a comparison, a customer quote, an example of a material. Whatever doesn’t fit goes to the appendix — you’ll open it if asked. The main part stays short, and the details are at hand."
  ],
  [
   "Strategy is a choice",
   "Audiences are persuaded not only by what you propose but by what you reject and why. Add a slide with alternatives: which options were considered, why this one was chosen, what risks you see and what you’ll do if they materialize. Ask the model to formulate the strongest argument for each rejected alternative — that way you’ll be ready if someone proposes exactly that."
  ],
  [
   "Plan versus actual",
   "The review starts with the campaign document you’ve kept since the beginning of the project. It records the goals, metrics and hypotheses — that’s what actual results are compared against. Ask the model: “Here’s the measurement plan and the final data. Put them in a table: metric, plan, actual, deviation, comment.” Without a plan written in advance, a review turns into rationalization: any number can be declared a success after the fact."
  ],
  [
   "A verdict on each hypothesis",
   "The final metric says whether things worked overall. Hypotheses say why. Go through each one: confirmed, refuted or insufficient data. The third option is normal and honest; there’s no need to stretch it into the first. Ask the model to justify each verdict with reference to specific numbers and to flag where there’s too little data for a confident conclusion."
  ],
  [
   "Decisions and luck — separately",
   "A good result doesn’t always mean a good decision, and vice versa. A campaign may have taken off on seasonal demand, and a strong idea may have lost because of a technical glitch. For each key decision, ask: was it reasonable given the information available at the time? Ask the model to play devil’s advocate: “What external factors could have produced this result without our actions?”"
  ],
  [
   "The next cycle’s backlog",
   "A review ends not with a report but with a list of actions. Gather ideas from every block: hypotheses worth retesting on more data, new hypotheses from analyzing materials, process improvements from the retrospective. Ask the model to score each idea with ICE — impact, confidence and ease, as in the lesson on A/B tests and hypotheses — and suggest the first three steps. The team makes the final prioritization."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "Topic headlines and conclusion headlines",
   "bad": "Audience\nCompetitors\nChannels\nBudget",
   "good": "Our best customers are small studios with no time for bookkeeping\nCompetitors talk about features; no one talks about time saved\nSearch gives cheap leads; video brings new customers\nWe’re requesting a quarterly budget with a checkpoint after one month",
   "note": "From conclusion headlines alone, the strategy can be understood without opening the slides."
  },
  {
   "kind": "table",
   "title": "Verdicts on campaign hypotheses",
   "head": [
    "Hypothesis",
    "Verdict",
    "What next"
   ],
   "rows": [
    [
     "The “time savings” angle beats the “price” angle",
     "Confirmed",
     "Make it the main angle"
    ],
    [
     "Videos with a person on camera retain better",
     "Not enough data",
     "Repeat the test at a larger volume"
    ],
    [
     "Retargeting drives additional sales",
     "Not tested: no control group",
     "Plan a test with a control group"
    ],
    [
     "A long landing page converts better",
     "Refuted",
     "Return to the short version"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "A strategy presentation storyline",
   "steps": [
    "The situation and the business goal",
    "A problem or opportunity, with evidence",
    "The solution: idea, channels, what we rejected",
    "Plan, metrics and risks",
    "The ask: what decision is needed today"
   ]
  }
 ],
 "cs": {
  "title": "Example: defending a new product launch strategy",
  "before": "A twenty-slide presentation with topic headlines; at the meeting, discussion got stuck on choosing channels, and they never got to the budget.",
  "after": "With Claude they built a ten-step storyline, rewrote the headlines as conclusions, added a slide with rejected alternatives, moved details to the appendix and rehearsed the CFO’s questions.",
  "result": "The meeting followed the storyline, questions concerned details rather than logic, and the budget decision was made at the same meeting."
 },
 "err": [
  "Starting with slide design without building the storyline and the logic of transitions",
  "Writing topic headlines that don’t reveal the slide’s conclusion",
  "Comparing results with expectations that weren’t written down before launch",
  "Attributing success to your own decisions without checking seasonality and external factors"
 ],
 "why": "A listener holds only a few ideas in mind at once and looks for a logical thread. Conclusion headlines make that thread explicit, one idea per slide removes overload, and objections worked out in advance keep the conversation within the strategy. The model is useful as a quick outside reader who sees the presentation without your context — just like the real audience.",
 "q": [
  [
   "What should a slide headline be?",
   [
    "A full sentence stating the slide’s conclusion",
    "A one- or two-word topic",
    "The section name and slide number",
    "A question to the audience that the slide answers"
   ],
   0,
   "From conclusion headlines alone, the strategy can be understood without opening the slides."
  ],
  [
   "Why add a slide with rejected alternatives?",
   [
    "To make the deck longer and show how much work the team has done",
    "Audiences are persuaded by what you reject and why, too",
    "The corporate template requires it for any strategy presentation",
    "To answer every budget question in advance"
   ],
   1,
   "Strategy is a choice, and showing the alternatives prepares you for objections."
  ],
  [
   "What makes an honest results review possible?",
   [
    "A detailed report with exports from every dashboard",
    "Lots of charts and a dashboard that refreshes every hour across all channels",
    "A measurement plan with goals and hypotheses written down before launch",
    "Management’s opinion, voiced at the wrap-up meeting after the campaign ended"
   ],
   2,
   "Without a plan written in advance, any number can be declared a success after the fact."
  ],
  [
   "Is “insufficient data” an acceptable verdict on a hypothesis?",
   [
    "No, a verdict must be yes or no",
    "Only if the campaign was short",
    "Only if the hypothesis was a minor one",
    "Yes, it’s normal and honest"
   ],
   3,
   "There’s no need to stretch an unclear result into a confirmation."
  ]
 ]
}, "en");
