/* English lesson script and theory: ai-agents-1-1 (translation of data/scripts/ai-agents/1-1.js; q — check questions). */
Content.script("ai-agents-1-1", {
 "lead": "A chatbot answers a message and waits for the next one. An agent receives a goal and decides itself which steps to take, which tools to call and when to stop. In this lesson we look at what an agent is made of, how its working loop operates and why between a chatbot, ordinary automation and an agent there is a whole spectrum of autonomy rather than a hard boundary.",
 "hook": "You ask ChatGPT to prepare a summary of new leads from the CRM. It politely explains how to write such a summary but can’t see the leads themselves. You copy the data by hand, paste it, edit it, send it to colleagues — and so on every day. The model is smart, but you still do the work: it can’t fetch the data itself, check the result and see the job through.",
 "learn": [
  "Tell a chatbot, a fixed automation workflow and an agent apart by who decides the next step",
  "Describe an agent through five components: model, instructions, tools, state and stop condition",
  "Analyze the agent’s think–act–observe loop and find the control points in it"
 ],
 "s": [
  [
   "Who decides what happens next",
   "The key question that separates an agent from everything else is: who chooses the next step? In a chatbot, a person chooses it by writing a new message. In an automation workflow, the steps are hard-coded in advance by a developer: receive an email, classify it, write it to a spreadsheet. In an agent, the model chooses the next step, looking at the goal and at what has already happened. That is exactly what gives flexibility — and exactly what creates new risks."
  ],
  [
   "A spectrum, not a label",
   "It helps to think not “agent or not” but in degrees of autonomy. At one end is a single model call with a ready prompt. Next comes a chain of calls in a fixed order. Then a workflow where the model chooses one of several branches. Only at the far end is an agent that builds its own route of any number of steps. The further right, the more tasks can be solved and the harder it is to predict the system’s behavior."
  ],
  [
   "The five components of an agent",
   "Any agent can be described in five parts. The model, such as Claude or ChatGPT, is the brain that reasons and chooses actions. Instructions set the role, goal and rules. Tools are the functions through which the agent acts in the outside world: search, CRM, email, a database. State is everything the agent has learned and done during the current task. And the stop condition says when the task counts as done or it is time to give up."
  ],
  [
   "The loop: think, act, observe",
   "An agent works in a loop. The model looks at the goal and the current state and decides: answer right away or call a tool. If a tool is needed, the program around the model executes the call and returns the result. That result is added to the context, and the model decides again what to do. The loop repeats until the model gives a final answer or a limit is hit. All the “agency” is simply a loop with a model inside."
  ],
  [
   "Observation is the key difference",
   "A chatbot generates an answer in one pass and never sees whether its advice worked. An agent gets feedback from its environment: the search returned an empty list, the API returned an error, the test failed. It can adjust its plan: refine the query, try another tool, ask a person. So an agent’s quality depends heavily on how informative its tools’ results are, not just on the prompt."
  ],
  [
   "A stop condition is mandatory",
   "An agent without a stop condition can spin forever: searching again, clarifying again, spending calls and money. Set the stop twice. A semantic one in the instructions: “the task is done when the result is written to the spreadsheet and a notification has been sent.” And a technical one in code: maximum steps, maximum time, maximum spend. The technical limit fires even when the model is sure that just a little more will do it."
  ],
  [
   "Where to put control",
   "Since the model chooses the steps, control shifts from the route to the boundaries. Check which tools are available to the agent at all and with what permissions. Log every step of the loop: what the model decided, which tool it called, what it received. Actions with consequences, such as sending an email to a customer or changing data, require human confirmation. Permissions and confirmations are covered in detail in the security module."
  ]
 ],
 "sx": [
  [
   "An agent is an architecture, not a product",
   "The word “agent” is often used in marketing for any chatbot with buttons. Check the substance: is there a loop, can the system choose a tool and the next step itself, does it see the results of its actions? If all of this is present, you have an agent, whatever it is called. If not, it is a chatbot or a workflow — and that is fine too."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Chatbot, workflow and agent",
   "head": [
    "Feature",
    "Chatbot",
    "Workflow",
    "Agent"
   ],
   "rows": [
    [
     "Who chooses the step",
     "A person",
     "A developer, in advance",
     "The model, as it works"
    ],
    [
     "Access to systems",
     "None or read-only",
     "Yes, per the design",
     "Yes, through tools"
    ],
    [
     "Sees results of actions",
     "No",
     "Only checks in the design",
     "Yes, and changes the plan"
    ],
    [
     "Predictability",
     "High",
     "High",
     "Lower, needs control"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "The agent loop in pseudocode",
   "text": "history = [instructions, goal]\nfor step in 1..MAX_STEPS:\n    reply = model(history, tools)\n    if reply.final:\n        return reply.text\n    for call in reply.tool_calls:\n        result = execute(call)   # done by the program, not the model\n        log.write(step, call, result)\n        history.add(call, result)\nreturn escalate('step limit reached', history)"
  },
  {
   "kind": "flow",
   "title": "One turn of the agent loop",
   "steps": [
    "The model sees the goal and current state",
    "Decides: answer or call a tool",
    "The program executes the call and catches errors",
    "The result is added to the context",
    "Check: goal reached or limit hit?"
   ]
  }
 ],
 "cs": {
  "title": "Example: a daily lead summary",
  "before": "Every morning a manager exported leads from the CRM, pasted them into a chat with the model, asked for a summary and sent it to the team by hand. The model helped only with the text; all the routine stayed with the person.",
  "after": "An agent was built with three tools: read new leads, look up a customer’s history, send the summary to the work chat. The instructions hold the goal, summary format and stop condition; the code holds a step limit and a call log.",
  "result": "The agent gathers the data itself, enriches the summary with customer history and sends it. The person reads the log and spot-checks the summary instead of doing everything by hand."
 },
 "err": [
  "Calling any chatbot an agent: without a loop and tools it is just a conversation with a model",
  "Not setting a stop condition: the agent goes round in circles and burns calls",
  "Relying only on a semantic stop in the prompt without a step limit in code",
  "Not logging loop steps: after an error it is impossible to see where the agent went wrong"
 ],
 "why": "A language model is good at choosing the next action when it sees the goal and the current state. The loop turns that ability into work: every tool result is new information on which the next step is built. Limits and a log are needed because the model is probabilistic: one unlucky interpretation at an early step affects every step after it.",
 "q": [
  [
   "What most clearly distinguishes an agent from a chatbot or a fixed workflow?",
   [
    "It runs on a larger, more expensive model with a bigger context window",
    "The model itself chooses the next step as it works",
    "It has a nicer interface, more settings and a detailed chat history",
    "It can be handed a whole task without any checks at all"
   ],
   1,
   "In a chatbot a person chooses the step, in a workflow a developer does in advance, in an agent the model does."
  ],
  [
   "Which of these is NOT one of the five components of an agent?",
   [
    "A set of tools",
    "State",
    "A marketing name",
    "A condition for stopping"
   ],
   2,
   "Model, instructions, tools, state and stop condition describe any agent."
  ],
  [
   "Why set a technical stop limit in code as well as in the instructions?",
   [
    "Code is easier to read and maintain than long model instructions in natural language",
    "Models usually ignore any limits that are written into the instructions as text",
    "Code lets the model extend the limit itself when the task is nearly done",
    "It fires even when the model is sure it just needs a bit more"
   ],
   3,
   "A maximum on steps, time and spend protects against endless loops."
  ],
  [
   "Why does an agent’s quality depend on how informative its tool results are?",
   [
    "The agent adjusts its plan based on what it observes",
    "The tools themselves write the final answer to the user",
    "Tool results are shown to the customer verbatim as the answer",
    "It doesn’t: only the system prompt determines quality"
   ],
   0,
   "Observation is the key difference: unclear results lead to wrong next steps."
  ]
 ]
}, "en");
