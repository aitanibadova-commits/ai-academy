/* English lesson continuation (+5 min): prompt-engineering-6-1 (translation of data/ext/prompt-engineering/6-1.js). */
Content.ext("prompt-engineering-6-1", {
 "s": [
  [
   "A success criterion before the pilot",
   "Before launching the pilot, write down how you will know the system helps. Good signs are observable and measurable by you: how often the result goes out without edits or with minor ones, how long the task takes before and after, what errors the check found. Record how the task is done now, or there will be nothing to compare against. Without a criterion named in advance, any pilot ends in opinions rather than a decision."
  ],
  [
   "Routing requests",
   "If the system has several scenarios, someone has to decide which to run. Sometimes a person does it by choosing a template. Sometimes a first routing step is more convenient: the model reads the request and assigns it to one of the scenarios from a fixed list. Be sure to add a “fits none” option. Such requests go to a person rather than being forced into the nearest scenario, where the model would confidently do the wrong thing."
  ],
  [
   "What to do on failure",
   "In a working system the model sometimes returns the wrong thing: broken JSON, an empty answer, a refusal, an answer in the wrong format. For each chain step, decide in advance what happens in that case. Usually it is one retry, and if that fails too, the task goes to a person with a note on which step failed. The worst case is a silent failure: the next step receives garbage and turns it into a plausible but wrong result."
  ],
  [
   "Data and company rules",
   "Before the pilot, find out which data may be sent to which services. Many companies have rules about customers’ personal data, trade secrets and which tools are permitted. Agree the scenarios with whoever is responsible for security, and describe in the system what is anonymized before it goes to the model. It is better to do this at the start of the project: reworking a finished system for requirements discovered at the end costs far more."
  ],
  [
   "A model for each scenario",
   "You don’t have to use one model for every scenario. A faster model may suit simple classification, and a stronger one a complex draft. Decide this with tests, not impressions: run the scenario’s test set on several models against the same rubric. Record the choice and the reason in the scenario description, so that when models are updated it is clear what to recheck and why."
  ],
  [
   "Training people",
   "The system works only as well as people know how to use it. Run a short session on real tasks: how to prepare the input, how to run it, what exactly to check in the result and what to do if the result is poor. Show not only a good example but a typical system error, so people know what to look for. And give a simple way to report failures: such reports are the main source of new test inputs."
  ]
 ],
 "walk": {
  "title": "Walkthrough: designing a system for a marketing team",
  "task": "A marketing team wants to use models systematically instead of scattered experiments. The team writes posts, replies to comments, prepares monthly campaign reports and copy for newsletters. A prompt system needs designing for the final project and preparing for a pilot.",
  "steps": [
   [
    "Draw up a task map",
    "We list tasks with their frequency, input and cost of error. Comment replies are frequent but public — an error is visible immediately. Posts and newsletter copy are frequent and go through editing. Reports are monthly, with input exported from different systems. Campaign budget decisions are marked as a human zone: the model can only gather materials."
   ],
   [
    "Choose three scenarios",
    "We take newsletter copy drafts, drafts of replies to typical comments and the summary for the monthly report. All three recur, have a clear result, and errors are caught by review. The report is chosen as the chain scenario; the others are single templates. Posts stay on the next-steps list so the project doesn’t sprawl."
   ],
   [
    "A shared system prompt",
    "We write the shared part: who the users are, brand tone and vocabulary, prohibitions such as not promising discounts or dates absent from the input, behavior when data is missing. A rule about figures goes here too: use only those that came in the input. All three templates rely on this shared part and don’t repeat its rules."
   ],
   [
    "Templates and a chain",
    "For copy and comments we make templates with variables: product, audience, key message, comment text. For the report, a chain: first extract metrics from the export into a table, then mechanically check them against the source, then write the summary from the table only. For each step we describe what to do on a format failure."
   ],
   [
    "Prepare the pilot",
    "For each scenario we build a test set from past real tasks and a short rubric. We record the success criterion: how often a draft goes into use with minor edits and how long the task takes now. We agree with those responsible for security which data may be sent. The pilot runs with two employees, with an agreed way to report failures."
   ]
  ]
 },
 "faq": [
  [
   "Can the system be built without programming?",
   "Yes. Many scenarios work perfectly well in chat services: the shared system prompt goes into project settings or a custom assistant, templates live in the library, and a chain runs as a sequence of messages following an instruction. API automation adds convenience, but for the final project well-designed scenarios, tests and checks matter more than code."
  ],
  [
   "What if colleagues don’t want to use the system?",
   "First find out why. Common reasons: the result takes a long time to fix, preparing the input takes longer than the task itself, or people don’t trust the quality. Each reason has its own fix: improve the prompt on their real tasks, simplify the input, show the test results. Start the pilot with those for whom the task is a genuine burden."
  ],
  [
   "How do I know the project is ready to present?",
   "It is ready when every chosen scenario has a template, a test set with a rubric, run results, a description of the human check and documentation, and a pilot — or at least trial use on real tasks — has already produced feedback. Perfect quality isn’t required. What is required is an understanding of where the system works, where it doesn’t and what you will do next."
  ]
 ]
}, "en");
