/* English lesson script and theory: prompt-engineering-6-2 (translation of data/scripts/prompt-engineering/6-2.js; q — check questions). */
Content.script("prompt-engineering-6-2", {
 "lead": "A prompt system lives longer than you will remember it, and people who weren’t there during development will use it. So the final step of the project is documentation for two readers and a presentation: a short account of the task, the design, the test results and the risks that convinces without exaggerating.",
 "hook": "Three months after launch a colleague asks why the assistant refuses to answer questions about deadlines. You don’t remember either. And at the project presentation the manager asked about errors — and you had to improvise, because the test results stayed in a draft.",
 "learn": [
  "Write prompt-system documentation for the user and for whoever will maintain it",
  "Record known limitations and the reasons for rules so the system doesn’t break when edited",
  "Structure a project presentation: task, design, live demo, results and risks"
 ],
 "s": [
  [
   "Two different readers",
   "Prompt documentation has two readers. A user needs to understand when and how to use a scenario, what to provide as input and what to check in the result. Whoever maintains the system needs to understand how it works and why. Mixing these into one text suits neither. Write a short user guide and a separate technical description."
  ],
  [
   "The user guide",
   "The guide answers practical questions: what task the scenario is for, what to prepare, how to run it, what to check before using the result and where to report problems. Show one example of input and output. Write in the user’s language, without terms like chains and temperature. A good test is to give the guide to a colleague who hasn’t seen the system and see whether they manage."
  ],
  [
   "Known limitations",
   "Describe honestly where the system works poorly or not at all: which types of input it can’t handle, which errors occur, what to pay attention to when checking. For example: “On requests in several languages, topic classification errs more often, so check those more carefully.” This isn’t an admission of weakness but protection for users against unpleasant surprises."
  ],
  [
   "A document must stay alive",
   "Outdated documentation is worse than none: people believe it. Keep documents next to the prompts, in the same place, and make updating them part of every edit: changed a rule — updated its reason and the log. Assign an owner who periodically checks the document against the real system. The shorter and more concrete a document is, the more likely it will be kept up to date."
  ],
  [
   "Start with the task",
   "The first minutes of the presentation are about the team’s problem, not the model or the technique. What work repeats, how much effort it takes, where mistakes happen, why it matters. Rely on what you have seen yourself and call observations observations, without invented figures. If listeners recognize their problem, they will hear everything else as a solution rather than a technology demo."
  ],
  [
   "A live demonstration",
   "Show the system on several inputs: one typical, one difficult and one where the system should decline or ask a clarifying question. Real team tasks, anonymized if needed, work best. Prepare the inputs in advance and run them before the meeting, but run them live. Remember that model answers can differ from run to run, and don’t promise exact repetition."
  ],
  [
   "Honest about risks",
   "Name the limitations and risks yourself, before the questions: on which inputs the system errs, what could go wrong, what safeguards are in place. For example, human checks of dates, minimal permissions, the injection protections from the fifth module. Listeners trust someone who knows their solution’s weak spots. Someone who says “it always works” raises doubts."
  ],
  [
   "The structure of the talk",
   "A convenient order: task, solution, demo, test results, risks, plan, questions. Keep the talk short: it is better to leave more time for questions and discussion. Prepare one slide or one page with the essentials: what the system does, how it was tested, what the risks are and what you propose to do next. It is often forwarded to those who weren’t at the meeting."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "What to document and for whom",
   "head": [
    "Document",
    "Reader",
    "Answers the question"
   ],
   "rows": [
    [
     "User guide",
     "Team members",
     "How to use it and what to check"
    ],
    [
     "System diagram",
     "Whoever maintains it",
     "What it consists of and how it connects"
    ],
    [
     "Reasons for rules",
     "Whoever edits the prompt",
     "Why this rule exists and what breaks"
    ],
    [
     "Tests and rubric",
     "Whoever edits the prompt",
     "Does the system work right now"
    ],
    [
     "Changelog",
     "Everyone",
     "What changed, when and why"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "The structure of a project presentation",
   "steps": [
    "The team’s task and why it matters",
    "The system design in one diagram",
    "Demo: a typical, a hard and a borderline input",
    "Test results and known risks",
    "Pilot plan and questions"
   ]
  },
  {
   "kind": "split",
   "title": "A changelog entry",
   "bad": "12.03 — minor prompt edits.",
   "good": "12.03 · “Reply to a complaint” template, v4\nWhat: added a 120-word limit.\nWhy: complaint replies were growing to a page (tests 4, 9).\nCheck: a set of 15 complaints, no violations of mandatory criteria.\nWho: scenario owner.",
   "note": "A good entry lets you understand an edit without its author and roll it back if needed."
  }
 ],
 "cs": {
  "title": "Example: handing a prompt system to another team",
  "before": "A request-handling system was handed to colleagues in a neighboring department with a single file of prompts. A week later they had rewritten half the rules, and answer quality dropped.",
  "after": "The author wrote a user guide, a system diagram, the reasons for the key rules and the limitations, attached the test set and introduced a rule to run the tests before any edit.",
  "result": "The new team began making changes through the log and tests. Rules that had seemed unnecessary stayed in place, because they could see which problem each one solved."
 },
 "err": [
  "Writing one document for everyone — too complex for users, too thin for maintainers",
  "Saving the text of rules without the reasons they were introduced",
  "Showing only hand-picked successful answers",
  "Starting with technology and terms instead of the team’s task"
 ],
 "why": "A prompt looks like ordinary text, and any rule in it is easy to mistake for superfluous. Documentation with reasons, tests and a changelog turns the author’s implicit knowledge into shared knowledge, so the system survives being handed to other people and keeps working after edits.",
 "q": [
  [
   "Why write separate documents for users and maintainers?",
   [
    "Users need practical instructions; maintainers need the design and reasons — one text suits neither",
    "So the documentation looks more substantial",
    "Maintainers don’t read user guides",
    "It makes translating the docs easier"
   ],
   0,
   "A short user guide plus a separate technical description serves both readers."
  ],
  [
   "Why record the reason for each prompt rule?",
   [
    "So the model understands the rule better",
    "So nobody removes a rule that looks unnecessary and brings back the old error",
    "Without a reason the model ignores the rule",
    "To credit the rule’s author and the date it was added to the team’s prompt"
   ],
   1,
   "A rule without a reason is easy to mistake for superfluous."
  ],
  [
   "Which inputs should a live demo include?",
   [
    "Only the best answers, hand-picked and checked by the team in advance so the demo goes smoothly",
    "Only edge cases where the system fails",
    "A typical input, a hard one and one where the system should decline or ask a question",
    "Inputs suggested by the audience on the spot"
   ],
   2,
   "Showing how the system handles difficulty builds more trust than polished examples."
  ],
  [
   "How should you talk about the system’s risks in a presentation?",
   [
    "Avoid the topic of risks unless directly asked about them",
    "Say there are no risks since everything was tested",
    "Attribute errors to the model’s limitations",
    "Name the limitations and safeguards yourself, before the questions"
   ],
   3,
   "Listeners trust a presenter who knows the weak spots of their own solution."
  ]
 ]
}, "en");
