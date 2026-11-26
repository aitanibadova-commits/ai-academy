/* English lesson continuation (+5 min): claude-mastery-4-4 (translation of data/ext/claude-mastery/4-4.js). */
Content.ext("claude-mastery-4-4", {
 "s": [
  [
   "How many tools to make",
   "It’s tempting to make a tool for every method of the internal API. But the model finds it easier to work with a small set of tools, each solving a user task completely. Instead of three tools — “find customer,” “get customer’s orders,” “get order status” — one is often better: “status of a customer’s orders by name or phone.” Design tools from tasks, not from the database structure."
  ],
  [
   "Names the model understands",
   "Tool and parameter names are part of the description too. The name “get_ticket” is clearer than “tkt_v2_fetch,” and the parameter “ticket_id” clearer than “id.” If you have several servers, make sure tool names don’t get confused: the model may mix up two “search” tools from different servers. Add the subject area to the name: “search_tickets,” “search_docs.”"
  ],
  [
   "Resources for reference data",
   "Not everything needs to be a tool. Reference data the user wants to add to the conversation themselves — a policy, a product description, a database schema — is convenient to provide as resources. The user picks the resource in the application, and its content goes into the context. The model doesn’t spend steps on calls, and you control what data it sees."
  ],
  [
   "Server prompts as buttons",
   "An MCP server’s prompts are ready-made scenarios the user launches themselves, like commands. For example, “triage this ticket” with a number parameter: the server inserts the ticket text and instructions on how to triage it. This is handy so the whole team works from one scenario and doesn’t write their own request each time. A good server prompt is your team’s best request, saved in one place."
  ],
  [
   "A call log",
   "Keep a log on the server: which tool was called, with what parameters, how long it took, how it ended. Don’t write secrets or unnecessary personal data to the log. The log helps you understand how the model uses the tools: which are called most, where errors occur, which parameters it confuses. From it you improve descriptions and find tools nobody uses."
  ],
  [
   "Ready-made servers and vetting them",
   "For many popular services, MCP servers already exist: from the service developers and from the community. Before connecting someone else’s server, find out who wrote it, what permissions it requests and what it does with data. Prefer official servers from the service owners. A server gets access to your data and runs with your permissions, so treat it like installing a program."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an MCP server for a team knowledge base",
  "task": "A team has a knowledge base of several hundred articles in an internal system. We want Claude, in any application, to be able to find the right articles and answer from them, and to propose edits to outdated articles, which an editor then reviews.",
  "steps": [
   [
    "Tasks instead of methods",
    "We write out what people will ask for: find articles on a topic, read an article in full, propose an edit. We get three tools: search_kb — search by topic with short excerpts and update dates; get_article — the full text by ID; propose_edit — save a proposed edit as a draft for the editor. There’s no deletion and no direct editing of articles."
   ],
   [
    "Descriptions and schemas",
    "For each tool we write a description with the usage situation and limits. For search: returns up to ten articles with excerpts and a date; use before answering a question about internal rules. For edits: creates a draft, publishes nothing; specify the article, the proposed text and the reason. Schemas constrain parameters: query length, ID format."
   ],
   [
    "Code and inspector testing",
    "We ask Claude Code to write the server with the official library according to this plan. The server takes the knowledge-base access key from an environment variable. We launch the inspector and call each tool by hand: search with an empty query, reading a nonexistent article, an edit without a reason. We get clear error messages instead of crashes."
   ],
   [
    "Connection and real questions",
    "We connect the server to Claude Code and Claude Desktop and ask a dozen real questions from colleagues. We check whether Claude calls search before answering, reads the article in full when the excerpt isn’t enough, and cites the source. We see that it sometimes answers from an excerpt without reading the article; we refine the search description: an excerpt isn’t enough to answer about rules."
   ],
   [
    "Putting it into use",
    "We deploy the server remotely with authorization for employees, so it doesn’t have to be installed on everyone’s computer. We turn on the call log. The editor reviews proposed edits once a week. A month later we look at the log: which queries find no articles — candidates for new articles — and which articles are most often proposed for correction."
   ]
  ]
 },
 "faq": [
  [
   "How is MCP different from ordinary tool use via the API?",
   "The tool-calling mechanism itself is similar: the model gets descriptions and decides what to call. The difference is where the integration lives. With tool use via the API, you write tools inside your program, and they work only there. An MCP server is a separate program following a common standard, which different clients connect to without rewriting."
  ],
  [
   "Do I need to be able to program to make an MCP server?",
   "Basic skills help, but a small server can be made together with Claude Code by describing the task in words and checking the result. It’s more important to understand which tools are needed, how to describe them and what permissions to give them. For common services there are often ready-made servers, and you won’t need to program at all — just vet and connect them."
  ],
  [
   "Can an MCP server cause harm?",
   "Yes, if you give it excess permissions or connect an unvetted server. A server performs actions on your behalf and sees the data passing through it. Give minimal permissions, check the source of third-party servers, require confirmation for actions with consequences. And remember instructions hidden in data: the model may read them through a tool."
  ],
  [
   "Where can I find current MCP documentation?",
   "The protocol is open and evolving, so connection details and client capabilities change over time. The current specification, official libraries and example servers are published on the Model Context Protocol project site, and connection instructions for a specific application are in that application’s documentation. Rely on them, not on old articles."
  ]
 ]
}, "en");
