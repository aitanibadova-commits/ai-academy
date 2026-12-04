/* English lesson script and theory: ai-business-1-1 (translation of data/scripts/ai-business/1-1.js; q — check questions). */
Content.script("ai-business-1-1", {
 "lead": "Before building AI into company processes, you need a sober view of what generative models do well, where they make mistakes and what they can’t do at all. This protects you from two expensive extremes: expecting miracles from AI and abandoning it after the first error. This lesson gives you the map of capabilities and limits that the rest of the course builds on.",
 "hook": "In a meeting, one executive says AI will replace half the department this year. Another describes how a model invented figures in a report and proposes banning it altogether. Both are partly right and both are wrong. And the decision on whether to bring AI into customer support has to be made by the end of the month.",
 "learn": [
  "Tell apart tasks where generative AI is strong from those where it is unreliable",
  "Explain the main limitations of models to colleagues in plain words",
  "Assess a task with two questions: can the result be checked, and what does an error cost"
 ],
 "s": [
  [
   "What models do well",
   "Generative models are strong at working with language: drafting emails and documents, shortening long texts, extracting data from free text, classifying requests, translating, answering questions about the materials you provide, and helping write code and formulas. What these tasks share: the result is text or structure that a person can quickly read and check."
  ],
  [
   "Where they go wrong",
   "Models can confidently invent facts, figures and references, especially when the data they need isn’t in front of them. They make mistakes in exact calculations when they compute “in their head”. They don’t know about events after their training date unless connected to search. And they don’t know your internal rules, customers and agreements until you provide them. None of this is a reason to give up — it is a reason to design the work around these properties."
  ],
  [
   "What AI doesn’t do",
   "A model does not make decisions with accountability. It doesn’t know what matters for your strategy, doesn’t sense the relationship with a key client and isn’t answerable to the law. A model can prepare options, arguments and drafts, but the decision and the responsibility for it stay with people. If a process has no person accountable for the result, that is not automation — it is a risk."
  ],
  [
   "Can the result be checked?",
   "The first question for any task: can the result be checked quickly? An employee reads a draft email in a minute. Fields extracted from an invoice are compared with the document. But a year-long demand forecast or a legal assessment of a new contract takes a long time to verify and needs an expert. The easier the check, the safer and more profitable it is to give the task to AI."
  ],
  [
   "The cost of an error",
   "The second question: what happens if AI gets it wrong? An awkward phrase in a social post is minor — someone will fix it. A wrong amount on a customer invoice or an incorrect answer about a warranty is already a complaint. A mistake in medical or legal advice can be very costly. Put the two questions together and you get a simple map: start with tasks where checking is easy and errors are cheap."
  ],
  [
   "An assistant, not a replacement",
   "In most companies today AI pays off as an employee’s assistant rather than a replacement. It removes routine — the first draft, searching documents, tagging, summaries — while the person does what requires judgment and relationships. This setup pays back faster and is safer: the employee stays accountable and AI saves them time. Full automation is possible, but in narrow, easily checked tasks."
  ],
  [
   "Company data and rules",
   "A model becomes useful for business when it gets your context: the knowledge base, catalog, policies, customer history. Without it, it answers in generalities. So much of the work of adoption is not choosing a model but preparing data: an up-to-date knowledge base, clear rules, access to the right systems. Plus security questions: which data may be shared, and with which service."
  ],
  [
   "Capabilities keep changing",
   "Models are evolving fast: what was unreliable a year ago may work well today. So judge capabilities not by articles and other people’s stories but by trying them on your own tasks and data. A small test on twenty real examples tells you more than any promise. And revisit your conclusions from time to time: a task you postponed may become a good fit in six months."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Task map: checking and cost of error",
   "head": [
    "Task",
    "Checking",
    "Error",
    "What to do"
   ],
   "rows": [
    [
     "Drafts, summaries, tagging",
     "Easy",
     "Cheap",
     "Start here"
    ],
    [
     "Invoices, warranty answers",
     "Easy",
     "Costly",
     "AI with mandatory review"
    ],
    [
     "Ideas, market research",
     "Hard",
     "Cheap",
     "Try with care"
    ],
    [
     "Legal and medical assessments",
     "Hard",
     "Costly",
     "Expert only"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "Strengths and weaknesses of models",
   "bad": "Weak without preparation:\nexact facts from memory, mental arithmetic, recent events, your internal rules, accountable decisions.",
   "good": "Strong:\ndrafting texts, shortening and extraction, classification, translation, answers from provided documents, help with code and formulas.",
   "note": "Weaknesses are covered by data, code for calculations and human review."
  },
  {
   "kind": "flow",
   "title": "How to assess a task for AI",
   "steps": [
    "Is it work with language or structure?",
    "Can the result be checked quickly?",
    "What does an error cost?",
    "Which company data is needed?",
    "Test on 20 real examples"
   ]
  }
 ],
 "cs": {
  "title": "Example: deciding on AI in customer support",
  "before": "Leadership argues between “we’ll replace the team” and “we’ll ban it”. The decision keeps slipping, while employees use random services with no rules.",
  "after": "Support tasks are placed on the map: draft replies from the knowledge base — right away, with operator review; compensation answers — people only. A test on real requests.",
  "result": "The decision is based on test results rather than opinions, AI is used where checking is easy, and employees work under clear rules."
 },
 "err": [
  "Expecting AI to fully replace employees in tasks that need experience and accountability",
  "Dropping AI after a single mistake instead of designing a review step",
  "Giving AI tasks whose results are hard to check and whose errors are costly",
  "Judging capabilities by other people’s stories instead of a test on your own data"
 ],
 "why": "Generative models predict plausible text, so they are strong at language tasks and weak where you need exact facts without a source, calculations and accountability. Assessing a task by how checkable it is and what an error costs turns the debate about AI’s abilities into a practical choice: where it saves time safely and where you need safeguards.",
 "q": [
  [
   "Which task is the best first candidate for AI in a business process?",
   [
    "Forecasting demand a year ahead for all product groups and regions",
    "Legal assessment of a new contract with a major client, with no lawyer involved",
    "Deciding customer compensation without a manager",
    "Drafting replies from the knowledge base, reviewed by an operator"
   ],
   3,
   "The result is quick to check and an error is cheap — exactly the corner of the map where AI pays off safely."
  ],
  [
   "A model produced a confident figure in a report, but the source data wasn’t in the prompt. What is the right conclusion?",
   [
    "The model may have invented it: give it the data and check figures against the source",
    "The figure can be trusted if it’s close to last year’s",
    "The figure is probably correct: the model answered confidently and without caveats, so it knows the data",
    "Ask the model the same question again in a new chat and see whether the figure matches"
   ],
   0,
   "Without the data in front of them, models can fabricate plausible numbers. The fix is providing data and checking, not a ban."
  ],
  [
   "What are the two questions for assessing a task for AI?",
   [
    "How long the prompt will be and which model to pick for this particular task",
    "Can the result be checked quickly, and what does an error cost",
    "How many employees are involved and the budget",
    "Is the task creative, and is it urgent"
   ],
   1,
   "Checkability and cost of error form the simple map from this lesson: start where checking is easy and mistakes are cheap."
  ],
  [
   "Why is AI usually more effective as an assistant than as a replacement?",
   [
    "Models are still too slow for the task flow",
    "Assistants are cheaper to license, while full replacement needs a separate provider plan",
    "The person keeps the judgment and accountability while AI removes routine",
    "Providers forbid using models without an employee involved"
   ],
   2,
   "AI takes drafts, search and summaries; the employee stays accountable for decisions. This pays back faster and is safer."
  ]
 ]
}, "en");
