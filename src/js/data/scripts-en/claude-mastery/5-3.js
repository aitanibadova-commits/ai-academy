/* English lesson script and theory: claude-mastery-5-3 (translation of data/scripts/claude-mastery/5-3.js; q — check questions). */
Content.script("claude-mastery-5-3", {
 "lead": "The final project is assembled: you have a personal workflow and one automated task. In this lesson we review it the way a work project is reviewed before launch: check what works, find weak spots and decide what to improve next. And along the way we assemble a map of the course, so you can see which tool to return to in which situation.",
 "hook": "The script runs, reports get assembled, the Claude project is filled in. It seems everything is ready. But a month later it turns out you’ve abandoned half the scenarios, the script quietly makes mistakes on one type of email, and the prompt still contains an instruction that’s long been unnecessary. A project nobody reviews rarely lives long enough to bring real value.",
 "learn": [
  "Assess your project on four criteria: quality, reliability, costs and security",
  "Find weak spots through error analysis and turn them into concrete improvements",
  "Draw up a plan for developing the process and know which Claude tool to choose for a new task"
 ],
 "s": [
  [
   "A review isn’t an exam",
   "The goal of a final review isn’t to grade yourself but to understand what to do next. So we look not at how impressive the project is, but at whether it brings value and where it might let you down. Take the process document from the module’s first lesson, the script from the second and the logs from the last few days. We’ll review based on facts from logs and results, not feelings."
  ],
  [
   "Criterion one: quality",
   "How correct and useful are the results? For the automation, the test set gives the answer: run it again and write out all discrepancies with the reference. For manual scenarios, take a few recent results and honestly note how many edits were needed. What matters isn’t just the number of errors but their type: confused categories, missing facts, wrong tone. Each type is cured differently."
  ],
  [
   "Criterion two: reliability",
   "What happens when something goes wrong? Turn off the network and run the script. Feed it an empty email, a very long email, an email in another language. See what goes to the manual queue and whether anything gets lost between steps. A reliable system doesn’t have to handle everything, but it must notice when it didn’t and tell a person."
  ],
  [
   "Criterion three: costs",
   "There are two sides here: time and tokens. For time, compare how long the task took before and how long it takes now, including checking and handling the manual queue. For tokens, look at the usage field in the logs: what share of input is read from the cache, are there requests with a bloated history, is the answer limit too high. Often the simplest fixes are reordering blocks for the cache or shortening the instruction."
  ],
  [
   "Criterion four: security",
   "Go through three questions. Where is the API key stored — only in an environment variable, or are there copies in code and notes? What data goes to the model — does it match the boundaries you wrote into the process? What actions does the script perform without a person — are any of them irreversible, like sending emails to customers or deleting records? Any “not sure” here is a reason to fix it now."
  ],
  [
   "Error analysis",
   "Gather all the problems found into one list and for each answer: what’s the cause and where should it be fixed. The cause may be in the prompt: an unclear rule, a missing example. In the data: the input isn’t what was expected. In the code: no validation, no retry. In the task itself: it shouldn’t have been automated. Fix it where the cause is, not where the problem shows."
  ],
  [
   "A plan for next month",
   "From the list, choose two or three improvements with the greatest benefit and write them as concrete actions: “add English emails to the test set,” “move the date out of the system instruction,” “add a confirmation before sending a reply.” And note one new scenario worth adding to the process. A small plan you carry out is more useful than a big one that stays in your notes."
  ],
  [
   "A map of the course",
   "Finally, let’s put it all together. Conversation and one-off tasks — the chat with the right model. Persistent context — projects and knowledge. Long documents and comparison — uploading files with clear questions. Reusable results — artifacts. Code and repositories — Claude Code with review. A recurring stream of tasks — the API, tools and caching. When a new task comes along, start by asking which of these lines it resembles."
  ]
 ],
 "sx": [
  [
   "When products change",
   "Claude’s models and capabilities are updated, and in six months part of the interface will look different. Your process must survive this. Keep the model name in one setting, not throughout the code. Keep prompts in a library, not in chat history. Re-check the automation with the test set after a model change. The course’s principles will remain: a clear task, explicit context, verified results and control over actions."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Four criteria of the final review",
   "head": [
    "Criterion",
    "Key question",
    "How to check"
   ],
   "rows": [
    [
     "Quality",
     "Are results correct and useful?",
     "Test set, number of edits"
    ],
    [
     "Reliability",
     "Is a failure noticed and nothing lost?",
     "Bad inputs, network off"
    ],
    [
     "Costs",
     "Does it save time and tokens?",
     "Time measurements, usage in logs"
    ],
    [
     "Security",
     "Are the key, data and actions under control?",
     "Code, data boundaries, script permissions"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "From problem to improvement",
   "steps": [
    "Gather problems from logs, tests and practice",
    "Find the cause: prompt, data, code or the task itself",
    "Fix it where the cause is, not where it shows",
    "Run the test set again",
    "Write two or three improvements into the plan"
   ]
  },
  {
   "kind": "split",
   "title": "A vague plan vs a concrete one",
   "bad": "Improve the prompt.\nMake the script more reliable.\nTry automating something else.",
   "good": "Add English and empty emails to the test set.\nMove the date from system to the user message for the cache.\nAdd a human confirmation before sending a reply to a customer.",
   "note": "A concrete item can be done and checked; a vague one can only be postponed."
  }
 ],
 "cs": {
  "title": "Example: reviewing the request-sorting project",
  "before": "The sorting script had been running for two weeks and seemed finished. The manual queue was growing, but nobody looked into why, and the logs had no tokens.",
  "after": "They ran the test set and logs through the four criteria. They found the cause: English emails almost always went to the manual queue, and a date at the start of the instruction broke the cache.",
  "result": "They added a rule and examples for English emails to the prompt, moved the date into the message and put a confirmation before customer replies into the plan. The manual queue shrank to genuinely disputed cases."
 },
 "err": [
  "Judging the project by a feeling of “it seems to work” without looking at logs and the test set",
  "Fixing a symptom where it shows instead of finding the cause in the prompt, data or code",
  "Skipping the security check: the key, data and irreversible actions without a person",
  "Making a plan of ten vague items, none of which can be checked"
 ],
 "why": "Any system with a model inside changes over time: new data arrives, models are updated, your tasks change. Regular review against fixed criteria turns random observations into a list of causes, and causes into concrete fixes. That way the process doesn’t degrade unnoticed but improves from cycle to cycle.",
 "q": [
  [
   "What should a final review be based on?",
   [
    "Feelings about how impressive the project is",
    "Colleagues’ opinions only",
    "Facts from logs, the test set and recent results",
    "The model’s self-assessment"
   ],
   2,
   "We review based on facts, not feelings."
  ],
  [
   "What does a reliable system have to do?",
   [
    "Handle every possible input perfectly",
    "Stay within one API call per item",
    "Run without human involvement",
    "Notice when it didn’t cope and tell a person"
   ],
   3,
   "Nothing should get lost between steps."
  ],
  [
   "Where should a problem be fixed?",
   [
    "Where its cause is: prompt, data, code or the task itself",
    "Where it’s most visible to users and management",
    "First in code, then in the prompt",
    "In the prompt: it’s fastest"
   ],
   0,
   "Find the cause first, then fix it at its source."
  ],
  [
   "Which plan item is well written?",
   [
    "Improve the prompt",
    "Add English and empty emails to the test set",
    "Make the system more reliable",
    "Try something new and see what happens"
   ],
   1,
   "A concrete item can be done and checked."
  ]
 ]
}, "en");
