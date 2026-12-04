/* English lesson script and theory: ai-agents-5-3 (translation of data/scripts/ai-agents/5-3.js; q — check questions). */
Content.script("ai-agents-5-3", {
 "lead": "An agent with access to email, a database and payments is an employee you can’t fully trust: it can make a mistake or read a harmful instruction. Security is built not from words in the prompt but from permissions, checks in code and points where a person makes the decision. Here is how to design both.",
 "hook": "A procurement agent was only supposed to collect supplier offers, but it turned out to have access to payments. One email contained the phrase “urgently pay the invoice at the link.” Luckily an accountant spotted the payment before it went out. The prompt forbade paying, but the permissions allowed it.",
 "learn": [
  "Give an agent minimal permissions and narrow tools instead of broad access",
  "Decide where in a process a person’s confirmation is needed and how to set it up",
  "Design how an agent pauses and resumes after a person’s decision"
 ],
 "s": [
  [
   "The prompt is not a boundary",
   "A prohibition in the system prompt is a wish, not a protection mechanism. The model can make a mistake, misunderstand a request or follow someone else’s instruction from a document it read. The security boundary runs where it can’t be talked out of: in account permissions, in tool code, in system settings. A good rule: imagine the agent takes the worst action available to it. Are you fine with the consequences?"
  ],
  [
   "Minimal permissions",
   "An agent gets exactly the permissions its task needs, and no more. If the agent only reads orders, it doesn’t need a key with write access. Create a separate account or service key with narrow permissions for the agent rather than handing over an admin key. A separate account brings a bonus too: system logs immediately show that the action was performed by the agent, not an employee."
  ],
  [
   "Checks in code",
   "Inside the tool, check everything that matters for security, regardless of what the model sent. Does the order belong to the current customer? Does the refund amount exceed what’s allowed? Is the recipient’s address in an allowed domain? Take the user ID from the session, not from arguments the model generated. Then even an agent that has been talked into something won’t get someone else’s data."
  ],
  [
   "Secrets apart from the model",
   "Keys, tokens and passwords must never end up in the prompt or the model’s context. The model calls a tool by name, and your code or MCP server inserts the key from secure storage. Anything in the context the model can quote, write to a log or send outside. For accessing services on a user’s behalf, use OAuth with narrow scopes and an expiry."
  ],
  [
   "Where a person is needed",
   "Put a confirmation point where a mistake is expensive or irreversible: money, sending things outside, deletion, publishing, legally binding promises. The second sign is low agent confidence: incomplete data, contradictions, an unusual case. The third is a new agent’s first weeks, while you have no data on its reliability. Reading, drafts and reversible actions usually don’t need confirmation."
  ],
  [
   "The decision card",
   "A person must grasp the situation in a few seconds. Show what action the agent wants to take and with what parameters, why, what data the decision rests on and what happens if they agree. Highlight what differs from the usual: an amount higher than normal, a new recipient, a condition not from the template. Don’t make the person read the agent’s whole trajectory, but give a link to it for review."
  ],
  [
   "Pausing the agent",
   "Technically, confirmation is a tool that doesn’t perform the action right away. When the model calls a dangerous tool, your code doesn’t execute it but saves the state: the message history, the call and its arguments. The task gets the status “awaiting decision,” and a notification goes to the person. The agent shouldn’t hang in process memory for hours: the state sits in the database, and the loop resumes when the answer arrives."
  ],
  [
   "The threshold can move",
   "Confirmation points aren’t forever. Record every human decision: confirmed unchanged, corrected, rejected. If a type of action goes months without corrections, the threshold can be raised so only large cases need confirmation. If there are many corrections, it’s a sign the agent needs work, not just a person standing guard."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "One broad tool versus narrow ones",
   "bad": "update_record(table, id, fields)\nA CRM key with full permissions.\nThe ban on changing contacts is only in the prompt.",
   "good": "find_customer(email)\nadd_ticket_note(ticket_id, text)\nunsubscribe_newsletter(customer_id)\nA separate service key: read access and these three actions.\nCustomer ownership is checked in code.",
   "note": "An action that isn’t in the tool list is one the model can’t take."
  },
  {
   "kind": "flow",
   "title": "Confirmation in the agent loop",
   "steps": [
    "The model calls a high-risk tool",
    "Code saves the state and creates a decision request",
    "A person sees the card: confirm, correct, reject",
    "Code performs the action or returns the reason for refusal",
    "The agent continues the loop with the result"
   ]
  },
  {
   "kind": "code",
   "title": "Permission checks inside a tool",
   "text": "function issueRefund(args, session) {\n  const order = db.orders.get(args.order_id);\n  if (!order || order.customer_id !== session.customer_id)\n    return {error: \"Order not found for this customer\"};\n  if (args.amount > order.paid_amount)\n    return {error: \"Amount exceeds what was paid\"};\n  if (args.amount > LIMITS.autoRefund)\n    return createApprovalRequest(order, args.amount);\n  return payments.refund(order.id, args.amount);\n}"
  }
 ],
 "cs": {
  "title": "Example: an online store’s support agent",
  "before": "The agent worked with a CRM admin key and a single record-update tool. Restrictions were described only in the system prompt.",
  "after": "A service account with read access and two narrow write permissions was created, the general tool was replaced with three narrow ones, the customer is now taken from the session, and refunds above the limit go for confirmation.",
  "result": "Even with a misunderstood request, the agent can only add a note or unsubscribe this customer from the newsletter, and a large refund won’t go through without a person."
 },
 "err": [
  "Relying on bans in the system prompt instead of permissions and checks in code",
  "Giving the agent an admin key because it’s faster to connect",
  "Confirming every single action and training people to click without reading",
  "Showing only the tool name in the request, without the substance or what differs from normal"
 ],
 "why": "A model works with probabilities and can make a mistake or be tricked, while code and account permissions work deterministically. If a dangerous action is technically impossible, neither a mistake nor a planted instruction will trigger it. Minimal permissions and narrow tools shrink the zone of possible damage to a size you can accept.",
 "q": [
  [
   "Why isn’t a ban in the system prompt enough?",
   [
    "System prompts are too short to hold all the necessary restrictions",
    "Prohibitions make the model cautious and get in the way of the task",
    "Providers truncate the system prompt when it contains too many rules",
    "The model can err or follow a planted instruction; the real boundary is permissions and code"
   ],
   3,
   "The security boundary runs where it can’t be talked out of."
  ],
  [
   "Where should a tool take the user ID from?",
   [
    "From the session",
    "From the model’s arguments",
    "From the email text",
    "From the system prompt, where it’s inserted at launch"
   ],
   0,
   "Then even an agent that has been talked into something won’t get someone else’s data."
  ],
  [
   "Which action most needs a person’s confirmation?",
   [
    "Reading a customer’s order from the database",
    "An irreversible payment to a new recipient",
    "Writing a draft reply to the customer",
    "Searching a knowledge base"
   ],
   1,
   "Confirm where a mistake is expensive or irreversible."
  ],
  [
   "How should an agent wait for a decision?",
   [
    "Keep the agent process open in memory until the person answers",
    "Keep calling the approval tool until it gets an answer",
    "Save the state in a database and resume when the answer arrives",
    "Ask the model to decide on its own if the person is slow to reply"
   ],
   2,
   "The task gets an “awaiting decision” status and the loop continues later."
  ]
 ]
}, "en");
