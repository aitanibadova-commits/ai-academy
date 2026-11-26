/* English lesson continuation (+5 min): ai-agents-1-2 (translation of data/ext/ai-agents/1-2.js). */
Content.ext("ai-agents-1-2", {
 "s": [
  [
   "The intermediate rungs",
   "Between a single model call and an agent there are two useful patterns worth remembering. A chain: the task is split into several calls in a fixed order, with code checks between them. For example, first extract facts from a document, check their format, then write an email based on them. And routing: the model only determines the input type, and each type then follows its own prebuilt branch. These patterns cover most of the tasks for which people build agents out of habit."
  ],
  [
   "The agent as a scout",
   "Sometimes a task’s path really is unknown — but only at first. Then an agent can be used as a scout. Run it on real tasks with a detailed log and after a couple of weeks look at which routes repeat. If most tasks follow one of three paths, fix those paths in a workflow and leave the agent only the rare cases. That way the agent helps design a reliable system rather than staying in it forever."
  ],
  [
   "Cost of error vs. cost of routine",
   "Compare not only automation options but also the option of leaving the task to a person. If an error is expensive, rare and hard to detect, and the task itself takes an employee a few minutes a week, automation may not pay off at all. A good decision question: how much time will we spend checking and investigating automation failures? If it is as much as the manual work, there is no gain."
  ],
  [
   "When a workflow should become an agent",
   "The opposite also happens. A workflow started with five nodes and now has dozens of exception branches, with a new one added every week. Each branch is an attempt to describe in advance a path that actually depends on circumstances. This signals that part of the process needs freedom to choose steps. Don’t rebuild everything: move the exception branch into an agent with a narrow toolset and keep the main flow deterministic."
  ],
  [
   "Checkability decides",
   "If the result can’t be checked, autonomy is dangerous on any rung of the ladder. Before choosing an architecture, ask: how will we know the answer is right? A comparison with a source, a test, a checksum, a rule in code, a human spot-check. The cheaper the check, the more freedom you can give the model. If the only way to check is to redo the work in full, leave the model the role of an assistant preparing a draft, with a person making the decision."
  ],
  [
   "How to compare options fairly",
   "To choose between an agent and a workflow, collect a set of several dozen real inputs, including hard and strange ones. Run both options on the same set and compare three things: the share of correct results, time and number of model calls, and how understandable failures are in the log. A decision based on one successful demo almost always favors the agent; a decision based on a set of real data often favors the simpler option."
  ]
 ],
 "walk": {
  "title": "Walkthrough: auditing a returns agent",
  "task": "An agent handles product return requests: reads the request, finds the order, checks the time limit and conditions, creates a return request and writes to the customer. It is slow and sometimes skips the time-limit check. You need to decide what to leave to the agent and what to move into a workflow.",
  "steps": [
   [
    "Collect the traces",
    "We take the logs for the last few weeks and write down the route of each processed request: which tools were called in which order. We don’t read the model’s reasoning, only the sequence of actions. It takes an hour but gives a factual picture of how the agent works, not how we thought it worked."
   ],
   [
    "Look for the recurring path",
    "We group the routes. The vast majority of requests follow one path: find the order, check the time limit, check the product’s condition from a photo or description, create the request, reply. A small share differs: no order number, a disputed situation, a customer demanding compensation. The skipped time-limit check happens precisely on the main path, when the model hurries to the reply."
   ],
   [
    "Mark the steps that need meaning",
    "We go through the main path. Find the order by number — code. Check the time limit — a date comparison, code. Assess the product’s condition from the customer’s description — needs the model. Decide whether to create the request — a rule based on the check results, code. Write the reply — the model. So on the main path the model is needed for two steps out of five, and in neither does it need to choose what to do next."
   ],
   [
    "Build a hybrid",
    "The main path moves into a workflow: the time-limit check is now a node that can’t be skipped. The model is called twice with narrow prompts and strict JSON output. Requests with no order number or a disputed situation are sent by the workflow to an agent with tools for finding an order by customer details and request history. The agent returns a recommendation, and the workflow again creates the request."
   ],
   [
    "Compare on the same set",
    "We assemble a set of past requests with known correct outcomes, including all the hard cases from the traces. We run the old agent and the new hybrid. We check whether the time-limit check is skipped, how many model calls each request takes and how understandable the log is when there is an error. The decision to switch is made from this comparison, not from a feeling that the new design is simpler."
   ]
  ]
 },
 "faq": [
  [
   "Models are getting smarter — won’t this approach become outdated?",
   "Stronger models err less at each step, and the boundary where an agent is justified moves. But some things don’t depend on the model’s intelligence: the cost of several calls, response time, the requirement for identical results on repeat, ease of debugging. A deterministic step will still be more reliable and cheaper where the path is known. Revisit the architecture when you change models, but with the same set of checks."
  ],
  [
   "How do I explain to a manager that an agent isn’t needed here?",
   "Speak in terms of results, not technology. Show a comparison on a set of real inputs: how many tasks were solved correctly, how much time and how many calls it took, how failures are investigated. Stress that a model is still part of the solution — it just works where meaning is needed. If the word “agent” matters for strategy, propose a hybrid: an agent for complex cases, a workflow for the flow."
  ],
  [
   "What if the path is known but there are very many branches?",
   "First check whether the branches are really different. Often dozens of branches differ only in parameters: the reply template, the owner, the deadline. Then they can be replaced with one branch and a rules table that the model or code uses as a reference. If the branches differ in the actions themselves and their number keeps growing, that is a reason to move the handling of such cases into an agent with a narrow toolset."
  ]
 ]
}, "en");
