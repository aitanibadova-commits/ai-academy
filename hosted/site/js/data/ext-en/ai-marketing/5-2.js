/* English lesson continuation (+5 min): ai-marketing-5-2 (translation of data/ext/ai-marketing/5-2.js). */
Content.ext("ai-marketing-5-2", {
 "s": [
  [
   "Guardrail metrics",
   "The primary metric answers whether the change worked. But next to it you need a guardrail metric: one that mustn’t get worse. A headline with a loud promise may raise sign-ups while lowering the share who later pay. A discount in an email will raise clicks and increase unsubscribes. Ask the model: “For this hypothesis, name what might get worse if the primary metric grows and which metric is worth tracking as a guardrail.” Decide in advance what deterioration is unacceptable."
  ],
  [
   "When traffic is low",
   "A classic A/B test requires volume that a small project may not have. Then test bigger things: not the button color but a different promise or a different page structure, since a big difference is easier to detect. Use qualitative methods: short interviews, a comprehension test where a person is shown a screen for a few seconds and asked what it’s about. A before-and-after comparison is also possible, but honestly note that the season and other changes may have affected the result."
  ],
  [
   "Tests in ad accounts",
   "Comparing ads within one campaign is easiest, but such a test isn’t very clean. The platform’s algorithm quickly starts showing one ad more often and to different people, so the difference may be explained by the audience rather than the copy. If an honest answer matters, use the platform’s built-in experiment tools where they exist, and split the audience in advance. The model will help prepare variants and a plan, but check the setup against the platform’s own help pages."
  ],
  [
   "The slicing trap",
   "A test showed no difference, and the temptation arises to look for one in slices: by device, city, age, source. If you go through enough slices, a difference will turn up somewhere by chance. So specify the slices you’ll look at in the plan before launch. Anything found afterward is only a new hypothesis for a separate test. Add this rule to the analysis prompt: “If a conclusion rests on a slice not declared in the plan, flag it as a hypothesis.”"
  ],
  [
   "A tie is a result too",
   "Tests often end without a clear winner. That doesn’t mean the variants are identical: perhaps the difference is smaller than the test could detect at your volume. But there is a practical conclusion: this change doesn’t have a big effect, and resources are better directed to another hypothesis. Ask the model to help phrase such a conclusion carefully and suggest what to test next: a bolder variant, a different segment or a different funnel stage."
  ],
  [
   "Novelty and the weekly cycle",
   "Regular customers sometimes react to any change simply because it’s new, and in the first days the new variant looks better than it will later. In addition, people’s behavior differs by day of the week. So a test is usually run for at least one full weekly cycle, preferably several, even if the required volume is reached earlier. Ask the model to check your plan: are holidays, sales and other events during the test period accounted for?"
  ]
 ],
 "walk": {
  "title": "Walkthrough: testing an email subject line in a store newsletter",
  "task": "An online home goods store sends a weekly newsletter with a product selection. The team wants to test whether a subject line naming a concrete benefit works better than the usual subject line with the selection’s name. The subscriber list is large enough, and the email service can split it randomly.",
  "steps": [
   [
    "Formulating the hypothesis",
    "We translate the idea into the lesson’s template: if the subject line names a concrete problem the selection solves instead of the selection’s name, more subscribers will click through to the catalog, because in reviews customers look for solutions to household problems, not product collections. The reason is tied to an insight from the first module."
   ],
   [
    "Choosing metrics",
    "Using opens as the primary metric is risky: some email clients load emails automatically, and opens look higher than they really are. So the primary metric is clicks from the email to the catalog per recipient. The guardrail is unsubscribes: the subject line mustn’t look like clickbait. We record the rise in unsubscribes at which we’ll reject the variant even if clicks grow."
   ],
   [
    "Preparing the variants",
    "We ask the model to prepare several subject lines following the tone guide with a strict constraint: only the subject line changes; the preheader and email content stay the same. We choose one subject line for variant B. Then we give the model both full emails and ask it to list all the differences so we don’t accidentally change something else."
   ],
   [
    "Planning and launching",
    "We calculate the sample size with a calculator based on the current click rate and the minimum difference that matters to us. If one send isn’t enough, we repeat the test across several issues with the same subject-line principle. We limit slices in advance to two: new and long-time subscribers. We write down the plan and only then send."
   ],
   [
    "Analyzing and recording",
    "We give the model the plan and the raw numbers, ask it to calculate significance in code and name alternative explanations: for example, different selection content in different issues. We phrase the conclusion no stronger than the data and record it in the hypothesis log along with the reason and the next step."
   ]
  ]
 },
 "faq": [
  [
   "Can three or four variants be tested at once?",
   "Yes, but each variant needs its own traffic volume, so the test will take noticeably longer. Also, the more comparisons, the higher the chance of finding a difference by chance, which must be taken into account in the calculation. If traffic is limited, it’s better to first weed out clearly weak variants with qualitative methods and test the two strongest."
  ],
  [
   "What is statistical significance in simple terms?",
   "It answers how likely it is to see such a difference by chance if the variants are actually the same. If that probability is low, the difference is considered significant. Significance doesn’t say how big the effect is or whether it matters for the business: a small difference on huge traffic can also be significant. So look at both significance and the size of the difference."
  ],
  [
   "The manager wants to roll out a change without a test. What should I do?",
   "Not everything needs testing: if a change is cheap, easy to roll back and carries no risk, it can simply be rolled out while you watch the metrics. A test is needed where a mistake is costly or the team genuinely doesn’t know the answer. Suggest a compromise: roll out the change to part of the audience with a primary and guardrail metric written down in advance. The model will help briefly describe the risks of both paths."
  ]
 ]
}, "en");
