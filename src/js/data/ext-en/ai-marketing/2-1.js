/* English lesson continuation (+5 min): ai-marketing-2-1 (translation of data/ext/ai-marketing/2-1.js). */
Content.ext("ai-marketing-2-1", {
 "s": [
  [
   "Position, promise and headline",
   "These three things are often confused. Positioning is an internal formulation for the team, long and precise. The main promise is its essence in one phrase. A headline on the site or in an ad is one of many external expressions of that promise, for a specific channel and moment. Don’t copy the positioning formula to the website verbatim. Ask the model: “Give five different headlines that express the same promise in different customer words.”"
  ],
  [
   "The category changes the comparison",
   "The category you name sets whom you’re compared with. Call yourself “online bookkeeping,” and the customer puts you next to a dozen similar services. Call yourself “a helper for people filing their own reports for the first time,” and the comparison is with a freelance bookkeeper or doing it alone. Ask the model to propose several category frames and for each answer: whom will we be compared with, where do we win and what will we have to prove."
  ],
  [
   "An inventory of proof",
   "Before choosing a promise, it’s useful to know what you have. Proof comes in different forms: a product demo, a guarantee, a verifiable fact about the product or process, a customer case study, a review, the team’s expertise. Ask the model to compile a table of proof from your materials and for each item state which promise it supports and how convincing it sounds to a skeptic. It often turns out that the strongest proof isn’t being used anywhere yet."
  ],
  [
   "Testing with real objections",
   "The message hierarchy should be tested against field material. Collect customer objections from sales notes, support chats and reviews. Give the model the hierarchy and the list of objections and ask: “For each objection, state which pillar or which proof addresses it. If none does, mark it as a gap.” Gaps are either missing proof or a signal that the promise diverges from what people care about."
  ],
  [
   "One promise, different lengths",
   "The team needs messaging in several sizes: one line for ads, a paragraph for the first screen, a short spoken version for sales, an extended text for a presentation. Ask the model to assemble these versions from the hierarchy with a strict rule: “Don’t add new promises. Each version must contain the main promise; longer ones add pillars and proof in order of importance.” Then the short and long texts sound like one thought."
  ],
  [
   "When it’s time to change the USP",
   "The promise should change for objective reasons: the product changed, the main segment changed, competitors took the same position, or tests and sales show the message isn’t working. A bad reason is that the team is bored with it. Customers see your promise far less often than you do, and repetition doesn’t tire them but helps them remember. Once a quarter it’s useful to run the current USP through the four filters and the swap test again."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a USP for an office bread subscription",
  "task": "A city bakery with delivery is launching a subscription for offices: fresh bread and pastries by the start of the working day. There are notes from first conversations with office managers, retail customers’ reviews and an analysis of several office food delivery services. You need to find the main promise and build messaging around it.",
  "steps": [
   [
    "Gathering the input",
    "We put into the prompt the notes from conversations with office managers, quotes from reviews about freshness and taste, the competitor matrix and the free positions from the analysis. Separately we list product facts we can prove: baking time, delivery time, ingredients. Without this block, the model will start promising things the bakery doesn’t have."
   ],
   [
    "Choosing the category frame",
    "We ask the model to propose frames and the consequences of each. “Pastry delivery to offices” puts us next to food delivery services. “Morning bread for the office with no hassle for the office manager” puts us next to buying from a store yourself. The notes show the office manager’s main pain is constantly having to think about purchases. We choose the second frame."
   ],
   [
    "Generating and selecting",
    "We generate options from the lesson’s angles and run them through the filters and the swap test. “Fresh pastries every day” drops out — anyone can say that — as does “the best bread in town” — nothing to prove it with. What remains is the promise that fresh pastries appear in the office every morning without the office manager’s involvement. Its proof is the schedule and the baking time."
   ],
   [
    "Testing with objections",
    "We give a list of objections from the conversations: “what if fewer people are in today,” “what if someone doesn’t eat gluten,” “how do we pay by invoice.” The model matches them to the pillars and finds a gap around flexible volume. We add the pillar “easy to change the order the day before” with proof — a clear way to change the order."
   ],
   [
    "Assembling versions for channels",
    "From the hierarchy we assemble a line for an ad, a paragraph for the landing page, a short script for a call and a proposal email to an office manager. We ask the model not to add new promises and to list at the end which pillars were used in each version. We check that all versions say the same thing."
   ]
  ]
 },
 "faq": [
  [
   "What if the product barely differs from competitors?",
   "The difference doesn’t have to be in the product itself. It can be in the segment you serve best, the way you work, service, a guarantee or what you talk about while competitors stay silent. Go back to the market’s message map: sometimes all competitors do the same thing, but no one talks about it. Talking about a topic that matters to customers but is unclaimed is also a difference, provided you actually deliver on it."
  ],
  [
   "Do there have to be three pillars?",
   "Three is a handy rule, not a law. One pillar is usually too little to make a promise believable, while five or more won’t be remembered or repeated by the team. If you have four strong reasons, check whether two of them merge into one. If there’s only one pillar, that’s a reason to look for proof, not to stretch it across three points."
  ],
  [
   "What if several people make the decision?",
   "In B2B sales there’s often the person who uses the product, the person who pays and the person who checks the risks. The main promise stays the same, but each needs their own pillars. Ask the model to lay out for each role what matters most to it, what objections it will have and what proof removes them. This produces a set of materials that helps your contact persuade the others."
  ]
 ]
}, "en");
