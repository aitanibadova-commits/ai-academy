/* English lesson continuation (+5 min): ai-agents-4-3 (translation of data/ext/ai-agents/4-3.js). */
Content.ext("ai-agents-4-3", {
 "s": [
  [
   "Set timeouts explicitly",
   "Hanging is worse than failing. A failed node is at least visible, but a node waiting forever for a service’s reply holds up the whole workflow and never reaches any error branch. For each external call, set an explicit timeout sensible for that operation: short for a CRM lookup, longer for a model call with a large answer. An expired timeout is a temporary error, and the usual retry-with-pause scheme applies."
  ],
  [
   "Errors that look like success",
   "The most insidious failures don’t look like failures. A service replies with a success code, but the body says the request wasn’t carried out. A search returns an empty list because a field was renamed. The model answers with valid JSON but writes a polite refusal in the summary field instead of a classification. Check not only the response code but the meaning: does the answer contain the expected data, is the record count plausible? An empty result where there never is one is a reason for an alert."
  ],
  [
   "Partial success",
   "A multi-step operation can fail in the middle: the CRM record was created, but the email to the customer wasn’t sent. Restarting from the beginning creates a duplicate, and doing nothing leaves the customer without a reply. The solution is to store each step’s status per item: created, sent, marked. On restart, the workflow looks at the status and continues from the first unfinished step. If a rollback is needed, make it an explicit compensating action, such as marking the record cancelled, not a silent deletion."
  ],
  [
   "A circuit breaker",
   "When an external service is down, each item in a batch goes through all the retries in turn and fails. It takes a long time, burns limits and keeps the service from recovering. A technique called a circuit breaker helps: if several consecutive calls ended in a temporary error, the workflow stops calling the service for a while and immediately defers the remaining items to a queue for later. After a pause it tries one call and, if it succeeds, returns to normal operation."
  ],
  [
   "Alerting on silence",
   "The most dangerous failure is when the workflow didn’t run at all. The trigger was switched off during an edit, a token expired, the service stopped sending webhooks. There are no errors and no alerts, yet the work isn’t being done. The protection is a scheduled check that watches signs of life: how many items were processed in the last day, when the last successful run was. If the number is below normal or the last run was long ago, an alert fires even though not a single error occurred."
  ],
  [
   "The model as a source of failures",
   "Model answers have their own kinds of errors besides invalid JSON. The answer is cut off because the answer length limit ran out, and the JSON isn’t closed. The model refused the task and explained why in text. The answer is formally correct, but a field is filled with a default value for every item in a row. The schema check catches the first two cases; the third needs a distribution check: if suddenly every review in an hour became neutral, something is wrong with the input data or the prompt."
  ]
 ],
 "walk": {
  "title": "Walkthrough: hardening a request-reply workflow",
  "task": "A workflow takes new requests from email, the model determines the topic and drafts a reply, then a CRM record is created and the customer receives an acknowledgement email. Right now there is no error handling. The workflow needs to become resilient without rewriting its logic.",
  "steps": [
   [
    "Inventory the nodes",
    "We go through the design and, for each external node, write down which errors it can return and which class they belong to. Email: timeout, authorization error. Model: overload, rate limit, invalid or truncated answer. CRM: timeout, field validation error, duplicate. Sending email: temporary error, invalid address. This table is the work plan: each row needs its own response."
   ],
   [
    "Timeouts and retries",
    "For all external nodes we set timeouts and retries with increasing pauses, but only for temporary errors. Authorization and validation errors aren’t retried: they go straight to the error branch. For the model we also enable a circuit breaker: if several consecutive calls return overload, the remaining requests are deferred to a queue until the next run."
   ],
   [
    "Checking and repairing the model’s answer",
    "After the model node we check the schema, the allowed topics and that the draft isn’t empty and doesn’t contain a refusal. On failure we make one retry, passing the model its answer and the error text. If that fails too, the request goes to manual review with the original email, the model’s answer and the reason. The customer still receives the acknowledgement: it doesn’t depend on the model."
   ],
   [
    "Step statuses",
    "For each request, a service table stores a status: received, classified, record created, acknowledgement sent. Each node checks the status before acting, skips what is already done and updates it after success. We look up the record by the email’s identifier before creating it. Now after any failure the whole batch can be restarted: there will be no duplicates, and unfinished steps will complete."
   ],
   [
    "An error handler and drills",
    "We connect a separate error-handler workflow with an alert stating the workflow, node, request, error class and failure-queue size. We add a daily silence check. Then we run drills: temporarily insert a wrong key, a timeout that is too short, a garbled model answer, and see where the item ends up and which alert arrives. Error handling that has never been tested can’t be considered working."
   ]
  ]
 },
 "faq": [
  [
   "How many retries should I set?",
   "Base it on how long the service’s typical temporary failures last and how long the process can wait. For background processing, several attempts with increasing pauses are sensible, so the total wait covers a short outage. For real-time replies to a user — one or two quick attempts, then an honest message about the delay. If an item fails after all attempts, it must go to the failure queue rather than disappear."
  ],
  [
   "The model refused the task — which error class is that?",
   "It is a model error, but with a twist: retrying with the same prompt often gives the same refusal. First look at the input data — it may contain something the model reasonably doesn’t want to process, and such an item really should go to a person. If refusals happen on ordinary data, the cause is usually the prompt: clarify the task and context and explain why the processing is needed."
  ],
  [
   "What if the failure queue keeps growing?",
   "A growing queue signals a systemic problem, not random failures. Group the queue’s items by step and error text: usually most come down to one or two causes. Fix the cause, then rerun that group. Make it a rule that the queue is reviewed regularly, and an alert fires when it exceeds its usual size. A queue nobody looks at is the same data loss, just delayed."
  ]
 ]
}, "en");
