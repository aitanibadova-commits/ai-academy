/* English lesson script and theory: ai-analytics-6-4 (translation of data/scripts/ai-analytics/6-4.js; q — check questions). */
Content.script("ai-analytics-6-4", {
 "lead": "An analysis is valuable only when a decision follows from it. In the final lesson you’ll learn to separate facts from conclusions and recommendations, speak honestly about your degree of confidence and defend the result: the answer in the first minute, a clear methodology, short answers to hard questions.",
 "hook": "You spent two weeks digging through data, found a dozen interesting patterns and showed them all on twenty slides. The manager listened to the end and asked: “So what should I do now?” The answer wasn’t on the slides, and to the question of whether the conclusion could be trusted, you had to answer “probably.”",
 "learn": [
  "Separate fact, conclusion and recommendation, and phrase a recommendation with an estimate of scale",
  "Talk about degree of confidence and not pass off a correlation as a cause",
  "Build a defense of the study: the answer up front, the methodology, a rehearsal with a skeptic"
 ],
 "s": [
  [
   "Fact, conclusion, recommendation",
   "A fact is what was calculated: the repeat-purchase share among partner-channel customers fell, while in other channels it didn’t change. A conclusion is what it means: the drop in the overall metric is explained by one channel. A recommendation is what to do: revisit the partner program terms and test the change on some of the partners. Mixing the levels makes a report debatable, so mark in the draft which level is which."
  ],
  [
   "Correlation isn’t yet causation",
   "If customers with long delivery times buy again less often, it may mean that delivery scares them off — or that long delivery is more common in remote regions, where there are fewer repeats anyway. Such a hidden common factor is called a confounder. Check the relationship within segments, and where that’s impossible, call the conclusion a hypothesis and propose an experiment that will answer the question of cause."
  ],
  [
   "Degree of confidence",
   "Mark every conclusion: high confidence — the effect is stable across all slices and periods and confirmed by different calculation methods; medium — it’s visible, but the sample is small or there are alternative explanations; low — a hypothesis that needs testing. To compare shares between groups, use a statistical test or a confidence interval. A small difference on a small sample may turn out to be random."
  ],
  [
   "Anatomy of a recommendation",
   "A good recommendation answers six questions. What to do — a concrete action. Who the owner is. Which metric it should move and in which direction. What order of effect we expect and on what assumptions. What the risks are and which guardrail metric to watch. How to verify: a pilot, an A/B test or a before-and-after comparison with a control group. Without the last point, a month later no one will know whether it worked."
  ],
  [
   "The answer in the first minute",
   "Start not with the methodology or the project history but with the answer to the client’s question: what you found and what you propose. Then the evidence, then recommendations with owners and a verification plan, and at the end the limitations. If your time is cut in half, listeners still leave with the main point. Keep the methodology in the appendix: you’ll show it when asked, and people usually ask."
  ],
  [
   "Structure of the talk",
   "For a ten-to-fifteen-minute defense, six to eight main slides are enough. The question and the main conclusion. Data and approach on one slide. Two or three evidence slides following the scheme from the storytelling lesson. Recommendations. Limitations and next steps. Everything else, including the data audit and extra slices, goes into an appendix with clear titles so you can quickly find what you need."
  ],
  [
   "Rehearsal with a skeptic",
   "Give the model the text of your talk, the key figures and the limitations section, and ask it to play roles: a CFO who doubts the conclusions; a channel head whom the recommendation affects; an analyst checking the methodology. Ask it to pose questions one at a time and rate your answers. That way you meet in advance the questions you’d otherwise hear for the first time at the defense."
  ],
  [
   "If you don’t know the answer",
   "An honest “we didn’t check that” is stronger than improvisation. Say what wasn’t checked, why it does or doesn’t matter for the conclusion and how it could be checked. For example: “We didn’t separate out the effect of season; we have less than two years of data; I suggest repeating the calculation after the next season.” Never invent a figure on the spot — one wrong number devalues all the right ones."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A slogan recommendation versus an actionable one",
   "bad": "It is recommended to improve work with the partner channel and strengthen customer retention.",
   "good": "Action: restore the previous bonus terms for half of the partners for 8 weeks.\nOwner: head of the partner program.\nMetric: 90-day repeat-purchase share; guardrail — channel margin.\nVerification: compare with partners whose terms didn’t change.",
   "note": "An actionable recommendation says who does what and how to tell the result in two months."
  },
  {
   "kind": "flow",
   "title": "Structure of an analytics project defense",
   "steps": [
    "Question and main conclusion — the first minute",
    "Data and methodology — one slide",
    "Evidence — two or three conclusion slides",
    "Recommendations with owners and verification",
    "Limitations, next steps, appendix"
   ]
  },
  {
   "kind": "code",
   "title": "Is the difference in shares random: a test for two groups",
   "text": "from statsmodels.stats.proportion import proportions_ztest, confint_proportions_2indep\n\n# example: repeat purchases and number of customers in two periods\ncount = [412, 355]\nnobs = [2100, 2050]\nstat, p_value = proportions_ztest(count, nobs)\nlow, high = confint_proportions_2indep(count[0], nobs[0], count[1], nobs[1])\nprint(f'p-value = {p_value:.3f}; difference in shares: from {low:.3f} to {high:.3f}')"
  }
 ],
 "cs": {
  "title": "Example: recommendations from a repeat-purchase study",
  "before": "The draft report contained eight facts mixed with conclusions and one general recommendation to “strengthen retention.” The causes of the drop were stated confidently, although some of them hadn’t been tested.",
  "after": "Facts, conclusions and recommendations were separated. AI played the skeptic and found an alternative explanation through regions, which was tested by segmentation. Each conclusion got a confidence level, and the recommendations were laid out by the six questions.",
  "result": "The report kept three conclusions marked with confidence and two recommendations with owners, a scale estimate as a range and a pilot plan. The disputed hypothesis was moved into an experiment plan."
 },
 "err": [
  "Mixing a fact, an interpretation and a proposal in one sentence",
  "Passing off a correlation as a cause without checking within segments or running an experiment",
  "Opening the defense with the course of the work rather than the answer and recommendation",
  "Having no reproducible code, so figures can’t be recalculated when in doubt"
 ],
 "why": "Decisions are made on recommendations, and recommendations are trusted on the strength of conclusions. Separating the levels shows where the data ends and interpretation begins, confidence marks protect against decisions based on noise, and the recommendation structure turns an idea into a task with verification. AI is useful as an editor and opponent because it quickly runs through alternative explanations the analysis author tends to overlook.",
 "q": [
  [
   "Which of these is a recommendation rather than a fact or a conclusion?",
   [
    "The repeat-purchase share in the partner channel fell by five points last quarter",
    "The overall drop in repeat purchases is explained by changes in one partner channel",
    "The other channels didn’t change over the quarter",
    "Revisit the partner program terms and test the change on some partners"
   ],
   3,
   "A fact is what was calculated, a conclusion is what it means, and a recommendation is what to do."
  ],
  [
   "Customers with long delivery buy again less often. What follows?",
   [
    "It may be a confounder such as region, so check within segments or run an experiment",
    "Long delivery definitely scares customers off, so it must be cut everywhere at once",
    "Delivery has no effect: only prices matter",
    "The data must be wrong, since the conclusion is unexpected"
   ],
   0,
   "A correlation becomes a cause only after checks within segments or an experiment."
  ],
  [
   "How should a project defense begin?",
   [
    "With the history of the project and how the team arrived at it",
    "With the answer to the client’s question and the proposal",
    "With the detailed methodology",
    "With the data audit"
   ],
   1,
   "If time is cut, listeners should still leave with the main point; the methodology goes to the appendix."
  ],
  [
   "What should you do if you don’t know the answer to a question at the defense?",
   [
    "Name a plausible figure and send the correction by email after the meeting",
    "Ask AI right during the meeting and read out its answer, citing it as the source",
    "Honestly say it wasn’t checked, why it matters and how to check it",
    "Steer to a nearby topic where you have data"
   ],
   2,
   "One invented figure devalues all the correct ones, while an honest answer builds trust."
  ]
 ]
}, "en");
