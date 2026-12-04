/* English lesson script and theory: ai-agents-4-3 (translation of data/scripts/ai-agents/4-3.js; q — check questions). */
Content.script("ai-agents-4-3", {
 "lead": "In automation an error isn’t an exception but a routine situation. Services respond slowly, rate limits run out, the model sometimes returns invalid JSON. The difference between a toy and a production system is what happens next. In this lesson we look at classes of errors, retries with a pause, checking model answers, failure branches and alerts you can act on.",
 "hook": "A workflow processes a hundred requests overnight. On the forty-seventh, the model API returns an overload error, the node fails and the workflow stops. In the morning the CRM holds forty-six requests and the rest are missing, and the log says only “execution failed”. Nobody knows which requests were lost, whether it can simply be restarted, or whether a restart will create duplicates of the first forty-six.",
 "learn": [
  "Tell temporary errors from permanent ones and choose a response for each class",
  "Set up retries with increasing pauses and schema checks of the model’s answer",
  "Build an error branch: a failed-items queue, an alert with context and a safe restart"
 ],
 "s": [
  [
   "Three classes of errors",
   "All failures are conveniently divided into three classes. Temporary: a timeout, service overload, a rate limit exceeded — retrying after a pause usually helps. Permanent: an invalid key, no access, a missing record, data in the wrong format — retrying won’t help; a fix is needed. And model errors: invalid JSON, a field not from the list, a missing required value, an off-topic answer. Each class needs its own response, and they mustn’t be mixed."
  ],
  [
   "Retries with increasing pauses",
   "Set up retries for temporary errors. Nodes in n8n and modules in Make have retry settings; for your own code the logic is the same. Pause between attempts and increase the pause: for example, two seconds, then four, then eight. This is called exponential backoff. Limit the number of attempts. If the service’s response includes a recommended wait time, use it. Retrying permanent errors is pointless — it just burns limits."
  ],
  [
   "Always check the model’s answer",
   "A model can answer correctly in form but not in content. So put a check after every model node: the JSON parses, all required fields are present, values are from the allowed list, numbers are within reasonable bounds. If the check fails, do one retry with a clarification: return the model its answer and the validation error text. If that doesn’t help either, send the item to a manual-review branch rather than further down the process."
  ],
  [
   "One failure mustn’t bring everything down",
   "When a workflow processes a batch of items, a failure on one mustn’t stop the rest. Configure the node so that on an error it carries on and passes the error forward as data. n8n has a continue-on-error setting for this. Then split the flow: successful items continue, failed ones go to a separate branch. That way the forty-seventh request doesn’t stop the forty-eighth through the hundredth from being processed."
  ],
  [
   "A queue of failed items",
   "Don’t throw failed items away. Write them to a separate table or queue: the input data, the step where it failed, the error text, the time, the number of attempts. This is your insurance: after the cause is fixed, the items can be run again without losing anything. In engineering practice such a queue is called a dead letter queue. Even a simple spreadsheet gives the same effect."
  ],
  [
   "Restarting without duplicates",
   "Retries and restarts are safe only if the steps are idempotent — as discussed in the webhooks lesson. Before creating a record, look for an existing one by external identifier rather than creating blindly. Mark items as processed after successful completion. Then after a failure the whole batch can be restarted: already processed items are skipped, and those that didn’t make it get through."
  ],
  [
   "An alert you can act on",
   "A message saying “the workflow failed” is useless at night and irritating during the day. A good alert answers: which workflow, which node, which item, which class of error, how many items are already in the failure queue and what to do. Send it from a separate error-handler workflow that the platform starts when the main one fails. Don’t alert on every temporary failure that a retry resolved — only on what needs a person."
  ]
 ],
 "sx": [
  [
   "A fallback",
   "For critical steps, think through a fallback path. If the main model is unavailable after all retries, you can call another model with the same prompt and the same schema check. If an external service is down, you can store the data and perform the action later. The key is that the fallback goes through the same validation as the main path and is recorded in the log."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Error class and response",
   "head": [
    "Class",
    "Examples",
    "Response"
   ],
   "rows": [
    [
     "Temporary",
     "Timeout, overload, rate limit",
     "Retry with increasing pauses"
    ],
    [
     "Permanent",
     "No access, wrong data format",
     "No retry: to the failure queue and alert"
    ],
    [
     "Model error",
     "Invalid JSON, a field not from the list",
     "One retry with the error text, then manual review"
    ],
    [
     "Unknown",
     "An unexpected service response",
     "To the failure queue with full context"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A model call with retries and a check",
   "text": "for attempt in 1..3:\n    try:\n        answer = model(prompt, data)\n    except TemporaryError:\n        pause(2 ** attempt)        # 2, 4, 8 seconds\n        continue\n    errors = check_schema(answer)\n    if not errors:\n        return answer\n    prompt = prompt + 'Fix your answer. Errors: ' + errors\nfailure_queue.add(data, step='classification', errors)\nreturn None"
  },
  {
   "kind": "flow",
   "title": "An error branch in a workflow",
   "steps": [
    "The node continues on error and passes it on as data",
    "Split: successes continue, failures go to the error branch",
    "Write to the failure queue with input data and step",
    "An alert with context if a person is needed",
    "Restart after the fix, idempotently"
   ]
  }
 ],
 "cs": {
  "title": "Example: overnight request processing",
  "before": "The workflow failed entirely on the first API error, and a restart created duplicates of already processed requests. The alert contained only the workflow’s name.",
  "after": "Retries with increasing pauses were enabled for temporary errors, along with continue-on-error and flow splitting; a JSON check after the model, a failure table and a lookup before creating records were added.",
  "result": "One failed request no longer stops the rest, failures are visible in the table with their cause, and restarting is safe. In the morning a person handles only what genuinely needs a decision."
 },
 "err": [
  "Retrying permanent errors: an invalid key or format won’t fix itself",
  "Retrying with no pause and no attempt limit — this worsens the service’s overload",
  "Passing the model’s answer on without checking the schema and allowed values",
  "An alert with no context: it is unclear which item failed and what to do"
 ],
 "why": "Errors of different classes need different actions, and only separating them explicitly lets you respond automatically where it is safe. Pauses give a service time to recover, schema checks catch model errors before they reach your systems, and a failure queue plus idempotency make any failure reversible.",
 "q": [
  [
   "Which error class should be retried with increasing pauses?",
   [
    "An invalid API key or expired access rights",
    "A wrong data format in the incoming request",
    "A timeout or a rate-limit error",
    "A missing record in the database"
   ],
   2,
   "Temporary errors usually pass after a pause; permanent ones need a fix."
  ],
  [
   "What should happen when the model’s JSON fails validation?",
   [
    "Pass it on anyway: the next step will sort out the format itself",
    "Keep re-asking the model in a loop until the JSON eventually passes validation",
    "Skip the item and carry on, marking it done in the log",
    "One retry with the validation error, then manual review if it still fails"
   ],
   3,
   "A failed item goes to manual review, not further down the process."
  ],
  [
   "Why keep a queue of failed items?",
   [
    "So items can be rerun after the cause is fixed, losing nothing",
    "To slow the workflow down and stay under rate limits",
    "So the platform retries them automatically until they pass",
    "So errors stay out of the log and don’t distract the team"
   ],
   0,
   "This is the dead letter queue idea; even a simple spreadsheet works."
  ],
  [
   "What makes restarting a failed batch safe?",
   [
    "Restarting at night, when the systems have the fewest users",
    "Idempotent steps: look up existing records and mark items processed",
    "Rerunning on a larger model",
    "Wiping all of the batch’s records from the CRM beforehand to start clean"
   ],
   1,
   "Already processed items are skipped; the rest get through."
  ]
 ]
}, "en");
