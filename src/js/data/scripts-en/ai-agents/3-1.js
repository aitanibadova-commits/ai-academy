/* English lesson script and theory: ai-agents-3-1 (translation of data/scripts/ai-agents/3-1.js; q — check questions). */
Content.script("ai-agents-3-1", {
 "lead": "Tool use is how you give a model hands: it doesn’t press buttons itself but asks your code to perform an action and receives the result. This lesson covers how to describe tools so the model chooses them correctly, what the loop of calls looks like through the API and where to put checks so the agent doesn’t do too much.",
 "hook": "You connected three tools to an agent, and it searches for a customer by name instead of by number, or sends an email when it was only asked to prepare a draft. The model isn’t to blame: the tool descriptions were short, and there were no checks between its decision and the action.",
 "learn": [
  "Describe a tool so the model understands when and how to call it",
  "Walk through the tool-use loop in the API: call, execution, result, next step",
  "Put checks and limits between the model’s decision and the real action"
 ],
 "s": [
  [
   "The model doesn’t press buttons",
   "The main thing to understand about tool use: the model executes nothing itself. It receives a list of tools with descriptions and writes a structured request in its answer — the tool name and arguments in JSON. A program carries out the request: calls an API, reads a database, sends an email. Then the result goes back to the model as a new message. This means everything the agent can do is determined by your code, not the model."
  ],
  [
   "The three parts of a description",
   "Each tool is described with three fields. A name — short, a verb plus an object, such as find_customer or create_invoice. A description — text for the model: what the tool does, when to use it and when not to, what it returns. And a parameter schema in JSON Schema — the standard way to describe the structure of JSON: which fields, of what types, which are required. The model relies on all three, but most of all on the description."
  ],
  [
   "A description as an instruction",
   "Write the description as if explaining the tool to a new employee. Not “search” but “finds a customer in the CRM by email or phone; use it when you need the order history; don’t use it to search for products; returns up to five matches or an empty list.” State the input format, such as “phone in international format”. The less the model has to guess, the less often it calls the wrong tool."
  ],
  [
   "Reading and writing are different risks",
   "Divide tools into reading and changing ones. Searching, reading a record, getting a report can be called often — the worst that happens is an extra request. Creating an invoice, sending an email, deleting a record change the world, and an error can’t always be undone. For changing tools, add checks in code, limits and, where appropriate, human confirmation. And give the agent only the tools the task requires."
  ],
  [
   "What an answer with a call looks like",
   "In the request you pass an array of tools: name, description and parameter JSON Schema. If the model decides to call a tool, the answer marks this explicitly. In the Claude API the stop reason will be tool_use, and the content will contain a block with the call’s identifier, the tool name and the arguments. In the ChatGPT API the fields are named differently, but the scheme is the same: a call request with an identifier, a name and JSON arguments."
  ],
  [
   "The result is tied to the call",
   "After running the tool, you add two things to the history. First, the model’s answer in full, with the call block, as an assistant message. Then the result in the next message, referencing the call’s identifier. In Claude this is a tool_result block in a user message; in ChatGPT a separate message for the tool. If the identifier doesn’t match or the result is lost, the API returns an error: every call must receive an answer."
  ],
  [
   "Check before executing",
   "Arguments from the model are input data that can’t be trusted blindly. Before executing, validate them against the schema and check permissions: does this agent have access to this record, is this amount allowed? If a check fails, don’t run the tool; return a result to the model marked as an error with a clear explanation. Claude has an is_error flag for this. The model will see the reason and can correct itself."
  ],
  [
   "Limits and a log in the loop",
   "The loop must have limits from day one: a maximum number of iterations, an overall timeout and a token or spending cap. Watch for looping: if the model repeats the same call with the same arguments, break the loop or add a hint. Log every iteration: what was sent, what the model decided, which tools were called, what came back, how much time and how many tokens were used. Without a log, debugging an agent turns into guesswork."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "An agent loop on the Claude API (Python, simplified)",
   "text": "msgs = [{\"role\": \"user\", \"content\": task}]\nfor step in range(MAX_STEPS):\n    resp = client.messages.create(model=MODEL, max_tokens=2048,\n        system=SYSTEM, tools=TOOLS, messages=msgs)\n    msgs.append({\"role\": \"assistant\", \"content\": resp.content})\n    if resp.stop_reason != \"tool_use\":\n        return resp  # final answer\n    results = []\n    for b in [b for b in resp.content if b.type == \"tool_use\"]:\n        out, failed = run_tool(b.name, b.input)  # check + run\n        results.append({\"type\": \"tool_result\", \"tool_use_id\": b.id,\n        \"content\": out, \"is_error\": failed})\n    msgs.append({\"role\": \"user\", \"content\": results})"
  },
  {
   "kind": "code",
   "title": "A tool description in JSON",
   "text": "{\n  \"name\": \"find_customer\",\n  \"description\": \"Finds a customer in the CRM by email or phone. Use it to look up order history. Don't use it to search for products. Returns up to 5 matches or an empty list.\",\n  \"input_schema\": {\n    \"type\": \"object\",\n    \"properties\": {\n      \"email\": {\"type\": \"string\", \"description\": \"Customer email\"},\n      \"phone\": {\"type\": \"string\", \"description\": \"Phone in the format +15551234567\"},\n      \"status\": {\"type\": \"string\", \"enum\": [\"active\", \"archived\"]}\n    },\n    \"required\": []\n  }\n}"
  },
  {
   "kind": "flow",
   "title": "The message exchange in tool use",
   "steps": [
    "Request: instructions, tools, history",
    "Answer: a call request with id, name and arguments",
    "Code checks arguments and permissions, then runs it",
    "Request: the model’s answer + a result with the same id",
    "Repeat until the model answers with text or a limit fires"
   ]
  }
 ],
 "cs": {
  "title": "Example: an invoice reconciliation agent",
  "before": "The API-based agent went round in circles calling the invoice search with the same number, because an empty result came back as an empty string. The loop stopped only on the request timeout.",
  "after": "The empty result was replaced with a message containing a hint, validation errors began returning with the error flag, and an iteration limit, a repeated-call detector and a per-iteration log were added.",
  "result": "After an empty search the agent refines the number or switches to searching by counterparty, and rare stalls are visible in the log and cut off by the limit without draining the budget."
 },
 "err": [
  "Not adding the model’s answer with the call block to the history before the tool result",
  "Returning results of parallel calls in separate messages or without identifiers",
  "A one-word description: the model guesses the tool’s purpose and confuses similar ones",
  "A free string instead of an enum where only a few values are allowed"
 ],
 "why": "A model doesn’t execute code and doesn’t remember past requests: it sees only the history you pass it. So the loop, the pairing of call and result by identifier, the checks and the limits are entirely in your hands. The more accurately the history reflects what actually happened, the better the model chooses its next step.",
 "q": [
  [
   "Who actually executes a tool call in tool use?",
   [
    "The model itself while it generates the answer",
    "The API provider, automatically on its own servers, without your code",
    "The user, by confirming each call in the chat",
    "Your program, which receives the model’s structured request"
   ],
   3,
   "The model only writes a request; what the agent can do is determined by your code."
  ],
  [
   "Which part of a tool definition does the model rely on most?",
   [
    "The description: what it does, when to use it and what it returns",
    "The tool’s internal code, which the model reads before every single call",
    "The tool’s position in the list: the model favours the first ones it sees",
    "The tool’s name: the model guesses its purpose from it"
   ],
   0,
   "A clear description reduces wrong tool choices."
  ],
  [
   "What should happen when the model’s arguments fail a permission check?",
   [
    "Run the tool anyway, since the model decided so",
    "Don’t run it; return an error result with a clear explanation",
    "Silently skip the call and carry on as if it succeeded",
    "Ask the model to rephrase the arguments and run it again"
   ],
   1,
   "Seeing the reason, the model can correct itself."
  ],
  [
   "Why log every iteration of the loop?",
   [
    "Without a log the provider won’t return tool results",
    "A log speeds the agent up on the next iterations",
    "Without a log, debugging an agent turns into guesswork",
    "To show the user a detailed account of the work right in the chat"
   ],
   2,
   "The log shows what the model decided, which tools ran and what came back."
  ]
 ]
}, "en");
