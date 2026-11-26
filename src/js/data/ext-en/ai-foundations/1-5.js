/* English lesson continuation (+5 min): ai-foundations-1-5 (translation of data/ext/ai-foundations/1-5.js). */
Content.ext("ai-foundations-1-5", {
 "s": [
  [
   "A link, but no support",
   "Even when a source is real, the error can hide in the link between it and the claim. A model with web search finds a genuine page but attributes to it a conclusion that isn’t there, or takes a number from a neighboring paragraph about a different period. So the check “the link opens” isn’t enough. The right check is to find the specific passage in the source that supports the claim. Ask the model to give a verbatim quote next to each link: then checking comes down to finding that phrase on the page."
  ],
  [
   "The lost negation",
   "When paraphrasing and summarizing, a model sometimes distorts modality: “may” becomes “must”, “no later than” becomes “no earlier than”, “may be terminated” becomes “is terminated”. The text stays smooth and the error doesn’t stand out, although the meaning is reversed. In legal, financial and medical texts, check exactly these words in the summary: must, may, not, only, no later than, except. Even more reliable is asking for a verbatim quote next to the paraphrase for key terms."
  ],
  [
   "Outdated practices",
   "A model knows what was written about a lot, and more has been written about old solutions than new ones. So it may confidently recommend an outdated method: a software feature replaced long ago, an old report form, a repealed rule or an approach the industry has abandoned. This isn’t exactly a hallucination: it really was so, just a while ago. For anything that changes regularly — legislation, software interfaces, platform requirements — ask the model what date its advice is current for and check against today’s documentation."
  ],
  [
   "Silently skipped instructions",
   "A separate type of error: the model doesn’t break facts but drops part of the requirements — exceeds the length, uses a banned word, forgets one of five sections, addresses the customer too informally. The more requirements in a prompt, the higher the chance one gets lost. Such errors are easiest to catch mechanically: length, presence of sections and banned words can be checked with a formula or a short script. For the rest, a separate step helps where the model checks the finished text against the list of requirements point by point."
  ],
  [
   "Plausible but wrong logic",
   "Models can build convincing arguments, and it is easy to miss a gap in them: the conclusion doesn’t follow from the premises, correlation is presented as cause, a special case is generalized to everyone. Well-formatted text creates a sense of rigor that isn’t there. A habit that helps: for each key conclusion, ask “which exact fact does this follow from?” If the answer is generalities or a fact that isn’t in the input data, the conclusion is hanging in the air, however many arguments surround it."
  ],
  [
   "Signals that it’s time to check",
   "Some features of an answer should raise suspicion by themselves. Overly precise details where there is no way to know them: exact dates, percentages, document titles without a source. Claims that change when you ask again. An answer that matches the expectation you expressed in the question perfectly. References to documents you never provided. None of these signals means an error for certain, but each is a reason to check the fact against the primary source before using it."
  ]
 ],
 "walk": {
  "title": "Walkthrough: reviewing an AI draft of an analytical brief",
  "task": "A manager asked for a two-page brief on how a change in delivery terms will affect the department’s timelines and costs. The draft was prepared with a model from the contract, a cost spreadsheet and correspondence with the supplier. The brief goes to a committee that will make a decision based on it.",
  "steps": [
   [
    "Assess the risk",
    "On the matrix from the lesson, the cost of error is high: a committee decision will rest on the brief. Checking is moderately hard: we have all the source materials. So we check in full, not by sampling, and budget time for it. Breaking the text into types of claims will make the check quick and keep us from missing anything important."
   ],
   [
    "Tag the claims",
    "In a separate request we ask the model to break the draft into claims and tag each: a fact from the contract, a number from the spreadsheet, information from the correspondence, a conclusion or an assumption. For facts and numbers it must give the source and location. Claims without a source go straight onto the suspicious list: either they were invented or the model took them from general knowledge."
   ],
   [
    "Check numbers and facts",
    "We recalculate numbers in the spreadsheet rather than asking the model to: sums, differences, shares — all from the source data. Facts from the contract are checked by clause number, paying special attention to modal words and negations. Information from the correspondence is checked by date: was an old agreement used that was later changed?"
   ],
   [
    "Look for omissions",
    "The most dangerous thing is what the brief leaves out. We make a checklist of topics that must be covered: delivery times, penalties, how prices can change, liability, termination terms. For each topic we ask the model for a quote from the contract or the answer “not found”. Anything found but missing from the brief is assessed: does it change the conclusion?"
   ],
   [
    "Check conclusions and record",
    "For each conclusion we ask which facts it follows from. Unsupported conclusions are rewritten as assumptions or removed. At the end of the brief we add a line stating which documents and which date it is based on. Errors found go into a log: if a type of error repeats, next time we change the prompt in advance."
   ]
  ]
 },
 "faq": [
  [
   "Can I ask another model to check the first one?",
   "Yes, it is a useful second look: another model with a clean context and the role of a picky reviewer often finds what the first missed. But models have similar weak spots and both can go wrong in the same place. So cross-checking models complements, but doesn’t replace, verifying key facts and numbers against the primary source."
  ],
  [
   "If the model has web search on, will hallucinations disappear?",
   "They will become rarer for factual questions, but the risk remains. The model may pick a weak source, misread a page, mix data from different materials or attribute to a source a conclusion that isn’t there. Search makes the answer checkable but doesn’t replace the check itself: open the key links and look for concrete confirmation in them."
  ],
  [
   "How can I spot an invention if I’m not an expert on the topic?",
   "Rely on checkable signs. Ask for a source for every important claim and see whether it exists and says the same thing. Ask the same question in a new chat: invented details often change from one time to the next. Ask the model to mark what it is unsure about. And for decisions with a high cost of error, bring in an expert: the time saved isn’t worth the mistake."
  ]
 ]
}, "en");
