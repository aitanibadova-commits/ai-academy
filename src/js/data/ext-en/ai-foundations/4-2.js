/* English lesson continuation (+5 min): ai-foundations-4-2 (translation of data/ext/ai-foundations/4-2.js). */
Content.ext("ai-foundations-4-2", {
 "s": [
  [
   "A long conversation gets pricier with every step",
   "In a chat, the model rereads the entire previous conversation, including attachments, at every step. So the fortieth message in a long conversation costs far more than the first, and a subscription’s allowance runs out faster. Quality drops too: old details get in the way of new ones. The economy rule is simple. New task — new chat. If a long conversation produced an important result, ask for a brief summary of the decisions and start the next conversation with it. Keep permanent materials in a project instead of re-uploading them to every chat."
  ],
  [
   "The right mode for the task",
   "Reasoning mode writes a long internal chain of thought before answering, and you pay for those tokens too — in money or in time and limits. For contract analysis or a complex calculation that is justified. For translating a paragraph, fixing typos or a three-line email it isn’t: the answer will be the same, only slower and more expensive. Make it a conscious habit: simple and routine — fast mode; complex and risky — a strong model. In API automations the same rule is set by routing."
  ],
  [
   "Pay for the answer length you need",
   "Output tokens usually cost more than input tokens, and models tend toward long answers by default. If an automation needs a yes-or-no answer with a short reason, say so and limit the length. If the result is read by code rather than a person, ask for compact JSON with no preamble or explanation. If you need a list, give the maximum number of items. This saves money and speeds up the response, and also makes checking easier: a short structured result is simpler to validate than a page of prose."
  ],
  [
   "Compare with the alternative, not with zero",
   "A common mistake in a business case is comparing AI with doing nothing. In reality a task almost always has alternatives: doing it by hand, hiring someone, outsourcing, automating with ordinary code and rules. If requests come from a form with fixed fields, a simple script will sort them without any model — cheaper and more reliable. A model pays off where input is unstructured, wording varies and rules are hard to write down in advance. Show the CFO a comparison with the best alternative and the argument becomes much stronger."
  ],
  [
   "Scenarios instead of one number",
   "An API cost forecast is always an assumption about the volume and mix of requests. So show not one number but three scenarios: cautious, baseline and with load growing several times over. For each, state what triggers it: launching a bot on the website, onboarding a second department, a seasonal peak. Add the levers available if usage grows: caching, routing, a spending cap. Finance cares less about forecast accuracy than about understanding what happens if reality deviates and who will notice first."
  ],
  [
   "Experiments belong in the budget too",
   "Debugging prompts, running the test set, comparing models and piloting all consume tokens and people’s time, and that isn’t overhead but part of the work. If it isn’t planned, the first overspend on testing looks like project failure. Put a separate line for experiments in the plan and run them on a separate key or project so you can see how much goes into development versus the production flow. This also helps you honestly calculate the cost per unit of result later."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a cost estimate for automating request handling",
  "task": "A team handles incoming customer requests: five operators read emails, classify them and draft replies. The manager wants to know which is more cost-effective: chat subscriptions for the operators, or API automation where the model drafts the reply and the operator only reviews it.",
  "steps": [
   [
    "Measure the flow",
    "We take an export of requests for the last full month and count them by type. Then we pick a hundred typical emails and measure their length in tokens including attachments. Separately we time how many minutes an operator currently spends on each type of request. Without these three numbers any estimate is fantasy; with them you can see where the main load is."
   ],
   [
    "Break the call into parts",
    "For the API option we describe what one call consists of: the system prompt, knowledge-base passages, the email itself and the draft reply. Each part in tokens, input and output separately. The cost is calculated with a formula using the provider’s current rates, not from memory. Prices change, so the estimate keeps the formula and the date the rates were taken."
   ],
   [
    "Add the hidden items",
    "On top of call costs we add retries after format errors, test runs at every change, integration development, monitoring and operators’ time reviewing drafts. For the subscription option we account for operators copying emails into the chat by hand, which also takes time. After this step the difference between options often changes more than it would from the choice of model."
   ],
   [
    "Calculate cost per unit of result",
    "For each option we divide the full cost by the number of requests handled and compare it with the current cost of handling one request by hand. Separately we note quality: how many drafts operators accept without major edits in the pilot. If the API option is cheaper but drafts get almost entirely rewritten, there is no saving."
   ],
   [
    "Prepare scenarios and a decision",
    "We show the manager three scenarios by request volume and the point beyond which API automation becomes cheaper than subscriptions. We propose starting with a pilot on one request type, the most frequent and simplest, with a spending cap on the key and a weekly report. The decision to scale is made from the pilot’s actual data, not from the estimate."
   ]
  ]
 },
 "faq": [
  [
   "My subscription allowance runs out by midday. What should I do?",
   "First check your habits: long conversations, re-uploading the same files, reasoning mode for simple tasks. Usually that is enough to stretch the allowance. If not, see which tasks eat most of it and move the bulk, repetitive ones into automation. If there still isn’t enough, you have an argument for your manager: data on actual usage rather than a request for “more”."
  ],
  [
   "Why is the API bill different every month?",
   "It depends on the volume and mix of requests, and those change: seasonality, new customers, long emails with attachments, growing conversation histories. There can be technical causes too: a bug in the code triggers retries, or the whole knowledge base started going into every request. To explain fluctuations, keep a call log with token counts broken down by process, and compare the cost per unit of result rather than the total bill."
  ],
  [
   "How do I measure the effect if the task wasn’t done at all before?",
   "There is no time saving here — there is a new result. Assess it through value: for example, now all customer reviews are analyzed rather than a sample, which helps spot problems earlier. The most honest approach is to state a hypothesis about the benefit and a metric to check it after two or three months. And don’t merge such an effect with saved hours into one number: they are different arguments for different decisions."
  ]
 ]
}, "en");
