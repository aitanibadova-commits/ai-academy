/* English lesson script and theory: ai-agents-3-3 (translation of data/scripts/ai-agents/3-3.js; q — check questions). */
Content.script("ai-agents-3-3", {
 "lead": "A model has no memory in the human sense — only a context window, that is, the text you pass in each request. Everything an agent “remembers” you either keep in that window or store outside and load when needed. In this lesson we look at how to manage context in long tasks and how to set up long-term memory that helps the agent rather than confusing it.",
 "hook": "A support agent works perfectly for the first ten minutes of a conversation. An hour later it forgets an agreement from the start of the conversation, mixes up two of the customer’s orders, and every answer costs more and arrives more slowly. The history holds hundreds of messages, full API responses several screens long and three versions of the same plan. The model is drowning in its own context.",
 "learn": [
  "Distinguish the agent’s working memory in context from long-term memory in external storage",
  "Trim the history: cut tool results, compress past steps into short summaries",
  "Design memory writing and retrieval: what to save, in what form and how to update it"
 ],
 "s": [
  [
   "Context is working memory",
   "The context window is everything the model sees in a given request: instructions, tool descriptions, history, call results. The window has a size limit, but problems start earlier. The longer the context, the more expensive and slower each call, and an important detail from the middle of a long history may be taken into account less well than what is at the start or end. Context should be curated, not filled."
  ],
  [
   "What eats up context",
   "The main consumers of an agent’s context are tool results. One API response or page dump can be bigger than the rest of the history combined. Hence the first rule: a tool returns only the fields needed, and long results are trimmed or briefly summarized. The second rule: old results that have already been used can be replaced with a short summary, such as “found the customer, their id is such-and-such, three open orders”."
  ],
  [
   "Compressing history",
   "When the history is long, compression is used: the old part of the conversation is given to the model with a request for a short summary, and the context keeps that summary plus the latest messages in full. It is important to specify what the summary must preserve: the task’s goal, decisions made, agreements with the user, facts found with identifiers, open questions. Without such an instruction the model will throw away exactly the detail that will be needed ten steps later."
  ],
  [
   "Explicit task state",
   "More reliable than relying on history is keeping explicit state. This is a structured object or note that the agent updates through a separate tool: goal, plan, what is done, what was found, what remains. The state is always passed into context in full and is always current, even if old history is compressed. For long tasks it turns a chaotic conversation into a clear working log."
  ],
  [
   "Long-term memory",
   "Memory between sessions is stored outside the model: in a database, a spreadsheet, files. At the start of a task the agent receives what is relevant from memory; at the end or along the way it writes what is new. Retrieval can be by key, such as all notes about this customer, or by meaning through vector search, where fragments are found by how close their meaning is to the query. Start with key-based lookup: it is simpler, more predictable and often enough."
  ],
  [
   "What to write into memory",
   "Don’t save everything. A full conversation is an archive, not memory. Memory gets facts that will be useful in the future: customer preferences, decisions made, quirks of a system, lessons from past errors. Give each record a source and a date. Write briefly and self-sufficiently, so a record makes sense without the context of the conversation in which it arose."
  ],
  [
   "Memory hygiene",
   "Memory goes stale and contradicts itself. A customer changed their address, and memory holds both. Set rules: a new record under the same key replaces the old one or marks it obsolete; in a conflict, the fresher record with a reliable source wins. Review memory the agent writes itself periodically. And remember security: if text from an external user can get into memory, that is an attack vector against future sessions."
  ]
 ],
 "sx": [
  [
   "Caching the stable part",
   "If the beginning of the request — instructions, tool descriptions, reference documents — is the same from call to call, several providers let you cache that prefix, and repeat calls are processed faster and more cheaply. To benefit, keep the stable part at the start of the context unchanged and put everything variable — state, history, the new request — after it."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Assembling context at each agent step",
   "steps": [
    "Stable part: instructions and tool descriptions",
    "What was retrieved from long-term memory for the task",
    "Explicit state: goal, plan, findings, open items",
    "A summary of old history and the latest steps in full",
    "The new tool result, trimmed to what’s needed"
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for compressing history",
   "text": "Compress the agent’s work history into a summary for continuing the task.\nBe sure to keep:\n- the task’s goal and definition of done;\n- decisions made and agreements with the user;\n- facts found, with identifiers (ids, numbers, dates);\n- what has been done and which actions must not be repeated;\n- open questions and the next step.\nDon’t retell reasoning or failed attempts, except their conclusions.\nNo more than 250 words.\n\n<history>{old_part_of_history}</history>"
  },
  {
   "kind": "table",
   "title": "Kinds of agent memory",
   "head": [
    "Kind",
    "Where it lives",
    "What it holds"
   ],
   "rows": [
    [
     "Working",
     "The current call’s context",
     "Instructions, latest steps, results"
    ],
    [
     "Task state",
     "An object the agent updates",
     "Goal, plan, findings, open items"
    ],
    [
     "Long-term",
     "A database, table, vector index",
     "Facts, preferences, lessons"
    ],
    [
     "Archive",
     "Journal and logs",
     "Full history for analysis, not for the model"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a support agent in long conversations",
  "before": "The agent kept the whole conversation and full API responses in context. In long conversations it mixed up the customer’s orders and forgot agreements from the start, and answers slowed down.",
  "after": "Tool results were trimmed to the needed fields, an explicit conversation state with promises to the customer was added, old history began to be compressed according to an instruction, and customer preferences are saved to their profile.",
  "result": "Context stopped growing uncontrollably, agreements are kept in the state and aren’t lost, and on the next contact the agent immediately sees what matters about the customer."
 },
 "err": [
  "Keeping full tool responses in context after they have been used",
  "Compressing history without an instruction on what to keep — identifiers and decisions get lost",
  "Writing the whole conversation into memory instead of short, self-contained facts",
  "Not updating memory: old and new facts contradict each other"
 ],
 "why": "A model reasons only about what it sees in context, and the quality of that reasoning depends on the ratio of useful to irrelevant material. Explicit state, compression and trimming of results raise the useful share. External memory gives the agent knowledge across sessions without bloating every request — provided what is written into it is verified and current.",
 "q": [
  [
   "What usually consumes the most of an agent’s context?",
   [
    "The system instructions that are repeated in every single request",
    "Tool results such as full API responses or page dumps",
    "The user’s first message describing the task",
    "Tool descriptions sent with every request"
   ],
   1,
   "Return only the needed fields and summarize used results."
  ],
  [
   "What must an instruction for compressing history specify?",
   [
    "Only the desired length of the summary in words",
    "That reasoning should be kept in full",
    "What to preserve: goal, decisions, agreements, facts with identifiers, open questions",
    "Nothing: the model knows what matters in the history"
   ],
   2,
   "Without it, the model drops the very detail needed ten steps later."
  ],
  [
   "Which approach to long-term memory retrieval should you start with?",
   [
    "Vector search across the entire memory at once",
    "Loading the entire memory into context",
    "Asking the model to remember everything important itself",
    "Lookup by key, such as all notes about this customer"
   ],
   3,
   "Key-based lookup is simpler, more predictable and often enough."
  ],
  [
   "What should go into long-term memory?",
   [
    "Short, self-contained facts with a source and date",
    "The full conversation transcript, uncut and word for word",
    "Every tool response in full, exactly in the form in which it came",
    "The model’s reasoning during each task"
   ],
   0,
   "A full conversation is an archive; memory holds facts useful in the future."
  ]
 ]
}, "en");
