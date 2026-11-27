/* English lesson continuation (+5 min): ai-business-4-4 (translation of data/ext/ai-business/4-4.js). */
Content.ext("ai-business-4-4", {
 "s": [
  [
   "The authority matrix in a table",
   "It’s convenient to store thresholds and approvers not inside workflow nodes but in a separate table: category, amount range, who approves, who is the deputy. The workflow reads this table on every request and builds the route. Then changing a threshold or an approver is an edit to one row, not reconfiguring the workflow. Give edit access to the table only to the process owner, and record every change with a date: for an audit, it’s important to know which rules were in effect at the time of the decision."
  ],
  [
   "Segregation of duties",
   "Several rules protect the process from abuse and are worth building in from the start. A requester can’t approve their own request, even if the matrix says they qualify. An approver shouldn’t have a personal interest in the request, such as a connection to the supplier. And a separate rule against splitting: if one requester submits several requests to one supplier within a short period, the amounts are added up and the route is built on the total. All of this is checked by code and rules, and the model only helps spot similar requests."
  ],
  [
   "Sequential or parallel",
   "When there are several approvers, it’s important to choose the order. Sequential approval is needed if the next person decides taking the previous one’s opinion into account: the department head confirms the need, then finance checks the budget. Parallel is faster: legal and security review a contract at the same time, and the workflow waits for both answers. Describe the order explicitly in the authority matrix. And decide in advance what happens if one of the parallel approvers rejects: usually the request goes straight back to the requester."
  ],
  [
   "Return for revision",
   "Rejecting a request and returning it for revision are different actions. On rejection, the process ends. On return, the requester gets a comment, fixes the request and resubmits it, and the history is preserved. The model is useful here twice. It can turn the approver’s short comment into a clear list of what needs fixing. And on resubmission, it can show the approver exactly what changed since the last version so they don’t reread everything."
  ],
  [
   "Who pressed the button",
   "A decision must be tied to a specific person. If the approver replies with a button in an email or messenger, the link should be unique to this request and this person and work only once. Good practice is to show a confirmation page with the request data after the click. A free-text reply like “ok” in a thread can be processed by the model as a hint, but the decision is better recorded only through an explicit action. Otherwise the log will contain decisions no one made."
  ],
  [
   "Vacations and delegation",
   "Timer-based escalation helps when someone simply didn’t reply. But if it’s known that the approver is on vacation, waiting for the timer is pointless. Add a delegation column with dates to the authority matrix: for that period, requests go straight to the deputy. The workflow checks this column when building the route. Delegation is also recorded in the log so it’s clear later why the request was approved by someone other than the person listed in the matrix."
  ]
 ],
 "walk": {
  "title": "Walkthrough: approving discounts for customers",
  "task": "Sales managers often give customers discounts above the standard ones. Right now they message their manager, who answers off the top of their head, and a month later no one remembers who got a discount and why. You need to automate the approval of non-standard discounts in n8n so decisions are made quickly and the history is kept.",
  "steps": [
   [
    "Formulating the rules",
    "Together with the commercial director, we write down the matrix: up to what size a manager can give a discount alone, up to what size the department head approves, and above that the commercial director. We add conditions: a separate threshold for new customers, and a repeat discount to the same customer within a quarter goes one level higher. All of this is a table the workflow reads, not a model decision."
   ],
   [
    "Structuring the request",
    "The manager writes a request in free form or fills in a short form. The model extracts fields into JSON: customer, deal, amount, requested discount, justification, decision deadline. If there’s no justification, the workflow sends the manager a question before sending it on. Code adds history from the CRM: what discounts this customer has received before and what the deal margin is after the discount."
   ],
   [
    "Preparing the card",
    "The model assembles a card for the approver: customer, deal amount, discount, margin after discount, past discounts, the manager’s justification in one sentence. Numbers are taken from the fields and CRM data; the model doesn’t recalculate them. On a separate line are the rule-check flags: for example, a repeat discount within the quarter. The approver presses approve, reject or return with a comment."
   ],
   [
    "Setting up the waiting",
    "A discount is usually needed quickly, while the customer is ready to sign. So the timer is shorter than for purchases: if there’s no reply within a set time, a reminder, then the request goes to the deputy per the matrix. The manager sees the request’s status and doesn’t message their manager separately. Before launch, we check on several past requests that the route is built the same way the director would decide."
   ],
   [
    "Looking at the log",
    "After a month of operation we export the log and give it to the model with a question: which managers and for which customers ask for non-standard discounts most often, which justifications are most common, how long a decision takes. Code calculates the numbers; the model helps see patterns. Perhaps some of the requests indicate it’s time to revisit the standard terms."
   ]
  ]
 },
 "faq": [
  [
   "Can small requests be approved automatically?",
   "Yes, if the policy explicitly allows it and the decision is made by a rule, not the model. For example, requests below a set amount in an allowed category within budget are approved automatically and only recorded in the log. The model still extracts fields and sets flags, and a flagged request goes to a person. And regularly check a sample of automatically approved requests: that way you’ll see whether the threshold has started being abused."
  ],
  [
   "What if the model extracted the amount incorrectly?",
   "First, add checks: the amount must be a number, the currency from an allowed list, and the amount in the request must match the amount in the attached invoice, if there is one. If they diverge, the request goes to the requester for confirmation. Second, show the requester the extracted fields before submission: they’ll notice an error fastest. And add every such case to the test set to check the corrected prompt."
  ],
  [
   "Employees still write in the chat, bypassing the system. What should we do?",
   "Make the official path easier than the unofficial one. If a request can be submitted with one message to a bot or an email to a specific address, and the model parses the text itself, people have fewer reasons to bypass the process. The second condition is an agreement with approvers: they don’t consider requests from the chat but politely redirect them to the system. Without managers’ support, no workflow will take hold."
  ]
 ]
}, "en");
