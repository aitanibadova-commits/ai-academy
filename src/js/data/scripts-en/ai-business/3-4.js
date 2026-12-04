/* English lesson script and theory: ai-business-3-4 (translation of data/scripts/ai-business/3-4.js; q — check questions). */
Content.script("ai-business-3-4", {
 "lead": "The more support work passes through AI, the more important the rule for when the model should stop and hand a case to a person. In this lesson we’ll describe escalation triggers, teach the model to hand over a case with a clear summary, set up routing and regular oversight so that complex and risky requests don’t get lost in the general flow.",
 "hook": "An AI chat assistant confidently answers standard questions. One day a customer writes three times that they were charged twice and mentions they’ll go to a lawyer, and each time the assistant sends an article about return deadlines. An operator sees the conversation the next day, when the customer is already posting an angry review.",
 "learn": [
  "Describe escalation triggers: topics, signals in the dialogue, customer data and low confidence",
  "Set up handing a case to a person with a summary so the customer doesn’t have to repeat themselves",
  "Organize regular oversight: dialogue sampling, incident review, rule updates"
 ],
 "s": [
  [
   "Escalation is a rule, not a failure",
   "A good AI process knows its limits in advance. Escalation is a planned handover of a case to a person when the cost of error is high or the model can’t cope. Without rules, the model will try to answer everything, and the hardest requests will get the least suitable answers. The list of escalation triggers is as mandatory a process document as the knowledge base."
  ],
  [
   "Topic triggers",
   "Some topics always go to a person, however confidently the model answers. Usually these are threats of legal action or mentions of lawyers, safety and health questions, suspected fraud, money disputes above a threshold you define, complaints about employees, requests to delete personal data. Draw up the list with the head of support and a lawyer, and describe each topic with examples of customer wording."
  ],
  [
   "Signal triggers",
   "Besides topics, there are signals in the dialogue itself. The customer repeats the same question — so the answers aren’t helping. Irritation grows; the customer directly asks for a human. The request is a repeat about the same problem. The customer is marked as key in the CRM. Some signals the model recognizes from the text, while others are more reliably checked by a rule in the workflow: a message counter or a CRM flag."
  ],
  [
   "Low confidence",
   "The third source of escalation is the model itself. In the support lesson, the draft came with a note about what the base didn’t cover. Here the same rule works as a switch: if the articles have no answer, the question is mixed or the situation resembles no article, the model doesn’t improvise but hands the case over. Set the wording for the customer in advance: honestly say a specialist will join and give a timeframe."
  ],
  [
   "Handover without repetition",
   "The most irritating thing for a customer is explaining everything again. On escalation, the model prepares a summary for the operator: the essence of the problem in one sentence, what the customer has already reported, what they were told, order data, the reason for escalation, what matters to the customer. The operator opens the ticket and continues the conversation right away. Ask the model to write the summary as facts, without judgments like “the customer is unreasonable.”"
  ],
  [
   "Route and response time",
   "An escalated case should reach a specific person, not a general queue. An n8n workflow picks the recipient by the escalation reason: billing disputes go to the billing department, legal mentions to the head of support, technical failures to the on-call engineer. For each route, set a response time and a notification if it’s breached. Otherwise escalation turns into just another queue."
  ],
  [
   "Regular oversight",
   "Once a week, the head of support reviews a sample of dialogues: random ones and all those where the customer was dissatisfied or came back. For each, the question is simple: was escalation needed, did it work in time, was the answer correct. Errors fall into three types: missed escalation, unnecessary escalation, wrong answer. Each leads to updating the triggers, the prompt or the knowledge base."
  ]
 ],
 "sx": [
  [
   "Incident review",
   "A serious error — such as a wrong promise of compensation or a missed complaint with legal consequences — is reviewed separately. Use the log to reconstruct what came in, which articles were found, what the model answered and why the trigger didn’t fire. Record the conclusion as a rule change, and add the case itself to the reference set so that every future prompt version is checked against it."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Escalation triggers",
   "head": [
    "Type",
    "Examples",
    "How to detect"
   ],
   "rows": [
    [
     "Topic",
     "Court, lawyer, fraud, health",
     "Model classification by examples"
    ],
    [
     "Dialogue signal",
     "Repeated question, request for a human",
     "Model plus a message counter"
    ],
    [
     "Customer data",
     "Key customer, repeat request",
     "Workflow rule based on the CRM"
    ],
    [
     "Confidence",
     "No answer in the base, mixed question",
     "Model flag “not covered”"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A summary for the operator on escalation",
   "text": "Prepare a summary for the operator from the dialogue below.\nWrite facts only, no judgments about the customer.\nFields:\n— the essence of the problem (one sentence);\n— what the customer has already reported;\n— what they have already been told;\n— order data;\n— reason for escalation;\n— what matters to the customer;\n— suggested first step for the operator.\n<dialogue>\n{{dialogue}}\n</dialogue>"
  },
  {
   "kind": "flow",
   "title": "The escalation loop",
   "steps": [
    "Check triggers: topic, signals, data, confidence",
    "An honest message to the customer about the handover",
    "Summary and route to the responsible person",
    "Response time monitoring",
    "Weekly review and rule updates"
   ]
  }
 ],
 "cs": {
  "title": "Example: disputed charges in a support chat",
  "before": "The AI assistant answered every message in a row. Complaints about double charges got the standard returns article, customers repeated the question, and an operator learned about the problem late.",
  "after": "Money disputes and mentions of lawyers were added to the escalation topics, and a repeat counter and an operator summary were added to the n8n workflow. Such cases began going to the billing department with response time monitoring.",
  "result": "Disputed charges reach a person early in the dialogue, and the customer doesn’t have to retell the story. The weekly review revealed one more topic — changing payment details — and it was added to the triggers."
 },
 "err": [
  "Not describing triggers in advance, hoping the model will figure out when to call a person",
  "Handing over a case without a summary — the customer has to retell everything",
  "Escalating into a general queue without a responsible person and a response time",
  "Reviewing only complaints and not looking at a random sample of dialogues"
 ],
 "why": "A model answers confidently even where its answer is dangerous, so the boundary of its work must be set from outside — by rules, data and signals. Explicit triggers limit the cost of error, a summary preserves context during handover, and regular review turns every missed case into an improvement of the rules.",
 "q": [
  [
   "What is escalation in an AI support process?",
   [
    "A planned handover of a case to a person when the cost of error is high or the model can’t cope",
    "An automatic retry when the model fails",
    "Raising the model’s priority in the provider’s queue when a customer waits too long for a reply",
    "Sending the customer to the FAQ page"
   ],
   0,
   "Without escalation rules, the hardest requests get the least suitable answers."
  ],
  [
   "Which signal is more reliably checked by a workflow rule than by the model?",
   [
    "The customer’s tone and how irritated their latest messages sound",
    "The number of repeated messages or a key-customer flag in the CRM",
    "Sarcasm in the customer’s last message",
    "The topic of the request from free text"
   ],
   1,
   "Counters and CRM data give an exact answer, while the model recognizes text signals."
  ],
  [
   "Why does the operator need a summary on escalation?",
   [
    "For the monthly escalation report",
    "To evaluate the model’s work on each case separately",
    "So the customer doesn’t have to explain everything again",
    "So the operator doesn’t have to read the conversation at all"
   ],
   2,
   "The operator opens the ticket and continues the conversation without asking the customer to retell it."
  ],
  [
   "Why review a random sample of dialogues, not just complaints?",
   [
    "To spend time",
    "Because complaints are rare and you can’t build statistics across all channels from them",
    "Complaints arrive late, while a sample is available immediately",
    "Missed escalations and wrong answers don’t always end in a complaint"
   ],
   3,
   "A random sample shows errors that customers didn’t report but that still cost the business."
  ]
 ]
}, "en");
