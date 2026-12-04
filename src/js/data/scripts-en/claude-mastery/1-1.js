/* English lesson script and theory: claude-mastery-1-1 (translation of data/scripts/claude-mastery/1-1.js; q — check questions). */
Content.script("claude-mastery-1-1", {
 "lead": "Claude isn’t one model but a family: there are top-tier models for complex tasks and fast models for simple, high-volume ones. In this lesson we look at how they differ in practice, when to turn on thinking mode and how to pick a model for your task in ten minutes without relying on other people’s rankings.",
 "hook": "You spend the whole day on the most powerful model: writing short replies to customers, translating headlines, fixing typos. The answers are good but slow, and your limits run out by lunch. In the evening you need to analyze a complex contract — and that’s exactly what you have no capacity left for. The problem isn’t Claude; it’s that the model was chosen out of habit, not for the task.",
 "learn": [
  "Tell Claude’s top-tier and fast models apart by task type, not by names and version numbers",
  "Decide when to turn on extended thinking and when it only slows the work down",
  "Test a model choice on your own task: one prompt, two models, a comparison by criteria"
 ],
 "s": [
  [
   "A family, not one model",
   "Anthropic releases Claude models in tiers. Historically these are the top-tier Opus, the all-round Sonnet and the fast Haiku, but the lineup and version numbers are updated regularly. So what’s worth remembering isn’t the names but the principle. A top-tier model reasons more deeply and holds a complex task together better. A fast one answers almost instantly and costs less. The all-round one is a sensible default for most work tasks."
  ],
  [
   "What a top-tier model gives you",
   "The difference between models shows not on simple questions but on hard ones. A long contract with cross-references, a program’s architecture, an analysis that requires holding a dozen conditions at once — here a top-tier model loses details less often and follows complex instructions more precisely. If you ask it to rewrite a paragraph or come up with a headline, you most likely won’t notice a difference, but you’ll wait longer."
  ],
  [
   "Where a fast model is enough",
   "Fast models are good where the task is clear and repeated many times: classifying requests by topic, pulling a date and amount from an email, translating a short text, writing a brief summary. In the app this saves time and limits, and via the API it saves money over thousands of requests. The rule is simple: if a task can be described in one clear sentence and checked in seconds, start with a fast model."
  ],
  [
   "Thinking mode",
   "Current Claude models have an extended thinking mode: before answering, the model reasons to itself for longer, checks options and only then writes the result. It noticeably helps with math, logic, planning, debugging code and tasks with many constraints. For writing, translation and simple questions it adds almost nothing but increases response time. Turn it on deliberately when a task needs a chain of steps."
  ],
  [
   "The model’s knowledge and fresh data",
   "Every model is trained on data up to a certain date and doesn’t know on its own what happened after. If a question concerns news, prices, recent software versions or laws, turn on web search or upload a current document. A good habit for important questions is to ask: “If you’re not sure or the information may be outdated, say so directly.” That way you separate the model’s knowledge from its guesses."
  ],
  [
   "A test on your own task",
   "The best way to choose a model isn’t reading reviews but running a small experiment. Take a typical task from your work, such as analyzing a customer complaint. Send the same prompt to a fast and a top-tier model in two new chats. Compare the answers on two or three criteria that matter to you: factual accuracy, following the format, usefulness of the conclusions. If there’s no difference, stay with the fast one."
  ],
  [
   "The model changes as you work",
   "Choosing a model isn’t a decision for the whole day. A convenient scheme: do rough research and simple steps on a fast or all-round model, and give the final complex step — reconciliation, conclusions, an architecture decision — to the top-tier one. In the app you pick the model in the chat window and can switch it mid-conversation, while in Claude Code and via the API it is set separately, which we’ll cover in later modules of the course."
  ]
 ],
 "sx": [
  [
   "One prompt, different models",
   "A well-written prompt carries over between models: role, task, context and format work everywhere. But fast models benefit from a bit more structure and examples, and top-tier ones from more freedom and a goal instead of step-by-step instructions. If a prompt consistently works only on the top-tier model, the cause is often something left unsaid: add context, and the fast model will cope too."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Which model to use for a task",
   "head": [
    "Task",
    "Model",
    "Thinking mode"
   ],
   "rows": [
    [
     "Email summary, translation, tags",
     "Fast",
     "Not needed"
    ],
    [
     "Texts, replies, routine analysis",
     "All-round",
     "Depends"
    ],
    [
     "Complex contract, architecture",
     "Top-tier",
     "Often useful"
    ],
    [
     "Math, logic, debugging",
     "All-round or top-tier",
     "Turn on"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "How to choose a model in ten minutes",
   "steps": [
    "Take a typical task from your work",
    "Write one prompt with result criteria",
    "Send it to two models in new chats",
    "Compare the answers against your criteria",
    "Use the fastest one that passes"
   ]
  },
  {
   "kind": "split",
   "title": "Choosing out of habit vs choosing for the task",
   "bad": "Always the top-tier model with thinking mode — equally for typos, translations and a complex contract.",
   "good": "Typos and translations — a fast model.\nEveryday texts — the all-round one.\nA contract with cross-references — the top-tier model with thinking mode.",
   "note": "A model’s power is a resource. Spend it where it changes the result."
  }
 ],
 "cs": {
  "title": "Example: sorting incoming requests",
  "before": "A manager sorted dozens of emails a day on the top-tier model with thinking mode: each answer took a long time, and by evening the limit for complex tasks ran out.",
  "after": "He ran a test: sent the same email-classification prompt to a fast and a top-tier model. He saw no difference in quality, moved sorting to the fast model and kept the top-tier one for disputed claims.",
  "result": "Routine sorting now runs without waiting, and complex claims get the model’s full attention. Model choice is now tied to the task type."
 },
 "err": [
  "Choosing a model by rankings and name without testing it on your typical task",
  "Turning on thinking mode for translation and simple texts — the answer is slower but not better",
  "Asking about recent events without web search and taking an outdated answer as fact",
  "Assuming a fast model’s weak answer is its limit when the prompt lacked context"
 ],
 "why": "Models in one family are trained similarly but differ in size and time spent reasoning. A larger model holds more connections in a task, and thinking mode gives it room to check intermediate steps. On a simple task this reserve goes unused, so a fast model gives the same result cheaper and faster.",
 "q": [
  [
   "Which task is a good candidate for a fast model?",
   [
    "Classifying incoming emails by topic",
    "Analyzing a long contract with cross-references",
    "Designing a program’s architecture from scratch",
    "Planning with a dozen constraints"
   ],
   0,
   "If a task fits in one clear sentence and can be checked in seconds, start with a fast model."
  ],
  [
   "When does extended thinking help most?",
   [
    "Translating a short text into another language",
    "Math, logic, planning and debugging",
    "Fixing typos in a long text",
    "Brainstorming headline options"
   ],
   1,
   "For writing and simple questions it mostly adds response time."
  ],
  [
   "How should you choose between two models?",
   [
    "Read online rankings and pick the model that leads on most of the public benchmarks",
    "Always pick the newest one available",
    "Send the same prompt from your work to both and compare by your criteria",
    "Ask Claude which model is best and have it justify the answer with a table of pros and cons"
   ],
   2,
   "If there’s no difference, stay with the fast one."
  ],
  [
   "A fast model gives a vague answer. What should you check first?",
   [
    "Switch to the top-tier model at once",
    "Turn on thinking mode",
    "Send the same request again",
    "Whether the prompt lacks context"
   ],
   3,
   "If a prompt only works on the top-tier model, often something was left unsaid."
  ]
 ]
}, "en");
