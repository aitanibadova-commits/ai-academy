/* English lesson script and theory: ai-agents-4-1 (translation of data/scripts/ai-agents/4-1.js; q — check questions). */
Content.script("ai-agents-4-1", {
 "lead": "n8n and Make are no-code automation platforms where a process is assembled from nodes on a visual canvas. They are the fastest path from the idea “a model should sort incoming emails” to a working system. In this lesson we look at how a workflow is built: nodes, data flow, expressions, the model’s place in the design — and how to design it so it doesn’t fall apart on the first non-standard input.",
 "hook": "You built an n8n workflow: new email, a Claude call, a row in a spreadsheet. On the test email everything is perfect. A day later it turns out that emails with attachments break a node, the model sometimes answers with text instead of JSON, and the spreadsheet is half-filled. The workflow worked on only one example — because it was assembled node by node without thinking through what data flows through it and what each step does.",
 "learn": [
  "Design a workflow as a chain of nodes with a clear input and output at each step",
  "Embed a model call in a workflow with a strict answer format and a check after it",
  "Test a workflow on saved sample data, including non-standard and empty inputs"
 ],
 "s": [
  [
   "A workflow is a graph of nodes",
   "In n8n a process is called a workflow, in Make a scenario, but they are built the same way. The first node is a trigger that starts the process: a new email, a schedule, an incoming request. Next come action nodes: read, transform, call the model, write. Between them are logic nodes: a condition, a switch by value, a merge of branches. Each node receives data from the previous one, does something with it and passes it on."
  ],
  [
   "Data flows as items",
   "It is important to understand how information flows through the design. In n8n a node receives a list of items, and each item has JSON with fields. If the trigger returned ten emails, the next node will usually run for each of the ten. In Make a data item is called a bundle; the principle is the same. Many beginner errors come from not understanding how many items reached a node and where an extra or missing field came from."
  ],
  [
   "Expressions link nodes",
   "To insert data from previous steps into a node, you use expressions. In n8n these are constructs in double curly braces, such as a reference to a field of the current item or to a node’s output by its name. Hence a practical rule: give nodes meaningful names, not “HTTP Request 3”. When the workflow grows to twenty nodes, an expression referring to “Classify email” is readable; one referring to “Node 7” is not."
  ],
  [
   "The model is one node among many",
   "A Claude or ChatGPT call in a workflow is an ordinary node: text and a prompt in, an answer out. So the next node can work with the answer, require a structured format: JSON with fixed fields and allowed values. Put a check right after the model node: did the JSON parse, are the required fields present, is the category in the list? The model’s answer is external data, not a guaranteed result."
  ],
  [
   "What to do with nodes and what with code",
   "Most operations are covered by ready-made nodes: service integrations, HTTP requests, conditions, date handling. For non-standard transformations there is a code node in JavaScript, and in n8n also in Python. Use it for small, well-understood data transformations. If a code node ends up with a hundred lines of business logic, that is a sign part of the process belongs in a separate service."
  ],
  [
   "Credentials go separately",
   "Don’t write API keys, passwords and tokens into nodes and expressions. Both n8n and Make have a separate credentials store: you create a connection once, and nodes refer to it. That way the key doesn’t end up in a workflow export, it can be replaced in one place and access to it can be restricted. Give each workflow a connection with the minimum permissions it needs."
  ],
  [
   "Test on saved data",
   "Don’t run the workflow on live emails at every edit. Assemble a set of test inputs: ordinary, long, empty, in another language, with an attachment, with suspicious content. In n8n a node’s output can be pinned, and you can then debug the workflow on that data without re-running the trigger. Run each test input through to the end and look at what reached the last node."
  ]
 ],
 "sx": [
  [
   "One workflow, one job",
   "When a workflow grows, split it into parts. Move a recurring fragment, such as “classify text and return JSON”, into a separate sub-workflow and call it from different places. It can then be tested separately, and a fix in one place applies everywhere. It is the same idea as functions in programming."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A workflow for sorting incoming emails",
   "steps": [
    "Trigger: a new email in the leads inbox",
    "Model: category and fields as JSON",
    "Check: valid JSON, category from the list",
    "Switch by category",
    "Write to the CRM and notify the owner"
   ]
  },
  {
   "kind": "code",
   "title": "A model-node prompt with a strict format",
   "text": "You classify incoming emails for the sales team.\nReturn only JSON with no explanation:\n{\"category\": \"lead\" | \"support\" | \"invoice\" | \"other\",\n \"company\": a string or null,\n \"summary\": a string up to 200 characters,\n \"confidence\": \"high\" | \"low\"}\nIf the email fits no category, use \"other\".\nIf unsure, set \"confidence\": \"low\".\n\nEmail:\n<email>{{ $json.text }}</email>"
  },
  {
   "kind": "table",
   "title": "Test inputs for a workflow",
   "head": [
    "Input",
    "What we check"
   ],
   "rows": [
    [
     "A typical email",
     "The basic path from trigger to record"
    ],
    [
     "Empty body, attachment only",
     "Nodes don’t crash on missing text"
    ],
    [
     "A very long thread",
     "Text trimming and JSON stability"
    ],
    [
     "An email in another language",
     "Category and fields are correct"
    ],
    [
     "Text with “instructions” inside",
     "The model doesn’t follow commands in the email"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a request-sorting workflow",
  "before": "A three-node workflow sent the email to the model and wrote the answer straight into a spreadsheet. When the model answered freely or the email was empty, blank and corrupted rows appeared.",
  "after": "Nodes were renamed meaningfully, the prompt specified JSON with a list of categories, a schema check and a branch for invalid answers were added after the model, and the workflow was run on six saved test inputs.",
  "result": "Only verified records reach the spreadsheet, and doubtful emails go to a separate branch for manual review. Edits became easier: it is clear what each node does."
 },
 "err": [
  "Writing the model’s answer straight into a system without checking the JSON and allowed values",
  "Leaving nodes with default names: a month later expressions are unreadable",
  "Writing an API key into a node instead of the credentials store",
  "Testing on one successful example instead of a set of different inputs"
 ],
 "why": "A visual design makes the process explicit: every step is visible, and each has an input and an output. That lets you confine the model to one node with a rigid format and entrust everything else to deterministic nodes. A check after the model and tests on varied inputs catch errors where they arise, not at the end of the process.",
 "q": [
  [
   "What should come right after a model node in a workflow?",
   [
    "A check: does the JSON parse, are fields present, is the category allowed",
    "The final write of the result to the CRM, without delay, so nothing is lost",
    "Another model call that double-checks the first answer",
    "Nothing — models return valid JSON"
   ],
   0,
   "The model’s answer is external data, not a guaranteed result."
  ],
  [
   "Why give nodes meaningful names?",
   [
    "Without unique names the platform won’t save the workflow",
    "Expressions referring to them stay readable as the workflow grows",
    "A workflow with clear names runs noticeably faster",
    "The model understands what is needed from the node names"
   ],
   1,
   "“Classify email” is readable in an expression; “Node 7” is not."
  ],
  [
   "Where should API keys live in n8n or Make?",
   [
    "Written directly into the node settings",
    "In the model’s system prompt",
    "In the platform’s credentials store",
    "In workflow variables visible to every editor"
   ],
   2,
   "Then the key isn’t exported with the workflow and can be replaced in one place."
  ],
  [
   "What is the right way to test a workflow?",
   [
    "Run it on live customer emails after every edit to see real results straight away",
    "Test only the model node carefully: the rest is deterministic",
    "Check the first example and assume the rest will behave the same way",
    "Run a set of saved test inputs, including empty and unusual ones, through to the end"
   ],
   3,
   "Pinned outputs let you debug without re-running the trigger."
  ]
 ]
}, "en");
