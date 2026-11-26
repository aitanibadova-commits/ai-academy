/* English lesson continuation (+5 min): claude-mastery-4-3 (translation of data/ext/claude-mastery/4-3.js). */
Content.ext("claude-mastery-4-3", {
 "s": [
  [
   "Several cache points",
   "One point is enough when there’s one stable part. But sometimes layers change at different rates: the instruction doesn’t change for months, the reference material is updated weekly, and the dialog history grows with every line. Then points are placed at the boundary of each layer: at the end of the instruction, at the end of the reference material and on the last message. If the reference material was updated, the instruction is still read from the cache, and only what comes after it is written anew. See the documentation for how many points one request allows."
  ],
  [
   "A document in a message, not in system",
   "A stable block doesn’t have to live in the system instruction. A typical scenario: a user uploaded a contract and asks question after question about it. The contract differs between users, so it doesn’t belong in system. We put it in the first user message and place a cache point on that block. All subsequent questions come after it, and within one conversation the contract is read from the cache rather than processed again."
  ],
  [
   "Warming up before a stream",
   "There’s a non-obvious detail. A cache entry appears only after the first request with that prefix has been processed. If you send twenty parallel requests with the same beginning at once, each may write the prefix itself, and there’ll be no gain. It’s better to send one request first and wait for the response, and only then launch the rest in parallel. Such warming up is especially useful in batch processing of a document queue."
  ],
  [
   "Hit rate as a working metric",
   "To avoid checking the cache by eye, track a simple value: what share of the day’s input was tokens read from the cache. All the numbers you need are already in usage: cache reads, cache writes and ordinary input. Save them to a log and look at the totals once a day. If the share suddenly dropped, something changed at the start of requests: someone edited the instruction, changed the order of tools or added a variable line to the reference material."
  ],
  [
   "The cache doesn’t change the answer",
   "It’s important to understand that what’s cached is the processing of the input, not the answer. The model still generates the answer anew, and the same question may be phrased differently each time. Quality neither suffers nor improves from the cache: it’s the same model on the same input, just without repeated work on the prefix. If you need to return the same ready answer to the same question, that’s a different task — caching answers in your own code."
  ],
  [
   "Lifetime: when you need longer",
   "A standard entry lives briefly and is extended on every hit. If requests come with gaps — say employees ask about the policy a couple of times an hour — the entry may expire between them. For such cases there’s an option with a longer lifetime, but writing to it costs more. The decision is made from logs: look at how often requests with this prefix arrive and choose the option under which the cache is actually read."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a knowledge-base assistant with dialog",
  "task": "An internal assistant answers employees from a department’s knowledge base. The request contains descriptions of two tools, a long instruction with the knowledge base and a dialog that continues over several lines. We need to lay out the request for caching so both the base and the growing history are read from the cache.",
  "steps": [
   [
    "Pin down the tools",
    "We assemble the tool list in a fixed order and keep the descriptions as unchanging constants rather than generating them on the fly. If the order depends on a dictionary or a setting, we fix it explicitly. Tools come at the very start of the prefix, and any change to them resets the cache for everything else, so they’re the first thing we make stable."
   ],
   [
    "Lay out system",
    "We split the system instruction into two blocks: short rules for the assistant and the knowledge base text. We put the cache point on the base block. Everything that varies from employee to employee — name, department, current date — we remove from system and pass in the first user message. We check that the base text has no lines with an export date or internal numbers."
   ],
   [
    "Move the point along the dialog",
    "We put a second cache point on the last message in the history. With each new line it moves to the end, and the next request reads all the previous conversation from the cache. This can be done manually or by enabling automatic mode at the top level of the request. In both cases new lines are always added only at the end, without editing old ones."
   ],
   [
    "Check via usage",
    "We run a short dialog of four lines and print the three usage numbers at each step. On the first request we expect a cache write. On the second and later — reads that grow with the history, plus a small ordinary input for the new line. If reads are zero at the second step, we compare the beginnings of the two requests character by character."
   ],
   [
    "Lock it in with logs",
    "We add the usage numbers to the assistant’s permanent log and calculate the daily share of cache reads. We agree with the team: edits to the instruction and knowledge base are made in a batch, not one line at a time throughout the day, because each edit resets the cache. That way caching stays working rather than accidental."
   ]
  ]
 },
 "faq": [
  [
   "Could the cache give me someone else’s data?",
   "No, the cache doesn’t work like shared memory from which someone else’s text can be read. A hit is possible only with an exact prefix match, meaning you must send the very same text yourself. Besides, the cache is isolated between different organizations. Details of the isolation are described in the documentation. But within your own system, make sure different clients’ data doesn’t end up in the shared stable part of the request."
  ],
  [
   "Is it worth caching a short dialog in a chatbot?",
   "If the prefix is shorter than the minimum length, the cache simply won’t work, and the point does no harm. But no good either. Caching helps noticeably when a large instruction or document sits at the start of the request and the dialog continues for several lines in a row. For a bot with a short instruction and one question per session, it’s better to spend the effort shortening the prompt."
  ],
  [
   "Why does usage show a write every time but no reads?",
   "It means the prefix is slightly different each time. Look for something changing before the cache point: the date and time, random IDs, a different tool order, data serialized with rearranged keys. The second possibility: requests come too rarely, and the entry expires before the next one. The third: parallel requests started at the same time without warming up. Logs with request times will help tell these apart."
  ]
 ]
}, "en");
