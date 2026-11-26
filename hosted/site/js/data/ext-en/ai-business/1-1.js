/* English lesson continuation (+5 min): ai-business-1-1 (translation of data/ext/ai-business/1-1.js). */
Content.ext("ai-business-1-1", {
 "s": [
  [
   "Tasks, not professions",
   "It helps to think about AI’s impact not on professions but on the tasks inside them. A salesperson’s job consists of dozens of tasks: finding contacts, writing the first email, running a meeting, negotiating price, filling in the CRM. AI helps a lot with some — emails, CRM updates, meeting prep — and hardly at all with others — trust and negotiation. Break a role into tasks and the picture becomes concrete."
  ],
  [
   "The hidden work around AI",
   "Adopting AI requires work that is often overlooked: preparing and maintaining the knowledge base, checking results, training staff, monitoring quality, reviewing mistakes. If this work isn’t planned, the effect is smaller than expected. When assessing a task, ask: who will check, who will update the data, who answers for errors? Without answers, adoption gets stuck at the pilot stage."
  ],
  [
   "Employees already use AI",
   "In many companies employees use AI services on their own initiative, often without rules: pasting customer data into personal accounts, publishing texts without review. A ban usually doesn’t work — it just drives this into the shadows. It is better to accept reality: choose approved tools, write short rules and train people. Then AI works for the company instead of creating hidden risks."
  ],
  [
   "General models and custom solutions",
   "For most tasks, publicly available models with good prompts and your data are enough. Training your own model is usually unnecessary: it is expensive and requires expertise. The typical path is ready-made services first, then API integration with your data and systems, and only with special requirements a deeper customization. Don’t start with the complex until the simple is exhausted."
  ],
  [
   "Explaining limits to colleagues",
   "For colleagues without a technical background, a model can be described as a very well-read intern who writes quickly and confidently but doesn’t know your company, sometimes mixes up facts and isn’t responsible for decisions. Their work needs checking, they need materials, and they can’t be given what you are accountable for. The metaphor isn’t perfect, but it sets the right expectations."
  ],
  [
   "Regulation and requirements",
   "The use of AI is regulated differently across countries and industries, and the rules keep changing. Requirements are especially strict for personal data, decisions about people, medicine and finance. Before bringing AI into sensitive processes, involve your lawyers and security team. This isn’t a brake — it is how you avoid rebuilding the system after launch."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an AI opportunity map for a sales team",
  "task": "The head of sales wants to understand where AI will genuinely help a team of eight account managers. There is a suspicion that talk of “replacing salespeople” is exaggerated, but nobody wants to miss real benefits. Within a week you need a task map with priorities.",
  "steps": [
   [
    "Break the work into tasks",
    "Together with two experienced managers we write down what their week consists of: finding and qualifying leads, first emails, meeting prep, the meetings themselves, proposals, negotiations, CRM updates, reports. For each task we note how much time it takes. Unexpectedly, CRM and reports take almost as much time as meetings."
   ],
   [
    "Assess with two questions",
    "For each task we answer: can the result be checked quickly, and what does an error cost. CRM notes after a call — easy to check, cheap error. A commercial proposal — easy to check, but a pricing error is costly, so numbers must be controlled by code. Negotiations — AI can only help prepare. We end up with a map of three groups."
   ],
   [
    "Choose the first tasks",
    "The first group gets: filling in the CRM from a call recording, drafting first emails, preparing a client brief before a meeting. All three are frequent, easy to check and cheap to get wrong. Proposals go second, once prices are pulled from the catalog automatically. Negotiations stay with people."
   ],
   [
    "Test on real examples",
    "For each of the three tasks we take twenty real examples from past weeks and try them with an off-the-shelf AI service approved by the company. Managers rate the result: can be sent almost as is, needs edits, not usable. Emails and CRM notes score well, the client brief is average: CRM data is missing. That is a finding too."
   ],
   [
    "Present the map",
    "The head of sales gets one page: tasks, time spent, suitability ratings, test results, the first three tasks and what is needed to launch — access, rules, training. Separately: what AI won’t do and why. The talk of “replacing salespeople” becomes a concrete plan to free up managers’ hours for client meetings."
   ]
  ]
 },
 "faq": [
  [
   "Will AI replace our company’s employees?",
   "The honest answer: AI changes the mix of tasks rather than simply removing jobs. Some routine tasks get automated, which can change how many people are needed in certain areas. But most roles keep tasks that require judgment, relationships and accountability. It is more useful to plan how to redirect freed-up time to valuable work than to wait for mass replacement."
  ],
  [
   "How do we win over skeptics on the team?",
   "Don’t argue in general terms — show it on their own tasks. Pick a routine task everyone finds annoying and run a small test with real examples. Let the skeptics rate the results themselves. Be honest about the errors and how review catches them. Skeptics often become the best quality controllers because they look hard for weak spots."
  ],
  [
   "Where should a company that doesn’t use AI yet begin?",
   "With rules and one or two simple tasks. Choose an approved service, write short rules on data and review, and train a small group. Take a task with easy checking and cheap errors, such as drafts of internal documents or meeting summaries. Get a result within a couple of weeks and decide where to go next based on it."
  ],
  [
   "Can AI be trusted to deal with customers directly?",
   "In narrow tasks with a good knowledge base and simple questions — yes, for example answers about order status or opening hours. But you need a clear hand-off to a person for complex cases, quality checks and rules about what AI may not promise. It is better to start with drafts reviewed by an employee and move to direct answers only where quality is proven."
  ]
 ]
}, "en");
