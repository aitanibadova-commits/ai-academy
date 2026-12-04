/* English lesson script and theory: claude-mastery-4-3 (translation of data/scripts/claude-mastery/4-3.js; q — check questions). */
Content.script("claude-mastery-4-3", {
 "lead": "In many applications most of the request repeats every time: a long system instruction, a reference document, tool descriptions. Prompt caching lets you process such a part once and reuse it in subsequent requests. This lowers cost and speeds up the answer, but it works only when the request is structured correctly.",
 "hook": "Your script answers questions about a forty-page internal policy. Each question is a separate request, and each time the whole policy goes into the model again. The questions are short, but the bill grows as if you were sending a whole book every time. In effect, you are. The model reads the same text over and over.",
 "learn": [
  "Identify which part of a request is stable and suitable for caching",
  "Set a cache point with cache_control and order the request from permanent to changing",
  "Check in the usage fields whether the cache worked and find the cause of a miss"
 ],
 "s": [
  [
   "The idea: a shared prefix",
   "The cache works with the request’s prefix, that is, its beginning. If the beginning of a new request exactly matches the beginning of a recent one, the model can take the already-processed part from the cache and process only the tail anew. The key word is exactly. One changed character at the beginning and there’s no match. So caching is first of all a question of how you lay out the request’s contents."
  ],
  [
   "The order of request parts",
   "The prefix is assembled in a fixed order: first the tool descriptions from the tools field, then the system instruction, then the messages. A change at any level breaks the cache for that level and everything after it. Change one tool’s description and the cache is gone for both the system instruction and the history. So the most stable things should come first."
  ],
  [
   "A cache point",
   "To enable caching, a cache_control field with the value type: ephemeral is added to a content block. This is a cache point: everything up to and including it becomes a candidate for storage. Put it on the last block that’s the same in all requests. For example, at the end of the system instruction containing the policy. The user’s question, which changes every time, comes after the point."
  ],
  [
   "From permanent to changing",
   "A good layout rule: first what never changes, then what changes rarely, and at the end what’s new in each request. Role and rules, then reference documents, then the dialog history, and last the current question. A typical mistake is to start the system instruction with the line “Today is such-and-such date, the time is such-and-such.” It changes every minute and kills the cache for everything after it."
  ],
  [
   "The cache doesn’t live long",
   "The cache is temporary: if a prefix isn’t used for a while, the entry disappears. Every cache hit extends its life. The practical conclusion: caching pays off when identical requests come in a dense stream — a batch of questions about one document, an active dialog, processing a queue. For a rare request once a day the cache will have expired, and the first cache write costs more than ordinary input."
  ],
  [
   "Too short isn’t cached",
   "The cache has a minimum prefix length, and it depends on the model. If the prefix is shorter, the request simply runs without the cache, and you won’t see any error. So a three-line system instruction won’t be cached, and that’s fine: there’s nothing to save there anyway. Caching makes sense for large repeated blocks. See the documentation for current thresholds."
  ],
  [
   "Checking via usage",
   "Whether the cache worked is visible in the response’s usage field. The cache_creation_input_tokens field shows how many tokens were written to the cache. The cache_read_input_tokens field shows how many were read from it. And input_tokens shows how many were processed normally after the cache point. The first request writes; subsequent ones should read. If reads are always zero, look for what changes in the prefix from request to request."
  ],
  [
   "Dialogs and automatic mode",
   "In a multi-turn dialog the prefix grows: each new line is added to the end of the history. It’s convenient to put the cache point on the last message, so the next request reads all the previous conversation from the cache. There’s also an automatic mode: cache_control is specified at the top level of the request, and the system itself places the point on the last suitable block and moves it as the dialog grows."
  ]
 ],
 "sx": [
  [
   "Silent cache killers",
   "The cache often breaks unnoticed. Tools are passed in a different order because the list is built from a dictionary. JSON data is serialized with keys rearranged. A random request ID gets into the reference block. A setting that affects the start of the request changed. If cache reads suddenly disappeared, compare the texts of two neighboring requests character by character: the difference will almost always be found at the beginning."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "How to lay out a request for caching",
   "steps": [
    "Tools: a stable list in a fixed order",
    "System: role, rules, reference documents",
    "A cache_control point on the last stable block",
    "The dialog history",
    "The new question — always at the very end"
   ]
  },
  {
   "kind": "code",
   "title": "A cache point in the system instruction",
   "text": "resp = client.messages.create(\n    model=\"<model>\",\n    max_tokens=1024,\n    system=[\n        {\"type\": \"text\", \"text\": \"You are a policy consultant. Answer from the text.\"},\n        {\"type\": \"text\", \"text\": regulation_text,  # large and unchanging\n         \"cache_control\": {\"type\": \"ephemeral\"}},\n    ],\n    messages=[{\"role\": \"user\", \"content\": question}],\n)\nu = resp.usage\nprint(u.cache_creation_input_tokens, u.cache_read_input_tokens, u.input_tokens)"
  },
  {
   "kind": "split",
   "title": "Changing content at the start vs at the end",
   "bad": "System: “It is now 14:32, request no. 8812. You are a policy consultant…” + policy + question.\nThe prefix differs in every request — the cache never hits.",
   "good": "System: “You are a policy consultant…” + policy (cache point).\nMessage: time, request number and question.\nThe prefix is identical — from the second request the policy is read from the cache.",
   "note": "The content is the same; only the order changed."
  }
 ],
 "cs": {
  "title": "Example: questions about a company policy",
  "before": "A script answered employees from a long policy. The current date and the employee’s name were at the start of the system instruction, so cache reads in usage were always zero.",
  "after": "They moved the date and name into the user message, kept the policy in system and put cache_control on it. They added the cache_creation and cache_read fields to the log.",
  "result": "The first question writes the policy to the cache, and the following ones in the same stream read it from there. Answers started arriving faster, and input spending dropped noticeably."
 },
 "err": [
  "Putting the date, time or request ID at the start of the system instruction",
  "Putting cache_control on a block that changes in every request — the cache won’t match",
  "Expecting cache benefits for rare requests: the entry expires before it’s useful",
  "Not looking at usage and assuming the cache works because cache_control is in the code"
 ],
 "why": "Processing the input is the model’s main work on a request. If the start of the request hasn’t changed, the result of that work wouldn’t change either, so there’s no point recomputing it. The cache stores this result for an exact prefix. So the gain depends entirely on how stable the start of your requests is.",
 "q": [
  [
   "What must match for the cache to hit?",
   [
    "The user’s last message",
    "The exact prefix — the beginning of the request",
    "Only the user’s question at the very end",
    "The model and temperature of the request"
   ],
   1,
   "One changed character at the beginning and there’s no match."
  ],
  [
   "Where should the current date and request ID go?",
   [
    "At the start of the system instruction so the model knows the context at once",
    "In the tool descriptions",
    "After the cache point, for example in the user message",
    "In a separate metadata parameter at the start of the request"
   ],
   2,
   "Order the request from permanent to changing."
  ],
  [
   "Which usage field shows tokens read from the cache?",
   [
    "input_tokens",
    "output_tokens",
    "cache_creation_input_tokens",
    "cache_read_input_tokens"
   ],
   3,
   "The first request writes; subsequent ones should read."
  ],
  [
   "When does caching pay off least?",
   [
    "A rare request once a day",
    "A batch of questions about one document",
    "An active multi-turn dialog",
    "Processing a queue of similar requests"
   ],
   0,
   "The entry expires before the next request, and the first write costs more."
  ]
 ]
}, "en");
