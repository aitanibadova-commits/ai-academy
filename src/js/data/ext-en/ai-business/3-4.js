/* English lesson continuation (+5 min): ai-business-3-4 (translation of data/ext/ai-business/3-4.js). */
Content.ext("ai-business-3-4", {
 "s": [
  [
   "Unnecessary escalation has a cost too",
   "The simplest way not to miss a hard case is to hand everything to a person. But then operators drown in requests the model could have handled and stop reading escalations carefully. So during review, count two types of errors: missed escalations and unnecessary ones. Missed ones are usually more expensive, and for risky topics keep the threshold low. For topics with a low cost of error, refine the triggers if you see operators closing escalations again and again with one sentence from an article."
  ],
  [
   "What to tell the customer at handover",
   "The moment of handover is also a reply to the customer, and it’s worth thinking through. Good wording honestly says that a specialist will handle the question, gives a real response time and, if needed, asks for missing data in advance. Bad wording promises a solution that doesn’t exist yet or sounds like a brush-off. Don’t let the model improvise here: keep two or three approved wordings for different escalation reasons and timeframes, and let the model only fill in the details."
  ],
  [
   "Testing triggers with hard dialogues",
   "The trigger list should be tested before launch, not on customers. Assemble a set of hard dialogues: a threat expressed politely and without the word “court”; sarcasm behind a serious complaint; irritation building over several messages; a data deletion request hidden in the middle of an email. Take some from past requests and write some yourself. Run the set through the workflow and check whether escalation fires where it should and doesn’t fire where it isn’t needed."
  ],
  [
   "When no one is in the office",
   "An AI assistant works around the clock, but operators don’t. Decide in advance what happens to escalation at night and on weekends. The options vary: an on-call person for the riskiest topics, an honest message to the customer that a specialist will reply during working hours, collecting case details so no time is wasted on clarifications in the morning. The main thing is that the model doesn’t try to close the question itself just because there’s no one to hand it to. Urgent topics without on-call coverage should be explicitly listed as a process limitation."
  ],
  [
   "Closing an escalation",
   "An escalation ends not when an operator picks up the case but when they resolve it. On closing, it’s useful to mark two fields: was the escalation needed, and what caused it — topic, signal, missing article or model error. These marks turn review from reading dialogues into working with a table. If the operator resolved the question by a rule that isn’t in the knowledge base, that’s a signal to write an article, so next time the model can answer on its own."
  ],
  [
   "What to look at in the weekly review",
   "Besides the dialogue sample, it’s convenient to track a few indicators from the log. How many escalations for each reason and how that changes. Whether response times are met on each route. How many customers come back with the same question after the model’s answer — an indirect sign of a missed escalation or a wrong answer. A sharp change in any indicator without changes in the process is a reason to open the log and find out what happened."
  ]
 ],
 "walk": {
  "title": "Walkthrough: escalation in a subscription service chat",
  "task": "An online subscription service is launching an AI chat assistant. The assistant answers questions about plans, payment and settings from the knowledge base. You need to design escalation so that payment disputes, subscription cancellations and complaints reach people on time and with context.",
  "steps": [
   [
    "Listing the topics",
    "Together with the head of support and a lawyer, we list the topics that always go to a person: a charge dispute, a refund demand, suspected account hacking, mention of court or a complaint to regulators, a request to delete personal data. For each topic we collect several real customer wordings from chat history, including indirect ones."
   ],
   [
    "Adding signals and rules",
    "In the n8n workflow we count how many times the customer repeated the question and check whether they contacted us about the same problem recently. If the customer directly asks for a human, we hand over immediately. If the articles have no answer, the model doesn’t improvise and hands the case over marked “not in the base.” The assistant processes a subscription cancellation per the article, but if the customer is unhappy, it brings in a person."
   ],
   [
    "Preparing the summary and routes",
    "We set the operator summary format: the essence in one sentence, what the customer reported, what the assistant replied, account data from the system, the reason for escalation. Routes: payment disputes to billing, hacking to security, legal topics to the head of support. For the customer we approve short handover wordings with real response times."
   ],
   [
    "Testing with hard dialogues",
    "We write a set of hard dialogues and run them through the workflow. We find a miss: a customer politely writes that they’ll “have to deal with it another way,” and escalation doesn’t fire. We add such wordings to the topic description. We also find an unnecessary escalation: the word “refund” in a question about reverting to the old interface version sends the case to billing. We refine the topic description."
   ],
   [
    "Launching with review",
    "For the first weeks the head of support looks at all escalations daily, plus a sample of dialogues without escalation. On closing, operators mark whether escalation was needed and its reason. At night, risky topics get a message about a morning response time, and a charge dispute is marked as priority. After a month we switch to weekly review."
   ]
  ]
 },
 "faq": [
  [
   "Can the model be allowed to decide compensation questions on its own?",
   "Decisions about money are better left to a person or to a strict rule in the system. If compensation is due strictly by condition, for example automatically after a certain outage, it’s more reliable to grant it by a workflow rule based on system data, with the model only informing the customer of the result. Giving the model the right to judge whether compensation is due and how much is risky: it’s easy to sway it with persistence or a clever phrasing."
  ],
  [
   "What if a customer asks for a human but the question is simple?",
   "Hand it over. A request for a human is a signal that the customer doesn’t trust the assistant or is already unhappy, and attempts to keep them in a dialogue with the model usually irritate them more. You can offer a quick answer in one sentence and immediately give a choice, but don’t insist. If there are many such requests on simple questions, it’s worth investigating: perhaps the assistant’s answers sound canned or it skips part of the question."
  ],
  [
   "How often should escalation triggers be revised?",
   "It’s convenient to do it after the weekly review, when missed or unnecessary escalations appear, and always when things change: a new product, a new payment method, a change in return rules, new legal requirements. Every trigger change should be tested on the set of hard dialogues, just like a prompt change on the reference set. Otherwise fixing one miss can create a flood of unnecessary escalations."
  ]
 ]
}, "en");
