/* English lesson script and theory: prompt-engineering-6-1 (translation of data/scripts/prompt-engineering/6-1.js; q — check questions). */
Content.script("prompt-engineering-6-1", {
 "lead": "The final project brings the whole course into one piece of work: you design a prompt system for a real team. It isn’t one successful prompt but a set of connected parts — a system prompt, task templates, chains, a test set and rules for how people work with the result. This lesson covers how to choose the tasks and assemble such a system so that people use it.",
 "hook": "A marketing team is told: “Use AI.” Everyone tries on their own; some are delighted, some disappointed, and a month later work looks the same as before. The problem isn’t the models. Nobody defined which tasks go to the model, what form the input data arrives in, who checks the result and what counts as a good answer.",
 "learn": [
  "Choose the team tasks that are worth handing to a model and safe to hand over",
  "Design a system of a system prompt, task templates and chains",
  "Define the input, output, check and human role for each scenario"
 ],
 "s": [
  [
   "Start with a task map",
   "List the team’s recurring tasks and for each note: how often it comes up, how long it takes, how standard the input is and what an error would cost. Good candidates are frequent, uniform tasks with a clear result and a checkable error: reply drafts, summaries, request classification, first-pass text analysis. Three to five such scenarios are enough for the project."
  ],
  [
   "What not to give the model",
   "Separately mark tasks where the model must not decide on its own: final decisions about money and people, legally significant texts without a specialist’s review, anything requiring data the model doesn’t have. That doesn’t mean the model is useless there: it can prepare a draft or gather materials. But the final step stays with a person, and this must be written into the system description."
  ],
  [
   "A shared system prompt",
   "A team’s prompt system usually has a shared part: who the users are, company rules, tone and vocabulary, boundaries of responsibility, behavior when data is missing. This is the system prompt from the fifth module. Its job is to make every scenario sound and behave consistently, so the task templates don’t repeat the same rules ten times over."
  ],
  [
   "Templates for scenarios",
   "Each scenario needs a task template with variables: what exactly to do, what data to provide, in what format to return it. For example, for a call summary — variables for the transcript, the client and the deal stage, and a five-point structure as output. Design the output format to be easy to use further: paste into a CRM, a spreadsheet, an email."
  ],
  [
   "Chains for complex tasks",
   "If a scenario is too complex for one prompt, break it into a chain, as in the lesson on prompt chains. For example, handling a request: first classify topic and urgency, then extract the facts into JSON, then draft a reply using the topic’s template. Each step is easier to check and improve separately, and a structured intermediate result is easy to verify automatically."
  ],
  [
   "Input into the system",
   "Output quality depends on input quality. For each scenario, describe where the data comes from, in what form and what must be done to it in advance: remove clutter, anonymize personal data if company rules require it, bring it into one format. A scenario where the input has to be assembled by hand in a new way every time won’t take root."
  ],
  [
   "The human role",
   "For each scenario, write down who runs it, who checks the result and what exactly they check. The check must be concrete: not “look at the answer” but “check prices against the price list and dates against the order”. A condensed version of the rubric from the prompt-evaluation lesson is useful here. If an error in the scenario is costly, add an explicit confirmation before sending or acting."
  ],
  [
   "A pilot and iterations",
   "Don’t roll the system out to the whole team at once. Take two or three people and a couple of scenarios, build a test set from their real tasks, run it, analyze errors by type and refine the prompts. Record where people still redid the result and why. That is the most honest indicator of where the system isn’t ready yet."
  ]
 ],
 "sx": [
  [
   "Project size",
   "A common mistake in a final project is trying to cover everything. Three scenarios brought to working condition with tests, documentation and checks are better than ten sketches. Depth demonstrates skill better than breadth. Keep the other tasks from the map on a list of next steps: it will be useful in the presentation as a development plan."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Selecting tasks for a prompt system",
   "head": [
    "Task",
    "Frequency and input",
    "Cost of error",
    "Decision"
   ],
   "rows": [
    [
     "Call summaries",
     "Daily, a transcript",
     "Low, checkable",
     "Give to the model"
    ],
    [
     "Answers to typical questions",
     "Frequent, a customer email",
     "Medium",
     "Draft plus review"
    ],
    [
     "Contract terms",
     "Rare, varied documents",
     "High",
     "Only a draft for a lawyer"
    ],
    [
     "Discount decisions",
     "Frequent, but rule-based",
     "High",
     "Stays with a person"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "The architecture of a team’s prompt system",
   "steps": [
    "A shared system prompt: rules, tone, boundaries",
    "Task templates with variables for scenarios",
    "Chains for complex scenarios",
    "A test set and rubric for each scenario",
    "Human review and a version log"
   ]
  },
  {
   "kind": "code",
   "title": "A map of one scenario",
   "text": "Scenario: reply to a delivery request\nRun by: support specialist\nInput: request text, order number and status\nSteps: 1) topic and urgency 2) facts in JSON 3) draft reply\nOutput: a draft up to 120 words + a list of facts\nChecked by: specialist — date and status in the order system\nNot allowed: promising compensation outside the policy\nTests: 15 requests, a 4-criterion rubric"
  }
 ],
 "cs": {
  "title": "Example: a prompt system for a support team",
  "before": "Support specialists used the model in different ways, pasted emails into a chat without the order status and rewrote answers almost entirely. The manager couldn’t tell whether it helped or not.",
  "after": "Three frequent scenarios were chosen; a shared system prompt, templates with variables and a chain for delivery requests were written. Each got an input description, a check and a test set, and a pilot ran with two specialists.",
  "result": "Edits came down to small details in two scenarios, and the third was improved after analyzing its errors. It became clear where the system helps and where another iteration is needed."
 },
 "err": [
  "Taking tasks into the project where errors are costly and the result is hard to check",
  "Writing each template from scratch instead of a shared system prompt with the rules",
  "Not describing where input data comes from and what form it arrives in",
  "Rolling the system out to the whole team without a pilot and a test set"
 ],
 "why": "A model handles repeatable tasks well when the input is standard and the result criterion is clear. A prompt system does exactly that: shared rules remove inconsistency, templates and chains standardize the task, and tests and human review hold quality.",
 "q": [
  [
   "Which task is the best candidate for a team’s prompt system?",
   [
    "A rare task with varied documents and costly errors, where savings per case are greatest",
    "Final decisions on customer discounts",
    "Any task the manager mentions",
    "A frequent, uniform task with a clear result and a checkable error"
   ],
   3,
   "Frequent, standard tasks with checkable errors pay off safely."
  ],
  [
   "What is the role of the shared system prompt in a team’s prompt system?",
   [
    "It holds common rules, tone and boundaries so every scenario behaves consistently",
    "It replaces all task templates, so separate scenario prompts are no longer needed at all",
    "It stores test results and the history of all model answers for each scenario over the month",
    "It sets a role for the manager only"
   ],
   0,
   "Templates then don’t repeat the same rules over and over."
  ],
  [
   "How should a human check be described for a scenario?",
   [
    "Briefly: “look over the answer before sending”",
    "Concretely, e.g. “check prices against the price list and dates against the order”",
    "No check is needed if the prompt is tested",
    "It doesn’t need describing: the employee knows what to check in each answer"
   ],
   1,
   "A concrete check is a condensed rubric that people can actually apply."
  ],
  [
   "Why start with a pilot of two or three people?",
   [
    "Models can’t handle more users and will start mixing up their requests with each other",
    "A pilot cuts token spending",
    "To build a test set from real tasks, find errors and refine before a wider rollout",
    "So management doesn’t see a rough version"
   ],
   2,
   "Where people still redo the result shows exactly where the system isn’t ready."
  ]
 ]
}, "en");
