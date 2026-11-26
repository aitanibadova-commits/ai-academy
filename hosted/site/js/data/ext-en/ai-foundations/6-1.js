/* English lesson continuation (+5 min): ai-foundations-6-1 (translation of data/ext/ai-foundations/6-1.js). */
Content.ext("ai-foundations-6-1", {
 "s": [
  [
   "The course as a project checklist",
   "It is useful to check the project against the course modules. Prompts: is there a role, context, criteria, benchmarks; is the task broken into steps? Data: if the system extracts or calculates, is there a schema, code checks and reconciliation? Facts: does it rely on sources with quotes and can it say “I don’t know”? Model and economics: why this model, and what does a unit of result cost? Security: which data goes where, and where is a person needed? Systems: are there instructions, a test set and a log? An empty line in this list is either a conscious decision or the next step."
  ],
  [
   "A first version within a week",
   "The most common trap in a capstone project is trying to build the whole system at once. It is better to make a minimal version that solves the single hardest step of the process and run it by hand on real tasks this very week. For example, not the whole report-preparation cycle, just a draft of commentary on the figures. The first version quickly shows where the real problems are: in the data, the prompt or the process itself. Then you grow the system step by step, measuring the result each time."
  ],
  [
   "A system passport",
   "A system only its author understands stops working when the author is on holiday. So attach a short passport to the project. What the system does and for whom. Where the prompts, test set and knowledge base live, and their current versions. Who the owner is and whom to contact about problems. How to run a check after a change. What to do if the service is unavailable. A one- or two-page passport lets a colleague pick up the work and shows management that the system is a process, not a personal trick."
  ],
  [
   "A rollback plan and the manual process",
   "Any AI system is sometimes unavailable: the service doesn’t respond, the allowance is used up, the model was updated and behaves differently. The process mustn’t stop because of that. Describe in the project the manual procedure that worked before the system and the conditions for switching to it. Keep the templates and checklists so manual work goes no worse than before. In the presentation this section removes one of the audience’s main fears: that the company becomes dependent on a tool that will one day break."
  ],
  [
   "The users’ voice",
   "If people other than the author use the system, their opinion is as much a result as the metrics. After two or three weeks of use, talk to two or three colleagues and see how they actually use it. Surprises are common: someone skips the review, someone doesn’t trust the drafts and rewrites them from scratch, someone uses the system for a task you never considered. Such observations show what to improve next and add living arguments to the presentation, not just numbers."
  ],
  [
   "The project in your portfolio",
   "A capstone project is a good argument for an employer, but you can’t show work data. Make an anonymized version of the case. Describe the task and the cost of the problem in general terms, show the system diagram, a sample prompt with fictional data, how the test set and rubric are built, the key decisions and why you made them. Be sure to describe what didn’t work and how you noticed. An employer cares more about your line of thinking and ability to control quality than about a pretty result."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a project for comparing supplier quotes",
  "task": "A purchasing manager compares supplier quotes every week: three to five files in different formats, with prices, delivery times, payment terms and warranties to bring together in a table and a recommendation to write. Each request takes several hours, and conditions hidden in footnotes are sometimes missed.",
  "steps": [
   [
    "Describe and measure the process",
    "For two weeks the manager times every comparison and notes where they made mistakes or noticed something late. We write down the steps: open the files, find the relevant terms, put them in a table, recalculate prices to a common basis, write a recommendation. It becomes clear that most time goes into finding terms in heterogeneous files, and the costliest errors are in small-print footnotes."
   ],
   [
    "Design the system",
    "Step one: extract the terms from each quote into a common schema with quotes and reasons for empty fields. Step two: calculate a comparable price in code — with delivery, tax-adjusted, per unit. Step three: the model writes the comparison and questions for suppliers about the discrepancies found. The recommendation and choice of supplier stay with the manager: it is a decision with financial consequences."
   ],
   [
    "Build the test set",
    "We take eight past purchases where the correct result is already known and anonymize the supplier names. For each we record a reference table of terms. We add hard cases: a quote with terms in footnotes, prices in different currencies, a quote with no delivery date. We run the system and measure accuracy by field, separately for critical ones: price, delivery time, payment terms."
   ],
   [
    "Handle security",
    "Supplier quotes are external documents, which means untrusted input: they may contain text addressed to the model. So the system sends nothing and changes nothing in the accounting system; it only prepares a table and a draft. We check which data goes to the service: commercial terms are the amber zone, so only a corporate service. This is recorded in the system passport."
   ],
   [
    "Measure the effect and prepare the presentation",
    "We work with the system for another two weeks and measure time the same way, including review and edits. We count how many footnote terms the system found and how many it missed. In the presentation we show one real anonymized example, the test-set results, the before-and-after effect and an honest limitation: for example, poor-quality scans are still handled by hand. As a next step we propose a pilot for the whole department."
   ]
  ]
 },
 "faq": [
  [
   "Can I do the capstone project with a colleague?",
   "Yes, if the process is genuinely shared, for example you both take part in preparing the same report. Then divide the areas in advance: who owns the prompts, who the data and checks, who the measurements. But each person needs a clear personal contribution they can explain in the presentation. A project where both did a little of everything and nobody can answer a question about the tests looks weaker than two small but finished ones."
  ],
  [
   "What if the system only works on some of the cases?",
   "That is a normal and honest result. Split the flow: cases where the system is reliable go through it, the rest stay manual, and this is described explicitly in the project. Show how the system tells one from the other: by document type, by confidence, by checks. Measure the effect on the part where it works. A clearly drawn boundary of applicability inspires more trust than a promise that the system handles everything."
  ],
  [
   "What materials should accompany the project?",
   "The minimum set: a description of the process before and after, with a diagram. Prompts or system instructions with a version number. A test set with a rubric and run results. A description of the data and security measures. Effect measurements with the period and method. The system passport and rollback plan. If something is missing, it is better to say why than to pretend it isn’t needed. Anonymize everything work-related before showing it outside the team."
  ]
 ]
}, "en");
