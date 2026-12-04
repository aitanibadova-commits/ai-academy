/* English lesson script and theory: ai-business-4-3 (translation of data/scripts/ai-business/4-3.js; q — check questions). */
Content.script("ai-business-4-3", {
 "lead": "An SOP, a standard operating procedure, describes how recurring work is done in a company: who does it, in what order, with what inputs and what result. Without an SOP the process lives in people’s heads and can neither be handed to a newcomer nor automated. AI noticeably speeds up the least loved part — turning an experienced employee’s knowledge into a clear document.",
 "hook": "An experienced purchasing manager goes on vacation, and it turns out only they know how to process returns to suppliers. A colleague opens the old instruction: three paragraphs, half the steps outdated, not a word about exceptions. For two weeks the work goes on with errors, and questions fly to the vacationer in a messenger. The knowledge existed, but no one had written it down in a usable way.",
 "learn": [
  "Assemble a draft SOP from a recording of an expert’s explanation, correspondence or an old instruction",
  "Use AI to check a procedure for gaps: performers, inputs, results and exceptions",
  "Test an SOP on a newcomer and prepare it as a basis for later automation"
 ],
 "s": [
  [
   "What an SOP consists of",
   "A good procedure answers several questions. Why the process exists and where its boundaries are: what event starts it and what ends it. Who takes part and who owns the process. What inputs are needed and what result comes out. Then the steps, each beginning with a verb and naming the performer and the result. And separately, exceptions: what to do if something goes off the main path. Exceptions are usually exactly what isn’t written down."
  ],
  [
   "The source is a living expert",
   "The best material for an SOP isn’t an old instruction but how a person does the work today. Ask the expert to walk through the process on a real case and talk aloud; record the meeting and get a transcript. Give the transcript to the model with the task: identify the steps, performers, systems and documents used, and put everything that sounded like “usually,” “sometimes” or “if you’re lucky” into a list of questions. Those caveats are the future exceptions."
  ],
  [
   "The model conducts the interview",
   "If there’s no recording, let the model interview the expert itself. Prompt: you’re a business process analyst; your task is to draw up an SOP for returning goods to a supplier; ask me questions one at a time, starting with what triggers the process; after each answer, clarify who performs the step and what comes out. After twenty minutes of such a dialogue you have a draft, and the expert didn’t spend an evening writing text."
  ],
  [
   "A step is a verb, a performer and a result",
   "A step like “document check” can’t be executed: it’s unclear who checks, what exactly and what counts as success. Rewrite it like this: the purchasing manager reconciles the invoice with the order in the accounting system; result — a reconciliation mark or a list of discrepancies. Ask the model to bring all the draft’s steps into this form and flag those where it lacked information. Those flags are a precise list of questions for the expert."
  ],
  [
   "AI looks for holes",
   "It’s useful to hand a finished draft to the model as a picky reviewer. Ask it to find steps without a performer, steps without a result, results no one uses later, forks without a described second branch, and places where the same person both does and checks. Separately ask: which exceptions are likely in such a process and not described. The model doesn’t know your specifics, but it finds typical gaps quickly."
  ],
  [
   "Testing on a newcomer",
   "A procedure is ready when someone who has never done the process can work from it. Give the SOP to a new employee and ask them to go through a real case, marking every place where they had to ask. Before that, you can do a quick run with the model: ask it to play a newcomer who follows the procedure literally and stops wherever the instruction allows two readings."
  ],
  [
   "Owner and versions",
   "An SOP ages along with the process. Every procedure should have an owner, a last-review date and a short change log. When the process changes, it’s convenient to give the model the old version and a description of the changes and ask for updated text with a list of affected steps. That way an edit takes minutes, and employees see exactly what changed instead of rereading the whole document."
  ]
 ],
 "sx": [
  [
   "The SOP as a basis for automation",
   "A clear SOP is already a half-designed workflow. Steps with a performer and a result show which can be handed to automation, where a model is needed and where a human decision is required. In the next lesson and in the course’s final project we’ll build automation on top of a described process: automating what isn’t written down means locking in chaos."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "How AI helps assemble a procedure",
   "steps": [
    "An expert’s recording or an interview with the model",
    "Draft: steps, roles, inputs, outputs",
    "Steps in the form: verb, performer, result",
    "The model looks for gaps and exceptions",
    "Test on a newcomer, owner and version"
   ]
  },
  {
   "kind": "split",
   "title": "A procedure step: before and after",
   "bad": "3. Document check and return processing.",
   "good": "3. The purchasing manager reconciles the invoice with the order in the accounting system.\nResult: a reconciliation mark or a list of discrepancies.\nIf there are no discrepancies — go to step 4.\nIf there are — the manager sends the list to the supplier and puts the request on hold.",
   "note": "Performer, action, result and fork — the step can be done without questions."
  },
  {
   "kind": "code",
   "title": "Prompt: reviewing a draft SOP",
   "text": "You are a business process analyst and procedure reviewer.\nBelow is a draft SOP. Find and list in a table:\n1) steps without a performer or without a result;\n2) forks where only one branch is described;\n3) results that no one uses later;\n4) places where one person both does and checks;\n5) likely exceptions that are not described.\nFor each item — the step number and a question for the process owner.\n<SOP>"
  }
 ],
 "cs": {
  "title": "Example: a procedure for returns to suppliers",
  "before": "Only one manager knew the process; the instruction was outdated and didn’t describe exceptions. While the expert was on vacation, colleagues worked from memory and kept messaging them.",
  "after": "They recorded the expert processing two real returns; the model assembled a draft and a list of questions, then found unwritten forks. A newcomer went through the SOP on a live case.",
  "result": "The procedure, with an owner and a version, sits in the knowledge base; colleagues close returns on their own, and questions to the expert have become rare and substantive."
 },
 "err": [
  "Writing an SOP from an old instruction rather than from how the work is done now",
  "Steps without a performer and result: “document check,” “approval”",
  "Describing only the main path and forgetting the exceptions where everything breaks",
  "Considering an SOP ready without testing it on someone who has never done the process"
 ],
 "why": "Knowledge of the process belongs to the expert, but it’s unstructured and full of unstated assumptions. A model does two things well: it turns a story into a structure and finds holes in the structure. The expert only answers precise questions, and the newcomer test confirms the text actually works.",
 "q": [
  [
   "What is the best source for an SOP?",
   [
    "How the expert does the work today, shown on a real case",
    "An old instruction approved several years ago by the department’s management",
    "A template from the internet",
    "A typical process the model describes"
   ],
   0,
   "An old instruction is often outdated, and a living expert shows the current process and its caveats."
  ],
  [
   "What form should an SOP step have?",
   [
    "A noun, like “document check”",
    "A verb, a performer and a result",
    "The system and screen where the step happens",
    "The step’s goal and why it’s needed"
   ],
   1,
   "A step with a performer and result can be executed without questions."
  ],
  [
   "What is usually missing from procedures?",
   [
    "Titles, a clear structure of sections and a linked table of contents",
    "Links to the systems where each step happens",
    "Exceptions: what to do when something goes off the main path",
    "The company logo, owner contacts and the date of the last review"
   ],
   2,
   "Everyday caveats like “usually” and “sometimes” point to unwritten exceptions."
  ],
  [
   "When is an SOP ready?",
   [
    "When the expert has read and approved it without remarks",
    "When every click is described in it",
    "When the model wrote it from the expert interview transcript and checked it itself",
    "When someone who has never done the process can work from it"
   ],
   3,
   "The newcomer test shows every place where the text allows two readings."
  ]
 ]
}, "en");
