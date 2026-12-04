/* English lesson script and theory: ai-business-3-3 (translation of data/scripts/ai-business/3-3.js; q — check questions). */
Content.script("ai-business-3-3", {
 "lead": "AI in support is exactly as good as the knowledge base it answers from. In this lesson you’ll first put the base in order — one topic, one article, a date and an owner — and then set up draft replies that an operator checks and sends, while the operator’s edits show what to improve in the base and the prompt.",
 "hook": "You connected a model to the support knowledge base, and it confidently told a customer about the return period. Only it used the rules from two years ago: the old article sat next to the new one, and no one knew which was in force.",
 "learn": [
  "Prepare a knowledge base for AI: one topic per article, a date, an owner and no contradictions",
  "Set up draft replies strictly from the base, with notes for the operator",
  "Use operators’ edits as the main signal for improving the base and the prompt"
 ],
 "s": [
  [
   "How the model uses the base",
   "There are two main ways to give a model your knowledge. A small base can be uploaded in full to a Claude or ChatGPT project, and the model will read it along with the question. For a large base, RAG — retrieval followed by generation — is used: the system first finds a few relevant fragments, and the model answers from them. In both cases the model sees the text of the articles, not your intent, so the quality of the text is everything."
  ],
  [
   "One question, one article",
   "A long document called “All about delivery” works poorly with search: the retrieved fragment contains a piece about timelines without the conditions they apply to. Split the base into articles, each answering one customer question: “How to return a product of proper quality,” “Delivery times to regions.” Phrase the article title the way a customer would ask it."
  ],
  [
   "Finding contradictions",
   "Before connecting the base, ask the model to check the base itself. Upload the articles on one topic and give the task: “Find statements that contradict each other — timelines, amounts, conditions. For each contradiction, name both articles and give quotes.” The model doesn’t know which version is correct, but it quickly finds places where there’s more than one version. The decision on the correct version is made by the article owner."
  ],
  [
   "The base lives with the business",
   "Rules change: a new rate plan, a different carrier, a seasonal promotion. If the base doesn’t keep up, the model confidently answers from outdated data. Build updating into the process: any rule change includes editing the article, and every article has a next-review date. Regularly go over the questions where the model answered “not in the base”: they’re a constant stream of new and refined articles."
  ],
  [
   "A draft, not an auto-reply",
   "Draft mode changes the cost of an error. If the model misunderstood the question, the operator will notice and fix it before sending. Meanwhile the main savings remain: reading and fixing a ready text is faster than finding the rule and writing a reply from scratch. Automatic sending is worth discussing later, and only for a narrow set of questions where draft quality stays stable for a long time."
  ],
  [
   "Answer only from the base",
   "The main rule of a draft: answer from the retrieved knowledge base articles, not from the model’s general knowledge. In the prompt it sounds like this: “Use only the information from the articles below. State which article the answer relies on. If the articles don’t contain the answer, don’t write one; tell the operator what’s missing.” The article reference lets the operator check the draft in seconds."
  ],
  [
   "The voice of support",
   "Set the reply’s tone in a separate block of instructions: how to address the customer, how to acknowledge a problem without excessive apologies, which phrases are forbidden, how to end the email. Add two or three model replies from the best operators. Separately describe a reply to an irritated customer: first acknowledge the specific problem, then the solution and timeframe, without the boilerplate “we apologize for any inconvenience.”"
  ],
  [
   "Edits are the main signal",
   "Every operator edit is free quality labeling. Save the draft and the sent version. Once a week, pass the model the “draft — final” pairs and ask it to group typical edits: wrong fact, wrong tone, extra text, missed question. Wrong facts lead to fixing the knowledge base; tone and structure problems lead to fixing the prompt."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "An article that works well for a model",
   "bad": "Returns\nAs stated above, in this case the period is the same, except for the situations in section 3.",
   "good": "How to return a product of proper quality (online orders)\nApplies to: all orders with delivery.\nRule: <return period and conditions>.\nExceptions: <list>.\nOwner: head of support. Reviewed: <date>.",
   "note": "The article answers one question and makes sense without neighboring sections."
  },
  {
   "kind": "flow",
   "title": "The draft preparation chain",
   "steps": [
    "Classification: topic, urgency, tone, number of questions",
    "Search for base articles and order data",
    "A draft only from what was found, with a reference",
    "A note for the operator: what to check",
    "The operator edits and sends; the edit is saved"
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for finding contradictions and gaps",
   "text": "Below are knowledge base articles on the topic “Returns” in <article> tags.\nTask 1. Find statements that contradict each other:\ntimelines, amounts, conditions, exceptions.\nFor each: both articles, both quotes, what differs.\nTask 2. Below is a list of customer questions in <questions> tags.\nFor each, answer: “answered” (with the article title)\nor “no answer”.\nDon’t decide which version is correct and don’t invent rules."
  }
 ],
 "cs": {
  "title": "Example: an online store’s support base",
  "before": "Support documents sat in a shared folder: policies from different years, operator notes, long instructions. The AI assistant mixed old and new conditions.",
  "after": "The model found contradictions between documents, and the owners chose the current versions. The base was rewritten as “one question, one article” articles with applicability, an owner and a review date, and a month of requests was run through it.",
  "result": "The assistant stopped citing outdated rules, and the list of unanswered questions became a plan for new articles. Editing the base became a mandatory part of any rule change."
 },
 "err": [
  "Connecting a folder of documents to the model without cleaning up versions and contradictions",
  "Writing long documents about everything at once instead of articles for a single question",
  "Turning on automatic sending before draft quality has been confirmed by data",
  "Letting the model answer from general knowledge rather than from base articles"
 ],
 "why": "A model answers from the text it’s shown and can’t tell a current rule from an outdated one if the text has no signs of it. Single-question articles are found better by search, self-containment protects against losing conditions, and metadata and owners make the base’s freshness manageable.",
 "q": [
  [
   "Why is a long “All about delivery” document bad for AI?",
   [
    "A long document is more expensive to process for every question",
    "Models can’t read long texts and cut them off entirely after the first page or so",
    "It has no clear title, so search can’t work out the document’s topic from its name alone",
    "A retrieved fragment can contain timelines without the conditions they apply to"
   ],
   3,
   "Articles that answer one question each are found better by search and make sense on their own."
  ],
  [
   "Who decides which version is correct when contradictions are found?",
   [
    "The article owner",
    "The model, by the most recent date in the text",
    "The operator who answers this topic most often",
    "A majority vote in the support team"
   ],
   0,
   "The model quickly finds conflicting versions but doesn’t know which one is in force."
  ],
  [
   "What should a draft do if the base has no answer?",
   [
    "Answer from the model’s general knowledge",
    "Not write an answer and tell the operator what’s missing",
    "Answer from a similar article, warning the customer",
    "Send the customer a link to the site and close the request without an operator"
   ],
   1,
   "The answer must rely only on base articles, with a reference the operator can check."
  ],
  [
   "What do operators’ edits to drafts give you?",
   [
    "A reason to cut operator headcount",
    "Grounds for penalising operators who edit too often",
    "Free quality labeling for improving the base and the prompt",
    "Data for the provider to fine-tune the model"
   ],
   2,
   "Wrong facts lead to fixing the base; tone and structure problems lead to fixing the prompt."
  ]
 ]
}, "en");
