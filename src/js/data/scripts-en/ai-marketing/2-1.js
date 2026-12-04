/* English lesson script and theory: ai-marketing-2-1 (translation of data/scripts/ai-marketing/2-1.js; q — check questions). */
Content.script("ai-marketing-2-1", {
 "lead": "In the first module we built an audience persona, a competitor map and insights from reviews. Now we need to turn that raw material into the main thing: a short unique proposition and a messaging system the team will repeat across all channels. AI works here as a generator of options and a strict critic — but the decision about the position stays with you.",
 "hook": "You ask the model to “come up with a USP for our service” and get ten upbeat phrases: “Your business at a new level,” “Simple, fast, reliable.” Any of them could be put on a competitor’s website and no one would notice the swap. The model tried, but it had nothing to rely on except the most popular advertising templates.",
 "learn": [
  "Build positioning by the formula: for whom, in which category, what benefit and why believe it",
  "Generate and select USPs by verifiable criteria, not by feel",
  "Build a message hierarchy: the main promise, pillars and proof"
 ],
 "s": [
  [
   "A USP starts with data",
   "A unique selling proposition, or USP, is the answer to the customer’s question: why should I choose you rather than an alternative. Without input data, the model answers with a template. So we put the results of the first module into the prompt: the segment and its situation, customers’ words, free positions from the competitor analysis and insights from reviews. The richer the input, the fewer clichés in the answer."
  ],
  [
   "The positioning formula",
   "Before writing copy, fix the position in a one-sentence template: whom the product is for, which category it belongs to, what main benefit it gives, why it can be believed and how it differs from the alternatives. This is an internal document, not a slogan. Ask the model to fill in the template three different ways based on your data, then choose and edit the best version yourself."
  ],
  [
   "Generating from different angles",
   "If you simply ask for “USP options,” the model will produce ten rephrasings of one idea. Set the angles explicitly: through the result for the customer, through removing the main fear, through the difference from the alternative, through the way of working, through proof. For example: “Write two USP options for each angle. Use customers’ words from the quotes block.” That way you see real alternatives, not synonyms."
  ],
  [
   "Four selection filters",
   "A strong USP passes four checks. It matters to the customer, meaning it addresses the job from the persona. It sets you apart: a competitor can’t say the same thing. It’s concrete: it’s clear what exactly the person will get. And it’s provable: you have a fact, a case study or a guarantee. Give the model these criteria and ask it to rate each option against them with an explanation, and to rewrite the weak ones."
  ],
  [
   "The competitor swap test",
   "A simple and tough technique: put a competitor’s name into the wording. If the phrase still sounds true, it isn’t unique. Ask the model to run this test against your competitor matrix: “For each USP option, check whether any competitor from the table could use it. If so, explain why and suggest how to make the wording more specific.”"
  ],
  [
   "A message hierarchy",
   "One phrase isn’t enough: the team needs a system. At the top is the main promise. Under it are three pillars, meaning three reasons to believe the promise. Under each pillar is proof: features, facts, case studies, reviews. Ask the model to assemble such a hierarchy as a table. It will become a shared source for the website, ads, newsletters and sales presentations, and the copy will stop contradicting itself."
  ],
  [
   "Adapting to segments",
   "The main promise stays the same, but different segments care about different pillars. A business owner cares about results, while the employee who will work with the service cares about simplicity. Ask the model: “For each segment from the persona, choose which pillar is primary and rewrite the promise in its words.” That way the messaging becomes flexible without falling apart."
  ],
  [
   "The model as a skeptical customer",
   "Before approval, give the model the role of a skeptic: “You’re a customer from such-and-such segment; you’ve already tried two similar services and were disappointed. Read our promise and pillars and say what you don’t believe and what questions you have.” These objections will show what proof is missing. Remember that this is a rehearsal, not a substitute for testing on real people."
  ]
 ],
 "sx": [],
 "viz": [
  {
   "kind": "flow",
   "title": "From research to messaging",
   "steps": [
    "Input data: segment, insights, free positions",
    "The positioning formula",
    "USP options from different angles",
    "Selection by four filters and the swap test",
    "Hierarchy: promise, pillars, proof"
   ]
  },
  {
   "kind": "table",
   "title": "Four filters for a USP",
   "head": [
    "Criterion",
    "Question to check"
   ],
   "rows": [
    [
     "Importance",
     "Does it address the customer’s job from the persona?"
    ],
    [
     "Difference",
     "Could a competitor say the same thing?"
    ],
    [
     "Concreteness",
     "Is it clear what exactly the customer will get?"
    ],
    [
     "Provability",
     "How will we back up this promise?"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "A template USP and a data-driven USP",
   "bad": "Online bookkeeping that saves your time. Simple, fast, reliable.",
   "good": "File your own reports, even if you’ve never done it before: the service checks every number before submission and explains errors in plain words.\nProof: built-in checking and accountant support in chat.",
   "note": "The second option addresses the customer’s fear from reviews and doesn’t fit the competitors in the matrix."
  }
 ],
 "cs": {
  "title": "Example: a USP for an online language school",
  "before": "The school’s website promised “English with the best teachers at a convenient time.” Almost every competitor in the analysis repeated it nearly word for word.",
  "after": "They gave the model the segment personas, quotes from reviews and the map of competitors’ promises. They generated options from five angles, selected them by the four filters and ran the swap test.",
  "result": "They chose a promise about overcoming the fear of speaking, which came up often in reviews and didn’t appear among competitors. Three pillars with proof were assembled under it."
 },
 "err": [
  "Asking for a USP without data on the audience and competitors — you get advertising templates",
  "Generating “ten options” without angles — you get synonyms of one idea",
  "Choosing the wording you like instead of checking against criteria",
  "Making a promise that can’t be proven by the product, a case study or a guarantee"
 ],
 "why": "A model tends to produce the most typical wording for a category, because it appears most often in texts. Audience data pushes it toward specifics, generation angles force it to look for different ideas, and criteria plus the swap test turn a matter of taste into a check you can explain to the team.",
 "q": [
  [
   "Why does a USP requested without data come out as a template?",
   [
    "The model avoids bold wording out of caution",
    "The prompt is too long, so the model loses the point among extra details about the company",
    "The model has nothing to rely on except the most popular advertising phrases",
    "USPs always come out as templates whoever writes them, so only the delivery matters"
   ],
   2,
   "Results from the persona, competitor analysis and reviews push the model toward specifics."
  ],
  [
   "What is the competitor swap test?",
   [
    "Comparing prices with the nearest competitor",
    "Copying a competitor’s USP and swapping their name for yours to see how it sounds",
    "Surveying a competitor’s customers about your USP",
    "Putting a competitor’s name into the wording: if it still sounds true, the USP isn’t unique"
   ],
   3,
   "A phrase that fits any competitor won’t set you apart."
  ],
  [
   "What does a message hierarchy consist of?",
   [
    "The main promise, three pillars and proof under each",
    "Logo, slogan and brand colours",
    "A full list of all product features by importance",
    "A separate headline for each channel"
   ],
   0,
   "The hierarchy becomes a shared source for the website, ads, newsletters and sales."
  ],
  [
   "Why generate USP options from explicit angles?",
   [
    "To get more text and pick the longest and most detailed of the variants",
    "Otherwise the model produces rephrasings of one idea instead of real alternatives",
    "That way the model keeps to the character limit better",
    "To make each option shorter"
   ],
   1,
   "Angles like result, fear, difference and proof give genuinely different ideas."
  ]
 ]
}, "en");
