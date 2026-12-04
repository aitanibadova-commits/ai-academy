/* English lesson script and theory: vibe-coding-6-3 (translation of data/scripts/vibe-coding/6-3.js; q — check questions). */
Content.script("vibe-coding-6-3", {
 "lead": "Launch isn’t the finish line but the start of the real work. Only live users show what in the app is clear, what gets in the way and what’s missing. In the course’s final lesson we look at how to collect feedback, separate signal from noise, turn reviews into clear tasks for the AI assistant and release improvements in small, safe steps.",
 "hook": "In the week after launch, twenty messages arrived: “inconvenient,” “add a dark theme,” “tasks are recognized strangely,” “where’s the export?” You want to do everything at once, and you give the assistant the whole list in one prompt. A day later the app looks different, two users complain that what worked is broken, and the main problem is still unsolved.",
 "learn": [
  "Collect feedback from different sources and tell bugs, usability problems and feature requests apart",
  "Set priorities and turn a review into a concrete task for the AI assistant with a done criterion",
  "Improve the model’s answer quality with a set of examples and release changes in small iterations"
 ],
 "s": [
  [
   "Where feedback comes from",
   "There are several sources, and they complement each other. Direct messages from users — a feedback form in the app or email. Observation: ask someone you know to go through the main scenario while you silently watch — one of the most useful exercises. Error logs show what breaks. Simple events in the app, such as how many people reached saving the result, show where users stop."
  ],
  [
   "Listen for the problem",
   "Users often come with a solution: “add an export button.” Ask what they’re trying to do: maybe they need to send tasks to a colleague, and it’s simpler to provide a link. Ask open questions: what did you want to do, what happened, how did you solve it in the end? Write reviews down almost verbatim — a paraphrase quickly turns into what you wanted to hear yourself."
  ],
  [
   "Sorting reviews",
   "Sort reviews into three groups. Bugs — the app doesn’t behave as intended: fix these first, especially if they concern data and access. Usability problems — it works, but people get confused: often solved with text, the order of steps or a hint. New features — requests for what doesn’t exist: check them against the spec and the main scenario. Repeated reviews from different people weigh more than single ones."
  ],
  [
   "Priorities",
   "For each task, weigh two questions: how much does it hinder the main scenario, and how much work will it take? First comes what hinders a lot and is quick to do. Put large features requested by one person on the ideas list without guilt. A rule helps: take one to three tasks per iteration. The rest can wait — and some requests will stop being relevant in the meantime."
  ],
  [
   "A review into a task for AI",
   "You can’t pass the assistant a raw review like “adding tasks is inconvenient.” Translate it into a task: what happens now, what should happen, where in the app, how to check it’s done, what not to touch. For example: “After task recognition, focus should move to the first task, and Enter should save. Don’t change the rest of the form. Add an end-to-end test for this scenario.” Such a task is checkable and doesn’t sprawl."
  ],
  [
   "The model’s answer quality",
   "Reviews like “tasks are recognized strangely” are no longer about code but about the model’s work. Collect real examples where the result is poor — with users’ consent and without unnecessary personal data. Add them to the set of test inputs, edit the system instruction and run the whole set, comparing answers before and after. That way you improve weak cases and see whether you spoiled what worked well."
  ],
  [
   "Small releases",
   "Each iteration is a short cycle: task, AI changes, review, tests, deployment, a check on production. A small release is easy to check and easy to roll back; a big release of ten changes turns any new bug into an investigation. Keep a short changelog and tell users their feedback was taken into account: people are more willing to write again when they see they were heard."
  ]
 ],
 "sx": [
  [
   "What comes after the course",
   "This cycle — framing a task, generation, review, tests, deployment, feedback — is what product work with AI is. With each iteration your understanding of the code grows too: you more often notice problems before users find them, phrase tasks more precisely and make decisions more calmly. Keep going in small steps — and the project will grow along with your skills."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "How to sort reviews",
   "head": [
    "Type",
    "Sign",
    "What to do"
   ],
   "rows": [
    [
     "Bug",
     "Doesn’t work as intended",
     "A test for the bug, fix it first"
    ],
    [
     "Usability",
     "Works, but people get confused",
     "Observe, edit the text or order of steps"
    ],
    [
     "New feature",
     "Asking for what doesn’t exist",
     "Check against the scenario, put on the ideas list"
    ],
    [
     "AI quality",
     "The model answers poorly",
     "Add the example to the set, edit the instruction"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A review turned into a task for AI",
   "text": "Review: “Adding tasks after recognition is inconvenient.”\nObservation: after the model answers, focus goes nowhere,\nand the user clicks into each task with the mouse.\n\nTask: after recognition, focus goes to the first task;\nEnter saves the current one and moves to the next.\nDon’t change: the form layout or the model call.\nDone when: the scenario works from the keyboard,\nan end-to-end test is added, all tests are green."
  },
  {
   "kind": "flow",
   "title": "The iteration cycle",
   "steps": [
    "Collect and sort reviews",
    "Choose 1–3 tasks by value and effort",
    "Phrase tasks for AI with a done criterion",
    "Review, tests, deployment as a small release",
    "Check on production and tell users"
   ]
  }
 ],
 "cs": {
  "title": "Example: the first week after launch",
  "before": "All the reviews went to the assistant as one list. It redid the whole interface, broke draft saving, and the complaint about task-recognition quality went unanswered.",
  "after": "They rolled back the release, sorted the reviews and chose the saving bug and the focus problem. For model quality they gathered a set of bad examples and edited the instruction, comparing answers across the whole set.",
  "result": "Two small releases closed the main complaints without new breakages, the example set became a permanent check, and the other requests sit on the ideas list with notes."
 },
 "err": [
  "Giving the assistant all reviews in one prompt and releasing everything as one big version",
  "Building exactly the solution the user proposed without finding out their real problem",
  "Passing AI a raw review without describing the expected behavior and a done criterion",
  "Editing the model’s system instruction based on one example without checking the rest of the set"
 ],
 "why": "Feedback shows the gap between how you imagined the app and how it’s used. Sorting and priorities direct effort to what matters most, while clear tasks and small releases let AI make changes quickly but without chaos. Each cycle narrows the gap and doesn’t break what’s already done.",
 "q": [
  [
   "A user asks to “add an export button.” What should you do first?",
   [
    "Build the button right away since it was asked for",
    "Ignore the request",
    "Find out what they’re trying to do — there may be a simpler solution",
    "Ask the assistant to add every export format to be sure of pleasing every user"
   ],
   2,
   "Users often come with a solution rather than the problem."
  ],
  [
   "Which reviews should be handled first?",
   [
    "New feature requests",
    "Requests about styling and a dark theme",
    "The loudest single review that got the most reactions",
    "Bugs, especially those affecting data and access"
   ],
   3,
   "Repeated reviews from different people weigh more than single ones."
  ],
  [
   "How many tasks should one iteration take?",
   [
    "One to three",
    "Everything that piled up during the week",
    "As many as the assistant can handle",
    "One big one, to finish it completely"
   ],
   0,
   "A small release is easy to check and roll back."
  ],
  [
   "How do you improve the model’s answer quality safely?",
   [
    "Edit the instruction based on one bad example as soon as a complaint comes in",
    "Add bad examples to the test set and compare answers on the whole set before and after",
    "Switch to a stronger model",
    "Add “answer better” to the instructions"
   ],
   1,
   "That way you see whether you spoiled what worked well."
  ]
 ]
}, "en");
