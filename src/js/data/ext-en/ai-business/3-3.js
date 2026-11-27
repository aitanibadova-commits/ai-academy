/* English lesson continuation (+5 min): ai-business-3-3 (translation of data/ext/ai-business/3-3.js). */
Content.ext("ai-business-3-3", {
 "s": [
  [
   "An article template",
   "When all articles are structured the same way, they’re easier to write, check and find. A convenient structure: the title is the question in the customer’s words. Applicability: which rate plans, products or regions it covers. A short answer in one or two sentences. Details and steps, if needed. Exceptions. And a separate line: in which cases the question is passed to an operator. The last point is especially useful for the model: it says plainly where what it can tell the customer itself ends."
  ],
  [
   "Customers’ words in the article",
   "A customer asks “why was I charged twice,” while the article is called “Duplicate debit of funds.” Semantic search often bridges such a gap, but not always. A line in the article with typical customer wordings helps: three to five versions of how the question sounds in real requests. It’s better to take them from a request export than to make them up. The model can help: give it the article and a batch of requests on the topic and ask it to list the words customers use to describe the same problem."
  ],
  [
   "Tables and conditions",
   "Rates and timelines are often stored in large tables. When the base is cut into fragments, such a table can break apart: a row of numbers ends up in a fragment without the column headers, and the model can’t tell what’s what. Keep tables small, one topic each, with clear column names and a caption saying what they apply to. Duplicate important conditions in text nearby. For example, instead of one general delivery table, make a separate article for each delivery method."
  ],
  [
   "Several questions in one email",
   "A customer often asks about several things at once: where the order is, whether the address can be changed and why the wrong receipt arrived. The model readily answers the first question and loses the third. Ask it to first list all the customer’s questions, then answer each in the same order. In the operator note, let it mark which questions have an answer in the base and which don’t. It’s easier for the operator to check completeness against a list than to reread the customer’s whole email."
  ],
  [
   "Conversation history",
   "If a request continues a dialogue, a draft without history will repeat what the customer has already been told or contradict it. Pass the model the ticket’s previous messages and ask it to take into account what has already been promised and which steps the customer has already taken. A long history can first be condensed into a short summary with a separate call. An important rule: if an operator promised something in the history, the draft must not contradict it without a note for the operator."
  ],
  [
   "How to say “no”",
   "The hardest replies are refusals: a return isn’t possible, the deadline has passed, the service isn’t included in the plan. The model tends either to soften a refusal into vagueness or to write it curtly. Set a structure: briefly acknowledge the situation, say directly what can’t be done, give the reason according to the article’s rule and offer what is possible. For example, an exchange or a discount instead of a return, if the base allows it. If the base has no alternative, the model doesn’t invent one."
  ]
 ],
 "walk": {
  "title": "Walkthrough: turning the delivery section into a knowledge base",
  "task": "An online store has a large “Delivery” document that different people have added to over the years: methods, timelines by region, cost, handling damaged parcels. They want to connect it to the operators’ assistant. You need to turn the document into articles the model will work with reliably.",
  "steps": [
   [
    "Collecting customer questions",
    "We export delivery requests from the last month and ask the model to group them by question: when will the order arrive, how much is delivery to a region, what to do if a parcel is damaged, can the address be changed. We get a list of questions, sorted by frequency in a spreadsheet. This list becomes the table of contents of the future section."
   ],
   [
    "Finding contradictions in the document",
    "We give the model the original document and ask it to find statements that contradict each other, with quotes. The model finds two different deadlines for damage claims and a mention of a carrier the store no longer works with. The section owner, the head of logistics, decides which versions are correct and marks what to remove."
   ],
   [
    "Rewriting into articles by template",
    "We ask the model to split the corrected document into articles, one per question from our list, following the template: question, applicability, short answer, details, exceptions, when to pass to an operator. The regional cost table is split into small tables by delivery method. We add customer wordings from the export to each article."
   ],
   [
    "Checking against the source",
    "In a separate request we ask the model to list all the conditions and timelines from the original document and mark which article each ended up in. Two conditions didn’t land anywhere: a special procedure for bulky items and a rule about how long parcels are held at a pickup point. We add them to articles, and the owner reads each one before publication."
   ],
   [
    "Testing on real questions",
    "We take new delivery requests that weren’t in the export and run them through the assistant. For each, we check whether the right article was found and whether the answer is correct. Questions without an answer go on the list of missing articles. We give each article a next-review date and agree that any change in delivery conditions starts with editing the article."
   ]
  ]
 },
 "faq": [
  [
   "How many articles do you need to start?",
   "You don’t need to cover everything at once. Start with the topics that come up most often in requests: usually a small group of questions makes up most of the flow. Write articles for them, connect the assistant only to those topics, and let other questions go straight to operators. The list of questions the base couldn’t answer will show what to write next. That way the base grows according to real need rather than an imaginary table of contents."
  ],
  [
   "Can we just connect the FAQ section from the website?",
   "As starting material, yes, but rarely as a finished base. A website section is written for customers and often omits exceptions, internal rules and cases where an operator is needed. Besides, it can be marketing in tone and isn’t always updated on time. Use it as a basis, check it for contradictions with internal policies, add exceptions and applicability, and assign owners."
  ],
  [
   "Won’t operators forget how to answer on their own?",
   "There is a risk, especially for newcomers who see only ready drafts from day one. Several things help. In the first weeks, newcomers write some replies themselves and compare them with the draft. The note with an article reference teaches where to look for the rule. And hard cases where the draft didn’t work are reviewed by the team. The goal is for the draft to remove the routine of typing, not to replace understanding the rules."
  ],
  [
   "When can we move to automatic sending?",
   "Only for narrow topics, and after edit data over a sufficient period shows that drafts on that topic are almost always sent unchanged. Even then, start with simple replies, such as acknowledging receipt of a request or an order status from system data. Keep sampled review and escalation for anything outside the topic. We’ll discuss escalation rules in detail in the next lesson."
  ]
 ]
}, "en");
