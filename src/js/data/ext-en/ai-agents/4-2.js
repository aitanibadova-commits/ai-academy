/* English lesson continuation (+5 min): ai-agents-4-2 (translation of data/ext/ai-agents/4-2.js). */
Content.ext("ai-agents-4-2", {
 "s": [
  [
   "Thin events and fresh data",
   "Services send two kinds of events. A thick event carries all the object’s data: the whole order with every field. A thin one reports only the event type and an identifier: “order such-and-such changed”. For a thin event, the workflow fetches the current state through the API itself. This technique is useful for thick events too: if time passed between sending and processing, the data in the event may be stale. Fetching fresh state makes handling repeats and delays safe."
  ],
  [
   "Events arrive out of order",
   "Delivery doesn’t guarantee order. The event “order paid” may arrive before “order created”, especially after a resend. If the workflow simply overwrites the status with the last event received, an old event can overwrite the new state. The protection is to compare the event time or object version number with what is already recorded and not apply older changes. Even simpler is to fetch the object’s current state for every event, as in the previous section."
  ],
  [
   "Polling with a marker",
   "When polling, the workflow must remember where it left off. Usually a marker is stored — a modification time or the identifier of the last processed item — and the next run requests everything newer. Take the marker with a small overlap backwards, because records with identical timestamps or late changes would otherwise be lost. The overlap creates repeats, but the same identifier check as for webhooks handles them. A gap is worse than a repeat."
  ],
  [
   "Schedules: time zones and overlap",
   "Schedules have their own traps. The first is the time zone: check which zone the platform and workflow run in, or the morning report will arrive at night. The second is overlapping runs: if the workflow sometimes runs longer than its interval, the next run starts before the previous one ends, and both pick up the same items. The protection is a “processing in progress” flag in a shared table that a new run checks first, or a limit on concurrent runs if the platform offers one."
  ],
  [
   "Protection against replay",
   "A signature proves that the real service sent the request, but not that it is new. An attacker who intercepted a signed request could send it again. So many services include a timestamp in the signature, and the receiver rejects requests older than a few minutes. If your sender does this, check the timestamp along with the signature. And checking the event identifier against the processed table closes the remaining risk: a replay is simply skipped."
  ],
  [
   "Archive the raw request",
   "Save every accepted webhook in its original form: headers, body, time received. It is cheap and invaluable when investigating failures. You can see what the service actually sent and replay processing of the same request after a fix without waiting for a new event. Many services can also send test events from their interface. Use them during debugging, but remember that test events sometimes have a poorer structure than real ones."
  ]
 ],
 "walk": {
  "title": "Walkthrough: receiving events from a ticketing system",
  "task": "A ticketing system sends webhooks when a ticket is created and every time it changes. On creation, the workflow must classify the ticket with a model and assign an owner; on change, it must update the record in the CRM. Events arrive in random order and sometimes twice.",
  "steps": [
   [
    "One receiver, checks first",
    "We set up one receiving node for both event types. The first node checks the signature and timestamp: if the signature is invalid or the request is older than the allowed window, we reply with an error and exit. The second checks that the event type is one we expect: creation or change. Unknown types are archived and ignored so a new feature of the service doesn’t break the workflow."
   ],
   [
    "Archive, duplicates and a fast reply",
    "We save the raw request to the event archive. We check the event identifier against the processed table: if it is there, we reply with success and exit. If not, we record it with the status “accepted” and reply with success at once. Everything heavy, including the model call, is done by a second workflow that picks up accepted events from the table. The sender gets a quick reply and doesn’t resend."
   ],
   [
    "Fetch the current state",
    "For each event, the second workflow asks the ticketing system for the ticket’s current state by its identifier. So it doesn’t matter whether a change event arrived before the creation event: we always work with fresh data. If the ticket isn’t in the CRM yet, the workflow creates a record and runs classification, even if the event was a change. The order of events stops mattering."
   ],
   [
    "Classify only once",
    "Model classification is needed only for new tickets. Before calling the model, we check whether the CRM record already has a category and owner. If it does, we don’t call the model again, even if the event arrived twice. This saves calls and stops the owner from changing randomly with every ticket change. The model’s answer passes a schema check, as in the previous lesson."
   ],
   [
    "A scheduled reconciliation",
    "We add a nightly reconciliation workflow: it asks the ticketing system for all tickets changed in the last day, with a small overlap, and compares them with the CRM. Missing and outdated records are created and updated with the same logic as the main flow. Events missed during downtime aren’t lost, and the processing logic isn’t duplicated in two places."
   ]
  ]
 },
 "faq": [
  [
   "How do I test a webhook if n8n runs on my own computer?",
   "An external service can’t reach an address on your computer. There are two ways. The first is a tunnel: a service that gives you a temporary public address and forwards requests to your computer. The second is sending requests manually from an API tool or the command line, copying a sample body from the service’s documentation. For the final check you still need a production address on a server."
  ],
  [
   "What if the service can’t sign webhooks?",
   "Use a secret token: a long random string in a header or an address parameter that the workflow checks in its first node. If the service publishes its list of IP addresses, you can additionally accept requests only from them. And in any case don’t trust webhook data blindly: fetch the object’s current state through the API with your own key. Then even a forged request changes nothing."
  ],
  [
   "How long should the table of processed events be kept?",
   "Longer than the service may keep retrying delivery, with a margin. How long it retries is usually stated in its documentation. Old records can be deleted periodically by a separate scheduled workflow. If the volume is small, it is simpler to keep everything: the processed table doubles as a log showing what arrived and when. What matters is that the identifier check stays fast even on a large table."
  ]
 ]
}, "en");
