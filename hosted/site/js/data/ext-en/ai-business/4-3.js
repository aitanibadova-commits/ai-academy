/* English lesson continuation (+5 min): ai-business-4-3 (translation of data/ext/ai-business/4-3.js). */
Content.ext("ai-business-4-3", {
 "s": [
  [
   "Policy, procedure, work instruction",
   "Confusion in procedures often starts with one document mixing three levels. A policy answers “what and why”: for example, all purchases above a threshold are approved by the CFO. A procedure, the SOP itself, describes who does it and in what order. A work instruction explains how to perform one step in a specific system. Ask the model to go through your document and mark which level each paragraph belongs to. It usually becomes immediately clear what should be moved into a separate document."
  ],
  [
   "A responsibility matrix",
   "When several departments take part in a process, it’s useful to add a responsibility matrix to the SOP. A common format is RACI: for each step, you mark who is responsible for doing it, who is accountable for the result, who is consulted and who is informed. Ask the model to build such a matrix from the finished draft and check two rules: each step has exactly one accountable person, and there are no steps where no one does the work. Violations of these rules almost always point to a real process problem, not just a document problem."
  ],
  [
   "Checklist, diagram or text",
   "Not every procedure should be continuous text. For linear work done often, a checklist is handier: short items you tick off as you go. For a process with forks and several participants, a swimlane diagram, where each role has its own lane, is clearer. Detailed text is needed for rare and complex cases. The model can convert one format into another: ask it to make a daily-work checklist and a diagram description for training from a text SOP, keeping the step numbering."
  ],
  [
   "Consistent terms",
   "A procedure breaks when the same thing is called different names: “request,” “inquiry” and “ticket” in neighboring paragraphs. A newcomer decides these are three different documents. Ask the model to compile a glossary of terms found in the text and mark synonyms that mean the same thing. Then pick one name and ask it to bring the whole document in line with it. The same glossary will come in handy when an AI assistant answers questions from the procedures: unambiguous words are easier for it too."
  ],
  [
   "A procedure for an assistant",
   "SOPs aren’t read only by people. If procedures are in a knowledge base, an AI assistant like the one we discussed in the support module can answer from them. For it to answer accurately, each document needs a clear title with the process name, a review date, an owner and a short description of when this procedure applies. It’s better to number steps so the assistant can cite a specific item. And outdated versions must be removed from the base, otherwise the assistant will quote rules that were cancelled."
  ],
  [
   "How to tell an SOP works",
   "A procedure works if people actually work from it. The signs are visible without complex systems: newcomers ask the expert fewer questions, the same errors recur less often, and the process doesn’t stop when a key employee is on vacation. It’s useful to collect the questions that come up when working from the SOP in one place. Once a quarter, give the model this list together with the procedure and ask it to show which questions the text already answers and which require edits."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a business trip procedure",
  "task": "Everyone in the company arranges business trips their own way: some buy tickets themselves and then ask for reimbursement, others go to the office manager. Accounting keeps returning reports because of missing documents. You need to assemble a single SOP within a week. There’s a recorded explanation from the office manager and the current business travel policy.",
  "steps": [
   [
    "Separating policy from procedure",
    "We give the model the travel policy and ask it to pick out the policy rules: who can travel, what requires approval, which expenses are reimbursed. We don’t rewrite these rules but refer to the policy. The SOP will describe only the order of actions. That way, when the policy changes, the procedure won’t have to be rewritten entirely, and the model won’t accidentally paraphrase the rules in its own words."
   ],
   [
    "Assembling a draft from the recording",
    "We give the model the transcript of the office manager’s explanation and ask it to identify the steps from request to report submission: performer, action, result, systems used. Separately we ask for a list of all caveats like “if it’s urgent” or “if it’s abroad.” We get a draft and a list of questions. The most important ones are about what to do when trip dates change and when a receipt is lost."
   ],
   [
    "Building the responsibility matrix",
    "From the draft we ask for a matrix: employee, manager, office manager, accounting. The model finds a problem: no one is explicitly accountable for the completeness of the trip report — the employee thinks it’s accounting’s job, and accounting only checks. We fix it: the employee is accountable, and the office manager checks the set of documents before submission."
   ],
   [
    "Making a checklist for the employee",
    "An employee doesn’t need the whole procedure. We ask the model to make a short checklist for the traveler from the SOP: what to do before the trip, what to keep during it, what to submit afterward and by when. The checklist refers to the SOP step numbers so details can be looked up when there’s a question. This is the document that solves the main pain — reports returned by accounting."
   ],
   [
    "Testing and assigning an owner",
    "We give the checklist and the procedure to an employee who is about to travel and ask them to mark every place where questions came up. Before that we run the text through the model playing a literal newcomer. We assign the office manager as owner, set a review date and agree that accounting reports every returned report: that’s a signal the procedure needs refining."
   ]
  ]
 },
 "faq": [
  [
   "How detailed should an SOP be?",
   "Detailed enough for someone who knows the company but hasn’t done this process to carry it out. If a step is clear to any employee, don’t spell it out click by click. If a step is easy to get wrong or has a fork, write it in detail. A good sign of excessive detail is steps that describe a system’s interface: it changes more often than the process. Move such details into a separate work instruction and link to it."
  ],
  [
   "What if the expert doesn’t want to share knowledge?",
   "Often it’s not unwillingness but lack of time or a fear of becoming unnecessary. Reduce the load: don’t ask them to write text; record how they handle a real case and ask the precise questions the model prepared. And spell out the benefit for them: a procedure frees them from constant questions from colleagues and lets them go on vacation in peace. Naming the expert as a co-author of the document also helps."
  ],
  [
   "Which processes to start with if there are no procedures at all?",
   "Start with processes that recur often, are known to only one or two people and where errors have already happened. Usually that’s a handful of processes, not dozens. Don’t try to document the whole company in a month: such a project will stall halfway. Five living procedures with owners are better than fifty documents no one opens. Add other processes as needed."
  ]
 ]
}, "en");
