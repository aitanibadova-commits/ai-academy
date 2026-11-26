/* English lesson continuation (+5 min): ai-foundations-3-4 (translation of data/ext/ai-foundations/3-4.js). */
Content.ext("ai-foundations-3-4", {
 "s": [
  [
   "Rewrite the question before searching",
   "Users ask briefly and colloquially: “how much holiday do I get if I started in March?” Documents aren’t written that way, and search finds the wrong thing. A simple step helps: before searching, the model rewrites the question into one or more search queries in the language of the documents. “Calculation of annual paid leave for an incomplete year of service”, “leave pro rata to time worked”. If you do RAG by hand, the same technique works for you: ask the model which terms the policies would use for this question and search with them."
  ],
  [
   "Questions RAG can’t answer",
   "Search finds the few most similar passages, not all relevant ones. So RAG answers “what does the supplier contract say about penalties” well but “how many of our contracts include a penalty clause” badly. The second needs a pass through the whole base. Such questions about counts, completeness and comparison are solved differently: first extract the needed fields from every document into a table, as in the lesson on schemas, then calculate from the table. The tell-tale words are “all”, “how many”, “which of”."
  ],
  [
   "Search-friendly documents",
   "Answer quality often hinges not on the model but on the documents themselves. A passage saying “see the clause above” or “in this case the deadline is shortened” loses its meaning after chunking: which clause, which case? It helps to add the document title and heading path to each chunk: “Travel policy, section 4, daily allowance”. Internal abbreviations should be spelled out at least once or put in a glossary. Frequent questions are best written up as a separate Q&A document: search finds such passages especially accurately."
  ],
  [
   "Web search is RAG too",
   "When a chat assistant searches the internet, it does the same thing: finds pages and answers from them. So the risks are the same. Search may have found a retelling instead of the primary source, an outdated article or a page about something else entirely. The model may misrepresent what the page says. The rule is simple: for an important fact, open the link and find the passage with your own eyes. Check the publication date and the author. For laws, standards and official rules, ask for a link to the primary source, not a news item."
  ],
  [
   "A log of unanswered questions",
   "The answer “this isn’t in the documents” isn’t a failure but a valuable signal. If the assistant serves a team, collect such questions in a log. Once a week the base owner reviews it and sorts entries into three groups. The document exists but search didn’t find it — fix the chunking or add synonyms. There is no document but the question is frequent — write one. The question is outside the assistant’s scope — clarify in the instructions where to send it. This way the knowledge base grows from real needs rather than guesses."
  ],
  [
   "An owner and an update routine",
   "A knowledge base goes stale quietly. A policy was updated and an email sent out, but the old edition stayed in the assistant’s project, and it keeps confidently quoting it. So the base needs an owner and a simple rule: a new document enters the base at the same time as the announcement, and the old edition is deleted or marked as superseded. Once a quarter it is worth going through the document list and checking dates. Watch for copies separately: the same file uploaded twice in different versions is a common source of contradictions."
  ]
 ],
 "walk": {
  "title": "Walkthrough: answering a customer about warranty terms",
  "task": "A customer asks whether the warranty covers an equipment failure eleven months after purchase if repairs were done by a third-party technician. The answer depends on three documents: the supply contract, the general warranty service policy and an addendum agreed with this customer.",
  "steps": [
   [
    "Gather and select the documents",
    "First we find all three documents and check that they are the current editions: we look at dates and status. They don’t all need to go into the chat in full: if the contract is long, we take the sections on warranty, terms and liability. But the addendum goes in whole, because that is where general terms are most often changed for a specific customer."
   ],
   [
    "Label the sources",
    "Each document is wrapped in a clear label with its title and date, for example “Supply contract, edition of such-and-such date” and “Addendum No. 2”. The instruction states the priority: the addendum overrides the contract, the contract overrides the general policy. This way the model won’t choose between contradictions at random and will show which rule it applied."
   ],
   [
    "Write the request with answer rules",
    "We ask for the customer’s two questions to be answered separately: the warranty period and the effect of third-party repair. Each conclusion needs a verbatim quote with the document title and clause. If a condition isn’t in the documents, say so rather than filling in with general norms. At the end — a list of what needs clarifying with the customer, such as the documented purchase date."
   ],
   [
    "Check quotes in the original",
    "We search for every quote in the source document. We look not only at whether it exists but at its surroundings: is there a nearby proviso like “except in cases where” that the model didn’t quote? That is exactly where conditions about third-party repairs hide. If a quote can’t be found verbatim, the conclusion is treated as unverified and rechecked by hand."
   ],
   [
    "Prepare the customer reply as a separate step",
    "The verified conclusions go to the model as a new task: write the customer a polite reply in plain language, referring to contract clauses, without internal details and without promises beyond the documents. Separating the steps matters: in the first we aimed for accuracy, in the second for clarity. Mixing them in one request lets smooth text swallow the provisos."
   ]
  ]
 },
 "faq": [
  [
   "How is RAG different from uploading files to a chat service project?",
   "The principle is the same: the model answers from your documents, not from memory. The difference is who selects the passages and how. When there are few files, the service may pass them to the model whole; when there are many, it searches them itself, and you don’t always see what got into the context. So the lesson’s rules apply in projects too: require quotes, allow the answer “not in the documents” and check important conclusions against the source."
  ],
  [
   "Wouldn’t it be better to fine-tune a model on our documents?",
   "For facts, usually not. Fine-tuning changes a model’s style, format and behavior well, but doesn’t give a reliable way to reproduce specific clauses and deadlines exactly. Documents also get updated, and retraining the model each time is slow and complex. RAG solves this more simply: replace the document and the answer changes, and every answer has a source. Fine-tuning is worth considering later, for style and format tasks."
  ],
  [
   "Can RAG eliminate inventions completely?",
   "No. RAG reduces them noticeably, but the model can still misstate a passage, merge two different clauses or supplement the answer with general knowledge. That is why quotes checkable by text search, permission to say “I don’t know” and human spot-checks of answers matter. The higher the cost of error, the more answers get checked, and for decisions with legal consequences the assistant’s answer is a draft, not a conclusion."
  ]
 ]
}, "en");
