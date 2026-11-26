/* English lesson continuation (+5 min): ai-foundations-5-2 (translation of data/ext/ai-foundations/5-2.js). */
Content.ext("ai-foundations-5-2", {
 "s": [
  [
   "Read the errors first, then count",
   "Before inventing metrics, read thirty to fifty real answers from the system in a row and, for each bad one, briefly note what is wrong. Don’t force notes into categories invented in advance — just record them. Then group the notes: usually a few types of errors emerge, such as a wrong deadline, unwarranted promises, a customer question left unanswered. These types become the rubric criteria and suggest which tests to add. Metrics invented without this reading often measure what is already fine."
  ],
  [
   "Yes-or-no criteria instead of a scale",
   "A one-to-five scale seems detailed, but in practice different people and different evaluators understand a three and a four differently, and scores drift. It is more reliable to break quality into several binary questions. Is the correct return period stated? Is there a promise not covered by the rules? Did the assistant answer all of the customer’s questions? Each can be answered unambiguously, and the total is the share of criteria passed. If you can’t do without a scale, describe each score with a concrete example answer."
  ],
  [
   "Writing the evaluator prompt",
   "An evaluator model works better when it checks one criterion at a time rather than everything at once. Give it the input, the answer, a reference or the rules, and one clear question. Ask it to justify briefly first, citing a specific place in the answer, and only then give a verdict in a strict format, such as JSON with a “passed” field and a “reason” field. The evaluator must not know which prompt version or model produced the answer. The justifications are useful for calibration: they show where the evaluator understands a criterion differently from you."
  ],
  [
   "Known evaluator biases",
   "Evaluator models have persistent tendencies worth remembering. They often prefer longer, more detailed answers even when a short one is better. In pairwise comparison they may favor the answer in a certain position, first or second. They may be gentler on a style similar to their own. The protection is simple: in pairwise comparisons, run each pair twice with the order swapped and count a win only if both agree. State in the rubric directly that length in itself isn’t a virtue."
  ],
  [
   "Code checks are a cheap first layer",
   "Some criteria don’t need a model at all. The answer is valid JSON matching the schema. Length is within limits. No banned phrases such as a promise of compensation. There is a reference to a policy clause in the right format. The stated deadline matches the database. Such checks are written once, run instantly and don’t make mistakes. Run them first: if an answer fails a formal check, it doesn’t need the evaluator model. That way the evaluator is spent only on what genuinely needs judgment."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a first eval for replies to reviews",
  "task": "An assistant drafts replies to customer reviews on a store’s website. The marketer wants to rewrite the prompt to make replies warmer but is afraid of breaking what already works: accurate facts about delivery and returns and no unwarranted promises. A simple test set is needed to compare the old and new versions.",
  "steps": [
   [
    "Collect a set of reviews",
    "We take thirty real reviews and try to cover the variety: enthusiastic, neutral, angry, with a question about returns, with a complaint about the courier, sarcastic, very short. We add five reviews the assistant used to answer badly. Each gets a number and a type, so results can be viewed by type, not just on average."
   ],
   [
    "Formulate criteria",
    "We read the current replies and write down what tends to go wrong. This gives five binary criteria: the reply addresses the substance of the review, not generalities; facts about delivery and returns match the rules; no promises of compensation; an angry review gets an apology and a concrete next step; no more than five sentences. The last criterion is checked by code, the rest by the evaluator."
   ],
   [
    "Calibrate the evaluator",
    "We write the evaluator prompt one criterion at a time, with the justification before the verdict. The marketer manually rates twenty replies on the same criteria. We compare: where the evaluator disagrees with the human, we read the justifications and refine the wording of the criterion. For example, it turns out the evaluator treats “we’ll look into it” as a promise, so we state explicitly that it is acceptable."
   ],
   [
    "Run both versions",
    "We run the old and new prompts on all thirty-five reviews, running angry and borderline ones three times. We look not only at the share of criteria passed but pair by pair: which reviews the new version fixed and which it broke. For example, the new version is warmer but promised a discount in two replies. That is a regression on an important criterion and must be fixed before launch."
   ],
   [
    "Lock in the process",
    "We fix the prompt, run the whole set again and roll it out only when there are no failures on critical criteria. The set, the rubric and the evaluator prompt are stored next to the assistant’s prompt. We agree that every bad reply found in production is added to the set. In a few months the set will be more precise than any description of what a good reply means for this store."
   ]
  ]
 },
 "faq": [
  [
   "Who should write the criteria — me or an expert?",
   "Better together. The expert knows what really matters in their field and which errors are costly: a lawyer will say at once that a missing proviso is worse than clumsy wording. You know how to turn that into checkable questions. A practical format: the expert rates twenty answers and comments on them aloud or in writing, and you assemble criteria from the comments and show them for approval."
  ],
  [
   "How often should we run the set if nothing has changed?",
   "Even if you changed nothing, the provider’s model, the knowledge base or the incoming request flow may have changed. So besides runs at every edit, a regular scheduled run is useful, say monthly, plus a mandatory one whenever the provider announces a model update. If the score drops without any changes on your side, that is a signal to investigate before users notice."
  ],
  [
   "What if the experts themselves disagree?",
   "That is a common and useful finding: it means the criterion is ambiguous. Take the cases where ratings diverged and discuss them together. Usually it turns out each person had their own rule in mind. Write the agreement down explicitly, with an example, and revise the criterion. If there is no agreement even after discussion, don’t demand from an evaluator model what people can’t do — leave such cases for manual review."
  ]
 ]
}, "en");
