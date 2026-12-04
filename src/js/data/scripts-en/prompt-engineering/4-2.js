/* English lesson script and theory: prompt-engineering-4-2 (translation of data/scripts/prompt-engineering/4-2.js; q — check questions). */
Content.script("prompt-engineering-4-2", {
 "lead": "Sorting requests by topic, reviews by sentiment, tickets by urgency — classification underlies a great many automations. Models handle it well, but only if the categories are clearly defined and the answer has a strict format. This lesson covers how to design categories, describe borderline cases and get labeling you can trust.",
 "hook": "You asked a model to determine the sentiment of reviews: positive, negative, neutral. The review “Delivered quickly, but the courier was rude” got “positive”, and “Well, it’s OK, it’ll do” got “negative”. A week later the report showed fewer satisfied customers, although in reality only the wording of the reviews had changed.",
 "learn": [
  "Design a set of categories with definitions that don’t overlap",
  "Describe borderline cases and mixed sentiment in the prompt",
  "Get a strict answer format and check labeling quality on a sample"
 ],
 "s": [
  [
   "Categories before the prompt",
   "Classification starts not with the prompt but with deciding which categories are needed and why. Each category should lead to its own action: “payment” goes to finance, “delivery” to logistics. If two categories lead to the same action, merge them. If a category leads nowhere, it isn’t needed. Keep the set small: models and people distinguish ten similar categories worse than five clear ones."
  ],
  [
   "A definition for each",
   "A category name isn’t a definition. “Technical problems” means a website outage to one person and a broken product to another. Write one or two sentences per category: what belongs here and what doesn’t. “Delivery: timing, courier, condition of packaging on receipt. Not included: a defect in the product itself — that is the quality category.” Definitions remove most errors even before examples."
  ],
  [
   "Borderline cases",
   "Classification errors almost always live at the boundaries. A review about both delivery and quality. A question that looks like a complaint. Sarcasm. Describe rules for such cases: choose the main topic by what the customer asks to be fixed, or allow several labels. Two or three borderline examples with the right answer are more useful than a dozen obvious ones."
  ],
  [
   "Sentiment is harder than it looks",
   "Sentiment is rarely pure. In one review a person praises the product and criticizes the delivery. Decide what you need: an overall rating, sentiment per aspect or a “has a complaint” flag. Often several fields are more useful than one label: sentiment toward the product, toward the service, whether there is a concrete complaint. Then a mixed review doesn’t get lost in an averaged “neutral”."
  ],
  [
   "An “other” option",
   "Always leave a category for what fits none: “other” or “undetermined”. Without it the model will pull a text toward the nearest category, and your statistics will quietly skew. Watch the share of “other”: if it grows, a new topic has appeared in the flow and the category set needs revisiting. It is a free change detector."
  ],
  [
   "A strict answer format",
   "For automation, the model’s answer must be predictable: only a category name from the list, or JSON with fixed fields. Say directly: “Answer with one word from the list, no explanation” or define a schema. If you need explanations for checking, put them in a separate field. A strict answer is easier for a program to parse, and easier for you to count how many answers fell outside the list."
  ],
  [
   "A justification helps",
   "Ask the model to state briefly, before the label, which fragment of text the decision rests on. This improves accuracy on hard texts and makes errors understandable: you can see the model latched onto the word “quickly” and missed “rude”. When analyzing errors, such justifications show which definition or example needs refining."
  ],
  [
   "Checking on a sample",
   "Before launch, label fifty real texts by hand and compare with the model. Look at where the disagreements are, and not just overall: which categories get confused most. Sometimes it isn’t the model that is wrong but your labeling, which signals the definition is unclear even to people. After launch, check a small random sample weekly to notice if quality starts to slip."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Categories with definitions instead of bare names",
   "head": [
    "Category",
    "Includes",
    "Excludes"
   ],
   "rows": [
    [
     "Delivery",
     "Timing, courier, packaging on receipt",
     "Product defects"
    ],
    [
     "Quality",
     "Defects, not as described",
     "Damage in transit"
    ],
    [
     "Payment",
     "Charges, refunds, receipts",
     "Price as an opinion"
    ],
    [
     "Other",
     "Anything that doesn’t fit above",
     "—"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A classification prompt with a justification",
   "text": "Determine the topic of the review in the <review> tag.\nTopics and definitions: <topics>…</topics>\nIf the review has several topics, choose the one\nthe customer asks to be fixed.\nIf none fits — \"other\".\nAnswer as JSON:\n{\"evidence\": \"a phrase from the review\",\n \"topic\": \"one topic from the list\",\n \"service_tone\": \"positive|neutral|negative\",\n \"has_complaint\": true|false}"
  },
  {
   "kind": "flow",
   "title": "Bringing classification to production quality",
   "steps": [
    "Categories tied to actions, with definitions",
    "Rules and examples for boundaries",
    "Strict format and a justification",
    "Comparison with manual labels",
    "Regular sample checks"
   ]
  }
 ],
 "cs": {
  "title": "Example: sentiment of an online store’s reviews",
  "before": "One label out of three with no definitions. Mixed reviews got a random rating, sarcasm read as praise, and the satisfied-customer report jumped around for no real reason.",
  "after": "Three fields: sentiment toward the product, toward the service and a complaint flag. Definitions, examples of mixed and sarcastic reviews, and a justifying phrase before the labels.",
  "result": "Mixed reviews are no longer averaged out, complaints aren’t lost, and comparison with manual labels shows which cases still need describing."
 },
 "err": [
  "Giving only category names without definitions and boundaries",
  "Leaving no “other” option and getting answers pulled toward the nearest category",
  "Reducing mixed sentiment to one label and losing concrete complaints",
  "Launching classification without comparing it to manual labels"
 ],
 "why": "A model classifies according to how it understood the categories, and it understands them only from the prompt. Definitions and borderline examples set the boundaries, the “other” option stops texts being forced into an unsuitable label, and a justification makes the model rely on a specific fragment. A strict format makes errors measurable.",
 "q": [
  [
   "What is the main purpose of an “other” category?",
   [
    "So the category list looks complete",
    "To reduce the tokens in the answer and avoid listing every rare review topic separately",
    "To stop texts being forced into the nearest unsuitable category",
    "To set aside difficult reviews for later"
   ],
   2,
   "A growing share of “other” also signals a new topic in the flow."
  ],
  [
   "A review praises the product and criticizes the courier. What setup handles it best?",
   [
    "One overall label, neutral, since the pros and cons balance each other out in the review",
    "A label based on the first thing mentioned",
    "Discard mixed reviews",
    "Separate fields for product sentiment, service sentiment and a complaint flag"
   ],
   3,
   "Several fields keep mixed reviews from being averaged into a meaningless neutral."
  ],
  [
   "Why ask for a justifying phrase before the label?",
   [
    "It improves accuracy on hard texts and shows why errors happen",
    "The rationale helps the model keep the JSON format",
    "The rationale is there so people can read the labels",
    "It replaces the category definitions, so they needn’t be written"
   ],
   0,
   "You can see which word the model latched onto and fix the definition or example."
  ],
  [
   "What should you do before launching a classifier?",
   [
    "Nothing — modern models classify texts reliably enough",
    "Label a sample by hand and compare with the model’s labels",
    "Test only on obvious cases where everyone already knows the answer",
    "Ask the model to estimate its own accuracy"
   ],
   1,
   "Comparison shows which categories get confused and whether definitions are clear even to people."
  ]
 ]
}, "en");
