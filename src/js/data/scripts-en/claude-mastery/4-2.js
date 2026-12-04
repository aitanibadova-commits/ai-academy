/* English lesson script and theory: claude-mastery-4-2 (translation of data/scripts/claude-mastery/4-2.js; q — check questions). */
Content.script("claude-mastery-4-2", {
 "lead": "Tool use lets Claude do more than write text: it can ask your program to perform an action — find an order in the database, calculate a sum, fetch fresh data. The model decides which tool is needed and with what parameters, and your code executes it. That way Claude gets access to facts and actions that aren’t in its knowledge.",
 "hook": "You built a support bot on the API, and a customer asks: “Where is my order number 4512?” Claude politely replies that it has no access to the order system. Or, worse, it confidently invents a status. The model doesn’t have your database, and no prompt will fix that. You need to give it a way to ask your system.",
 "learn": [
  "Describe a tool so Claude understands when and with what parameters to call it",
  "Handle a tool call and return the result in the correct format",
  "Build a request loop that continues until the model gives a final answer"
 ],
 "s": [
  [
   "Claude executes nothing itself",
   "The key thing to understand about tool use: the model doesn’t go into your database or run code. It only replies: “call the get_order tool with the order_id parameter equal to 4512.” Your program executes the call, and it also decides whether to allow it. That’s good news for security: all real actions go through code you wrote and control."
  ],
  [
   "A tool description",
   "Tools are passed in the request in the tools field. Each has three parts: name — a short name; description — a description in plain language; input_schema — a schema of parameters in JSON Schema format, that is, a description of fields, their types and whether they’re required. In essence it’s a small instruction for the model: what the tool does, what data it needs and in what form."
  ],
  [
   "The description decides everything",
   "Claude chooses a tool by its description, so it’s worth writing as carefully as a prompt. Weak: “gets an order.” Strong: “Returns the status, ship date and tracking number of an order by its number. Use when the customer asks where their order is. The number is digits only, without a hash sign.” Describe when the tool is needed, when it isn’t and what it returns. And the same for each parameter."
  ],
  [
   "What a call looks like",
   "If the model decided to use a tool, the response comes with stop_reason equal to tool_use. A tool_use block appears in the content list: it has a unique id, the tool name and input — the parameters assembled according to your schema. There may also be a text block with the model’s reasoning next to it. Your code finds the tool_use block, takes the name and parameters and calls the corresponding function."
  ],
  [
   "Returning the result",
   "The result is sent back as a new message with the user role. It contains a tool_result block with a tool_use_id field — the same id from the call — and the content: text or data. Before that, the model’s full response, including the tool_use block, must be added to the history. The order is strict: first the assistant’s response with the call, immediately followed by the message with the result, and tool_result blocks come first in its content."
  ],
  [
   "A loop until the final answer",
   "After getting the result, the model may answer the customer or call another tool: for example, first find the order, then calculate the delivery time. So the code is built as a loop. Send the request; if stop_reason is tool_use, run the tools, add the results, send again. If end_turn, show the answer. Set a limit on the number of steps so an error doesn’t turn into an infinite loop."
  ],
  [
   "Errors are results too",
   "A tool can fail: the order doesn’t exist, the database doesn’t respond, a parameter is wrong. Don’t break off the dialog; return a tool_result with the is_error flag set to true and a clear text: what went wrong and what can be done. For example: “Order 4512 not found. Ask the customer to check the number.” Given such an error, the model will adjust its actions or explain the situation honestly instead of guessing."
  ],
  [
   "Boundaries and confirmations",
   "Reading data is a relatively safe action. Writing, payments, sending emails, deletion are not. For such tools, validate parameters in code rather than relying on the model, and ask for a person’s confirmation before executing. Give the model only the tools needed for this task. The smaller the set, the more accurate the choice and the less harm from a mistake."
  ]
 ],
 "sx": [
  [
   "Several calls at once",
   "Claude can request several tools in one response, for example checking two orders at once. Then content will contain several tool_use blocks, and all results must be returned in one user message, each with its own tool_use_id. The tool_choice parameter lets you control the choice: let the model decide itself, require it to call some tool, or a specific one. The last is handy when a tool is used as a way to get a strictly structured answer."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The tool use loop",
   "steps": [
    "Request: messages + tool descriptions",
    "Claude replies with a tool_use block",
    "Your code runs the function and validates parameters",
    "The result goes back as a tool_result block",
    "Repeat until stop_reason becomes end_turn"
   ]
  },
  {
   "kind": "code",
   "title": "A tool description in the request",
   "text": "tools = [{\n    \"name\": \"get_order\",\n    \"description\": \"Returns the status, ship date and tracking number \"\n                   \"of an order. Use when the customer asks about an order.\",\n    \"input_schema\": {\n        \"type\": \"object\",\n        \"properties\": {\n            \"order_id\": {\"type\": \"string\", \"description\": \"Order number, digits only\"}\n        },\n        \"required\": [\"order_id\"],\n    },\n}]"
  },
  {
   "kind": "code",
   "title": "The model’s response into history, then the result",
   "text": "messages.append({\"role\": \"assistant\", \"content\": resp.content})\nresults = []\nfor block in resp.content:\n    if block.type == \"tool_use\":\n        data = run_tool(block.name, block.input)  # your code\n        results.append({\n            \"type\": \"tool_result\",\n            \"tool_use_id\": block.id,\n            \"content\": data,\n        })\nmessages.append({\"role\": \"user\", \"content\": results})"
  }
 ],
 "cs": {
  "title": "Example: a support bot and order status",
  "before": "The API bot answered order questions with generic phrases and sometimes invented a status. Customers still wrote to operators, and trust in the bot fell.",
  "after": "They added a get_order tool with a detailed description, number validation in code and an is_error return for orders not found. Changing the delivery address became a separate tool requiring operator confirmation.",
  "result": "The bot answers with real data from the system and asks to check the number when it’s wrong. Risky actions still go through a person."
 },
 "err": [
  "A one-line description: the model doesn’t understand when to call the tool and calls it at the wrong time",
  "Sending a tool_result without adding the model’s response with the tool_use block to the history",
  "A loop without a step limit — a data error turns into endless requests",
  "Giving the model write and delete rights without parameter validation and confirmation"
 ],
 "why": "The model understands intentions well and can extract parameters from text, but it has no access to your data. Tool use splits the work: Claude decides what needs doing and with what arguments, and code carries it out deterministically and under your control. The answer is built on real results, not guesses.",
 "q": [
  [
   "Who actually executes a tool call?",
   [
    "Your program",
    "Claude, on Anthropic’s servers",
    "The user’s client app, automatically",
    "The tool’s vendor, at the model’s request"
   ],
   0,
   "All real actions go through code you wrote and control."
  ],
  [
   "What tells your code the model wants to use a tool?",
   [
    "A response with no text in content",
    "stop_reason equal to tool_use and a tool_use block in content",
    "A special X-Tool-Call HTTP header in the server response",
    "The tool’s name in the response text"
   ],
   1,
   "Your code finds the block, takes the name and parameters and calls the function."
  ],
  [
   "A tool fails because the order doesn’t exist. What should you return?",
   [
    "Nothing — end the dialog and tell the user there was a server error",
    "An empty result, so the model carries on",
    "A tool_result with is_error true and a clear explanation",
    "Only the raw stack trace, so the model works out the cause itself"
   ],
   2,
   "The model will adjust or explain honestly instead of guessing."
  ],
  [
   "Why put a limit on loop steps?",
   [
    "The API doesn’t allow more than ten steps",
    "Long loops lower the model’s answer quality",
    "To keep the tool descriptions in cache between loop steps",
    "So a data error doesn’t turn into endless requests"
   ],
   3,
   "The loop continues only while stop_reason is tool_use."
  ]
 ]
}, "en");
