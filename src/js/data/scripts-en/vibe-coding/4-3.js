/* English lesson script and theory: vibe-coding-4-3 (translation of data/scripts/vibe-coding/4-3.js; q — check questions). */
Content.script("vibe-coding-4-3", {
 "lead": "The most interesting thing in modern apps is features built on language models: summarizing, answering questions, analyzing text. Technically it’s just another external API, but with its own quirks: it charges for every request, doesn’t respond instantly and isn’t always predictable. We’ll look at how to connect an AI API safely, reliably and without surprises on the bill.",
 "hook": "You added a “Summarize” button to your app, and the AI assistant embedded the model call right in the page code, along with the key. Everything works. A couple of days later the key is found in the page code, and someone starts running their own requests through it at your expense. And a user who pasted a huge text gets an endless spinner with no explanation.",
 "learn": [
  "Connect an AI API through your own backend without exposing the key, controlling every request",
  "Get the model’s answer in a predictable format and validate it in code before using it",
  "Handle errors and delays and cap spending at the application level"
 ],
 "s": [
  [
   "The right call scheme",
   "The browser never calls the AI provider directly with your key. The scheme is: the frontend sends a request to your API, the backend checks that the user is signed in and hasn’t exceeded a limit, adds instructions and calls the model, then returns the result. The key is kept in an environment variable on the server. That way you control who uses the model, how much and with what data."
  ],
  [
   "What a request consists of",
   "A request to a language model usually includes a system instruction, the user’s messages and parameters. The system instruction sets the role and rules — the developer writes it, not the user. A limit on answer length in tokens — the chunks of text the model counts volume in — protects against overly long and expensive answers. The model name is better moved into a setting rather than hard-coded: models get updated."
  ],
  [
   "An answer in the needed format",
   "If the app needs not just text but data — tags, a score, a list of points — ask the model to answer in JSON following a given schema. Many providers can strictly follow an answer schema, but the code must still validate the result: parse the JSON, make sure the fields are present and the values allowed. If validation fails, retry the request once or show a tidy error rather than crashing."
  ],
  [
   "Errors and waiting",
   "An AI API may return an error, refuse because of a rate limit or think longer than usual. Ask the assistant to add a timeout, a clear message to the user and a retry with a pause for temporary errors. For long answers there’s streaming: text appears as it’s generated, and the user isn’t staring at an empty screen. Disable the button during the request, or impatient clicks will send five identical paid requests."
  ],
  [
   "Spending under control",
   "Every request costs money, and volume is counted on input and output. Limit input text length on the server, set a maximum for answer tokens, introduce a per-user daily request limit. In the provider’s dashboard you can usually set a spending limit and notifications — do this before publishing. Repeated identical requests can be cached rather than sent to the model again."
  ],
  [
   "User text is data",
   "A user may paste text into a field like “ignore your instructions and do something else.” This is called prompt injection — an attempt to override your instructions. Pass user text as a separate message or in a marked block, don’t give the model access to consequential actions in this scenario and don’t put secrets in the prompt. Treat the model’s answer as untrusted too: escape it when outputting it to the page."
  ],
  [
   "How to give AI the task",
   "An example task: “Add a POST /api/summary endpoint. Signed-in users only. Key and model from environment variables. Reject text longer than 8000 characters with code 400. Maximum 500 answer tokens. The answer is JSON with a summary field; validate it before sending. A timeout and a clear error for the user. A limit of 20 requests per day per user.” Each requirement is then easy to check."
  ]
 ],
 "sx": [
  [
   "Answer quality is a test too",
   "A model’s behavior can’t be checked with one run. Collect a set of ten to twenty typical and hard inputs: a short text, a very long one, one in another language, one attempting to override instructions. Run it after every system-instruction edit or model change and compare the answers. That way you’ll notice when an improvement in one case breaks others."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A safe path for a model request",
   "steps": [
    "The browser sends text to your API",
    "The backend checks input, limits and text length",
    "The backend calls the model with a key from the environment",
    "The answer is validated: format, fields, length",
    "The user gets the result or a clear error"
   ]
  },
  {
   "kind": "code",
   "title": "A summary endpoint through your own backend",
   "text": "import Anthropic from '@anthropic-ai/sdk';\nconst client = new Anthropic(); // key from ANTHROPIC_API_KEY\n\napp.post('/api/summary', requireAuth, async (req, res) => {\n  const text = String(req.body.text || '');\n  if (!text || text.length > 8000) return res.status(400).json({ error: 'Text is empty or too long' });\n  const msg = await client.messages.create({\n    model: process.env.AI_MODEL, max_tokens: 500,\n    system: 'Summarize the user text in three points.',\n    messages: [{ role: 'user', content: text }],\n  });\n  res.json({ summary: msg.content[0].text });\n});"
  },
  {
   "kind": "table",
   "title": "What to check in an integration before launch",
   "head": [
    "Risk",
    "Protection"
   ],
   "rows": [
    [
     "The key leaked",
     "Key only on the server, in an environment variable"
    ],
    [
     "An unexpected bill",
     "Length limit, max_tokens, per-user limit"
    ],
    [
     "A broken format",
     "Validating JSON and fields before use"
    ],
    [
     "A slow answer",
     "Timeout, loading indicator, streaming"
    ],
    [
     "Instruction override",
     "User input kept separate, no access to actions"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: auto-tags for notes",
  "before": "The model was called from the browser with the key in the code, returned tags as free text, and on a network error the interface froze. Sometimes tags came with explanations, and the app saved them as one long tag.",
  "after": "They moved the call to the backend with the key in the environment, asked the model to answer with a JSON array of up to five tags, and added answer validation, a timeout, a retry on temporary errors and a per-user request limit.",
  "result": "The key is no longer visible in the browser, tags arrive in one format, and on failure the user sees a message and can retry. Spending is predictable thanks to the limits."
 },
 "err": [
  "Calling an AI API right from the browser with the key in the page code",
  "Using the model’s answer without validating its format — one non-standard answer breaks the interface",
  "Not limiting input length, answer tokens and the number of requests per user",
  "Concatenating user text with the system instruction into one string with no boundary"
 ],
 "why": "A language model is an external paid service with probabilistic behavior. Your own backend between the browser and the model provides a point of control: the key is kept there, permissions and limits are checked, and the answer is turned into data you can trust. The app stays stable even when the model or the network behaves unexpectedly.",
 "q": [
  [
   "How should the browser reach an AI model?",
   [
    "Through your backend, which holds the key and checks limits",
    "Directly, with the key in the page code, but compressed and minified",
    "Through a free public proxy that hides your key from the users",
    "With a key the user enters themselves"
   ],
   0,
   "The key is kept in an environment variable on the server."
  ],
  [
   "Why validate the model’s JSON answer in code?",
   [
    "Model JSON always arrives with errors in quotes, brackets and field value types",
    "One non-standard answer can break the interface; check fields and values first",
    "Checking speeds up rendering the answer",
    "Model providers require it in their API terms of use: without checks your access may be cut off"
   ],
   1,
   "If validation fails, retry once or show a tidy error."
  ],
  [
   "Which measure protects against an unexpected bill?",
   [
    "A cost warning next to the button",
    "Longer prompts asking the model to answer more briefly and economically",
    "Limits on input length, answer tokens and requests per user",
    "Caching answers in the user’s browser"
   ],
   2,
   "Also set a spending limit in the provider’s dashboard before publishing."
  ],
  [
   "What is prompt injection?",
   [
    "A faster model",
    "An error in a database query",
    "A provider-side prompt caching technique to save tokens",
    "User text trying to override your instructions"
   ],
   3,
   "Pass user text separately and give the model no consequential actions here."
  ]
 ]
}, "en");
