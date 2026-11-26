/* English lesson continuation (+5 min): ai-foundations-2-3 (translation of data/ext/ai-foundations/2-3.js). */
Content.ext("ai-foundations-2-3", {
 "s": [
  [
   "Plan first, then execute",
   "For a large analytical task it helps to split the work into two moves. First ask only for a plan: “Describe how you will solve this task: what steps, what data each needs, what the end result will be. Don’t carry it out yet.” You read the plan and correct it: add a forgotten criterion, remove an unnecessary step, point out where data is missing. Only then does the model execute the agreed plan. Fixing a plan takes a minute; fixing a finished analysis built on wrong logic takes much longer."
  ],
  [
   "Break the question down before asking",
   "Many questions are too big to answer honestly: “Should we open an office in another city?” The model will answer, but the answer will be generic. Break the question into sub-questions that can be answered with data: are there customers there, what will the office and team cost, what happens to current processes, is there a cheaper option. The model can help build such a question tree, but deciding which branches matter for your situation stays with you. Then work through each branch separately."
  ],
  [
   "Criteria before options",
   "If you show the model the options first and then ask for selection criteria, the criteria quietly bend toward the most striking option. The same happens with people. So order matters: first fix the criteria and their relative weight, then evaluate options against them. You can do this in two requests: “Which criteria matter for choosing a contractor for our brief? Rank them by importance with reasons.” You approve the list, and only then does the model get the contractors’ proposals."
  ],
  [
   "Reasoning is not proof",
   "The chain of thought a model writes out before answering helps it reach a better result and helps you see the logic. But the written reasoning doesn’t always accurately reflect what actually drove the answer: the model may reach a conclusion one way and present another, smoother path. So neat reasoning shouldn’t be taken as a guarantee of correctness. Check not the elegance of the chain but its anchor points: are the starting facts right, are the numbers calculated correctly, does the conclusion follow from them."
  ],
  [
   "Working backwards for planning",
   "For planning tasks, reasoning from the end to the beginning works well. Instead of “make a plan to prepare the conference”, ask: “Start from the day of the conference and go backwards. For each stage, state what must be ready, how long it takes and what it depends on. Mark stages we can no longer make given today’s date.” Working backwards immediately reveals dependencies and bottlenecks: the contractor must be chosen earlier than it seems, because contract approval comes after the choice."
  ],
  [
   "Explicit assumptions",
   "Almost any analysis rests on assumptions: sales growth will continue, the exchange rate won’t change, the team will finish on time. If they aren’t named, they hide inside the text and look like facts. Ask the model to list assumptions in a separate block before the conclusion and mark which come from your data and which are guesses. This gives you a control point: you immediately see where the model filled in gaps and can replace its guess with a real figure or check how sensitive the conclusion is to that assumption."
  ]
 ],
 "walk": {
  "title": "Walkthrough: should the product launch be postponed?",
  "task": "The launch of a new service is planned in six weeks, but the payment-system integration is behind schedule and the marketing campaign is already paid for. The product manager wants to use a model to prepare a reasoned recommendation: launch on time, launch partially or postpone.",
  "steps": [
   [
    "Fix the decision and criteria",
    "We state which decision is being made and by which criteria: risk to customers, losses from moving the campaign, team workload, reputation. We ask the model to suggest missing criteria and rank them by importance, then approve the list ourselves. Weights are set before discussing options, so the assessment isn’t fitted to the desired answer."
   ],
   [
    "Agree on the analysis plan",
    "We ask for a plan without execution. The model proposes: gather facts about the integration’s status, evaluate three options against the criteria, find the risks of each, give a recommendation. We add a step it didn’t know about: check whether the paid campaign can be moved without losses. The plan is approved, and the analysis now has a clear structure."
   ],
   [
    "Execute step by step with blocks",
    "We provide the facts: task status, deadlines, the agency contract terms. We ask for the work to be done in an <analysis> block, assumptions listed separately, and the result given in a <recommendation> block. We see that the model assumed a date for fixing the integration that nobody had named. We replace that assumption with a real estimate from the development team."
   ],
   [
    "Review in a separate request",
    "In a new chat we give only the recommendation and the source facts, without the reasoning, with a role: “You are a skeptical CFO. Find the weak points in this recommendation and the questions it doesn’t answer.” The reviewer finds an overlooked risk: a partial launch without card payments could trigger a wave of support requests. We feed this back into the analysis."
   ],
   [
    "State the result with conditions",
    "The final recommendation contains the chosen option, the key reasons and the conditions under which the decision should be revisited — for example, if the integration hasn’t passed testing by a certain date. This form turns one-off advice into an action plan with checkpoints and makes the decision clear to everyone involved."
   ]
  ]
 },
 "faq": [
  [
   "Do reasoning models need “think step by step”?",
   "As a rule, no: such models reason without that phrase. It is more useful to give them the goal, criteria, source data and result format, and leave the line of thought to them. Ask for explicit step-by-step structure when checkable logic is what matters — for example, so that every requirement is compared against every option in the same order."
  ],
  [
   "Should the model’s reasoning be shown to a client or manager?",
   "Usually not. Reasoning is a working draft: it contains attempts, discarded options and intermediate assumptions, and it will more likely get in the reader’s way. For an external reader, use the final block with the conclusion and a short justification. Keep the reasoning for yourself: it is useful if you are asked how the conclusion was reached and when analyzing mistakes."
  ],
  [
   "Why does a reasoning model sometimes do worse on a simple task?",
   "On a simple task, long reasoning can hurt: the model starts overcomplicating, finds non-existent catches, adds caveats and swaps a simple correct answer for an elaborate one. Such an answer is also slower and more expensive. For rewriting text, short answers and simple transformations choose the normal mode, and keep extended thinking for analysis, calculations and planning."
  ]
 ]
}, "en");
