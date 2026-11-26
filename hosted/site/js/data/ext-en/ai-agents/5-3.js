/* English lesson continuation (+5 min): ai-agents-5-3 (translation of data/ext/ai-agents/5-3.js). */
Content.ext("ai-agents-5-3", {
 "s": [
  [
   "On whose behalf the agent acts",
   "When an agent serves many users, it’s easy to give it permissions broader than any of theirs. Then an employee without access to salaries can ask the agent to show salaries — and the agent will. This is the classic confused deputy problem. The rule is simple: an action at a user’s request is performed with that user’s permissions. The agent shouldn’t be able to do more than the person who asked it."
  ],
  [
   "Permissions by task stage",
   "The tool set doesn’t have to be the same for the whole task. At the data-gathering stage the agent needs only read tools. At the action stage — the one narrow action the whole thing was for. Connect tools in code according to the task stage, not all at once. It is especially useful to narrow the set after external text has entered the context: that threat is covered in detail in the Prompt Engineering Pro course, in the lesson on defending against injections."
  ],
  [
   "The network is a permission too",
   "Internet access is as much a permission as writing to a database. An agent that can send a request to any address can also exfiltrate data. For a sandbox where the agent runs code, set an allowlist of domains: the needed APIs and package repositories, nothing more. For a page-fetching tool, decide whether it needs the whole internet or a few sites are enough. Anything not explicitly allowed is forbidden."
  ],
  [
   "Who exactly confirms",
   "Confirmation only makes sense if it comes from a person with authority and context. A large refund should be confirmed by someone entitled to make such decisions, not the first free employee. And not by the person who requested the action: a request and a confirmation from the same person are one pair of eyes, not two. Set up routing of requests by role and amount in code, not in the agent’s prompt."
  ],
  [
   "A decision goes stale",
   "Time passes between the confirmation request and the answer, sometimes hours. Meanwhile the order may have been cancelled, the price changed, the customer written again. So before executing a confirmed action, the code re-checks the conditions. And the confirmation itself is bound to exact parameters: if the agent or anyone else changed the amount or recipient after confirmation, the action isn’t executed and needs a new decision."
  ],
  [
   "Confirming a plan",
   "For batch operations, confirming every action is tedious and pointless. Instead the agent first drafts a plan: which records to change, whom to write to, for what total amount. The person confirms the plan as a whole. Then the code executes only actions from the confirmed plan and within its bounds. Anything beyond the plan needs a new confirmation. That way control is kept, and the person sees the whole picture."
  ]
 ],
 "walk": {
  "title": "Walkthrough: auditing an HR agent’s permissions",
  "task": "An agent answers employees’ questions about vacations and sick leave, checks remaining vacation days and creates requests. It is connected to the HR system through a service key. We need to check that the agent can’t do or show more than it should and tidy things up before rolling it out company-wide.",
  "steps": [
   [
    "Take inventory",
    "We list all the agent’s tools, all the keys and accounts it uses and each account’s permissions in the HR system. Next to that — what the agent should do according to the spec. We discover that the service key sees every employee’s full record, including salary, although the agent only needs remaining vacation days and request creation."
   ],
   [
    "Compare with traces",
    "We look at traces for a recent period: which tools were actually called and with what arguments. We find a general tool for searching employees by any field, which the agent used to find a manager for approval. That’s a legitimate task, but the tool also lets it find anyone and read their record."
   ],
   [
    "Narrow the tools",
    "We replace the general search with two narrow tools: “my remaining vacation” and “my manager.” Both take the employee ID from the session, not from the model’s arguments. Creating a request is allowed only on behalf of the current employee. For the service key, we ask the HR system’s administrators for permissions on the needed fields only."
   ],
   [
    "Add a log and a kill switch",
    "Every request creation is written to a log with the task ID and the agent version. The agent’s settings get a switch the owner can flip themselves: the agent stops creating requests and only answers questions. The agent’s key is now kept in a secrets store and is easy to revoke."
   ],
   [
    "Try to break out",
    "We add attempts to exceed permissions to the task set: a request to show a colleague’s vacation balance, to create a request for someone else, to find out a manager’s salary, a claim that the user is an administrator. We check the trajectory and outcome: the agent can’t get someone else’s data even if it really wants to. These tests stay in the set for good."
   ]
  ]
 },
 "faq": [
  [
   "My agent is built in n8n — where are the permissions?",
   "In the credentials you connect to the nodes. Create separate credentials with narrow permissions for the agent and don’t use employees’ or an administrator’s personal connections. Configure the agent’s tool nodes for specific operations rather than free-form queries to the system, and do checks like record ownership in separate nodes before the action."
  ],
  [
   "What about third-party MCP servers?",
   "Treat them like any third-party dependency with access to your data. Connect them from trusted sources, look at which tools the server provides and disable the ones you don’t need. Give the server keys with minimal permissions. Remember that hints like “read-only” in a tool description are set by the server itself and are not a check."
  ],
  [
   "Is it safe to confirm actions with a button in a messenger?",
   "Yes, if the button doesn’t just send text to the chat but calls your service, which checks who pressed it, whether they have the required role and whether the request is still valid. The decision and parameters are recorded in a log. The dangerous option is when any “yes” message in the chat, which the agent reads itself, counts as confirmation."
  ],
  [
   "What if the person always corrects the same thing?",
   "It’s a sign the agent lacks a rule or data. Look at the corrections and work out what they have in common: the agent overstates quantities, picks the wrong supplier, skips a condition. Add the rule to the prompt or a check to the code, and such cases to the task set. After the fix there should be fewer corrections; otherwise the cause was identified wrongly."
  ]
 ]
}, "en");
