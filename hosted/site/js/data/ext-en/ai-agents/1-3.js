/* English lesson continuation (+5 min): ai-agents-1-3 (translation of data/ext/ai-agents/1-3.js). */
Content.ext("ai-agents-1-3", {
 "s": [
  [
   "Exceptions matter more than rules",
   "When an experienced employee describes a process, they describe the usual case. But much of their value lies in the exceptions: a customer without company details, an order from two branches, an urgent request on a weekend. Be sure to ask: what unusual things happen and what do you do then? Write the exceptions down as a separate list. For each, decide whether the agent handles it itself, by a special rule, or passes it to a person."
  ],
  [
   "The format between steps",
   "Data between steps is best passed in structured form: JSON with fixed fields, not free text. Then the next step receives exactly what it needs, and a program can check that everything is there. If one step writes “budget roughly a hundred thousand” and the next expects a number, the join breaks. Agree on the format of each join the way departments agree on formats between them."
  ],
  [
   "Steps that can run in parallel",
   "Not all steps follow strictly one after another. Looking up the customer’s history and analyzing the current email can happen at the same time: they don’t depend on each other. Mark on the map which steps depend on others’ results and which don’t. Parallel steps speed up the process but complicate assembling the results, so parallelize where it saves noticeable time."
  ],
  [
   "Where state is kept",
   "A multi-step process must remember somewhere what has been done: which data was extracted, which step is complete, what awaits a person’s decision. Keep this state outside the model — in a database, a spreadsheet or the automation tool. Then the process can resume after a failure, a single step can be repeated, or a person can be shown where a request is stuck. The model must not be the only place where the progress of work is stored."
  ],
  [
   "The cost and latency of steps",
   "Every model call costs money and time. For each step, estimate which model is needed: simple extraction can be done by a fast, inexpensive model, complex writing by a stronger one. Steps done by code are practically free. This estimate often shows that it is cheaper to rewrite a couple of model steps as rules than to optimize prompts."
  ],
  [
   "The process map as a document",
   "Save the step map as a document: steps, inputs and outputs, who performs them, where the checks are, what the exceptions are. It is useful to everyone: to the developer for building the system, to the process owner for agreeing the logic, to a new employee for understanding how it all works. When the process changes, update the map first and then the system, or they will quickly diverge."
  ]
 ],
 "walk": {
  "title": "Walkthrough: processing incoming supplier invoices",
  "task": "Accounting receives supplier invoices by email in different formats: PDF, photos, text in the email body. An employee manually checks the company details, compares them with the contract and the order, enters them into the accounting system and sends them for approval. The process needs breaking into steps and a decision on what to automate.",
  "steps": [
   [
    "Record the process live",
    "We sit next to the accountant while they process a dozen invoices and write down every action. It turns out that besides the obvious, they check whether the invoice duplicates one already paid, and whether the supplier on the invoice matches the supplier on the contract — there have been fraud attempts. Nobody mentioned these steps when the process was described in a meeting."
   ],
   [
    "Describe inputs and outputs",
    "We break it into steps: get the file from the email; recognize the text; extract the fields — supplier, bank details, amount, order number; find the contract and the order; compare amount and details; check for duplicates; enter into the system; send for approval. For each step we record what it receives and hands on; for example, extraction outputs JSON with eight fields."
   ],
   [
    "Assign the work",
    "Recognition and field extraction from different formats is the model’s job. Finding the contract and order, comparing amounts, the duplicate check and entering into the system are code’s job: precision is needed here, not language understanding. Approval is a person’s. Separately we decide that if the bank details don’t match the contract, the invoice goes no further without the accountant’s review."
   ],
   [
    "Place the checks",
    "After extraction — are all required fields filled and do they look genuine: the invoice number format, the amount as a number? After comparison — a match with the order within tolerance. Before entry — is there an identical invoice in recent months? Any failed check sends the invoice to the accountant with a clear reason rather than silently stopping the process."
   ],
   [
    "Start with one step",
    "We automate field extraction first: the accountant sees what the model filled in and confirms or corrects it. After a couple of weeks the corrections show how reliable extraction is and on which formats it errs. Then we add automatic comparison with the order, and only after that entry into the system. Each next step builds on a verified previous one."
   ]
  ]
 },
 "faq": [
  [
   "How can I tell a step is too big?",
   "There are several signs. The step’s prompt contains requirements for actions that are different in nature. You can’t describe in one sentence what the step outputs. When there is an error, it is hard to tell which part of the step caused it. If you recognize even one sign, try splitting the step into two with a clear intermediate result and see whether checking became easier."
  ],
  [
   "Do I always need to map the process if the task seems simple?",
   "For a one-off task, no: it is easier to give the model a request and check the result. A step map is needed when the process repeats, involves several systems or an error is costly. Even a short three-step map on a napkin saves time: it shows that code should do the calculating and the model only the writing."
  ],
  [
   "What if the employee can’t explain how they make a decision?",
   "This is common with experienced people: the decision feels intuitive to them. Ask them to go through several real cases, and keep asking: why this way here and differently there? Rules emerge from the answers. If a rule still can’t be formulated, that is a signal to leave the decision with a person and have the agent prepare information for them."
  ],
  [
   "Isn’t it simpler to give the agent a goal and let it break down the task itself?",
   "For research tasks where the steps aren’t known in advance — yes, and we discuss that in the lesson on planning. But for recurring work processes, predefined steps are more reliable, cheaper and clearer: you know where the checks are and can guarantee an important step won’t be skipped. Give the agent freedom where it adds value, not everywhere."
  ]
 ]
}, "en");
