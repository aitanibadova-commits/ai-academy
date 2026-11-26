/* English lesson continuation (+5 min): ai-agents-5-2 (translation of data/ext/ai-agents/5-2.js). */
Content.ext("ai-agents-5-2", {
 "s": [
  [
   "Compressing history",
   "In a long task most of the context is old tool results that have already served their purpose. They can be removed or replaced with a short note: page read, the relevant facts are such-and-such. Another technique: when the history approaches a set threshold, a separate call compresses it into a summary — the goal, what has been done, what facts were obtained, what remains. It is important to keep facts and decisions, not a retelling of reasoning, or the agent will start redoing work already done."
  ],
  [
   "Fewer steps",
   "Every step of the loop carries the whole context again, so cutting steps saves more than it seems. Modern models can request several independent tools in one response — run such calls together and return the results at once. And if on every task the agent calls the same chain of three tools in a row, make one tool that performs the whole chain in code."
  ],
  [
   "Tool descriptions cost too",
   "The descriptions of all connected tools are sent with every request. An agent with several dozen tools, especially from entire connected MCP servers, pays for them at every step and also gets confused more often when choosing. Disable tools the agent doesn’t need. If different kinds of tasks need different sets, after routing connect only the set for that branch."
  ],
  [
   "The length of the model’s answer",
   "Output tokens are usually more expensive than input and are generated more slowly. Ask the model not to retell tool results and not to write long preambles between calls. For intermediate steps, request a structured answer with the needed fields. Set a reasonable answer-length limit in the request parameters. But don’t cut reasoning where the task is genuinely hard: a mistake will cost more than a few hundred tokens."
  ],
  [
   "Caching in your code",
   "The provider’s prefix caching isn’t the only cache. If agents often request the same data — say a popular customer’s record or a note on the same rule — cache the tool result in your own code for a reasonable time. For fully identical requests, like classifying identical emails, you can store the model’s answer too. Make sure the cache doesn’t serve stale data where freshness matters."
  ],
  [
   "Accounting and anomalies",
   "Tag every model call with the agent’s name, the task type and, where appropriate, the customer or department. Then you can see which feature costs the most and where the price per task is rising. Set a daily budget per agent and an alert as it approaches. A sharp rise in spending almost always means something broke: a loop, a broken tool or an unexpected flood of tasks — not sudden success."
  ]
 ],
 "walk": {
  "title": "Walkthrough: cutting the cost of an analyst agent",
  "task": "At a manager’s request, an agent collects data from several systems and writes a customer summary. The quality is fine, but the price of one summary turned out higher than planned, and at the start of the working day some requests fail on limits. Costs need to come down without losing quality.",
  "steps": [
   [
    "Measure the baseline",
    "We run the task set and for each step record input and output tokens, splitting input into parts: system prompt, tool descriptions, history, tool results. The main consumer is visible at once. In agents like this it is often tool results: the sales system returns the full deal history, although the summary needs only the last few."
   ],
   [
    "Remove the big pieces",
    "We start with the largest chunk. The deal-history tool now returns only recent records and totals, with details available by identifier. We put the fixed part of the request first and enable prefix caching. From the tool list we remove three that the agent never called during the whole run."
   ],
   [
    "Try a lighter model",
    "We move the data extraction and initial compression steps to a faster model and keep the strong one for the final summary. We make each change separately and run the task set with a quality check after each. If the pass rate drops, we roll back that specific change, not all of them at once, or we won’t know what worked."
   ],
   [
    "Deal with limits",
    "The morning peak happens because managers all request summaries before the stand-up at the same time. We queue requests with a concurrency cap and retries with increasing delay. For regular customers we propose preparing summaries in advance overnight in batch mode — so part of the load leaves the peak and gets cheaper."
   ],
   [
    "Lock in the result",
    "We introduce a step and token budget per summary, a daily budget for the agent and an alert on a sharp rise in the price per task. We record the final price per summary next to the quality metric and include it in the regular task-set run. Now any future prompt edit will immediately show its effect on both quality and cost."
   ]
  ]
 },
 "faq": [
  [
   "How do I estimate the budget before launching the agent?",
   "Run a task set close to the real flow and calculate the average and worst price per task from the actual token counts. Multiply by the expected volume and add a margin for worst cases and retries. After launch, check the forecast against the real data from the first weeks — real tasks are almost always more varied than test ones."
  ],
  [
   "What if the provider’s limits aren’t enough?",
   "First check for unnecessary requests: loops, retries without delay, needless steps. Then spread the load with a queue and move non-urgent work to batch mode. If that still isn’t enough, you can usually ask the provider for higher limits. A backup provider is also an option, but only after testing it on your task set."
  ],
  [
   "Won’t saving money hurt quality?",
   "It can, which is why every change is checked against the task set rather than by eye. Compressing results and removing unneeded tools often even improve quality, because the model finds what it needs more easily. Swapping the model and cutting reasoning are riskier — check those especially carefully, including on hard cases."
  ]
 ]
}, "en");
