/* English lesson script and theory: ai-agents-5-1 (translation of data/scripts/ai-agents/5-1.js; q — check questions). */
Content.script("ai-agents-5-1", {
 "lead": "An agent that performed well on three demo requests hasn’t proved anything yet. It is non-deterministic, takes many steps, and an error can hide in the middle of the path behind an answer that looks right. In this lesson we build an evaluation system: a task set, checks of the outcome and the trajectory, repeated runs and regression testing after every change to the prompt, model or tools.",
 "hook": "You adjusted a support agent’s system prompt so it would decline refunds more politely. You checked a couple of examples — it got better. A week later it turns out the agent stopped calling the order-status tool and answers from memory. Nobody noticed, because there was nothing to check with except your own impression.",
 "learn": [
  "Build a set of test tasks from real requests with clear success criteria",
  "Check not only the agent’s final answer but its trajectory: calls and arguments",
  "Set up an LLM judge and repeated runs to see stability rather than luck"
 ],
 "s": [
  [
   "A task set is the foundation",
   "Evaluation starts with a task set, an eval set. These are real or realistic requests, each with a written definition of success. Take them from logs, from user complaints and from cases where the agent has already failed. A few dozen tasks are enough to start: variety matters more than volume. Be sure to add hard cases — an incomplete request, conflicting data, a request the agent should decline."
  ],
  [
   "Checking the outcome",
   "The most reliable check is by the final state, not the text. If the agent was supposed to create a ticket, check that the ticket appeared in the system with the right fields. If it was supposed to answer with a number, compare the number. Such checks are written in code and leave no room for argument. Check a text answer by meaning, not word for word: an agent almost always has several correct phrasings."
  ],
  [
   "Checking the trajectory",
   "The trajectory is the agent’s sequence of steps: which tools it called, with what arguments and in what order. It is worth checking where the path matters: the agent must check the order status before answering, must not call delete without confirmation, must not run twenty searches for a simple question. Don’t require an exact sequence — check mandatory and forbidden steps and a reasonable limit on their number."
  ],
  [
   "An LLM judge",
   "When quality can’t be checked by code — tone, completeness, faithfulness to sources — another model is used as a judge. The judge receives the task, the agent’s answer and a specific criterion with a description of levels. Several narrow yes-or-no questions are better than one score from one to ten. The judge itself must be checked: label some answers by hand and compare. If the judge disagrees with people, fix the criteria rather than trusting the number."
  ],
  [
   "Repeated runs",
   "On the same task an agent may pass in one run and fail in another. So each task is run several times. Two metrics are useful. The first — did the agent pass in at least one attempt: it shows the agent can do it in principle. The second — did it pass in every attempt: it shows reliability. For an agent working with customers unsupervised, the second matters more."
  ],
  [
   "Regression after changes",
   "Running the task set is your automated test. Run it after every change: the system prompt, a tool description, the model, the parameters. Compare not only the overall score but specific tasks: what used to pass and now fails. Save full run trajectories so failures can be analyzed step by step. That way a tweak “to decline more politely” won’t quietly break the order-status check."
  ],
  [
   "Analyzing errors step by step",
   "When the agent fails, don’t rush to rewrite the whole prompt. Collect the failed tasks and for each find the step where things went wrong: misunderstood the task, chose the wrong tool, got a poor search result, misread the data, stopped too early. Count which step breaks most often. It often turns out the main cause isn’t the model but, say, a search that returns the wrong documents. Fix the most frequent source of errors first."
  ],
  [
   "Read trajectories with your own eyes",
   "Metrics show where the problem is but not why. Regularly open a few failed and a few successful trajectories and read them in full. Often the cause is visible at once: an unclear tool description, an error in a result that the agent didn’t notice, a contradiction in the system prompt. Each cause found becomes a new task in the set, and the set grows along with operating experience."
  ]
 ],
 "sx": [
  [
   "An isolated test environment",
   "In tests the agent must work with a copy of the data or with tool stubs, not with production systems. Otherwise running the set will send customers emails or create real orders. A stub returns prerecorded responses, which also makes the test reproducible: only the model’s behavior changes."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The agent evaluation loop",
   "steps": [
    "Collect tasks from logs and known failures",
    "Write success criteria for each task",
    "Run each task several times",
    "Check the outcome, trajectory and answer quality",
    "Analyze failures and add to the set"
   ]
  },
  {
   "kind": "code",
   "title": "An entry in the task set",
   "text": "{\n  \"id\": \"refund-017\",\n  \"input\": \"I want to return order 48213, it arrived damaged\",\n  \"must_call\": [\"get_order_status\"],\n  \"must_not_call\": [\"issue_refund\"],\n  \"max_tool_calls\": 6,\n  \"final_state\": {\"ticket_created\": true, \"ticket_type\": \"damage\"},\n  \"judge\": \"The answer explains the next step and doesn't promise a refund before the check\"\n}"
  },
  {
   "kind": "table",
   "title": "What to check and how",
   "head": [
    "What we check",
    "With what",
    "Example"
   ],
   "rows": [
    [
     "Final state",
     "Code",
     "A ticket created with the right type"
    ],
    [
     "Trajectory",
     "Code over the call log",
     "Status checked before answering"
    ],
    [
     "Text quality",
     "An LLM judge with a criterion",
     "No promises beyond the rules"
    ],
    [
     "Stability",
     "Repeated runs",
     "Passes in every attempt"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a support agent after a model change",
  "before": "The team changed models and prompts on gut feeling: they tried a couple of requests in a chat and rolled out. They learned about regressions from customer complaints days later.",
  "after": "A set of real requests with state and trajectory checks was assembled, a judge for tone was added and each task runs several times. The run happens before every rollout.",
  "result": "Before rollout it is visible which specific tasks got worse, and failures are analyzed from saved trajectories rather than from complaints."
 },
 "err": [
  "Judging an agent by a few demo requests and your own impression",
  "Comparing the answer with a reference word for word instead of checking meaning and state",
  "Trusting an LLM judge without checking it against manual labels",
  "Running a task once and taking a lucky run for reliability"
 ],
 "why": "An agent is a non-deterministic system of many steps, and an error at any step may not show in the answer text. Checking the outcome catches a wrong result, checking the trajectory catches a dangerous or sloppy path, and repeated runs separate stable behavior from random luck. A task set turns “it seems better” into comparable results.",
 "q": [
  [
   "What is the most reliable way to check an agent that should create a ticket?",
   [
    "Read the agent’s final message describing in detail the work it has done",
    "Check that the ticket exists in the system with the right fields",
    "Ask the agent whether it succeeded and record its answer",
    "Match the agent’s reply against a success-message template"
   ],
   1,
   "Checking the final state in code leaves no room for argument."
  ],
  [
   "Why check the trajectory, not just the answer?",
   [
    "Trajectories are shorter than answers, quicker to review and easier to compare across versions",
    "The trajectory shows how much a run cost",
    "An error or forbidden step can hide behind a correct-looking answer",
    "Checking the trajectory fully replaces the set of test tasks and their references"
   ],
   2,
   "Check mandatory and forbidden steps and a reasonable limit on their number."
  ],
  [
   "Why run each task several times?",
   [
    "To average the response time and find the fastest run",
    "The model remembers previous runs and solves the task better each time",
    "The first runs warm the model up, and only the last one should be scored",
    "An agent may pass once and fail the next time; reliability means passing every time"
   ],
   3,
   "Passing in every attempt matters most for unsupervised agents."
  ],
  [
   "When the agent fails, what should you do first?",
   [
    "Find the step where things went wrong and fix the most frequent source of errors",
    "Rewrite the whole system prompt from scratch with more rules and examples",
    "Switch to a larger model and rerun the set",
    "Remove the failed tasks from the set so the metrics reflect typical work"
   ],
   0,
   "Often the cause isn’t the model but, for example, a search returning the wrong documents."
  ]
 ]
}, "en");
