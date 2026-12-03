/* English lesson script and theory: claude-mastery-4-1 (translation of data/scripts/claude-mastery/4-1.js; q — check questions). */
Content.script("claude-mastery-4-1", {
 "lead": "An API is a way to call Claude not from a chat window but from your own program: a script, a spreadsheet, an internal service. In this lesson we send our first request and look at what it consists of and what comes back. This is the foundation of the whole module: tools, caching and the automation in the final project all rest on it.",
 "hook": "Every week you copy twenty customer reviews into the chat, ask Claude one by one to pull out the gist and move the answers into a spreadsheet. The work is monotonous, and you catch yourself thinking: a script could do this. A chat is awkward for this — it’s built for dialog with a person. There’s a different entrance for programs, and it’s called the API.",
 "learn": [
  "Get an API key and connect it safely through an environment variable",
  "Build a request to the Messages API: model, response limit, system instruction and messages",
  "Read the response: extract the text, understand the stop reason and token usage"
 ],
 "s": [
  [
   "Chat vs API: what’s the difference",
   "In the chat, Claude is surrounded by an interface: conversation history, projects, files, settings. The API is the bare model, to which your program sends a request and receives a response in JSON format, that is, as structured data. No memory between requests, no buttons. But a request can be sent from any code, a thousand times in a row, with the same settings. The API is needed where a task repeats and you want to build it into a process."
  ],
  [
   "The key goes only in an environment variable",
   "Access requires an API key, which is created in the Anthropic developer console. The key is the password to your account: whoever has it spends your money. So it is never written in code, never goes into a repository and is never sent in chats. Store it in the ANTHROPIC_API_KEY environment variable. The official libraries read it from there themselves, and the key simply doesn’t appear in your code."
  ],
  [
   "What a request consists of",
   "A minimal request to the Messages API, the main interface for talking to Claude, contains three fields. The first is model: which model to call. The second is max_tokens: the ceiling on response length in tokens, the chunks of text the model counts in. The third is messages: the list of messages in the dialog. It’s better to keep the model name in the program’s settings rather than in the middle of the code: models get updated, and you’ll want to change it in one place."
  ],
  [
   "Messages and roles",
   "Each message in the messages list has a role and content. The user role is you or your program; the assistant role is Claude’s replies. The first message is always from user, and after that the roles alternate. If you want to continue a conversation, you send the whole history again: both your lines and the model’s past replies. The API remembers nothing itself — the dialog’s memory is your list of messages."
  ],
  [
   "The system instruction",
   "The system field sets rules that apply to the whole request: the model’s role, tone, answer format, constraints. It’s the equivalent of the project instructions we set up in the first module. For example: “You are a business email editor. Answer in English, no preambles, no longer than 150 words.” Put permanent rules in system, and the specific task and data in the user message."
  ],
  [
   "What comes back",
   "The response is JSON too. Its main field is content: a list of blocks, and in the simple case there is one text block with the answer. Next to it is stop_reason — why the model stopped. The value end_turn means the answer ended naturally. The value max_tokens means the answer was cut off by your limit. Check this field: a truncated answer looks like a normal one until you read to the end."
  ],
  [
   "Tokens and usage",
   "In the usage field, the response reports how many tokens went into the input and how many into the output. Tokens determine cost and speed, so it’s useful to log them from day one. The input is everything you sent: the system instruction, the whole history, pasted documents. If a dialog is long, the input grows with each step. In the lesson on caching we’ll learn to make the repeated parts of a request cheaper."
  ],
  [
   "Errors are normal",
   "The network sometimes fails, the service is sometimes overloaded, and when your account’s limits are exceeded the API returns a too-many-requests error. A program must survive this: retry the request with a pause that grows from attempt to attempt and write a clear message to the log. The official SDKs — libraries for Python, TypeScript and other languages — already handle some retries themselves — one more reason to use them instead of manual HTTP requests."
  ]
 ],
 "sx": [
  [
   "A request without an SDK",
   "Under the hood, any SDK sends an ordinary HTTP POST request to the Messages API address. The headers carry the key, the API version and the content type, and the body carries the same JSON with model, max_tokens and messages. It’s useful to send such a request once with curl from the terminal: you’ll see the raw response and realize the SDK does nothing magical. Check the current value of the version header against the documentation."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A first request via the Python SDK",
   "text": "import anthropic\n\n# the SDK reads the key from the ANTHROPIC_API_KEY variable\nclient = anthropic.Anthropic()\n\nmsg = client.messages.create(\n    model=\"<model>\",\n    max_tokens=1024,\n    system=\"You are a business email editor. Answer briefly.\",\n    messages=[{\"role\": \"user\", \"content\": \"Shorten this text: ...\"}],\n)\nprint(msg.content[0].text)\nprint(msg.stop_reason, msg.usage)"
  },
  {
   "kind": "code",
   "title": "The same request via curl",
   "text": "curl https://api.anthropic.com/v1/messages \\\n  -H \"x-api-key: $ANTHROPIC_API_KEY\" \\\n  -H \"anthropic-version: 2023-06-01\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"model\": \"<model>\", \"max_tokens\": 1024,\n       \"messages\": [{\"role\": \"user\", \"content\": \"Hello, Claude\"}]}'"
  },
  {
   "kind": "table",
   "title": "What to look at in the response",
   "head": [
    "Field",
    "What it means"
   ],
   "rows": [
    [
     "content",
     "A list of blocks; in the simple case, one text block"
    ],
    [
     "stop_reason: end_turn",
     "The model finished the answer itself"
    ],
    [
     "stop_reason: max_tokens",
     "The answer was cut off by the limit — raise max_tokens"
    ],
    [
     "usage",
     "Input and output tokens: the basis for cost calculation"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: analyzing reviews from a spreadsheet",
  "before": "A manager copied reviews into the chat one by one and moved the answers into a spreadsheet by hand. The answer format drifted, some reviews got lost, and the analysis took an hour.",
  "after": "They wrote a short script: the key in an environment variable, analysis rules in system, each review as a separate request. The script checks stop_reason and logs the tokens.",
  "result": "The analysis runs with one command, answers come back in one format, and truncated answers are caught automatically. A person reviews the result instead of copying text."
 },
 "err": [
  "Putting the API key right in the code — it leaks along with the repository or a screenshot",
  "Expecting the API to remember the previous request and not sending the message history",
  "Not checking stop_reason and taking an answer truncated by max_tokens as complete",
  "Hard-coding the model name in a dozen places instead of one setting"
 ],
 "why": "The API separates the model from the interface and makes each request self-contained: everything needed for the answer is in the request itself. So a request is easy to reproduce, repeat and build into a program. And the stop_reason and usage fields give the program feedback that in the chat you only get by eye.",
 "q": [
  [
   "Where should the API key be stored?",
   [
    "Directly in the code, in a constant at the top of the main file",
    "In the system prompt",
    "In a message to a colleague in the work chat so it isn’t lost",
    "In the ANTHROPIC_API_KEY environment variable"
   ],
   3,
   "The key is the password to your account; it must never appear in code."
  ],
  [
   "Which three fields does a minimal Messages API request need?",
   [
    "model, max_tokens, messages",
    "key, prompt, answer",
    "system, temperature, stream",
    "role, content, usage"
   ],
   0,
   "The model, the response length ceiling and the list of messages."
  ],
  [
   "How do you continue a conversation via the API?",
   [
    "The API remembers it automatically between requests",
    "Send the whole history of messages again with the new one",
    "Send only the last message",
    "Use the same request ID"
   ],
   1,
   "The dialog’s memory is your list of messages."
  ],
  [
   "What does stop_reason: max_tokens mean?",
   [
    "The answer finished naturally",
    "The API key is invalid",
    "The answer was cut off by your length limit",
    "The model refused to answer the request"
   ],
   2,
   "A truncated answer looks normal until you read to the end."
  ]
 ]
}, "en");
