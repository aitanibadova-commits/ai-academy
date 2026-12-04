/* English lesson script and theory: ai-agents-5-2 (translation of data/scripts/ai-agents/5-2.js; q — check questions). */
Content.script("ai-agents-5-2", {
 "lead": "An agent’s cost isn’t measured per call but across the whole loop: every step sends the system prompt, tool descriptions and growing history to the model again. On top of that, the provider limits request rates and token volume. In this lesson we break down what an agent’s costs are made of, which techniques reduce them and how to avoid hitting limits under load.",
 "hook": "An agent for processing incoming documents was cheap in testing. After launch the API bill was several times higher than expected, and at peak hours some tasks failed with a rate-limit error. It turned out the agent took fifteen steps per document and resent the entire accumulated context at each step.",
 "learn": [
  "Estimate the cost of an agent task from the number of steps and context growth",
  "Reduce costs with caching, model choice, result compression and batch processing",
  "Handle provider limits: retries with backoff, a queue and a per-task budget"
 ],
 "s": [
  [
   "What the price is made of",
   "A model bills input and output tokens, and output tokens are usually more expensive. In an agent loop every step is a new request that again includes the system prompt, all tool descriptions, the whole history and tool results. So a task’s cost grows faster than its number of steps: the tenth step carries everything accumulated over the previous nine. The API response returns the number of tokens used — record it for every step."
  ],
  [
   "Count per task",
   "The useful unit isn’t the price of a call but the price of a completed task: a processed document, a closed ticket, a finished report. Run the task set from the previous lesson and calculate the average and worst cases in tokens and steps. Worst cases matter more than the average: they are what reveal loops and unnecessary calls. Compare the price of a task with the price of manual work — that shows where the agent pays off."
  ],
  [
   "Prefix caching",
   "The system prompt and tool descriptions are the same at every step. Providers, including Anthropic and OpenAI, support prompt caching: a repeated beginning of a request is processed cheaper and faster. For the cache to work, the unchanging part must come first and stay the same between calls. Don’t put the current time or random identifiers at the start of the system prompt — that breaks the prefix match."
  ],
  [
   "Compress results",
   "Most often the context is bloated by tool results: a whole page instead of the needed paragraph, the full API response instead of three fields. Trim and filter the result in the tool’s code before it reaches the model. Return the fields needed for the decision, plus a link or identifier for requesting details. This lowers the price and raises accuracy at the same time."
  ],
  [
   "A model for each step",
   "Not every step needs the strongest model. Classifying an incoming request, extracting fields from a document, compressing text — a fast, cheap model often does these reliably. Keep the strong one for planning and complex decisions. Test the substitution on the task set: if the cheap model makes more mistakes, retries and manual fixes may cost more than you save."
  ],
  [
   "Batch processing",
   "If you don’t need the result right away — overnight labeling of an archive, classifying accumulated emails — use batch mode. Both Anthropic and OpenAI have a Batch API: you send many requests at once, get the results later and pay less than for regular calls. It suits separate independent calls, not an interactive agent loop where each step depends on the previous one."
  ],
  [
   "Provider limits",
   "The provider limits requests and tokens per minute, and when you exceed them the API returns an error with code 429. The right response is a retry with increasing delay and a small random jitter, respecting the header that says when you can retry. Under load, retries alone aren’t enough: tasks are queued, and the number of agents running at once is capped so the total flow fits within the limit."
  ]
 ],
 "sx": [
  [
   "A per-task budget",
   "Every agent task needs a hard budget in code: maximum steps, maximum tokens, a time limit. When the budget runs out, the agent stops and hands the task to a person with the collected context. This protects against loops and against rare tasks that eat the budget of a dozen ordinary ones."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "The same agent — before and after optimization",
   "bad": "A strong model at every step.\nRequest time at the start of the system prompt.\nThe tool returns the whole page.\nNo step limit, an immediate retry after 429.",
   "good": "A fast model for classification and extraction, a strong one for decisions.\nA fixed prefix with caching enabled.\nThe tool returns the needed fields and a link.\nStep and token limits, retries with backoff, a queue.",
   "note": "Savings add up from many small architecture decisions, not from one switch."
  },
  {
   "kind": "code",
   "title": "Retry with increasing delay",
   "text": "async function callWithRetry(request, maxAttempts = 5) {\n  for (let attempt = 1; attempt <= maxAttempts; attempt++) {\n    try {\n      return await callModel(request);\n    } catch (err) {\n      const retryable = err.status === 429 || err.status >= 500;\n      if (!retryable || attempt === maxAttempts) throw err;\n      const base = err.retryAfterSec ? err.retryAfterSec * 1000 : 1000 * 2 ** attempt;\n      await sleep(base + Math.random() * 500);\n    }\n  }\n}"
  },
  {
   "kind": "table",
   "title": "Cost levers",
   "head": [
    "Lever",
    "What it gives",
    "When it doesn’t fit"
   ],
   "rows": [
    [
     "Prefix caching",
     "A cheaper repeated beginning",
     "The prefix changes every call"
    ],
    [
     "Result compression",
     "Fewer input tokens",
     "The model needs the full text"
    ],
    [
     "A cheap model per step",
     "Lower price for simple steps",
     "The error rate grows"
    ],
    [
     "Batch API",
     "Cheaper bulk calls",
     "You need the answer now"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: an agent for processing incoming invoices",
  "before": "Every step went to a strong model, the directory search tool returned the counterparty’s full record, there was no step limit, and on a 429 error the task simply failed.",
  "after": "Field extraction moved to a fast model, the tool began returning only the payment details, caching of the fixed prefix was enabled, and a step budget and a queue with retries were introduced.",
  "result": "The cost per document became predictable, peak-hour tasks wait their turn instead of failing, and rare complex invoices go to a person when the budget runs out."
 },
 "err": [
  "Counting the price of one call rather than the whole task with its steps and growing history",
  "Putting changing data at the start of the prompt and breaking caching",
  "Giving the model raw API responses and whole pages",
  "Retrying a request instantly after a 429 and in an endless loop"
 ],
 "why": "Each agent step is a full request with all the accumulated context, so the price is determined by the loop’s architecture: how many steps, what repeats and what tools return. The cache makes the fixed part cheaper, compression shrinks the variable part, model selection lowers the price per step, and a queue with backoff spreads the load within provider limits.",
 "q": [
  [
   "Why does an agent task’s cost grow faster than its number of steps?",
   [
    "At each further step the agent switches to a more expensive model",
    "Providers charge an extra fee for any task that lasts longer than a minute",
    "Each step resends the prompt, tool descriptions and the growing history",
    "Every tool call is billed separately at a fixed price"
   ],
   2,
   "The tenth step carries everything accumulated over the previous nine."
  ],
  [
   "What breaks prefix caching?",
   [
    "Long tool descriptions that don’t fit into the cache in full",
    "Using several tools in one request",
    "Sending some requests via the Batch API instead of a normal synchronous call",
    "Putting the current time or random IDs at the start of the system prompt"
   ],
   3,
   "The unchanging part must come first and stay identical between calls."
  ],
  [
   "How should you respond to a 429 error?",
   [
    "Retry with increasing delay and jitter, and queue tasks under load",
    "Retry the request in a tight loop until the provider finally succeeds",
    "Switch to another provider at once and never go back",
    "Drop the task and tell the user the service is unavailable"
   ],
   0,
   "Respect the retry header and cap how many agents run at once."
  ],
  [
   "When does the Batch API fit?",
   [
    "For an interactive agent loop where each step waits for the last",
    "For independent calls whose results aren’t needed right away",
    "When a user is waiting a few seconds for a reply in the chat",
    "For tasks where each call depends on a human reply"
   ],
   1,
   "Each step of an agent loop depends on the previous one, so batch suits separate calls."
  ]
 ]
}, "en");
