/* English lesson continuation (+5 min): ai-agents-3-1 (translation of data/ext/ai-agents/3-1.js). */
Content.ext("ai-agents-3-1", {
 "s": [
  [
   "The agent’s system instruction",
   "An API agent’s system instruction differs from a prompt for a one-off answer. Besides the role and goal, it needs rules for working with tools: in what order to usually act, what to do on an empty result, which actions need clarification from the user. And an explicit description of completion: when the task counts as done, in what form to return the result, what to do if it can’t be done. Individual tool descriptions answer “what does the tool do”; the instruction answers “how to solve the task with them together”."
  ],
  [
   "A finishing tool",
   "A useful technique for agents whose result goes on into a program is a finishing tool. For example, submit_result with a strict schema: status, final data, a list of open questions. The instruction says: “when the task is solved, or it becomes clear it can’t be, call submit_result.” Then the end of work isn’t free text to be parsed but a structured call that your code validates against a schema. It is both the stop condition and the result format at once."
  ],
  [
   "Not only tool_use",
   "The loop must handle all stop reasons, not just two. If an answer stopped because of the length limit, Claude reports max_tokens and ChatGPT a similar truncation flag. Then the text or tool call may be incomplete. Don’t execute a truncated call: raise the answer length limit or ask the model to continue. Give the loop an explicit branch for each known reason and a separate branch for an unknown one that logs the answer and stops the work."
  ],
  [
   "A tool for the task, not for the API",
   "The first instinct is one tool per API method: get customer, get orders, get order items. Then the simple question “what did the customer buy last month” needs three calls in a row, each a chance to go wrong. If these steps always go together, combine them into one task-level tool: get_customer_orders with a period, which returns orders with their items at once. Fewer steps mean fewer model decisions and less room for error."
  ],
  [
   "Long results: pages and totals",
   "A search tool may find hundreds of records, but passing them all to the model is pointless. Return a limited number of the most relevant records and state explicitly how many were found in total and how to get the next batch. For example: “showing the first ten of one hundred forty; to narrow the search, specify a period or status.” Such a hint nudges the model to refine its query rather than page through results. For aggregate questions, a separate tool that computes the total directly is useful."
  ],
  [
   "Identifiers the model can handle",
   "Internal identifiers such as long random strings are hard for a model to remember and easy to garble when copying into the next call. Return human-readable fields next to the identifier: the customer’s name, the order number, the date. If the system has a short number that staff see, use it as the tool’s main parameter. And check in code that the identifier passed actually came from previous results rather than being made up."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an API agent for order questions",
  "task": "An agent is needed that answers sales staff’s free-form questions about orders: where an order is, what a customer bought, which invoices are unpaid. The agent has three read-only tools for the order database. It returns its result to the employee’s chat. We write it on the API without frameworks.",
  "steps": [
   [
    "Tools and completion",
    "We define three tools: find_orders by customer, number or period; get_order_details by order number; and list_unpaid_invoices by customer. We add a finishing tool, answer, with text and sources fields — the list of order numbers the answer relies on. Requiring sources makes the agent rely on the data it found and gives us a way to check the answer in code."
   ],
   [
    "The system instruction",
    "We write the instruction: the role of a sales-team assistant whose job is to answer only from tool data. Rules: if a question is ambiguous, for example several customers share a name, ask the employee; if there is no data, say so; never state amounts or statuses that aren’t in the results. Completion is always through a call to answer. The instruction is short, but each rule closes a specific failure."
   ],
   [
    "The loop and stop reasons",
    "We build the loop following the lesson’s scheme: request, parse the answer, execute calls, return results with identifiers. Stop reasons are handled separately: a tool call — execute it; the length limit — retry once with a larger limit; a plain text answer without calling answer — remind the model the answer must go through answer. We add an iteration limit and a detector of identical calls."
   ],
   [
    "Execution with checks",
    "The tool-execution function validates arguments against the schema, then the employee’s permissions: can they see this customer? On a violation it returns a result with the error flag and an explanation. Results are trimmed to the needed fields. For answer, we check that every number in sources actually appeared in the tool results during this run. If not, we return an error to the model asking it to rely only on orders it found."
   ],
   [
    "Tests and a log",
    "We prepare tool stubs and a set of questions: a simple one, one with two similar customers, one about a non-existent order, one asking to show another rep’s customer. We check that the agent asks for clarification, honestly reports missing data and doesn’t bypass the permission check. Every iteration is logged with the model’s text, calls, results, time and tokens. Only then do we connect the real database."
   ]
  ]
 },
 "faq": [
  [
   "Should I write the loop myself or use an agent framework?",
   "For your first agent it is useful to write the loop yourself: it is a few dozen lines, and you will understand exactly what happens at each step. Frameworks save time on standard things but add a layer you also have to understand when debugging. If you use a framework, make sure it gives full access to the step log, lets you set limits and lets you validate arguments before tools run."
  ],
  [
   "Why does the model answer with text when it should call a tool?",
   "Usually the model decided it could answer anyway: from general knowledge or from data it already has. Check whether the instruction says the answer must rely only on tool results, and whether the description makes it clear when the tool is needed. If a call is mandatory at a specific step, use the tool-choice parameter to force it. But don’t force a call for the whole loop, or the model won’t be able to finish with text."
  ],
  [
   "What language should tool descriptions be in?",
   "Models understand descriptions well in many languages. Consistency matters more: if the agent’s instruction and users are in one language, descriptions in that language read naturally. Tool and parameter names are best written in Latin letters in one style, such as with underscores: they are easier to use in code and don’t blend into ordinary text. The main thing is not to mix styles within one set."
  ],
  [
   "How many parameters can one tool have?",
   "There is no hard rule, but every optional parameter is one more decision for the model. If there are more than five or six parameters, check whether two different tasks have been glued into one tool. Make required only the fields without which the call makes no sense. For the rest, set sensible defaults in code and mention them in the description so the model knows what can be omitted."
  ]
 ]
}, "en");
