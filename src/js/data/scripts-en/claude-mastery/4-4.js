/* English lesson script and theory: claude-mastery-4-4 (translation of data/scripts/claude-mastery/4-4.js; q — check questions). */
Content.script("claude-mastery-4-4", {
 "lead": "Model Context Protocol, or MCP, is an open standard for connecting models to external systems. Instead of writing an integration anew for each application, you create an MCP server once, and Claude Code, Claude Desktop and other compatible programs can use it. In this lesson we look at what a server consists of and design our own tool.",
 "hook": "You constantly copy data from your internal ticketing system into Claude: open a ticket, copy the text, paste it into the chat, then move the answer back. You’ve already mastered tool use via the API, but you don’t want to write a separate program for every task. You want Claude to be able to look at a ticket itself — in any application where you work with it.",
 "learn": [
  "Explain how MCP works: client, server, tools, resources and prompts",
  "Design an MCP server’s tools with clear descriptions and input schemas",
  "Connect and test your own server while following security rules"
 ],
 "s": [
  [
   "Why a standard",
   "Without a common standard, every AI application connects to every system in its own way, and you have to write as many integrations as there are “application — system” pairs. MCP splits this work: systems provide MCP servers, applications act as MCP clients. One server for your ticketing system works in any compatible client. It’s like a common plug: a device with it fits any socket of that standard."
  ],
  [
   "Three kinds of capabilities",
   "A server can provide three kinds of capabilities. Tools — actions the model calls itself: find a ticket, create a reply draft. Resources — data the application can insert into the context: for example, a document’s text. Prompts — ready-made request templates the user picks themselves. Tools are most often needed to start, but it’s useful to know about the other two."
  ],
  [
   "What a tool looks like",
   "An MCP tool is described just as in tool use via the API: a name, a description and an input parameter schema. The description is the key part: the model uses it to decide when to call the tool and with what arguments. “Returns a ticket” is weak. “Returns the ticket text, status and comment history by its number; use when the user mentions a ticket number” is strong. The schema constrains the parameters: the number is a string of a certain form."
  ],
  [
   "Local and remote servers",
   "A server can run on your computer, in which case the client launches it as a program and communicates through standard input and output. This is handy for personal tools and access to local files. Or a server can run remotely and accept requests over the network — that’s how shared team tools and cloud services are done. A remote server needs authorization so not just anyone can use it."
  ],
  [
   "Writing a server",
   "For popular languages such as Python and TypeScript, there are official libraries that handle the protocol. You describe the tool functions, their parameters and descriptions, and the library turns them into an MCP server. A small server with a couple of tools is a few dozen lines of code. Claude Code can help write it: describe the system and the needed actions, and ask first for a plan of tools, then the code."
  ],
  [
   "Testing before connecting",
   "Before connecting a server to Claude, test it separately. There are inspector tools for this that connect to the server, show its list of tools and let you call each one by hand. Make sure the descriptions are clear, parameters are validated and errors come back as a clear message rather than a crash. Then connect the server to a client and test it on real requests."
  ],
  [
   "A response useful to the model",
   "The model reads a tool’s result, so make it convenient for the model. Return the needed fields, not the entire database record with dozens of internal fields. For long lists, the first results and the total count, with the option to request the next page. For errors, a clear message: “Ticket not found, check the number,” not a technical code. A good response saves context and helps the model take the next step."
  ],
  [
   "Server security",
   "An MCP server is a door into your system, so apply the same rules as for agents. Minimal permissions: if only viewing tickets is needed, don’t provide a delete tool. Secrets go in the server’s environment settings, not in code and not in responses. Actions with consequences require confirmation. And remember that data from the system may contain harmful instructions, so don’t give the server more power than the task needs."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "How MCP works",
   "steps": [
    "Client: Claude Code, Claude Desktop and others",
    "Connects to an MCP server",
    "Gets the list of tools with descriptions",
    "The model calls a tool, the server executes it",
    "The result returns to the conversation"
   ]
  },
  {
   "kind": "table",
   "title": "MCP server capabilities",
   "head": [
    "Kind",
    "Who invokes it",
    "Example"
   ],
   "rows": [
    [
     "Tools",
     "The model itself",
     "Find a ticket by number"
    ],
    [
     "Resources",
     "The application inserts them",
     "The text of a policy"
    ],
    [
     "Prompts",
     "The user picks them",
     "A “triage this ticket” template"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A tool description",
   "text": "name: get_ticket\ndescription: Returns the ticket text, status and\n  latest comments by number. Use when the user\n  mentions a ticket number like T-12345.\n  Read-only, changes nothing.\ninput_schema:\n  ticket_id: string of the form T-digits, required\n  comments_limit: number from 1 to 20, default 5"
  }
 ],
 "cs": {
  "title": "Example: Claude’s access to a ticketing system",
  "before": "An employee copies tickets into the chat and back by hand. An API integration was written for one program and doesn’t work in other applications.",
  "after": "A small MCP server with two tools: read a ticket and create a comment draft. Tested with an inspector, connected to Claude Code and Claude Desktop, with no delete permission.",
  "result": "Claude finds a ticket by number itself in any of the connected applications, and the employee reviews comment drafts before publishing."
 },
 "err": [
  "Writing short tool descriptions from which the model can’t tell when to call them",
  "Returning the entire database record from a tool instead of the needed fields",
  "Giving the server change and delete permissions when the task only needs reading",
  "Keeping access keys in the server code or returning them in responses"
 ],
 "why": "MCP separates what the system knows from where you work with the model: a server is written once and fits any compatible client. The model chooses a tool by its description and schema, so their quality determines how confidently and correctly it acts. And minimal permissions limit the consequences of any mistake.",
 "q": [
  [
   "What problem does MCP solve?",
   [
    "Improves the model’s answer quality",
    "Replaces the Messages API for tool calls",
    "One server per system works in any compatible client instead of an integration per app",
    "Stores the agent’s history and memory"
   ],
   2,
   "Systems provide servers, applications act as clients."
  ],
  [
   "Which MCP capability does the model call itself?",
   [
    "Resources",
    "Prompts",
    "Autocomplete suggestions",
    "Tools"
   ],
   3,
   "Resources are inserted by the application; prompts are picked by the user."
  ],
  [
   "What should you do before connecting a new server to Claude?",
   [
    "Test it with an inspector: list tools, call each by hand, check errors",
    "Connect it right away and test it live",
    "Give it admin rights so all of its tools work without restrictions or access errors",
    "Publish it online so other users can test it and leave reviews"
   ],
   0,
   "Make sure descriptions are clear and errors come back as clear messages."
  ],
  [
   "A server only needs to view tickets. What permissions should it have?",
   [
    "Full admin rights",
    "Read-only access",
    "Read and write, so you don’t have to reconfigure",
    "Access to every table in the requests database"
   ],
   1,
   "An MCP server is a door into your system."
  ]
 ]
}, "en");
