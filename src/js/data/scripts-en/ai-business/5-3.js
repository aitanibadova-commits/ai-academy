/* English lesson script and theory: ai-business-5-3 (translation of data/scripts/ai-business/5-3.js; q — check questions). */
Content.script("ai-business-5-3", {
 "lead": "The course’s final project is to build a working workflow for a real process in your company: from describing the process to launching with a human in the loop. Everything we’ve covered comes together here: choosing a process and estimating the effect, the procedure, prompts with a verifiable result, rules and quality control. The lesson is a step-by-step project plan and the criteria that tell you it’s ready.",
 "hook": "Many AI projects in companies end the same way: an impressive demo on three successful examples, and a month later the workflow is quietly switched off. In the real flow they met emails without attachments, invoices in an unexpected format and model answers that didn’t follow the schema. No one knew who was responsible for the workflow or what to do when it made mistakes. Making a prototype is easy — making something that works every day is hard.",
 "learn": [
  "Choose a process for the project and describe its “as is” and “to be” states",
  "Build a workflow in n8n with a model, rules, answer validation and error handling",
  "Test the workflow on a set of cases and launch a pilot with an owner and metrics"
 ],
 "s": [
  [
   "Choosing the process",
   "A good fit for the project is a process that recurs often, has a clear input and result and already takes noticeable time from people. Good candidates are processing incoming supplier invoices, sorting requests, preparing regular summaries. Poor ones are rare and unique tasks, or processes where the cost of error is high and checking the result is hard. Start with one process and one input channel: expanding is easier than rescuing a project that was too broad."
  ],
  [
   "As is and to be",
   "First describe the process as it is now, using the SOP template from the lesson on procedures: steps, performers, inputs, results, exceptions. Then draw the target scheme and for each step mark who performs it: a rule, code, the model or a person. The model gets what requires understanding text. Rules get everything that can be expressed as a condition. A person gets decisions and checking. This table is the project’s specification."
  ],
  [
   "Building in n8n",
   "A typical skeleton looks like this. Trigger: a new email, message, file or schedule. Data preparation: extract text, bring it to one format. A model node with a prompt and a strict answer schema. Answer validation: is the JSON valid, are all required fields present, do the key values match the source. Branching by rules. Action: a record in the system, a message to a person, a draft. And a log entry at every step."
  ],
  [
   "When something breaks",
   "The workflow will certainly encounter things you didn’t foresee. Plan for it from the start. The model’s answer failed validation — retry the request once, then send the case to a person. An external service is unavailable — retry later. n8n has retry settings on nodes and a separate error-handling workflow that runs on failure and notifies the person responsible. The main rule: no case should disappear silently."
  ],
  [
   "A set of test cases",
   "Before launch, assemble a test set from real past cases: typical ones, borderline ones and outright junk. For each, write down the correct result. Run the whole set and compare the workflow’s output with the reference, noting discrepancies. Change a prompt or a rule — rerun the set. That way you see that an improvement in one place didn’t break another, instead of relying on the impression from three successful examples."
  ],
  [
   "A pilot in shadow mode",
   "The first launch is best done in shadow mode: the workflow processes the real flow in parallel with people, but its result goes nowhere and is only compared with what the person did. This is safe and gives an honest picture of quality. Then comes draft mode, where a person confirms each action. And only for stable types of cases can confirmation be removed, keeping sampled review."
  ],
  [
   "Owner and metrics",
   "A working workflow has an owner: a person who receives error notifications, reviews disputed cases and changes prompts. Agree on metrics in advance: time from arrival to result, the share of cases sent to a person, the share of answers the person corrected, the number of errors found afterward. Look at them regularly. If the share of corrections grows, it’s time to investigate what changed in the incoming data."
  ]
 ],
 "sx": [
  [
   "Project documentation",
   "Hand over the project together with short documentation: the workflow diagram, prompts with versions, routing rules, the test set with references, the failure procedure and the manual workaround if the workflow is switched off. It’s the same SOP, only for automation. Without it, the project lives while its author is working and dies when they go on vacation."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Stages of the final project",
   "steps": [
    "Choosing a process and estimating the effect",
    "As is and to be: who performs each step",
    "Building in n8n: model, rules, checks, log",
    "A test set with references",
    "Pilot: shadow, draft, sampled review"
   ]
  },
  {
   "kind": "table",
   "title": "A test set for invoice processing",
   "head": [
    "Case type",
    "Example",
    "Expected behavior"
   ],
   "rows": [
    [
     "Typical",
     "An invoice with details and an order number",
     "Fields extracted, reconciliation passed"
    ],
    [
     "Borderline",
     "The amount doesn’t match the order",
     "Discrepancy flag, case to a person"
    ],
    [
     "Incomplete",
     "No order number",
     "Request to the supplier, case on hold"
    ],
    [
     "Junk",
     "A promotional mailing with an attachment",
     "Rejected, logged"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "A demo and a working workflow",
   "bad": "Trigger → model → record in the system.\nTested on three successful examples.",
   "good": "Trigger → data preparation → model with an answer schema\n→ JSON validation and reconciliation with the source → rules\n→ action or case to a person → log.\nRetries, error handling, test set, owner.",
   "note": "The difference isn’t in the model but in everything around it."
  }
 ],
 "cs": {
  "title": "Example: processing incoming supplier invoices",
  "before": "An accountant manually opened emails, copied invoice details into the accounting system, looked up the order and reconciled amounts, and sorted out discrepancies through correspondence.",
  "after": "An n8n workflow extracts invoice fields with the model, reconciles them with the order by rules, sends the case to the accountant when there’s a discrepancy, and notifies the owner on failure.",
  "result": "The pilot went through shadow mode and draft mode. The accountant works on discrepancies and exceptions rather than copying details, and sees every invoice in the log."
 },
 "err": [
  "Taking on several processes and channels at once instead of one narrow, frequent process",
  "Testing the workflow on a few successful examples instead of a set with references",
  "Not handling failures: cases with a wrong model answer disappear silently",
  "Launching without an owner and metrics — a month later no one knows whether the workflow works"
 ],
 "why": "The model in a workflow is just one node, and its errors are inevitable. Reliability comes from the layers around it: rules, answer validation, failure handling, a human in the loop and quality measurement on a test set. A staged launch lets you see real quality before customers and money start depending on it.",
 "q": [
  [
   "Which process is a good fit for the final project?",
   [
    "A rare task where AI will shine the most",
    "A frequent process with a clear input and result that takes noticeable time",
    "A process where errors are very costly and hard to check",
    "Several of the team’s processes at once, so the effect is bigger"
   ],
   1,
   "Start with one narrow, frequent process and one input channel."
  ],
  [
   "What should happen when the model’s answer fails validation?",
   [
    "The case is skipped and goes into the weekly report",
    "Accept the answer as is and flag it in the log",
    "Retry once, then send the case to a person",
    "Stop the whole workflow until a developer fixes the prompt and restarts it"
   ],
   2,
   "The main rule: no case should disappear silently."
  ],
  [
   "What is shadow mode?",
   [
    "Running the workflow at night, when load on systems and staff is lowest",
    "Running the workflow on test data only",
    "Workflow answers go straight to customers and people check them later",
    "The workflow processes the real flow in parallel with people, and its results are only compared, not used"
   ],
   3,
   "It’s safe and gives an honest picture of quality before real use."
  ],
  [
   "Why does a workflow need an owner?",
   [
    "Someone must receive error notifications, review disputed cases and update prompts",
    "So there’s someone to blame for the model’s mistakes",
    "To manually approve every case before the workflow passes it on",
    "Without an owner the provider won’t issue an API key"
   ],
   0,
   "Without an owner and metrics, a month later no one knows whether the workflow works."
  ]
 ]
}, "en");
