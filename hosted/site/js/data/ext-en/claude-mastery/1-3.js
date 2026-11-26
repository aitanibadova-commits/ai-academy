/* English lesson continuation (+5 min): claude-mastery-1-3 (translation of data/ext/claude-mastery/1-3.js). */
Content.ext("claude-mastery-1-3", {
 "s": [
  [
   "Control questions for a project",
   "A project changes over time: you edit instructions, replace files, add samples. To avoid breaking what worked, keep three to five control questions whose answers you know for certain. For example: “What is the return period for discounted items?” or “What is the correct name of our team plan?” After every noticeable change, open a new chat in the project and ask these questions. If an answer changed or lost its file citation, you immediately see which edit caused it."
  ],
  [
   "Structure of instructions",
   "Long instructions in one paragraph read poorly, both for the model and for you. Break them into short blocks with clear subheadings: role and goal, sources, tone, format, what not to do. Separately write how to act in an unclear situation: “If a question isn’t about the product, say it’s outside the project’s scope.” Such a structure helps the model understand priorities and helps you quickly find and fix the right rule when something goes wrong."
  ],
  [
   "Preparing documents for the base",
   "Answer quality depends on how clean the files in the base are. Before uploading, remove what gets in the way: headers and footers on every page, internal notes, repeated boilerplate blocks. Scans are better converted to text with the numbers checked. If frequent questions are scattered across a dozen emails, gather them into one “Question — answer” document. One tidy file works better than five scattered ones where the same idea is said differently."
  ],
  [
   "Short commands in instructions",
   "You can build recurring scenarios into project instructions and trigger them with a short phrase. For example: “If a message starts with the words customer reply, write a reply following the tone rules, up to one hundred words, citing the source file. If it starts with check text, find glossary and style violations and list them.” Now in the chat it’s enough to write “customer reply” and paste the request. This saves time and makes results consistent across the whole team."
  ],
  [
   "A decision log",
   "Many valuable agreements are born in chats and lost there too: a new feature name approved, a decision not to mention competitors, a report structure agreed. Create a “Decision log” document in the project base and add a line to it each time: date, decision, reason. At the end of a working chat you can ask: “State the decisions made here, one line each.” Copy them into the log — and the next chat will already know about them."
  ],
  [
   "When to split a project",
   "A project into which everything has been dumped starts getting confused. Signs: instructions contradict each other for different tasks, the base contains materials on different products, answers mix up their conditions. Then split it. A good principle is one project per area of work with shared rules and sources. For example, customer support separately from marketing texts, even for the same product, because their tone and goals differ."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a project for weekly client reports",
  "task": "Every Friday an agency manager sends the client a report on the work done: what’s complete, what’s in progress, which issues need the client’s decision. Currently he explains the format, tone and project history to Claude from scratch each time. We need to build a project in which the report is prepared in a few minutes from the week’s raw notes.",
  "steps": [
   [
    "Gather the materials",
    "We select what the model always needs to know: a brief description of the contract and the client’s goals, a list of contacts with roles but no unnecessary personal data, two past reports the client praised. We add an empty decision log. We don’t upload drafts, internal correspondence or old versions of the work plan: they would create confusion between what was promised and what was discussed."
   ],
   [
    "Write the instructions",
    "We split the instructions into blocks. Role: “You help the manager prepare reports for the client.” Sources: “Rely on the notes in the message and the project files; don’t add work that isn’t in the notes.” Format: three sections — done, in progress, client decision needed. Tone — as in the reference reports. And separately: “If the notes don’t make clear whether a task is finished, ask rather than guess.”"
   ],
   [
    "Try it on last week",
    "We take the notes for a week whose report has already been sent and ask Claude to prepare the report. We compare it with the real one. We look at three things: did any made-up work appear, are tasks sorted into the right sections, does the tone match. If we find a discrepancy, we fix one line of the instructions and repeat. A trial week with a known answer reveals errors better than a live one."
   ],
   [
    "Add control questions",
    "We note three questions for checking the project: “Who on the client side approves the budget?”, “What format does the client-questions section have?”, “What did we decide about the second stage’s deadlines?” The answers are in the files. If after the next base update Claude answers them wrongly or doesn’t name the file, something broke, and we look for the cause before the report goes to the client."
   ],
   [
    "Build it into the week",
    "Now the working cycle is this. On Friday we open a new chat in the project, paste the week’s notes, get a draft and proofread it. At the end we ask for the decisions made during the week and add them to the log. Once a month we replace the reference reports with fresh good ones. The project accumulates the client’s history, and preparing a report takes minutes of proofreading rather than an hour of assembly."
   ]
  ]
 },
 "faq": [
  [
   "Where should a rule go: project instructions or a file in the base?",
   "Into instructions goes what defines the model’s behavior in every chat: role, tone, format, how to work with sources. Into the base go reference materials the model consults as needed: conditions, policies, a glossary, samples. If a rule is short and should always apply, it belongs in the instructions. If it’s a long reference text needed only for some questions, add it as a file and mention in the instructions when to consult it."
  ],
  [
   "Why didn’t Claude find the answer even though it’s in the file?",
   "There are several possible causes. The file may not have been fully recognized, especially if it’s a scan or a complex table. The question may have been worded differently from the document. Or the base contains another file with similar content, and the model relied on it. Ask it to show a quote from the right file, use terms from the document in your question and check for duplicates. If the file was recognized poorly, re-upload it as clean text."
  ],
  [
   "How often should a project be updated?",
   "Tie updates to events, not the calendar. A policy, prices or conditions changed — replace the file right away, or the model will confidently answer by the old rules. The model made the same mistake a second time — add a rule to the instructions. Plus five minutes a month for a review: remove what’s outdated, refresh the samples, run the control questions. That’s enough for the project to remain a working tool rather than an archive."
  ]
 ]
}, "en");
