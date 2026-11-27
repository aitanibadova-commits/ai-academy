/* English lesson continuation (+5 min): ai-marketing-3-1 (translation of data/ext/ai-marketing/3-1.js). */
Content.ext("ai-marketing-3-1", {
 "s": [
  [
   "A map of clusters and pages",
   "Before writing a new article, check whether you already have a page that answers this cluster. If two pages on the site compete for the same intent, it’s hard for the search engine to choose which to show, and both may lose. Keep a simple table: cluster, main query, page URL. Ask the model to match new clusters to your list of pages and flag overlaps. Make the decision on each overlap yourself."
  ],
  [
   "Update or write a new one",
   "If there’s already a page on the topic, it’s often more worthwhile to update it. Give the model the old article’s text and the new outline for the cluster and ask: “Compare. Which sections of the outline already exist in the article, which are outdated, which are missing?” An updated article keeps its URL and the links it has accumulated. A new page is justified when the intent really is different: for example, the old article is a guide, and now a comparison roundup is needed."
  ],
  [
   "The answer at the start of a section",
   "A reader often comes not for the whole article but for the answer to one question. So it’s useful to start each section with a short direct answer, and only then give details, examples and caveats. This structure is easy to read for both people and systems that look for a fragment with an answer in the text. Add a rule to the brief: “The first one or two sentences of each H2 section answer the question in its heading.” The model follows it well."
  ],
  [
   "Start by auditing what exists",
   "Before planning anything new, look at what’s already published. Export a list of materials from the past year with topics, dates and, if available, key metrics. Ask the model to label it by your rubrics and funnel stages. It will immediately become clear where there’s plenty of material and where it’s empty, and which old texts just need updating instead of being rewritten. Updating a strong piece usually costs less than a new article."
  ],
  [
   "A plan within the team’s capacity",
   "The most common reason a plan fails is that it doesn’t fit into working time. List who makes content and how much time they have, and ask the model to estimate the relative effort of each format: a short post, an article, a video, a webinar. Then let it check whether the plan fits within these limits and suggest what to cut. Fewer pieces published regularly work better than an ambitious plan abandoned mid-quarter."
  ],
  [
   "Each channel has its own role",
   "Channels solve different tasks. Search brings people who have already formulated a question. Social media helps you stay visible and warm up the audience. A newsletter works with those who have already shared their contact and are closest to buying. Describe the role of each of your channels and ask the model to check the plan: do the topic and the call to action match the channel’s role? For example, a “buy now” call in a piece for an awareness-stage search query is usually premature."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an SEO brief for an article about a first aquarium",
  "task": "An online aquarium supply store wants an article for beginners on how to set up a first aquarium. The site already has an old short article about choosing an aquarium and several articles about fish. You need to prepare a brief from which an author, together with a store consultant, will write the article.",
  "steps": [
   [
    "Collecting queries and the cluster",
    "We export queries and volumes from an SEO tool on the topic of setting up an aquarium. We ask the model to clean out irrelevant items and group by intent. We get the cluster “how to set up an aquarium” with questions about preparing water, when to add fish and the equipment needed, plus a separate cluster about choosing an aquarium."
   ],
   [
    "Checking against existing pages",
    "We give the model the list of site pages. It flags an overlap: the old article about choosing an aquarium answers the second cluster. We decide to update it, make the new article about setup and link to it. The fish articles become satellites: we’ll link to them from the section about the first inhabitants."
   ],
   [
    "Looking at the search results",
    "We open the results for the main query: they’re mostly step-by-step guides. We give the model the texts of several strong pages and ask what they all cover and what’s missing. For example, it may turn out that almost no one explains how to tell an aquarium is ready for fish. That’s the place for the consultant’s experience."
   ],
   [
    "Building an outline with answers first",
    "We ask the model for an H1–H3 outline following the setup steps, where each section starts with a short answer. Separately — an FAQ block, title and description. We mark spots for experience: beginners’ typical mistakes in the consultant’s words, photos of a real setup, an equipment table. All figures, such as water parameters, are flagged for a specialist to check."
   ],
   [
    "Adding links and requirements",
    "The final brief: intent, cluster, outline, title and description, links to the updated article about choosing and the fish articles with natural anchor text, the author and consultant as the expert, an alt-text requirement for every photo and a list of facts that need to be confirmed. The brief is ready for the author."
   ]
  ]
 },
 "faq": [
  [
   "How long should an SEO article be?",
   "As long as it takes to fully answer the cluster’s questions, and no longer. There’s no length that by itself earns a place in search results. The pages in the results and your outline provide a guide: if every section is covered and starts with an answer, the length will come out naturally. Padding a text for volume is harmful: the reader leaves without finding the answer, which is worse than a short, precise article."
  ],
  [
   "Can I publish an article written entirely by AI?",
   "The main criterion for search engines is a page’s usefulness and quality for people. Mass-publishing texts without review and without added value for the sake of traffic goes against their anti-spam policies and usually doesn’t work. If the model wrote a draft, a person should check it: facts, accuracy of advice, experience, examples. That part is what makes the article better than dozens of similar ones."
  ],
  [
   "How often should we publish?",
   "There’s no universal answer. What matters more is a regularity the team can sustain all quarter and the quality of each piece. Start with a frequency you’ll definitely keep up and look at the results after a month. If resources remain, add formats. The model can help calculate how many content units you can get out of larger pieces with your current capacity."
  ],
  [
   "Can the model be assigned to write all the texts in the plan?",
   "Drafts, yes, if each unit has a brief, a tone guide and facts. But expert details, examples from practice and your own position must come from people: without them, texts come out generic and similar to others’. A good scheme: the model writes a draft from the brief, and an expert adds experience and checks the facts. Invest the time saved on drafts into that part."
  ]
 ]
}, "en");
