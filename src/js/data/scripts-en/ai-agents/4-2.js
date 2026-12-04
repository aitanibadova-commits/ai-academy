/* English lesson script and theory: ai-agents-4-2 (translation of data/scripts/ai-agents/4-2.js; q — check questions). */
Content.script("ai-agents-4-2", {
 "lead": "A trigger decides when and with what data an automation starts. A poor choice of trigger produces delays, gaps and duplicates that no prompt can fix later. In this lesson we look at the kinds of triggers, how webhooks work, how to protect them and the main principle of reliable event intake — idempotency.",
 "hook": "An n8n workflow is supposed to create a deal in the CRM for every payment. Accounting notices that some customers were entered twice and a couple of payments never arrived at all. The cause isn’t the model or the CRM. The payment service resent an event when it didn’t get a reply in time, and the workflow treated every resend as a new payment. The gaps happened while the workflow was switched off for edits.",
 "learn": [
  "Choose a trigger type for the task: schedule, polling, a service event or a webhook",
  "Receive webhooks safely: check a secret or signature and validate the input",
  "Make processing idempotent so a repeated delivery of an event doesn’t create duplicates"
 ],
 "s": [
  [
   "Four ways to start",
   "Almost all triggers come down to four types. A schedule starts the workflow at a set time, such as every morning — for reports and reconciliations. Polling periodically asks a service “anything new?” — this is how many email and spreadsheet integrations work. A webhook is when the service itself sends an event to your address the moment it happens. And a manual start or chat is when a person starts the process."
  ],
  [
   "Polling or a webhook",
   "Polling is simple and works with any service that has an API. But it has a delay until the next check and makes useless requests when nothing is happening. A webhook fires immediately and wastes no requests, but it requires the service to be able to send them and your address to be reachable from the internet. The rule: if the service supports webhooks and reaction speed matters, use a webhook; if not, poll at a sensible interval."
  ],
  [
   "How a webhook works",
   "A webhook is simply an address, a URL, to which an external service sends an HTTP request, usually a POST with a JSON body. In n8n and Make you create a receiving node and get such an address. Platforms usually separate a test address for debugging from a production one that accepts events only when the workflow is activated. A common mistake is registering the test address with the service and then wondering why nothing arrives in production."
  ],
  [
   "Reply fast, work later",
   "The sender waits a limited time for a reply to a webhook. If the workflow first calls the model, writes to three systems and only then replies, the sender may decide delivery failed and send the event again. The reliable pattern: accept the request, check it, store it and immediately reply with a success code, then do the heavy processing afterwards or in a separate workflow. The reply confirms receipt, not completion of the work."
  ],
  [
   "Protecting a webhook",
   "A webhook address is an open door: anyone who learns it can send anything. The minimum protection is a secret token in a request header that the workflow checks in its first node. Better still is when the service signs requests: it computes a signature from the body and a shared secret, usually with the HMAC algorithm, and you recompute it and compare. Reject unsigned requests or those with an invalid signature before any processing and before any model call."
  ],
  [
   "Validating input",
   "Even a signed request can contain unexpected data: a new field, an empty value, a different event type. First check the structure: are the needed fields there, are the types right, is it the event type you expected? If the data goes into a model, remember that text from an external service can contain anything, including an attempt to override instructions. That is the topic of a separate security lesson, but separating data from instructions is needed already here."
  ],
  [
   "Idempotency against duplicates",
   "Most services deliver events on an “at least once” basis: on a failure the event will arrive again. So your workflow must produce the same result no matter how many times the same event arrives. That is what idempotency means. In practice: take the event’s unique identifier, check it against a table of processed events and skip repeats. For CRM records, look for an existing record before creating a new one."
  ]
 ],
 "sx": [
  [
   "Gaps during downtime",
   "If a workflow is switched off or has crashed, webhooks during that time may be lost: the sender retries a few times and gives up. For important processes add insurance — a scheduled reconciliation workflow that compares events in the source with those processed and catches up on the missing ones. The webhook gives speed; the reconciliation gives completeness."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Receiving a webhook reliably",
   "steps": [
    "Check the signature or secret token",
    "Check the structure and event type",
    "Is the event_id already processed? Yes — reply and exit",
    "Store the event and reply with success at once",
    "Process: model, CRM, notifications"
   ]
  },
  {
   "kind": "code",
   "title": "Checking the signature and duplicates: a simplified code node",
   "text": "const body = $json.body;\nconst sig = $json.headers['x-signature'];\nconst expected = hmacSha256(SECRET, $json.rawBody); // raw body, same algorithm as the sender\nif (!safeEqual(sig, expected)) throw new Error('bad signature');\n\nif (!body.event_id || body.type !== 'payment.succeeded')\n  return [{ json: { skip: true, reason: 'unexpected event' } }];\n\nif (await seen.has(body.event_id))   // table of accepted events\n  return [{ json: { skip: true, reason: 'duplicate' } }];\n\nawait seen.add(body.event_id, 'received');\nreturn [{ json: body }];"
  },
  {
   "kind": "table",
   "title": "Which trigger to choose",
   "head": [
    "Task",
    "Trigger",
    "Watch out for"
   ],
   "rows": [
    [
     "A morning report",
     "Schedule",
     "Time zone and weekends"
    ],
    [
     "New rows in a spreadsheet",
     "Polling",
     "Interval and an “already taken” mark"
    ],
    [
     "Payment, order, ticket",
     "Webhook",
     "Signature, duplicates, fast reply"
    ],
    [
     "An employee’s request",
     "Chat or form",
     "Who is allowed to start it"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: duplicate deals after payment",
  "before": "The payment service’s webhook started a workflow that called the model for a deal note and only then replied. When the reply took long, the service resent the event, and duplicates appeared in the CRM.",
  "after": "The workflow was split: the receiver checks the signature, compares the event_id with the processed table, stores the event and replies at once. Processing happens in a second workflow, plus a nightly reconciliation with the payment service.",
  "result": "Repeat events are discarded, gaps during downtime are caught up by the reconciliation, and the webhook’s reply time no longer depends on the model’s speed."
 },
 "err": [
  "Processing every incoming event as new without checking its identifier",
  "Accepting a webhook without a secret or signature — anyone can start the workflow",
  "Calling the model before replying to the webhook, so the sender sends repeats",
  "Leaving the test address in the service’s settings instead of the production one"
 ],
 "why": "Networks are unreliable, so services prefer to deliver an event twice rather than lose it. A workflow that checks authenticity, filters out repeats and quickly confirms receipt turns such delivery into exactly one processing. And a scheduled reconciliation covers the opposite case — when an event never arrived.",
 "q": [
  [
   "Why reply to a webhook before doing heavy processing?",
   [
    "A fast reply is free, while the webhook provider bills slow ones separately",
    "If the reply is slow, the sender may think delivery failed and resend the event",
    "Until the webhook gets a reply, the workflow can’t start processing",
    "A quick reply hides the processing details from the sender"
   ],
   1,
   "The reply confirms receipt; the work happens afterwards or in another workflow."
  ],
  [
   "What does idempotency mean for an event-driven workflow?",
   [
    "With each repeat of an event the workflow processes it faster",
    "The workflow passes a repeated event to the model again",
    "The same event produces the same result however many times it arrives",
    "Events are always processed one at a time and strictly in the order they arrive"
   ],
   2,
   "Check the event’s unique identifier and skip repeats."
  ],
  [
   "What is the minimum protection for a webhook address?",
   [
    "A short, inconspicuous URL that is hard to guess by chance",
    "A separate test URL known only to the team",
    "Passing the request to the model first so it can judge its safety",
    "A secret token or signature checked before any processing"
   ],
   3,
   "Reject unsigned or wrongly signed requests before anything else."
  ],
  [
   "What covers events lost while a workflow was down?",
   [
    "A scheduled reconciliation that catches up on missing events",
    "A longer webhook timeout, so the sender waits for the reply",
    "Resending events by hand when customers complain",
    "Nothing: such events are lost and can’t be recovered"
   ],
   0,
   "The webhook gives speed; the reconciliation gives completeness."
  ]
 ]
}, "en");
