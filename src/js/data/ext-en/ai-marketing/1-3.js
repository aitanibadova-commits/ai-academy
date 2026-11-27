/* English lesson continuation (+5 min): ai-marketing-1-3 (translation of data/ext/ai-marketing/1-3.js). */
Content.ext("ai-marketing-1-3", {
 "s": [
  [
   "The customer journey at a competitor",
   "A website shows the storefront, but much about a competitor is only visible from inside. Subscribe to their newsletter, go through free sign-up if it’s open to everyone, save the welcome emails and in-product tips. Then give the model the collected texts in order and ask: “Describe how the competitor guides a new customer: which steps, which promises at each step, where it asks for payment.” This is often exactly where you see what the competitor is betting on."
  ],
  [
   "The logic of pricing, not the prices",
   "Competitors’ numbers change quickly, while the logic of packaging stays for a long time. Give the model the text of the pricing page and ask not “how much does it cost” but “how is it structured”: what they charge for — users, volume or features, what they give away for free, which plan is presented as the main one, what limits push people to upgrade. Such a breakdown shows which customer the competitor considers its main one and how it makes money."
  ],
  [
   "Competitors’ ads",
   "Ads speak about positioning more honestly than a home page: money is paid for each one, so only messages the company believes in remain. Some ad platforms have public ad libraries where you can see a specific advertiser’s active ads. Collect the texts and ask the model to group them by promise and segment. A promise that repeats for a long time is most likely working."
  ],
  [
   "Who writes reviews",
   "Not all customers leave reviews. Those who are very satisfied or very dissatisfied write more often, as do those who were asked to, for example for a bonus. The calm majority stays silent. So topic frequencies in your labeling describe people who write reviews, not all customers. Keep this in mind in your conclusions, and if possible, supplement reviews with sources without this skew: short post-purchase surveys or conversations with regular customers."
  ],
  [
   "Suspicious reviews",
   "Some reviews are templated: identical structure, generic praise without details, many entries in a short period. The model can help find them: “Flag reviews that look templated or written to one pattern, and explain the signs.” But don’t delete them automatically: honest short reviews will be among those flagged. Look through the list yourself and exclude only the obvious cases from the analysis, noting how many and why."
  ],
  [
   "Spot-checking the labeling",
   "The model labels quickly but may confuse topics or miss irony or slang. Check the quality before counting. Take a few dozen random reviews, label them yourself with the same topic list and compare with the model’s labeling. Where you disagree, find the reason: most often a topic’s definition is unclear. Refine it, relabel the disputed topic and only then count the frequencies."
  ]
 ],
 "walk": {
  "title": "Walkthrough: competitors of an online fresh-roasted coffee store",
  "task": "A small roastery sells beans through its own website and wants to understand how to stand out from other online coffee sellers. You need to analyze five notable competitors, take into account alternatives like supermarket coffee and capsules, and find a position that can be proven and is hard to copy.",
  "steps": [
   [
    "Collecting primary sources",
    "We save the texts of home pages, delivery and subscription pages, welcome emails after subscribing to newsletters and the ads we found. We tag each fragment: whose it is, where it came from and when. For supermarket coffee and capsules we take not brand websites but shoppers’ discussions: what they like and what irritates them."
   ],
   [
    "Breaking down by scheme and packaging",
    "We run the pages through the lesson’s prompt with quotes and separately ask it to analyze the logic of the offer: is there a subscription, what is the value based on, what’s promised about freshness and delivery. The matrix may reveal that almost everyone talks about bean varieties and origin, and almost no one about how to choose coffee for your brewing method."
   ],
   [
    "Building the map",
    "We choose axes from the persona: for example, “you need to know coffee — suits a beginner” and “one-off purchase — regular deliveries.” We ask the model to place competitors strictly according to the matrix and explain each placement. It’s clear that the “beginner-friendly with regular deliveries” corner is almost empty. That’s a candidate, but not yet a decision."
   ],
   [
    "Testing with a counter-move",
    "We give the model the role of the strongest competitor’s marketer and ask how they’d respond if we started saying “we’ll match coffee to your coffee maker.” If the answer is just to add that phrase to their site, the position is weak. If responding requires a matching service and trained support, and we have them, the difference rests on the product."
   ],
   [
    "Recording the conclusion on one page",
    "The result is a short document: the circle of competitors, the matrix with links, the map, the chosen candidate position, how we’ll prove it and what still needs checking with customers. This sheet becomes the input for the USP lesson, so we keep it next to the audience persona."
   ]
  ]
 },
 "faq": [
  [
   "How many competitors should I analyze?",
   "Enough to cover those the customer actually considers when choosing. Usually that’s a few direct competitors, one or two indirect ones and the main alternative like “do it yourself.” The persona, customer questions in sales and reviews where people compare you with someone help identify the circle. Analyzing everyone is pointless: a matrix of twenty rows doesn’t give more conclusions than one of six."
  ],
  [
   "Perplexity gave a link, but the page says something different. Why?",
   "The search model may have relied on an old version of the page or someone else’s retelling, or conveyed the meaning inaccurately. That’s exactly why the lesson’s rule works this way: a link is a reason to open the source, not proof. Only what you’ve seen on the page yourself goes into the matrix. If the discrepancy matters, record the check date so you know later how fresh the data is."
  ],
  [
   "There are only a few dozen reviews. Is labeling worth it?",
   "Yes, but the conclusions will be more modest. With a small body, counting frequencies is almost meaningless, but wording, use cases and unexpected reasons for dissatisfaction are clearly visible. Use them as hypotheses and interview material. Draft the topic list anyway: when there are more reviews, you’ll continue labeling by the same rules, and the data will add up."
  ],
  [
   "Can I upload the whole file at once instead of batches?",
   "For counting based on finished labeling — yes: in ChatGPT you can upload a table and ask it to count with code. But semantic labeling of a large body in one request is often more superficial: the model skips rows or labels the end worse than the beginning. Batches give even quality and let you check each part. If you do upload the whole file, check that every row has been labeled."
  ]
 ]
}, "en");
