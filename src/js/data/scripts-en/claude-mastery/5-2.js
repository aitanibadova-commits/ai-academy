/* English lesson script and theory: claude-mastery-5-2 (translation of data/scripts/claude-mastery/5-2.js; q — check questions). */
Content.script("claude-mastery-5-2", {
 "lead": "In the previous lesson you assembled a personal process and found the task that repeats more than the others. Now you’ll automate it: write a small API program that performs the task without your involvement at every step. We’ll bring together everything from the fourth module — the request, tools, caching — and add what makes automation safe: verification and control.",
 "hook": "Every morning dozens of requests arrive in a shared inbox, and someone on the team spends an hour sorting them by category and urgency. You’ve already done this in a chat with Claude, and it worked well. But copying emails into a chat window one by one is the same manual work, just in a different window. It’s time to make the sorting run on its own, with a person looking only at the result.",
 "learn": [
  "Describe a task for automation: input, output, rules and criteria for a correct answer",
  "Build an API script with structured output and result validation in code",
  "Test the automation on a set of examples and place a person where the cost of error is high"
 ],
 "s": [
  [
   "A spec before code",
   "Start not with code but with a short spec. What’s the input: the request text, the subject, the sender. What’s the output: a category from a fixed list, urgency, a short gist. What are the rules: what counts as urgent, where to put a request that fits two categories. And most importantly — how to tell the answer is correct. If you can’t formulate this for a person, the model will be guessing too."
  ],
  [
   "Start with a manual prototype",
   "Before writing a script, polish the prompt in the chat or in Workbench — the sandbox in the developer console. Run a dozen real examples through it, including awkward ones: an empty email, an email in another language, a complaint phrased as a question. When the prompt reliably gives the right result by hand, move it into code. Automation doesn’t fix a weak prompt; it just repeats its mistakes more often."
  ],
  [
   "Structured output",
   "A program needs not nice text but data it can parse. A reliable way from the tool use lesson is to describe a tool, such as save_ticket, with a field schema: a category from a list of allowed values, urgency, gist. Use tool_choice to require the model to call exactly that tool. Then the answer arrives as parameters following your schema, not as a paragraph from which you have to dig out the category."
  ],
  [
   "Validation in code",
   "Even a structured answer needs checking. Is the category on the list? Is urgency one of the allowed values? Is the gist not empty and not too long? If validation fails, the program mustn’t silently write garbage. It retries the request or sets the request aside in a separate “manual review” queue. The rule is simple: everything that fails validation is seen by a person."
  ],
  [
   "The cache and the stable part",
   "In a task like this most of the request is the same for all requests: the instruction, the category rules, examples, the tool description. Only the email text changes. It’s the ideal case for caching from the previous module: the stable part first with a cache_control point, the email at the end. Requests are processed in a batch one after another, so the cache has time to work. Check in usage that cache reads are actually happening."
  ],
  [
   "A set of test examples",
   "Collect several dozen real requests with correct answers assigned by a person. This is your test set. Before launch and after every prompt change, run the script over it and compare the answers with the reference. That way you see which cases the model gets wrong and don’t break what worked. Without a test set, any prompt improvement is a hope, not a check."
  ],
  [
   "A person in the right place",
   "Automation doesn’t mean the person disappears. They move to where the cost of error is high. Sorting by category can be trusted to the script. A reply to a customer promising compensation — only after a person reviews it. It’s convenient when the script flags doubtful cases itself: ask the model to add a field with its confidence or a reason for doubt, and send such requests to manual review."
  ],
  [
   "Logs and running",
   "Log every run: what came in, what the model answered, whether validation passed, how many tokens were used. Logs are the only way to figure out why a request ended up in the wrong place yesterday. The script can run on a schedule or on an event, such as an incoming email. Claude Code can help write and debug the script: give it the spec and the test set, and have it run the tests after every edit."
  ]
 ],
 "sx": [
  [
   "When a task isn’t for the API",
   "Not every recurring task is worth turning into a program. If a task happens once a week and takes ten minutes in a Claude project, a script with logs and tests may not pay for itself. If the input data differs in structure each time and the rules change, it’s more convenient to stay in the chat with a good template. Automate what’s frequent, uniform and checkable."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The automation pipeline",
   "steps": [
    "Input: a new request",
    "API request: cached instruction + email",
    "Structured answer via a tool",
    "Validation in code: passed or to manual review",
    "Write the result and a log line"
   ]
  },
  {
   "kind": "code",
   "title": "A skeleton for processing one request",
   "text": "resp = client.messages.create(\n    model=\"<model>\", max_tokens=512,\n    system=[{\"type\": \"text\", \"text\": RULES,\n             \"cache_control\": {\"type\": \"ephemeral\"}}],\n    tools=[SAVE_TICKET],\n    tool_choice={\"type\": \"tool\", \"name\": \"save_ticket\"},\n    messages=[{\"role\": \"user\", \"content\": email_text}],\n)\ncall = next(b for b in resp.content if b.type == \"tool_use\")\nif is_valid(call.input): save(call.input)\nelse: send_to_manual_review(email_text, call.input)\nlog(email_text, call.input, resp.usage)"
  },
  {
   "kind": "table",
   "title": "A spec before automating",
   "head": [
    "Question",
    "Example answer"
   ],
   "rows": [
    [
     "What’s the input?",
     "Request text, subject, sender address"
    ],
    [
     "What’s the output?",
     "A category from the list, urgency, gist"
    ],
    [
     "How is the answer checked?",
     "Values from the list, gist not empty"
    ],
    [
     "What happens on error?",
     "Retry, then the manual queue"
    ],
    [
     "Where is a person needed?",
     "Doubtful cases and replies to customers"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: sorting incoming requests",
  "before": "Every morning an employee sorted the shared inbox by hand: read each email, chose a category and urgency, forwarded it to the right team. Urgent emails sometimes got lost among routine ones.",
  "after": "They wrote a spec and a test set, polished the prompt by hand, then built a script: a save_ticket tool, cached rules, field validation, a manual queue for doubtful cases and a log.",
  "result": "Requests are sorted automatically, and the employee reviews only the manual queue. After every prompt edit, the test set shows whether anything got worse."
 },
 "err": [
  "Writing code before the prompt works reliably on real examples by hand",
  "Parsing free answer text instead of structured output through a tool",
  "Writing results without validation in code — the model’s mistakes quietly end up in the data",
  "Changing the prompt without a test set and learning about breakage from users"
 ],
 "why": "The model handles understanding text well but sometimes makes mistakes, and in automatic mode a mistake repeats without witnesses. So an automation’s reliability comes not from the model but from the harness around it: the spec sets the goal, the answer schema the form, validation in code filters out defects, the test set catches regressions, and a person safeguards costly decisions.",
 "q": [
  [
   "What should come before writing automation code?",
   [
    "Choosing the server and cloud provider the future automation will run on",
    "A short spec and a prompt that works reliably by hand on real examples",
    "Buying a year’s worth of tokens up front so the automation never stops on a limit",
    "Setting up logging and monitoring"
   ],
   1,
   "Automation doesn’t fix a weak prompt; it repeats its mistakes more often."
  ],
  [
   "How do you get reliably parseable output?",
   [
    "Ask in words for a strict JSON answer",
    "Raise the temperature so the model follows the format more closely",
    "Describe a tool with a field schema and require it via tool_choice",
    "Turn on streaming and assemble the answer in parts"
   ],
   2,
   "The answer arrives as parameters following your schema."
  ],
  [
   "An answer fails validation in code. What should the program do?",
   [
    "Write it anyway and add a flag for the month-end report",
    "Skip the item and continue",
    "Halt all processing until a manual check",
    "Retry or send the item to a manual review queue"
   ],
   3,
   "Everything that fails validation is seen by a person."
  ],
  [
   "Why keep a test set of examples with correct answers?",
   [
    "To check every prompt change against a reference and catch regressions",
    "To train the model on your own data",
    "To pick the cheapest model",
    "So the model sees examples in every request"
   ],
   0,
   "Without it, any prompt improvement is a hope, not a check."
  ]
 ]
}, "en");
