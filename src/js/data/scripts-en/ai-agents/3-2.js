/* English lesson script and theory: ai-agents-3-2 (translation of data/scripts/ai-agents/3-2.js; q — check questions). */
Content.script("ai-agents-3-2", {
 "lead": "MCP, the Model Context Protocol, is an open protocol that standardizes how tools and data connect to AI applications. It was proposed by Anthropic and is now supported by the Claude apps and many other clients. Instead of writing a CRM integration separately for each agent and each application, you write an MCP server once, and any compatible client can use it. Let’s look at how it works and how to approach your own servers and other people’s.",
 "hook": "A company has three agents: one in n8n, a second on the API and a third — Claude Desktop used by analysts. Each needs access to the same order database, and for each it was written from scratch: their own tool descriptions, their own bugs, their own keys. The database structure changed — edits in three places, and one was forgotten. This is exactly the problem a shared protocol solves.",
 "learn": [
  "Explain the MCP architecture: host, client, server and the three kinds of server capabilities",
  "Connect an MCP server to a client and assess which tools and permissions it gives the agent",
  "Design your own MCP server with a narrow set of well-described tools"
 ],
 "s": [
  [
   "The N-by-M problem",
   "Without a common standard, every AI application integrates with every service in its own way. Several applications and several services produce many separate integrations, each needing maintenance. MCP does what standard connectors did for peripherals: a service implements the protocol once as a server, an application implements a client once, and they connect without custom work."
  ],
  [
   "Host, client, server",
   "MCP has three roles. The host is the application where the model runs: Claude Desktop, a development environment, your own agent. The client is a component inside the host that maintains the connection to one server. The server is a program that provides capabilities: access to a database, files, a CRM, search. A host can connect several servers at once, and the model sees the tools of all connected servers as one combined set."
  ],
  [
   "What a server provides",
   "A server can provide three kinds of capabilities. Tools are functions the model calls itself: find an order, create a task. This is the same tool use we covered, except the descriptions come from the server. Resources are data the application can load into context: a file, a record, a database schema. And prompts are ready-made task templates the user picks in the interface. For agents, tools matter most."
  ],
  [
   "How a server connects",
   "There are two main ways to connect. Local: the host launches the server as a process on the same computer and talks to it through standard input and output. This is how servers for working with files or local utilities are connected. Remote: the server runs as a web service and accepts requests over HTTP. This is convenient for giving many users shared access to corporate systems, with authorization on the server side."
  ],
  [
   "Someone else’s server is someone else’s code",
   "When you connect a ready-made MCP server, you give the agent all its tools with the permissions the server received. So before connecting, check: who the author is and where the source code is, which tools it declares, which of them change data, what token you are passing it. Give the server a key with the minimum permissions needed. And remember: tool descriptions and their results enter the model’s context, which means they may contain harmful instructions."
  ],
  [
   "Your own server: smaller and sharper",
   "Design your own MCP server by the same rules as agent tools. Don’t expose the system’s whole API one-to-one: a hundred low-level methods will confuse the model. Provide a few tools for real tasks, such as “find an order by number or customer email” instead of five different search methods. Write detailed descriptions, strict schemas and clear errors. Separate reading tools from changing ones."
  ],
  [
   "Where MCP is justified",
   "MCP pays off when the same integration is used by several agents or applications, when you want to give employees access to internal systems right from Claude Desktop or a development environment, or when a reliable server already exists for the service you need. For a single agent with two tools inside one codebase, ordinary tool descriptions in the API are simpler. The protocol is a way to reuse integrations, not a mandatory layer."
  ]
 ],
 "sx": [
  [
   "What happens under the hood",
   "The client and server exchange messages in JSON-RPC format. On connecting, they agree on the protocol version and supported capabilities; then the client requests the list of tools and, on a call, passes the name and arguments. The host adds these descriptions to the request to the model and sends the model’s call request to the right server. To the model it is ordinary tool use."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The path of a call through MCP",
   "steps": [
    "The host requests tool lists from servers",
    "The model receives descriptions and chooses a call",
    "The host sends the call to the right server",
    "The server checks permissions and performs the action",
    "The result returns to the model’s context"
   ]
  },
  {
   "kind": "code",
   "title": "Connecting a local server in the host config",
   "text": "{\n  \"mcpServers\": {\n    \"orders\": {\n      \"command\": \"node\",\n      \"args\": [\"/opt/mcp/orders-server.js\"],\n      \"env\": {\n        \"ORDERS_API_TOKEN\": \"a read-only token\",\n        \"ORDERS_READ_ONLY\": \"true\"\n      }\n    }\n  }\n}"
  },
  {
   "kind": "table",
   "title": "Checklist before connecting someone else’s server",
   "head": [
    "Question",
    "Why"
   ],
   "rows": [
    [
     "Who is the author, is the code open?",
     "The server runs code with your tokens"
    ],
    [
     "Which tools change data?",
     "Decide whether human confirmation is needed"
    ],
    [
     "What permissions does the token have?",
     "Limit damage from an error or an attack"
    ],
    [
     "What does the server return to context?",
     "External text may contain instructions"
    ],
    [
     "Can unneeded tools be disabled?",
     "Fewer options — less confusion"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: shared access to an order database",
  "before": "Three agents in different environments had three separate integrations with the order database. Tool descriptions diverged, and after a database structure change one agent returned wrong data for a week.",
  "after": "One MCP server was written with three tools: find an order, get a customer’s history, create a return request. Reading tools use a read-only token; creating a request requires confirmation.",
  "result": "All agents and employees in Claude Desktop use one integration. Changes are made in one place, and permissions and the call log are controlled on the server side."
 },
 "err": [
  "Connecting a ready-made server without checking which tools it provides and what it changes",
  "Giving the server a token with full permissions when read-only access is enough",
  "Exposing the system’s whole API through the server as a hundred low-level tools",
  "Building an MCP server for a single agent where ordinary tool use would do"
 ],
 "why": "The model doesn’t care where a tool description came from — it works with the same tool use. MCP standardizes the application side: how to find tools, how to call them, how to return a result. So an integration is written once and reused, and permissions, checks and logging can be centralized on the server instead of duplicated in every agent.",
 "q": [
  [
   "What problem does MCP primarily solve?",
   [
    "Each application integrating with each service separately",
    "Models answering complex requests too slowly when the context is large",
    "The high token cost of calling tools",
    "Translating requests between different programming languages and formats"
   ],
   0,
   "A service implements a server once, an application implements a client once, and they connect without custom work."
  ],
  [
   "Which kind of server capability matters most for agents?",
   [
    "Prompts",
    "Tools",
    "Resources",
    "Notifications the server sends to the client"
   ],
   1,
   "Tools are functions the model calls itself — the same tool use as before."
  ],
  [
   "What should you give a third-party MCP server?",
   [
    "An admin token, so permissions never get in the way",
    "Your own account key, so the server sees what you see",
    "A key with the minimum permissions needed",
    "Full access for the test, then narrow permissions later"
   ],
   2,
   "The agent gets all the server’s tools with the server’s permissions."
  ],
  [
   "When is plain tool use simpler than building an MCP server?",
   [
    "When many agents and teams share the same integration",
    "When employees need access from Claude Desktop",
    "When a reliable ready-made server already exists for the service",
    "When a single agent uses two tools inside one codebase"
   ],
   3,
   "MCP is a way to reuse integrations, not a mandatory layer."
  ]
 ]
}, "en");
