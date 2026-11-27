/* English lesson continuation (+5 min): ai-business-5-3 (translation of data/ext/ai-business/5-3.js). */
Content.ext("ai-business-5-3", {
 "s": [
  [
   "How to evaluate results on the set",
   "Compare with the reference field by field, not the whole answer. For each case we check: is the type identified correctly, do the key fields match, was the right branch chosen. Errors are split into critical and non-critical. A wrong amount or the wrong recipient is critical; an extra space in a name isn’t. The comparison is convenient to do with a code node that writes each run’s results to a table. Then after a prompt edit you can see which cases got fixed and which broke."
  ],
  [
   "Protection against duplicates",
   "The same input may arrive twice: an email was forwarded, the trigger fired again after a failure, the supplier sent the invoice once more. If the workflow creates a record in the accounting system each time, duplicates appear. Define a unique key for a case, such as the document number together with the sender or the email ID, and before acting, check the log to see whether it has already been processed. A repeat case is logged with a note and goes no further."
  ],
  [
   "Access and secrets",
   "The workflow works with email, the accounting system and the model, which means it holds credentials for them. Store keys and passwords in n8n’s built-in credential store, not in node text or prompts. To connect to systems, use a separate service account with minimal permissions: if the workflow only reads email and creates drafts, it doesn’t need the right to delete or post documents. That way an error in the workflow or in the model’s answer can’t do more than you’ve allowed."
  ],
  [
   "Changes without surprises",
   "A working workflow mustn’t be edited on the fly. Any change to a prompt, rule or answer schema is made in a copy, run on the test set and only then moved into the working version. Give each prompt version a number and record in the log which version processed each case. This will come in handy when someone asks a month later why similar invoices were processed differently. Recheck the set separately when the provider updates the model: behavior may change without any edits from you."
  ],
  [
   "Presenting the project to leadership",
   "Build the final project presentation around the decision you need from leadership: expand the pilot, remove confirmation for some cases or connect a second channel. Show the as-is and to-be schemes, the test set results, the shadow mode outcomes, the metrics and known limitations. An honest section on what the workflow does poorly and how that’s controlled is especially valued. It inspires more trust than a demo of successful examples."
  ],
  [
   "Scaling after the pilot",
   "When the first process runs stably, there’s a temptation to automate five more right away. Expand along one dimension at a time: a new input channel for the same process, a new document type or a neighboring process. Each expansion means new cases in the test set and a short shadow mode for the new cases. Move shared parts, such as error handling and logging, into separate sub-workflows so new workflows use proven blocks."
  ]
 ],
 "walk": {
  "title": "Walkthrough: from prototype to pilot in a few weeks",
  "task": "The HR department’s shared inbox receives various requests: certificates, vacations, payroll questions, résumés. An employee manually sorts them to the right people. There’s a prototype in n8n that identifies the request type with the model and forwards the email. You need to bring it to a pilot so that no request gets lost.",
  "steps": [
   [
    "Defining what ready means",
    "We write down the readiness criteria before making improvements: all request types from the real flow are covered, there are no critical routing errors on the test set, emails with personal data don’t go to outsiders, and the owner gets a notification on failure. The owner is the employee who currently sorts the mail: she knows the exceptions best and can judge quality."
   ],
   [
    "Assembling the test set",
    "We take past emails from several weeks, anonymize them and label them by hand: request type and the correct recipient. We add borderline cases: an email with two questions at once, a reply in an old thread, an email with no text and a single attachment. For unclear cases, the correct answer is to send it to a person for manual sorting, not to guess."
   ],
   [
    "Strengthening the skeleton",
    "We add what the prototype lacked. A strict model answer schema with a list of allowed types and an “unclear” option. Answer validation and a retry on error. A key based on the email ID against duplicates. An error-handling workflow that notifies the owner. A log with the prompt version. The route by type is set by a table of recipients, not by the model."
   ],
   [
    "Going through shadow mode",
    "For two weeks the workflow determines the type and recipient, but the employee still sorts the emails. Code compares her decision with the workflow’s and writes discrepancies to a table. Every few days we review the discrepancies together with her: in some places we fix the prompt, in others we extend the recipients table, and new types of cases go into the test set."
   ],
   [
    "Moving to draft mode and deciding next steps",
    "When discrepancies have become rare and non-critical, we turn on draft mode: the workflow suggests a recipient, and the employee confirms with one click. Metrics: time until the email reaches its recipient, the share of emails sent for manual sorting and the number of corrections. Based on them, after a month we decide for which request types confirmation can be removed."
   ]
  ]
 },
 "faq": [
  [
   "Do you need a programmer for such a project?",
   "For a typical n8n workflow, usually not: most of it is built from ready-made nodes. But a few places require a little code: reconciling values, validating the answer schema, comparing with the reference. You can ask Claude or ChatGPT to write these fragments by describing the input and output data. It’s important that someone on the team understands what each such fragment does, otherwise there will be no one to investigate failures."
  ],
  [
   "Which to choose: cloud n8n or self-hosting?",
   "This is a decision about data and maintenance, not just convenience. The cloud version is faster to launch and needs no upkeep. Self-hosting gives more control over where data is stored but requires someone to update and monitor the system. For processes involving personal or financial data, make the decision together with IT and security according to your internal requirements."
  ],
  [
   "How many cases should the test set contain?",
   "There’s no exact number: coverage matters more than volume. The set should include every input type that occurs in the real flow, several borderline and junk cases, and all the cases where the workflow has already made mistakes. Start with what you can label in a day or two, and add to the set after every discrepancy you find. A set that grows with the process eventually becomes the main protection against regressions, that is, against breaking what used to work."
  ]
 ]
}, "en");
