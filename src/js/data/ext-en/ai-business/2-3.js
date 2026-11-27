/* English lesson continuation (+5 min): ai-business-2-3 (translation of data/ext/ai-business/2-3.js). */
Content.ext("ai-business-2-3", {
 "s": [
  [
   "Rule checks after the model",
   "Some model errors can be caught without a person and without a second model — by ordinary rules. If the model returned JSON, check that all required fields are present and have the right type. A delivery date can’t be in the past. Line items must add up to the total. A tax ID has check digits, and an invalid number is caught by a simple formula. In n8n such checks go in a separate node right after the model call. A result that fails a rule goes to a person with a note on exactly what’s wrong."
  ],
  [
   "Uncertainty through conditions, not scores",
   "It’s tempting to ask the model to rate its confidence as a number and send everything below a threshold to a person. But such self-assessments are unreliable: the model may give a high score and still be wrong. It’s more reliable to describe specific signs that require a person. For example: “Set needs_review if the email contains several orders, if a field can be read two ways or if the text contradicts itself.” Such conditions are verifiable, and the log shows whether they fire where they should."
  ],
  [
   "Less data, less risk",
   "Not everything in the input is needed by the model to do the task. To determine a request type, it doesn’t need the customer’s phone number and address. Before sending text to the model, such data can be replaced with placeholders: instead of the name, CUSTOMER; instead of the phone, PHONE. If the result must contain this data, substitute it back after the answer, on your side. This technique doesn’t override your company’s data handling rules, but it noticeably narrows what goes to an external service at all."
  ],
  [
   "Workflow permissions: only what’s needed",
   "A workflow with a model should have exactly the permissions its step needs. If it sorts emails, it doesn’t need delete access. If it prepares a reply to a customer, let it create a draft and have a person send it. If it fills in the CRM, limit it to the necessary fields. This is the principle of least privilege, and it works as insurance: even if an injected instruction in an email or a model error throws the workflow off, the damage is limited to what the workflow is allowed to do."
  ],
  [
   "Prompt versions and one change at a time",
   "A prompt in a working process is an artifact just like code or a policy. Store versions with a date and a short description of what changed and why, and write the version number into the log of every run. Change one thing at a time and run the reference set after each change. If you change three phrasings at once and quality drops, you won’t know which one is to blame. And keep the previous working version at hand so you can roll back in minutes."
  ],
  [
   "What to do when something breaks",
   "It’s better to write the failure procedure before a failure happens. First, stop the step or switch it to full manual review: the workflow should have a clear way to do this. Second, use the log to assess the scale: from what point errors began and which records were affected. Third, fix the data that has already gone into systems. Fourth, find the cause, add the problem cases to the reference set and return the step to service only after a successful run."
  ]
 ],
 "walk": {
  "title": "Walkthrough: control for request classification",
  "task": "An n8n workflow reads incoming customer requests, determines the topic and urgency and creates a task for the right support group. The pilot went well, and the workflow is being prepared for permanent use. You need to design quality control so that errors don’t pile up unnoticed.",
  "steps": [
   [
    "Estimating the cost of errors",
    "We work out which errors are possible and what they threaten. A wrong topic means the task goes to the wrong group and comes back, and the customer waits. Understated urgency during a customer outage is a serious problem. Overstated urgency means extra load on the on-call staff. The conclusion: understated urgency errors are the most expensive, and control should be built primarily around them."
   ],
   [
    "Assembling the reference set",
    "We take a few dozen requests from history with the correct topic and urgency set by experienced staff. We deliberately add hard cases: a request about two problems at once, a complaint in a polite tone, an email with no text and a single attachment, a message where the customer writes “urgent” without a reason. We run the current prompt version and record the baseline quality level."
   ],
   [
    "Setting rules and flags",
    "After the model we add a validation node: the topic and urgency must come from the allowed list, otherwise the request goes to the on-call person. In the prompt we add conditions for the needs_review flag: several topics in one email, mention of work stopping, threats to terminate the contract or legal consequences. Everything flagged is checked by a person before the task is created; the rest goes through automatically."
   ],
   [
    "Setting up the log and sampling",
    "For each run we write a row to a table: time, request ID, prompt version, topic and urgency from the model, the flag and the person’s final decision if they intervened. Once a week the owner takes a random sample of unflagged requests and checks them by hand. Separately we look at how many tasks support groups returned marked “not ours” — a ready-made signal of topic errors."
   ],
   [
    "Preparing a failure plan",
    "We write down who owns the workflow and who stands in for them, how to switch all requests to manual sorting in one action and where to look at the log. We agree on a threshold: if the weekly sample has more urgency errors than allowed, the workflow goes into full review mode until the investigation is done. We test the plan in advance by switching the mode on a quiet day."
   ]
  ]
 },
 "faq": [
  [
   "How many examples does a reference set need?",
   "There’s no exact number; the guideline is that all input types and all the hard cases you know about should be represented. For a narrow task a few dozen is often enough; for a task with many categories you need more, so that each category has at least a few examples. What matters more than size is that the set grows: every error found in operation gets added, and over time it covers exactly the cases where the model stumbles."
  ],
  [
   "What if employees stop checking carefully?",
   "That’s a natural effect: when the model hasn’t made mistakes for a long time, people start agreeing without reading. Several techniques help. Show the reviewer the source text next to the result so that checking takes seconds. Narrow review to the cases where it’s really needed — attention is higher on ten flags than on a hundred routine records. And periodically go over real caught errors with the team so that review doesn’t feel like a formality."
  ],
  [
   "Can a person be removed from review entirely?",
   "For steps with a low cost of error, yes, if quality has been confirmed on the reference set and sampling over a sufficient period, and rules after the model catch gross failures. But sampled review and the log must remain: without them you won’t notice drift. For results that go to customers, affect money or have legal consequences, it’s sensible to keep a person on approval even if the model has long worked without complaints."
  ]
 ]
}, "en");
