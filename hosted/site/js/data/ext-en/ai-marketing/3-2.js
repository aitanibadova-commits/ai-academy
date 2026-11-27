/* English lesson continuation (+5 min): ai-marketing-3-2 (translation of data/ext/ai-marketing/3-2.js). */
Content.ext("ai-marketing-3-2", {
 "s": [
  [
   "Search and feed are different genres",
   "In search advertising, the person has already formulated a need, and the ad responds to their query. So the headline repeats the essence of the query and immediately says why to choose you. In a social media feed, the person isn’t looking for anything, and the copy must first interrupt the scrolling and only then explain. State the genre in the prompt explicitly: “This is a search ad for such-and-such query” or “This is copy for a visual in the feed for a cold audience.” Without this, the model writes something in between that works poorly in both places."
  ],
  [
   "Headlines that combine into pairs",
   "Many platforms can combine uploaded headlines and descriptions themselves, showing them in different pairings. That means each headline must make sense on its own and not contradict any description. Ask the model to check the set: “Go through every headline-plus-description pair and find combinations where the meaning repeats, breaks or contradicts itself.” Repetition is especially common: two elements in a row say the same thing in different words, and the space is wasted."
  ],
  [
   "The promise matches the page",
   "An ad makes a promise, and the first visible part of the page must confirm it. If the copy says “free trial lesson” but the landing page first shows a pricing grid, the person decides they’ve been misled and leaves. Give the model the ad copy and the page’s first screen and ask: “For each ad, find where the page confirms its promise. Flag ads whose promise isn’t visible on the first screen.” That way you catch the gap before launch, not through a conversion failure."
  ],
  [
   "A call to action for the funnel stage",
   "The same call to action doesn’t suit everyone. A cold audience seeing you for the first time finds it hard to “sign up” right away — it’s easier to “see the program” or “take a level test.” A warm audience that has already been on the site needs a direct, specific step. State in the prompt which stage the reader is at, and ask for a call to action matching that stage for each ad. It’s one line in the prompt, but it changes the whole tone of the copy."
  ],
  [
   "Objections for a warm audience",
   "A person who looked at the page and left already knows what you offer. Repeating the same thing to them is pointless. They need an answer to the reason they didn’t buy. Take the objections from the review analysis in the first module and ask the model to write retargeting ads where each removes one objection: too expensive, no time, not sure it will suit me. Each such ad is a separate hypothesis about what keeps people from buying."
  ],
  [
   "The next generation after a test",
   "When a test is over, give the results back to the model. Give it the table of ads with their metrics and ask: “Describe how the best ads differ from the worst in angle, specificity and call to action. Propose a new generation of variants that develops the strong angle but doesn’t copy the winner.” It’s important to ask for development of the hypothesis, not rephrasing: ten synonyms of the best headline won’t show anything new."
  ]
 ],
 "walk": {
  "title": "Walkthrough: search ads for online bookkeeping",
  "task": "An online bookkeeping service for sole proprietors is launching search ads for queries about filing reports and paying taxes. You need a set of headlines and descriptions that the platform will combine itself, with clear hypotheses for testing and no promises that aren’t in the brief.",
  "steps": [
   [
    "Grouping queries by intent",
    "First we ask the model to sort the list of search queries into groups by intent: the person wants to figure it out themselves, is looking for someone to do it for them, or is afraid of missing a deadline. Each group gets its own ads, because the answer to “how to file a report” differs from the answer to “who will file the report for me.” This protects against one universal text for every case."
   ],
   [
    "Gathering facts and limits",
    "We put into the prompt the key message and proof from the brief, the current length limits from the platform’s help pages and the rule: only facts from the brief, no guarantees or numbers that aren’t there. Separately we write bans on promising tax outcomes: this is a sensitive topic, and wording here must be checked by a lawyer, not the model."
   ],
   [
    "Generating elements for combinations",
    "For each group we ask for several headlines from different angles and several descriptions, labeled with the angle and length. We add requirements: each headline makes sense without a description, at least one headline contains the essence of the group’s query, and descriptions don’t repeat headlines. The model outputs a table, and we immediately double-check length with a formula."
   ],
   [
    "Checking pairs and the page",
    "We ask the model to go through headline-description combinations within a group and find repetitions and contradictions. Then we give it the text of the first screen of the page the ad leads to and check that every promise is confirmed there. An ad about “we’ll file the report for you” shouldn’t lead to a page that opens with do-it-yourself instructions."
   ],
   [
    "Recording hypotheses",
    "We format the final set as a table: query group, angle, headline, description, hypothesis. For example, the hypothesis for the “afraid of missing a deadline” group: a peace-of-mind angle works better than a savings angle. We keep the table next to the hypothesis log so that after the test we can give it back to the model with the results and create the next generation."
   ]
  ]
 },
 "faq": [
  [
   "Can I compare myself with competitors in an ad?",
   "Carefully. Advertising law in many countries prohibits unfair comparison and disparaging mentions of competitors, and superlatives require substantiation. The model doesn’t know these rules for your situation. It’s safer to talk about your own concrete advantages without direct comparison, and to show any comparative wording to a lawyer before launch."
  ],
  [
   "How do I avoid getting the same copy as everyone writing with AI?",
   "Identical copy comes from identical inputs. What makes the difference is your own materials: concrete product proof, real customer phrases from reviews, your tone of voice with its vocabulary and bans. The more the prompt contains that competitors don’t have, the fewer clichés in the answer. Human editing helps too: one precise detail you added stands out more than a dozen generated variants."
  ],
  [
   "How many variants should I upload to the ad account?",
   "As many as you can honestly evaluate. If there are many variants and few impressions, each gets too little data, and the winner is determined by chance. Fewer variants with explicit hypotheses are better than many similar ones. Platforms’ technical limits on the number of elements differ and change; check them in the help pages rather than asking the model."
  ],
  [
   "Formal or casual address — how do I decide?",
   "This is a decision for the brand’s tone of voice, not for an individual ad. If it’s fixed in the guidelines, write the rule into the prompt explicitly, otherwise the model will mix styles of address from variant to variant. If there’s no rule, it’s worth adopting one once for all communication rather than testing it in ads: inconsistent address between ads and the website looks careless."
  ]
 ]
}, "en");
