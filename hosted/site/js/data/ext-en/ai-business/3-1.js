/* English lesson continuation (+5 min): ai-business-3-1 (translation of data/ext/ai-business/3-1.js). */
Content.ext("ai-business-3-1", {
 "s": [
  [
   "What to check with rules before the model",
   "Some of the work on a lead doesn’t require understanding text, and it’s better done before calling the model. Is this contact or company already in the CRM? Is it a duplicate of a lead that came an hour ago through another form? Is another manager already working with this customer? Such checks are done by a database lookup in n8n and give an exact answer. The model receives the result as part of the context: “The company is already our customer; last order six months ago.” This changes the rating and spares the manager an awkward first call to a regular customer."
  ],
  [
   "Enrichment without invention",
   "It’s tempting to have the model find out about the requester’s company itself: size, industry, news. But if you just ask it about the company, it may confidently describe things that don’t exist, especially for small firms. It’s more reliable to take data from sources you trust: the CRM, your counterparty database, the details the customer entered in the form. If you connect external search, require a source link for every fact. And in the prompt, separate what the customer wrote themselves from what was added from outside."
  ],
  [
   "The lead’s source as context",
   "Leads from different channels are written differently. A website form gives a short text with selected fields. An email can be long and detailed. A contact from a trade show often consists of a business card and a manager’s note. If the prompt is calibrated on emails, it will underrate short trade-show leads. Pass the source as a separate field and describe in the criteria how to account for it: for example, a trade-show contact without a task isn’t a cold lead but a reason for a qualifying call."
  ],
  [
   "Replying to a customer’s email",
   "A large part of sales correspondence isn’t first emails but replies. Here the best personalization is a precise answer to the customer’s question in the very first line. Pass the model the customer’s whole email and ask: first answer every question from the email, briefly and in order, then propose a next step. If the materials provided have no answer to some question, let the model flag it for the manager rather than making something up. A customer who gets a direct answer sees that their email was read."
  ],
  [
   "The subject line",
   "Whether an email gets opened depends on the subject line, and by default the model writes subjects that are either too generic or too loud. Set rules: the subject names the specific topic of the email, tied to the reason, with no exclamation marks, promises or words like “exclusive.” For example, not “A unique offer for your business” but “Webinar question: manual order entry.” Ask for two or three options and choose yourself. A subject that honestly describes the content attracts those who are genuinely interested in it."
  ],
  [
   "Checking the email against the card",
   "A ban on invention in the prompt reduces the risk but doesn’t remove it entirely. Add a second checking step. In a separate call, pass the model the fact card and the finished email and ask it to list every claim about the customer and mark whether it’s in the card. Anything unconfirmed is highlighted for the manager. Such a check takes seconds, and in a mass n8n workflow it’s convenient to place it before the email lands in drafts."
  ]
 ],
 "walk": {
  "title": "Walkthrough: lead qualification for an outsourcing service",
  "task": "A company offers bookkeeping services to small businesses. Leads come from the website and email: from business owners, from bookkeepers looking for work, from people who need a one-off consultation. You need to set up qualification so that managers call those seeking ongoing service first.",
  "steps": [
   [
    "Extracting criteria from experience",
    "We sit down with the head of sales and go through thirty past leads. They explain why they considered one promising and another not. An unwritten rule emerges: leads with the words “switch bookkeepers” or “move from another provider” are almost always hot, while “a tax question” is usually a one-off consultation. We write this into the criteria along with the signs of job seekers."
   ],
   [
    "Describing the scale and the output",
    "We define categories: hot — seeking ongoing service and stated the type of business; warm — interest in service without details; consultation — a one-off question; not a fit — job seekers and service offers; unclear. For each we set an action. We ask for JSON with the category, quotes, missing data and a three-question call plan."
   ],
   [
    "Adding checks before the model",
    "In n8n, before calling the model, we look up the contact in the CRM by email and phone. If it’s an existing customer, the lead goes to their manager without qualification. If there was previous contact, we pass the model the history in one line. The lead’s source, website or email, is passed as a separate field, because website forms are shorter and include the selected service type."
   ],
   [
    "Calibrating on history",
    "We run the prompt on past leads with known outcomes and compare with the head of sales’ ratings. The model classifies as hot the leads where a person asks about the cost of service but then doesn’t reply. The head of sales clarifies: a price question without a type of business is a warm lead. We add the rule, rerun and save the set as the reference set."
   ],
   [
    "Launching with feedback",
    "The workflow sets the category and call plan in the card and notifies the team chat about hot leads. The card gets a “rating correct” field with reason options. For the first weeks the head of sales reviews all “not a fit” categories. At the end of the month we go over managers’ disagreements and decide which rules to add to the criteria."
   ]
  ]
 },
 "faq": [
  [
   "What if managers don’t trust the model’s rating?",
   "Show them the logic, not just the result. Quotes and justification in the card let them quickly see why a lead got its category. Invite the most skeptical managers to the calibration on history: when they see their own rules made it into the criteria, trust grows. And honestly explain the model’s role: it sets the queue and prepares a call plan, while the decision whether to work with the customer stays with the manager."
  ],
  [
   "Can leads be assigned to managers based on the rating?",
   "Yes, if the assignment rules are written down separately and clear to the team. For example, hot leads from a certain industry go to the manager who specializes in it. But assignment is already a management decision, and it’s better done with rules in n8n based on the category and fields rather than handed to the model. That way the logic can be checked and explained, and in a dispute it’s clear which rule sent a lead to a particular person."
  ],
  [
   "How many example emails should I give for few-shot?",
   "Two or three good emails are usually enough if they cover different situations: a first email, a reply to a question, a follow-up. More examples aren’t always better: the model starts copying specific phrases and structure, and the emails begin to look alike. If this becomes noticeable, ask in the prompt to adopt the examples’ tone and length but not repeat their wording, and update the examples periodically."
  ],
  [
   "Can emails be sent automatically, without a manager?",
   "For first emails and replies to customers, it’s safer to keep a person on sending: one invented detail or a wrong name costs more than a minute of reading. Automatic sending is acceptable for narrow cases with a rigid template and verified data, such as a meeting confirmation. But even there you need a log and sampled review. And for mass mailings, remember the laws on advertising and personal data."
  ]
 ]
}, "en");
