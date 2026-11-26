/* English lesson continuation (+5 min): claude-mastery-4-2 (translation of data/ext/claude-mastery/4-2.js). */
Content.ext("claude-mastery-4-2", {
 "s": [
  [
   "Tools go in every request of the loop",
   "A common beginner trap: passing tools in the first request and forgetting them in the next ones. But the API remembers nothing between requests, and this applies to tools just as it does to history. Every request in the loop must again send both the full message list and the same tool list. If tools are missing at the second step while the history contains a tool_use block, the request won’t go through. It’s convenient to assemble the request parameters once in a separate function and call it at every step."
  ],
  [
   "How many tools and how big",
   "A tool should correspond to one clear action from the task’s point of view. It’s bad when a tool is too fine-grained: the model has to make five calls where one would do. It’s also bad when it’s too general, like “run a database query” with arbitrary text: the model gets too much freedom and you too little control. A good guideline is the actions a human employee would work with: find an order, calculate delivery, create a ticket."
  ],
  [
   "What to return in tool_result",
   "The model reads a tool’s result as text in its context, so return what’s needed for the answer, not everything in the database. Instead of a full order record with dozens of internal fields — the status, ship date, tracking number and pickup point address. Clear field names matter more than compactness: “ship date” is better than an internal column code. If a result is large, such as a list of a hundred items, filter or shorten it in code."
  ],
  [
   "Test tools separately from the model",
   "An error in a tool use loop is hard to analyze when it’s unclear who’s at fault: the model or your function. So test tool functions on their own, with ordinary tests, without any API. And check the model’s tool choice separately: collect a dozen questions, write down for each which tool and parameters you expect, and see what the model proposes. Discrepancies are almost always cured by editing the description."
  ],
  [
   "A repeated call must do no harm",
   "The model may call the same tool twice: for example, if the result seemed incomplete to it. For reading this is harmless. For actions with consequences — creating a ticket, sending a notification — a repeat means a duplicate. Protect yourself in code: before creating, check whether such a ticket already exists, or pass a key by which the system recognizes a repeat. The rule is simple: an action’s safety is ensured by code, not by hoping the model is careful."
  ],
  [
   "Server tools",
   "Everything we’ve covered are client tools: your program executes them. Anthropic also has server tools that run on the platform side, such as web search. You don’t need to implement them — just enable them in the request, and the result goes straight into the model’s answer. This is handy when you need fresh data from open sources. See the documentation for the current set of such tools and their settings."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a delivery-time estimation tool",
  "task": "The support bot can already find an order through get_order. Customers often ask when an order will arrive, and that depends on the city and delivery method. We need to add a second tool so that the model calls it only when it can’t answer without the calculation.",
  "steps": [
   [
    "Write the description",
    "We name the tool estimate_delivery and describe it in words: “Calculates the expected delivery date by order number. Use when the customer asks when the order will arrive, and only after the order has been found through get_order. Don’t use for status questions.” The explicit link to the first tool hints the right order of calls to the model."
   ],
   [
    "Define the schema",
    "The only required parameter is order_id, a string of digits, with a description of where to get it. We don’t ask the model for the city and delivery method: the system knows them from the order number. The fewer parameters the model assembles itself, the fewer places it can make a mistake. Anything you can get from your data, get in code."
   ],
   [
    "Implement with validation",
    "The function checks that the number consists of digits and that such an order exists, then calculates the date according to delivery rules. If the order has already been delivered, it returns a clear message saying so, not a date in the past. If the calculation is impossible, we return a tool_result with is_error and the reason. We cover the function with ordinary tests before connecting it to the model."
   ],
   [
    "Connect it to the loop",
    "We add the description to the common tools list that goes into every request and register the function in the dispatcher that calls the right code by tool name. The dispatcher doesn’t execute an unknown name but returns an error. We keep the loop’s step limit the same: it covers a chain of two tools with room to spare."
   ],
   [
    "Run the questions",
    "We prepare a set of questions: “where is my order,” “when will it arrive,” “can I change the address,” a question without an order number. For each we write down the expected behavior and see what the model does. If it calls the estimate where only the status was asked, we refine the description rather than adding rules to the system instruction."
   ]
  ]
 },
 "faq": [
  [
   "Can I trust the parameters the model assembled?",
   "You can trust them in the sense that the model usually extracts them correctly. But you must always validate. The model may get a digit wrong, take a number from an old message or assemble a value that formally fits the schema but doesn’t exist in your system. So the tool function itself checks the format, the object’s existence and the user’s permissions, just as it would check input from a website form."
  ],
  [
   "What if the model doesn’t call a tool when it’s needed?",
   "First reread the description: does it say directly in which situations to use it? Add the wording customers use rather than internal terms. Check whether two tools have similar descriptions. If the tool is mandatory at every step, use tool_choice. But in an ordinary dialog it’s better to achieve the right choice through the description than to force the model."
  ],
  [
   "How is tool use better than asking for a JSON answer?",
   "Asking for a JSON answer is an agreement in text, and the model sometimes adds an explanation before or after or changes a field name. A tool defines the parameter schema formally, and the call arrives as a separate block with already-parsed data. So for automated processing, structure through a tool is more reliable. It doesn’t remove the need to validate values in code, but you no longer have to parse text."
  ]
 ]
}, "en");
