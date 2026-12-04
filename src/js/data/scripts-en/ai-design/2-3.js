/* English lesson script and theory: ai-design-2-3 (translation of data/scripts/ai-design/2-3.js; q — check questions). */
Content.script("ai-design-2-3", {
 "lead": "The most reliable way to find out whether an interface is easy to use is to watch real people try to use it. A usability test doesn’t require a lab or a big budget: a few participants, a prototype and an attentive observer. This lesson covers how to plan a test, run it, analyze the results with AI and turn findings into fixes.",
 "hook": "The team is sure the new sign-up form is simple: just five fields and a big button. In testing, the very first participant spends five minutes looking for where to choose a date of birth, the second doesn’t understand why the button is disabled, and the third closes the form on seeing the phone field. Three people found in half an hour what the team hadn’t seen in a month.",
 "learn": [
  "Plan a usability test: goals, tasks, participants and a script",
  "Run a test without prompting the participant or influencing their behavior",
  "Analyze results with AI, prioritize problems and turn them into fixes"
 ],
 "s": [
  [
   "Why test",
   "A designer and team know their product too well to see it through a new user’s eyes. What’s obvious to you may be unclear to someone seeing the interface for the first time. A usability test shows real behavior: where people hesitate, make mistakes, get lost. It’s not an opinion survey but observation of actions. People may say everything is clear and still fail to find the button they need."
  ],
  [
   "Test goals",
   "Start with the questions the test should answer. Can users sign up without help? Do they find how to reschedule an appointment? Do they understand the difference between plans? Goals determine the tasks and what to watch. A test without goals turns into a general tour of the product, after which it’s hard to draw conclusions. Two to four goals is a good size for one test."
  ],
  [
   "How many participants",
   "To find the main usability problems, a small number of participants, such as five, is often enough: many serious problems show up with the first few people. Several small tests with fixes in between are better than one big one. It’s important that participants resemble your real users: testing a prototype for older people on fellow designers won’t reveal real problems."
  ],
  [
   "Tasks, not instructions",
   "A task describes the user’s goal, not the steps: “Book a dentist appointment for a morning next week,” not “Tap the Book button, choose a doctor.” Don’t use words from the interface’s buttons in tasks: that’s a hint. Tasks should be realistic and clear. AI will help draft tasks from the test goals, but check that they contain no hints."
  ],
  [
   "Script and prototype",
   "Prepare a script: a greeting, an explanation that the interface is being tested rather than the person, a request to think aloud, the tasks, follow-up questions. The prototype doesn’t have to be finished: a clickable mockup or even paper screens will do, as long as the tasks run through ready screens. Check the prototype on a colleague before the test so participants don’t get stuck on broken links."
  ],
  [
   "How to run it",
   "During the test, the main thing is not to help. When a participant gets stuck, you want to give a hint, but those moments are the most valuable. Ask neutral questions: “What do you expect to see here?”, “What are you thinking now?” Don’t argue or explain how it should be done. Record what the person does and says, not your conclusions. With the participant’s consent, record the screen and voice for analysis."
  ],
  [
   "Analysis with AI",
   "After the tests you have notes and possibly transcripts of the recordings. The model helps analyze them: gather all problems by participant and screen, group similar ones, count how many participants each appeared with, pick out quotes. This saves hours. But check the grouping against the recordings: the model may mistake a participant’s talk about unrelated things for a problem, or miss a silent moment of confusion visible only on video."
  ],
  [
   "Priorities and fixes",
   "Not all problems are equally important. Rate each by severity — does it block the task or just slow it down — and by frequency — how many participants it appeared with. Fix first what blocks key tasks and occurs often. For each problem, write down the proposed fix. After the fixes, test again with new participants: a fix can create a new problem."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A usability test step by step",
   "steps": [
    "Goals: which questions we’re answering",
    "Hint-free tasks and participants",
    "The test: observe and don’t help",
    "Analysis: problems, frequency, severity",
    "Fixes and a repeat test"
   ]
  },
  {
   "kind": "split",
   "title": "An instruction task and a goal task",
   "bad": "Tap “Book,” choose a dentist, then choose a convenient time and confirm.",
   "good": "You have a toothache. Book a dentist appointment for the earliest morning next week.",
   "note": "A goal task shows whether the person finds the way on their own; an instruction only tests reading."
  },
  {
   "kind": "table",
   "title": "Problem priorities",
   "head": [
    "Problem",
    "Severity",
    "Participants",
    "Priority"
   ],
   "rows": [
    [
     "Can’t find the date picker",
     "Blocks the task",
     "4 of 5",
     "Fix first"
    ],
    [
     "Unclear why the button is disabled",
     "Blocks the task",
     "2 of 5",
     "High"
    ],
    [
     "The phone field scares people off",
     "They abandon the form",
     "1 of 5",
     "Investigate further"
    ],
    [
     "Small hint font",
     "Slows down",
     "2 of 5",
     "Medium"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a sign-up form in an app",
  "before": "The team is sure the form is simple, and no test was run. After launch, many users abandon sign-up, and the reasons are unknown.",
  "after": "Five participants from the target audience, goal tasks, observation without hints, analyzing notes with AI and checking against recordings, priorities by severity and frequency.",
  "result": "Problems with the date picker and the disabled button were found and fixed, and a repeat test with new participants confirmed that sign-up works without help."
 },
 "err": [
  "Giving the participant hints when they’re stuck and losing the most valuable observations",
  "Writing tasks with button names and step-by-step instructions",
  "Testing on colleagues instead of people who resemble real users",
  "Trusting the model’s analysis without checking it against recordings and notes"
 ],
 "why": "People are poor at predicting their own behavior and often say everything is clear even when they failed. Watching them carry out realistic tasks reveals real problems, and refusing to give hints keeps those problems visible. Small repeated tests with fixes in between find and fix problems faster than one big study.",
 "q": [
  [
   "What does a usability test observe?",
   [
    "Real behavior: where people hesitate, make mistakes and get lost",
    "People’s opinions about the design, colors and overall impression of the screens",
    "How participants compare it with competitors",
    "Only the time taken for each task"
   ],
   0,
   "People may say everything is clear and still fail to find the button."
  ],
  [
   "How should a test task be phrased?",
   [
    "As step-by-step instructions with the button and menu names",
    "As the user’s goal, without words from the interface",
    "As a question about whether the participant likes the screen",
    "As a multiple-choice quiz so the results are quicker to count"
   ],
   1,
   "Words from the buttons in a task are a hint."
  ],
  [
   "What should you do when a participant gets stuck?",
   [
    "Show them the right button so no time is lost, and mark the spot as a problem in the notes",
    "Move on to the next task without asking anything",
    "Not help, and ask a neutral question like “What do you expect to see here?”",
    "Explain how it should be done and ask them to redo the task from the start with the hint"
   ],
   2,
   "The moments when people get stuck are the most valuable."
  ],
  [
   "How should problems be prioritized?",
   [
    "By how much the team and the client dislike them",
    "In the order the problems came up",
    "By the score of a model that analysed the recordings",
    "By severity and by how many participants they appeared with"
   ],
   3,
   "Fix first what blocks key tasks and occurs often."
  ]
 ]
}, "en");
