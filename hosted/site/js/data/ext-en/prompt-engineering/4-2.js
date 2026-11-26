/* English lesson continuation (+5 min): prompt-engineering-4-2 (translation of data/ext/prompt-engineering/4-2.js). */
Content.ext("prompt-engineering-4-2", {
 "s": [
  [
   "Several labels or one",
   "Sometimes a text genuinely belongs to two categories, and choosing one loses information. Decide in advance whether you allow several labels. If so, limit their number, say to two, and ask for them to be ordered by importance. If not, give a rule for choosing the main one. Both approaches work; the point is not to leave it to the model, or it will behave differently in similar cases."
  ],
  [
   "A category hierarchy",
   "When there are many categories, two levels are convenient: first a broad group — payment, delivery, product — then a subcategory within it. You can also split this into two requests: the first determines the group, the second, with its own short list, the subcategory. Each request chooses from a small set, and accuracy goes up. This is an example of a prompt chain, which we will come back to."
  ],
  [
   "Urgency and priority",
   "Urgency is also classification, with its own traps. Models tend to overrate the urgency of emotional emails and underrate calm ones, although a calm email about someone else’s money being charged matters more than an angry one about packaging color. Define urgency through consequences: loss of money, data or access, a security threat. Emotional intensity can be a separate field if needed."
  ],
  [
   "Languages and typos",
   "Real texts are written with errors, in a mix of languages, with slang and abbreviations. Include such examples in the test set and, if needed, in the prompt. Models usually cope with them well, but it is worth checking on your data. If customers write in several languages, tell the model the text may be in any language, while labels are always returned from one list in one language."
  ],
  [
   "Categories change over time",
   "A category set evolves: new products appear, processes change. When you change categories, old labels can’t be compared directly with new ones. Store the version of the category set with each label and, if you need comparisons over time, relabel a small sample of old texts under the new rules. Otherwise the report will show a “rise” or “fall” that doesn’t really exist."
  ],
  [
   "The model as first labeler",
   "Even if final labeling is done by people, a model can speed up their work. It assigns a preliminary label with a justification, and a person confirms or corrects it. The corrections are valuable material: they show where definitions are unclear and add to the example set. After a few weeks the share of corrections usually falls, and you can decide where a person is still needed."
  ]
 ],
 "walk": {
  "title": "Walkthrough: routing requests to departments",
  "task": "A company receives requests through a website form and wants to route them automatically to the right department: sales, support, accounting, legal. Right now an administrator does it by hand, and requests wait half a day for them. The model should handle first-pass routing.",
  "steps": [
   [
    "Categories from the departments",
    "We meet each department and write down which requests they want to receive and which they don’t. We end up with four categories and a fifth — “needs the administrator” — for unclear cases. Each gets a definition with a list of typical topics and explicit exceptions, for example: contracts and claims go to legal, but invoices under a contract go to accounting."
   ],
   [
    "Hand-labeled sample",
    "We take a hundred past requests along with the department they were finally sent to — ready-made labels. We review them and find cases where the administrator hesitated or forwarded a request twice. These are the borderline cases to describe in the prompt. Five such examples with the correct answer and an explanation go into the prompt."
   ],
   [
    "Prompt and format",
    "We assemble the prompt: category definitions, rules for borderline cases, examples, the request in a tag. The answer is JSON with a justifying phrase, the department and a confidence level: high or low. Low confidence means the request goes to the administrator. That way the model reports its doubts instead of pretending to be sure."
   ],
   [
    "Comparison and thresholds",
    "We run the hundred labeled requests. We look at how many went to the right department, how many to the administrator and, most importantly, how many confidently went to the wrong place. Confident errors are the dangerous ones: such a request gets lost in another department. We refine definitions where errors repeat and test again until confident errors are minimal."
   ],
   [
    "Launch with a safety net",
    "We launch routing, but for the first two weeks the administrator sees all the model’s decisions and can re-route a request with one click. Every re-route is saved as a new label. Once a week we review them and add to the examples. When re-routes become rare, the administrator checks only low-confidence requests."
   ]
  ]
 },
 "faq": [
  [
   "How many examples does good classification need?",
   "Definitions plus a few examples for borderline cases are often enough — two or three for each difficult boundary. Examples of obvious cases add almost nothing. If errors remain after that, look at where exactly: most often a definition needs refining, not another dozen examples. And check the balance: don’t give four examples of one category and none of another."
  ],
  [
   "Can I trust the “confidence” the model reports?",
   "It isn’t an exact probability but a rough signal, and it needs calibrating on your data. Check on a labeled sample: are there really fewer errors among high-confidence answers? If so, use it as a threshold for sending to a person. If there is no difference, rely on other signals, such as whether the text falls under the borderline rules."
  ],
  [
   "What if people’s own manual labels disagree?",
   "That is a common and useful finding: if two people label the same text differently, the category definition is unclear. Discuss such cases, refine the definitions and record the decision as a rule. After that, both people and the model will label more consistently. Don’t expect the model to be more accurate than people’s agreement with each other."
  ],
  [
   "Sentiment on a scale or in categories?",
   "A one-to-five scale seems more precise, but models and people distinguish neighboring values poorly: the difference between a three and a four is blurry. For most business tasks, three categories plus a concrete-complaint flag are more reliable. A scale makes sense if you have clearly described each value with examples and checked that labeling is stable."
  ]
 ]
}, "en");
