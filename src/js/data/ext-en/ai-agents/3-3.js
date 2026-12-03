/* English lesson continuation (+5 min): ai-agents-3-3 (translation of data/ext/ai-agents/3-3.js). */
Content.ext("ai-agents-3-3", {
 "s": [
  [
   "When to compress history",
   "Compressing history when a size threshold is reached is a simple rule but not the best one. Compressing mid-action is risky: the agent has just received a result and hasn’t used it yet, while the summary has already thrown away details. It is better to compress at natural task boundaries: a subtask is finished, a stage of the plan is done, the user confirmed a decision. Keep the size threshold as insurance in case a boundary doesn’t come for a long time. And save the full history to the log even if the model no longer sees it."
  ],
  [
   "A clean context for a subtask",
   "Another way to keep context from bloating is to move bulky subtasks into a separate call. The main agent formulates a subtask, such as “study these five documents and list the contract termination terms.” A separate model call receives only that task and the needed data, works in a clean context and returns a short result. The main agent sees only the result. This is a step toward multi-agent systems, covered in the sixth module."
  ],
  [
   "How a memory record is structured",
   "Long-term memory records are best structured. The key it relates to: customer, project, system. The fact itself, phrased self-sufficiently. The source: which conversation or document it came from. The date recorded and the date last confirmed. Who wrote it: a person or the agent. With such fields you can filter memory at retrieval, resolve conflicts in favor of the fresh and reliable, and find where an error in memory came from."
  ],
  [
   "Who decides what to remember",
   "There are two approaches to writing memory. In the first, the agent itself calls a “remember” tool during work, guided by rules in its instructions. This is flexible, but the agent may record too much or miss something important. In the second, after a session ends, a separate model call reads the history and extracts facts using a strict template. This is more predictable and doesn’t distract the agent from its task. They are often combined: the agent flags what is clearly important, and the final pass picks up the rest."
  ],
  [
   "Retrieve less, but more precisely",
   "Loading everything found in memory into context is a common mistake. Ten half-relevant notes distract the model more than they help. Limit the number of records retrieved, discard those that match the query weakly, filter by metadata: only this customer, only recent months. Present memory as a separate block marked with source and date, so the model can judge how far to trust it. A stale fact with a date is better than the same fact without one."
  ],
  [
   "Personal data in memory",
   "An agent’s long-term memory often contains information about people: customers, employees, counterparties. This is ordinary personal data with all the requirements that come with it. Decide in advance which categories of information may be recorded at all, how long to keep them and how to delete everything about a specific person on request. If records are tied to a customer key, deletion is one operation. If memory is scattered through free text, it becomes a hard task."
  ]
 ],
 "walk": {
  "title": "Walkthrough: memory for a sales manager’s assistant",
  "task": "Managers talk to an assistant before and after every call with a customer. Right now every conversation starts from scratch: the assistant doesn’t know what was agreed last time or what matters to the customer. Long-term memory needs adding that helps prepare for calls and doesn’t mix up customers.",
  "steps": [
   [
    "Decide what to remember",
    "Together with the managers we list what is really needed before a call: agreements and next steps, the customer’s interests and objections, contacts and their roles, important dates. And a list of what we don’t save: judgments about people, data already in the CRM. Memory mustn’t duplicate the CRM; it holds what doesn’t make it into the CRM."
   ],
   [
    "Design the record",
    "Each record is tied to a customer key and has a type from a short list: agreement, interest, objection, contact, date. Fields: the fact in one or two sentences, source, date, author. After each conversation a separate model call extracts records using the template and shows them to the manager for confirmation. Only confirmed records go into memory, so extraction errors don’t accumulate."
   ],
   [
    "Updates and conflicts",
    "If a new record of the same type contradicts an old one — for example, the contact person changed — the old one is marked obsolete and isn’t loaded into context, but stays in the archive. Agreements get a status: open or done. Completed ones stop being loaded for call preparation. That way memory reflects the current state of affairs, not the whole history of the relationship."
   ],
   [
    "Assembling context before a call",
    "When a manager writes “preparing for a call with such-and-such customer”, the assistant retrieves the current records by customer key: open agreements, interests, objections, contacts. They go into context as a separate block with dates. The instruction requires relying on this block and pointing out when a record is old. No vector search is needed here: the customer key determines exactly what to load."
   ],
   [
    "Test with scenarios",
    "We test memory with multi-session scenarios. Record an agreement, start a new session and check the assistant remembers it. Change the contact person and make sure the old one no longer surfaces. Prepare for a call with a customer whose name is similar and check that records didn’t get mixed. Separately we test deleting all of a customer’s records on request."
   ]
  ]
 },
 "faq": [
  [
   "Is a vector database always needed for memory?",
   "No. If memory is naturally tied to a key — a customer, project or employee — key-based lookup is simpler, more precise and easier to verify. Search by meaning is needed when you don’t know in advance which records relate to a query: for example, finding a similar case in a base of past decisions. Even then it helps to combine it with metadata filters so the search runs only among records for the right customer or period."
  ],
  [
   "If the model has a large context window, why bother with all this?",
   "A large window lets you pass more but doesn’t remove three problems. Each call with a long context is slower and more expensive. Details in the middle of a long context may be taken into account less well. And between sessions the window is empty anyway: it doesn’t replace long-term memory. A large window is good for one-off work with a big document, but for long agentic tasks curating context is still needed."
  ],
  [
   "How can I tell the agent forgot something important?",
   "Look for signs in the log: the agent requests again what it already found, asks the user a question they already answered, or breaks an agreement from the start of the conversation. Check each such case: was the needed information in context at that step? If not, the problem is in compression or memory retrieval. If it was, the problem is how it was presented: the fact got lost among irrelevant material or wasn’t marked as important."
  ]
 ]
}, "en");
