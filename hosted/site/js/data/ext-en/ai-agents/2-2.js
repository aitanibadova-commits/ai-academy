/* English lesson continuation (+5 min): ai-agents-2-2 (translation of data/ext/ai-agents/2-2.js). */
Content.ext("ai-agents-2-2", {
 "s": [
  [
   "How to divide the task",
   "The most common disappointment with a multi-agent setup is workers doing the same job. The cause is usually how the task was cut. Cutting by object is more reliable than cutting by aspect. The assignment “cover company A entirely” doesn’t overlap with “cover company B”. But assignments “find prices” and “find reviews” for the same companies lead both workers to open the same pages. If you must divide by aspect, list explicitly in each assignment what the neighbor is handling."
  ],
  [
   "Dependencies between subtasks",
   "Not all subtasks are independent. Plans can be compared only after the plans themselves are collected. Ask the orchestrator to mark explicitly in its plan which subtasks can start immediately and which wait for others’ results. Run independent ones in parallel in one round and dependent ones in the next, passing the finished summaries into the assignment. You keep the speed of parallel runs and don’t make a worker guess at data it doesn’t have yet."
  ],
  [
   "The full result goes to storage",
   "A worker’s report should be short, but sometimes the orchestrator or a later step needs details. The solution is to separate them. The worker saves its full result to a file or database record and returns a compressed summary and an identifier to the orchestrator. If a quote or a full table is needed later, the orchestrator or a separate report-writing agent reads it by identifier. This protects against a game of telephone, where details are lost at every retelling."
  ],
  [
   "The orchestrator checks rather than trusts",
   "A worker’s report is a claim, not a fact. Give the orchestrator a rule: don’t smooth over contradictory data — flag it and, if it matters, send it for rechecking in a separate assignment. It helps to require a verbatim quote and a link for every key fact from the worker. Then the orchestrator, and later a person, can quickly confirm that a figure really came from the page rather than being reconstructed by the model from memory."
  ],
  [
   "A “good enough” criterion",
   "Without an explicit criterion, the orchestrator either stops too early or launches round after round. Write into its system prompt what done means: for example, every table field is filled for every company, or it is noted why a field can’t be filled. Before each new round the orchestrator checks this list and names which gap the next run closes. If there is no answer, it assembles the result."
  ],
  [
   "Debugging nested agents",
   "An error in a multi-agent system is hard to find if all agents’ logs are piled together. Give each worker run its own identifier and a link to the orchestrator’s parent task. Save the assignment the worker received in full. Then a problematic worker can be rerun separately with the same assignment, and you can tell what is to blame: the assignment wording, the tools or the model itself."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a market review before a product launch",
  "task": "A team needs a review of a dozen services in its niche: pricing plans, key features, target users, what users say about them. A single agent was already tried — it mixed up services and abandoned the work halfway. We design an orchestrator–workers setup.",
  "steps": [
   [
    "Cut by object",
    "The orchestrator first draws up the list of services and shared comparison criteria, then gets one worker per service. That way assignments don’t overlap: each worker is responsible for its whole service. User reviews go into a separate second round only for services where the first round succeeded — it is a dependent subtask."
   ],
   [
    "Write an assignment template",
    "The assignment template is the same for all workers; only the service name changes. It contains the purpose of the review and who it is for, the list of fields to fill in, a requirement to take data only from the official website and documentation, a ban on guessing and a step limit. On a separate line: if a field wasn’t found, return the reason rather than an empty value."
   ],
   [
    "Set the report schema",
    "The report is JSON with fixed fields: plans, features, target audience, a link and a short quote for each field, a confidence level and a list of what couldn’t be found. The worker saves the full page dump to storage and returns its identifier. The orchestrator receives compact reports that are easy to assemble into a table."
   ],
   [
    "Combine and look for gaps",
    "The orchestrator assembles the reports into a shared table and checks it against the definition of done. It doesn’t hide contradictions and empty fields but decides: launch a targeted recheck or leave a note for a person. It justifies every extra run with a specific gap. The final document is written by a separate call from the table and the saved summaries."
   ],
   [
    "Set limits and test",
    "In code we set a maximum number of workers, rounds and an overall token budget. We run the setup on three services the team knows well and compare the table with reality. Separately we check that when a website is unavailable, the worker honestly returns a gap and the orchestrator doesn’t fill in the data. Only then do we run it on the full list."
   ]
  ]
 },
 "faq": [
  [
   "Can an orchestrator be built in n8n without code?",
   "Yes, in a simple form. An agent node in n8n can call another workflow as a tool, and inside that workflow its own agent runs with its own prompt and tools. That is the worker. Limits on the number of calls and budget need separate thought, and complex round logic and report storage are often easier to write in code."
  ],
  [
   "Should workers be allowed to talk to each other?",
   "Usually not. Direct communication between workers complicates debugging and easily turns into endless back-and-forth. A star layout is more reliable: all reports go to the orchestrator, which decides whom to pass which data in the next round. If workers need shared material, put it in storage and pass a link in the assignment."
  ],
  [
   "How many workers should run at once?",
   "As many as the provider’s rate limits and your external systems can handle, and no more than there are genuinely independent subtasks. Start with a small number, look at rate-limit errors and timing, then increase. If you need dozens of workers, put them in a queue with limited concurrency rather than launching them all at once."
  ]
 ]
}, "en");
