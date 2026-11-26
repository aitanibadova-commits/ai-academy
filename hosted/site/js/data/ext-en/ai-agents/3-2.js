/* English lesson continuation (+5 min): ai-agents-3-2 (translation of data/ext/ai-agents/3-2.js). */
Content.ext("ai-agents-3-2", {
 "s": [
  [
   "Test the server without a model first",
   "Before connecting a server to an agent, test it on its own. MCP has an inspector tool that connects to a server as a client, shows the list of tools, resources and prompts, and lets you call a tool manually with the arguments you choose. You see exactly what the model will see: descriptions, schemas, results and errors. If a description is unclear to you in the inspector, it will be unclear to the model too. Start debugging the model only after this check."
  ],
  [
   "Hints about tool behavior",
   "The protocol lets a server attach behavior hints to tools: whether the tool only reads data, whether it can change or delete something irreversibly, whether it is safe to repeat. A client can use them, for example, to ask the user for confirmation before changing calls. But these are only hints from the server, not protection. A server from an untrusted source can describe itself any way it likes. Limit permissions with the token and with checks on the server side."
  ],
  [
   "Acting on the user’s behalf",
   "For a remote server used by many employees, an important question is whose permissions it acts with. A poor option is one shared key with broad permissions: then any user, through the agent, sees everything the key sees. It is better when the server authorizes each user and calls run with that user’s own permissions in the target system. For remote servers the protocol relies on standard OAuth authorization. Then the agent physically can’t do what the employee themselves isn’t allowed to do."
  ],
  [
   "Resource or tool",
   "When deciding how to expose data through a server, ask: who decides what is needed in context? If the model decides during the task, it is a tool: searching for an article, fetching an order. If the user or application decides, it is a resource: for example, an employee attaches a database schema or a policy to the conversation. Resources don’t use the agent’s steps and don’t depend on whether the model thinks to request them. But support for resources and prompts varies between clients, so make the most important things for agents into tools."
  ],
  [
   "Changes without breakage",
   "A server used by several agents is a shared interface and must be changed carefully. Renaming a tool or a required parameter will break agents whose instructions refer to it. Add new things without breaking old ones: a new optional parameter, a new tool next to the old one. Remember that editing a description also changes model behavior. Keep a changelog and run the test task sets of all the main agents after every server change."
  ],
  [
   "Many servers in one host",
   "Connecting a dozen servers to a host is easy, but the model will see their tools as one big list. Similar tools from different servers, such as two searches, will start getting confused, and descriptions will take up a noticeable part of the context. Connect only the servers needed for the current task and disable unused tools if the client allows it. And remember that one server’s result may contain text trying to make the model call another server’s tool."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an MCP server for the company knowledge base",
  "task": "A company has an internal knowledge base with articles on products, policies and standard solutions. Access to it is needed for support agents and for employees working in Claude Desktop. We design our own MCP server so it is convenient to use and safe to maintain.",
  "steps": [
   [
    "Tasks and the toolset",
    "We ask future users what they do with the knowledge base. They search for an article on a question, open an article in full, check whether it is up to date. That gives two tools: search_articles by query text with a section filter, and get_article by identifier. We make no changing tools at all: editing articles stays in the knowledge base itself, where there is review and approval."
   ],
   [
    "Descriptions and results",
    "For search_articles we write when to use it: “find articles for a customer’s or employee’s question; returns up to ten articles with title, section, last-updated date and a short snippet.” For get_article we state that the article is returned without markup and with its last-updated date. An empty search comes with a hint to rephrase the query or remove the section filter."
   ],
   [
    "Transport and permissions",
    "Many employees need the server, so we make it remote, running over HTTP. Each user goes through authorization, and the server shows only the sections available to them in the knowledge base. Support agents get a separate account with access only to public articles. The server logs every call: who, which tool, with which arguments."
   ],
   [
    "Test with the inspector and a client",
    "We connect to the server with the inspector, look at the descriptions and call the tools manually: an ordinary query, an empty result, a request for a restricted section from a user without permission. Then we connect the server in Claude Desktop and ask a dozen typical employee questions. We check whether the model finds the right article and cites it. Failures are fixed by editing descriptions and the snippets in search results."
   ],
   [
    "Rollout and maintenance",
    "We give access first to a small group of employees and one support agent. From the server log we see which queries find no articles: that is also a signal of gaps in the knowledge base. We freeze the server interface: tool names and schemas are changed only by adding, not replacing. After every change we run the set of test questions before releasing a new version."
   ]
  ]
 },
 "faq": [
  [
   "Do I need to know how to program to build my own MCP server?",
   "A simple server is a small program, and there are official developer kits for several popular languages. Basic programming skills are enough, and much of the code can be written together with a model. If you don’t want to program at all, first check whether a reliable ready-made server exists for your system, or whether the automation platform you already use supports MCP."
  ],
  [
   "How is an MCP server different from a service’s ordinary API?",
   "An ordinary API is designed for programmers: they read the documentation and write integration code. An MCP server is designed for a model: it tells the client the list of tools with descriptions and schemas itself, and the model can use them without separate integration code. Often an MCP server is a thin layer over an ordinary API that selects the needed operations and describes them in terms of tasks."
  ],
  [
   "Can MCP be connected to production systems with real data?",
   "Yes, if you follow the same rules as for any agent integration. A token with minimal permissions — better still, the user’s own permissions. Changing tools only where unavoidable, and with confirmation. A call log on the server side. A trusted source for the server’s code. Start with read-only access, review the logs and only then expand the capabilities."
  ]
 ]
}, "en");
