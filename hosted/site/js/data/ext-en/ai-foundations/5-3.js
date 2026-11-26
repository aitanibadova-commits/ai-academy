/* English lesson continuation (+5 min): ai-foundations-5-3 (translation of data/ext/ai-foundations/5-3.js). */
Content.ext("ai-foundations-5-3", {
 "s": [
  [
   "A tool the model can understand",
   "A model chooses and calls tools by their names and descriptions, so a description is also a prompt. The name should state the action: “find order by number”, not “query number two”. The description says what it does, when to use it, when not to, and which parameters are required. Return a compact result with the needed fields, not the whole database record. And make errors understandable: not “error 400” but “order not found, check the number with the customer”. From such an error the model will work out what to do next."
  ],
  [
   "A task card between steps",
   "When there are several steps, pass a structured task card between them rather than a retelling. For example, an object with fields: source text, extracted data, check results, draft, status, and the reason if the task went to the manual queue. Each step reads the fields it needs and adds its own. That way any step can be rerun separately, and when investigating an incident you can see at which stage things went wrong. Retelling from step to step, by contrast, loses details like a game of telephone."
  ],
  [
   "Shadow mode before launch",
   "The safest way to test an automation on the real flow is shadow mode. The workflow runs in parallel with people on the same inputs but does nothing externally: it doesn’t send, doesn’t write to production systems, it only saves its result. People work as before. After a week or two you compare its results with what people did and see real discrepancies instead of guesses. Only then does the automation earn the right to act — first with confirmation."
  ],
  [
   "A brief for an agent",
   "An agent needs not a command but a brief, like a contractor who will work without you. The goal and why it matters. The definition of done: what exactly should result and in what form. Constraints: which sources and tools may be used and what must not be done. Stop conditions: when to stop and come back with a question, for example if data is contradictory or the task requires an action with consequences. In a long task, ask the agent to keep a short plan and tick off what is done: it loses the thread less often, and it is easier for you to check its progress."
  ],
  [
   "Autonomy is granted in steps",
   "An automation’s permissions are best expanded gradually, as with a new employee. Step one — it only suggests: prepares drafts, a person does everything. Step two — it acts with confirmation: one button per action. Step three — it acts and reports: a person sees the log and can roll back. Step four — it acts silently, with spot checks remaining. Moving up a step is based on data: how many suggestions the person accepted without edits in recent weeks. And different actions sit on different steps: an email draft may be on step three, a payment permanently on step two."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a weekly project status report",
  "task": "Every Friday the head of a project office spends half a day on a report for the director: collecting statuses from the task tracker, reading managers’ notes, highlighting risks and missed deadlines. The goal is for a draft report to be assembled automatically, with the head only checking and adding to it.",
  "steps": [
   [
    "Describe the manual process",
    "First we write down step by step how the report is made now. Where the data comes from: the task spreadsheet and a folder of notes. What the head does with it: marks overdue tasks, reads notes on projects in the red zone, formulates risks, writes three paragraphs for the director. It is immediately clear that counting overdue tasks is a job for code, while risks and wording are for the model."
   ],
   [
    "Design the steps",
    "Step one: code exports the tasks and counts overdue ones per project, with no model involved. Step two: for each project in the red zone the model reads the notes and lists risks with quotes. Step three: the model writes a draft report from a template, relying only on the calculated numbers and listed risks. A project card is passed between steps, not free text."
   ],
   [
    "Add checks",
    "After step two, code checks that every quote exists in the notes. After step three, that all numbers in the report match those calculated in step one and that every red-zone project is mentioned. If a check fails, the draft is flagged and the head sees exactly what to look at. A log stores the inputs, prompt versions and each step’s result."
   ],
   [
    "Run in shadow mode",
    "For three weeks the head writes the report as usual while the workflow produces its own draft in parallel. On Monday we compare: which risks the system found and which it missed, where the wording is inaccurate. Missed risks are analyzed by cause: the manager didn’t write a note, or the model didn’t see the problem. We fix the prompts and add these cases to the test set."
   ],
   [
    "Move to confirmation",
    "When drafts consistently need only minor edits, the head starts working from the draft: checks it, adds their own perspective and sends it personally. Sending to the director isn’t automated: it is an accountable document, and decisions about wording stay with a person. The time freed up goes into conversations with managers of red-zone projects."
   ]
  ]
 },
 "faq": [
  [
   "Do I need to be able to code to build a workflow?",
   "Not for the first processes. There are visual automation builders where steps are assembled as blocks, and many chat services can work with projects, files and connected tools. But a basic understanding of code helps a lot: checks, counts and spreadsheet work are more reliable in code, and the model can write it for you. A good path is to start without code and gradually add small scripts where precision is needed."
  ],
  [
   "How is an agent in a chat service different from what developers build?",
   "The idea is the same: the model plans steps itself and calls tools — search, reading files, running code. The difference is control. In a chat service the provider sets the tools and rules, and you watch the work unfold. In your own system you define the tools, permissions, limits, logging and checks. For personal tasks the former is usually enough; for company processes with access to production systems you need the latter."
  ],
  [
   "How can I tell an agent is stuck?",
   "The signs are typical: it repeats the same actions, reruns searches with nearly identical queries, the step count grows while the plan doesn’t advance, or it starts doing things it wasn’t asked to. So set a step and time limit and a return-with-a-question condition in advance. In the log, look at the sequence of actions: looping is usually obvious. A common cause is an unclear definition of done in the brief."
  ]
 ]
}, "en");
