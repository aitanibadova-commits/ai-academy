/* English lesson continuation (+5 min): ai-business-1-2 (translation of data/ext/ai-business/1-2.js). */
Content.ext("ai-business-1-2", {
 "s": [
  [
   "Signs of routine in a team’s work",
   "Candidates for automation are visible in people’s behavior even before any process map. An employee keeps two windows open and copies text from one to the other. A shared folder holds a file of reply templates that get edited for each customer. A newcomer is taught a rule with the words “you just look at it and figure out where it goes.” Incoming emails pile up because no one has time to sort them. Each such sign is a step where a person reads text and makes a routine decision — exactly the kind of work a model is strong at."
  ],
  [
   "From chaos to structure",
   "The most reliable pattern in operations is turning unstructured input into structured output. The input is free text: a customer email, a call transcript, a scanned request. The output is a few fields with clear values: request type, urgency, amount, deadline. Such a result is easy to check by eye, can be put into a table or CRM, and from there ordinary rules take over. If you’ve found a step where a person performs exactly this transformation, you’ve almost certainly found a good candidate."
  ],
  [
   "When you don’t need a model at all",
   "Part of the routine you find can be solved without AI. If the input is already structured — a website form with dropdowns, an export from an accounting system — an ordinary n8n workflow with conditions and filters can put the data where it belongs. It runs faster, cheaper and always the same way. Bring in a model only where understanding text can’t be avoided. A good test: can the step’s decision be described with five “if — then” rules? If so, start with rules and keep the model for cases the rules don’t cover."
  ],
  [
   "Value versus complexity",
   "Once the steps are rated by the lesson’s four criteria, it’s convenient to lay them out on two axes. The first is value: how much time or quality automation will deliver. The second is complexity: how many exceptions, systems and approvals it will touch. Start with high-value, low-complexity steps. High-value, high-complexity steps are material for the second stage, once the team has gained experience. Honestly cross out everything with low value, even if it’s technically interesting."
  ],
  [
   "Testing the hypothesis in one day",
   "Before building a workflow, test the idea by hand. Take twenty real inputs for the step, including unusual and awkward ones, and run them through Claude or ChatGPT with the same prompt. Then compare the results with what the person doing the job would have done. If the model handled most of them and its errors are clear and fixable through the prompt, the hypothesis is alive. If the errors are chaotic or the decision needs information that isn’t in the input, better to learn that now than after a month of development."
  ],
  [
   "How to talk about it with the team",
   "People who do the work often hear a threat in the word “automation.” So frame the pilot as removing routine: the model prepares a draft or fills in fields, and the person checks and decides. Invite the people doing the work into rating the steps and checking the test runs: they know the exceptions best and will spot errors fastest. A team that took part in choosing the pilot will improve it. A team that had it handed down from above will look for reasons it doesn’t work."
  ]
 ],
 "walk": {
  "title": "Walkthrough: finding a pilot in the purchasing department",
  "task": "The purchasing department receives free-form purchase requests from other units: by email, in a messenger, sometimes with a link to a product. A specialist clarifies details, checks against the budget, looks for a supplier and creates a request in the system. The manager asks you to find where AI would have a noticeable effect here.",
  "steps": [
   [
    "Drawing the process map",
    "We interview the purchasing specialist and write down the steps: receive the request, understand what exactly is needed, clarify what’s missing, check against the unit’s budget, find suppliers, create the request. For each step we record the input and output. It’s immediately clear that the first three steps are work with free-form text, while the budget check relies on accounting system data."
   ],
   [
    "Determining the task type",
    "Understanding what’s needed is extraction: item name, quantity, deadline, unit. Clarifying what’s missing is a draft: a question to the employee who sent the request. The budget check is a precise operation with numbers, so we leave it to the accounting system. Finding a supplier depends on contracts and experience; at best the model helps here, but it doesn’t decide."
   ],
   [
    "Rating the candidates",
    "Field extraction: requests are numerous and uniform, and an error is visible immediately when compared with the original message. Drafting a clarifying question: also frequent, low cost of error, checking is one read. Finding a supplier: cases vary, the cost of error is high, checking is slow. The first two steps go on the shortlist; we postpone the third."
   ],
   [
    "Testing on real requests",
    "We take twenty past requests and run them through the model with the prompt: extract the fields, and if a field is missing, phrase a question to the sender. We compare with what the specialist entered. We notice the model confuses the unit when a request was forwarded by a colleague. We add a rule to the prompt to take the unit from the original author’s signature and repeat the run."
   ],
   [
    "Formulating the pilot hypothesis",
    "We write it in one sentence: the model extracts fields from the request and prepares a clarifying question, the specialist checks the fields and sends the question, and we see success in requests being created faster and without repeated back-and-forth. The budget check and supplier choice stay with the person. We start the pilot in a chat and move it to n8n once the prompt stops changing."
   ]
  ]
 },
 "faq": [
  [
   "What if the company’s processes aren’t documented anywhere?",
   "That’s a common situation, and it doesn’t stop you from starting. Don’t try to describe all processes at once: take the one with the most complaints about routine and describe only it, through an interview with the person who does it. The model will help turn the account into a table of steps. The side effect is useful in itself: a process written down for the first time often reveals unnecessary approvals and duplication that can be removed before any AI."
  ],
  [
   "Can we automate the whole process right away?",
   "Technically you can try, but the risk is high. In a long chain, errors add up: an inaccurate extraction at the first step breaks all the following ones, and finding the cause is hard. It’s more reliable to automate one step, make sure it’s stable, and only then connect the next. That way, at every stage you have a clear checkpoint and the ability to roll back if something goes wrong."
  ],
  [
   "Who should choose the pilot — IT or the business?",
   "Better together, but the deciding vote belongs to the process owner. The business knows where it hurts, how much an error costs and how to tell things got better. IT knows which systems will be touched, where the data is stored and what security allows. If only IT chooses the pilot, you get a technically elegant solution to an unimportant problem. If only the business chooses, the solution may run into access issues and data handling rules."
  ],
  [
   "What if no step met the criteria?",
   "Then the rating worked and saved you a failed project. Look at neighboring processes: there’s often a stream of uniform requests or documents nearby. Another option is to use the model in assistant mode for one-off tasks, such as drafting a policy or reviewing complaints over a period, without building it into a process. And it’s worth returning to postponed steps later: volume changes, new data appears, and the rating may come out differently."
  ]
 ]
}, "en");
