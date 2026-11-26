/* English lesson continuation (+5 min): ai-agents-2-1 (translation of data/ext/ai-agents/2-1.js). */
Content.ext("ai-agents-2-1", {
 "s": [
  [
   "Parallel calls",
   "Next to chaining and routing there is another simple pattern — parallelization. Independent parts of a task run at the same time: for example, checking a text for tone, facts and legal risks with three separate calls. Another variant is several attempts at the same task with the best one chosen or a vote taken. Parallel calls speed up work and increase reliability but cost more, so use them where it pays off."
  ],
  [
   "What to pass along the chain",
   "Don’t pass everything to the next step. Each step needs its own minimum: the post-writing step needs the key points and tone requirements, not the whole source article plus the first step’s reasoning. Extra context distracts the model and raises cost. But don’t cut what matters: if fact-checking needs the source text, pass it to that step rather than only a retelling."
  ],
  [
   "Retrying a step on failure",
   "When a check between steps fails, there are several options. Repeat the step with the same prompt — this helps with random glitches. Repeat it with a hint about what was wrong: “Last time there were seven points; there should be no more than five.” Hand the task to a person. Limit the number of retries, usually to two or three, or the chain may spin endlessly on a task the model can’t solve."
  ],
  [
   "The chain’s log",
   "Save each step’s input and output along with the check results. When a user complains about a poor result, the log shows at which step things went wrong: the router sent it to the wrong place, extraction missed a field, generation ignored the data. Without a log you see only the outcome and guess. With a log, fixing it takes minutes."
  ],
  [
   "Router errors cost the most",
   "In a routed system, a first-step error sends the task to a handler that can’t solve it. That handler may confidently answer the wrong thing: the delivery handler will answer a complaint with delivery times. So test the router especially thoroughly on real requests, watch the share of uncertain decisions, and give handlers the right to say “this isn’t my type of task” to send it back to the fork."
  ],
  [
   "When to merge back",
   "Sometimes after splitting it turns out two paths are almost identical, differing by a couple of lines. They should be merged: every extra path is a prompt to maintain, test and update. A good rule: a separate path is justified if it has its own data, its own tools or its own safety rules. If the difference is only in tone, one path with a parameter is enough."
  ]
 ],
 "walk": {
  "title": "Walkthrough: processing website requests",
  "task": "A company receives three kinds of requests through a website form: requests for a commercial proposal, partnership enquiries and job applications. Right now everything lands in a shared inbox. A system is needed that understands the request type and does the right preparatory work for each type.",
  "steps": [
   [
    "A router with a fallback path",
    "The first call determines the request type: commercial request, partnership, job application or other. We give definitions of each type and examples of borderline cases, such as a partner who asks for prices straight away. The answer is JSON with the type and a confidence level. Low confidence and the “other” type send the request to the shared inbox as before — it can’t get worse than now."
   ],
   [
    "A chain for commercial requests",
    "For commercial requests we build a three-step chain. Extract needs, volume and deadlines as JSON. Use code to find the customer in the CRM and their past orders. Prepare a card for the manager: who the customer is, what they want, what to clarify. Between steps one and two we check that the required fields were extracted; otherwise the card is marked “needs clarification”."
   ],
   [
    "A separate path for applications",
    "Job applications go to another branch with different rules: personal data isn’t sent into shared systems; only the position and key skills are extracted for the recruiter. No assessment of candidates by the model — only sorting by vacancy. This path is simpler and stricter, and its rules don’t interfere with the commercial chain."
   ],
   [
    "Log and checks",
    "For each request we save the router’s decision and the results of steps and checks. In the first week managers flag requests that landed in the wrong place. It turns out the router files some partnership enquiries as commercial because they contain the word “cooperation”. We add such examples to the definitions, and errors drop."
   ],
   [
    "Simplify where possible",
    "A month later we see that the partnership branch does almost nothing but forward to the right inbox. Complex handling isn’t needed there, so we keep simple forwarding with a short summary. The commercial branch, on the other hand, gets a duplicate check: customers often submit the form twice. The system develops from real problems, not from a diagram on a whiteboard."
   ]
  ]
 },
 "faq": [
  [
   "How is a chain different from an agent?",
   "In a chain you set the steps and their order in advance. An agent decides itself which step to take next and which tool to call, based on the results of previous steps. A chain is more predictable, cheaper and easier to debug; an agent is more flexible. For recurring processes with known steps people usually choose a chain, and an agent for tasks where the path isn’t clear in advance."
  ],
  [
   "Can a router be built without a model, using keywords?",
   "Yes, and for some tasks that is a good solution: if the request type is determined by a choice in the form or an explicit word, no model is needed. A model is useful when people write freely and phrase the same thing in different ways. A combination often works well: simple rules for obvious cases first, and the model for the rest."
  ],
  [
   "How many steps can a chain have?",
   "There is no hard limit, but each step adds latency, cost and a place for error. In practice useful chains often have two to five steps. If the number of steps grows, see whether neighboring simple steps can be merged or part of the work moved to code. A long chain without checks between steps is especially risky."
  ],
  [
   "What if a step’s result is sometimes in the wrong format?",
   "Check the format with code right after the step: is the JSON valid, are all fields present? On an error, repeat the call, possibly with the error message. If failures are frequent, simplify the format, give a filled-in example or use the API’s structured output features. A wrong format must not reach the next step."
  ]
 ]
}, "en");
