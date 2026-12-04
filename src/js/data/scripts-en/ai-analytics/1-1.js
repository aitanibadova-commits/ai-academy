/* English lesson script and theory: ai-analytics-1-1 (translation of data/scripts/ai-analytics/1-1.js; q — check questions). */
Content.script("ai-analytics-1-1", {
 "lead": "AI can write formulas, SQL and Python code in seconds. But it doesn’t know which question to ask of the data — that’s still the analyst’s job. The course follows the analysis cycle: ask, prepare, process, analyze, share, act. We start with the first and most important step — turning a vague request into a question the data can answer.",
 "hook": "A manager writes: “Take a look at what’s going on with sales.” You export the data, ask the model to build a dozen charts and bring a report. The manager scrolls through and says: “This is all interesting, but I wanted to know whether to extend the promotion.” The work was done, but not the right work — because the question was never asked.",
 "learn": [
  "Turn a vague request into a concrete analytical question",
  "Connect a question to the decision it will drive and to the data it needs",
  "Go through the analysis cycle and understand where AI helps and where the analyst decides"
 ],
 "s": [
  [
   "The analysis cycle",
   "Any analysis goes through six steps. Ask — understand what needs to be learned and why. Prepare — find the data and assess its quality. Process — clean it and bring it into a convenient shape. Analyze — calculate and find patterns. Share — get the conclusion across to people. Act — turn the conclusion into a decision. AI speeds up almost every step, but the first and last remain with a person."
  ],
  [
   "A question starts with a decision",
   "The best way to understand which question to ask is to ask which decision will be made from the answer. “Look at sales” isn’t a question. “Should we extend the discount promotion next month” is a decision. An analytical question follows from it: “Did the promotion bring additional profit, after the discount, compared with similar periods without a promotion?” Now it’s clear what data is needed and what to calculate."
  ],
  [
   "A good question is concrete",
   "Test the question for concreteness: is it clear what to measure, over what period, for which group and compared with what? “Are sales growing” becomes “Did revenue from new customers change last quarter compared with the same quarter last year?” A concrete question can be checked with data and gets an answer that won’t need to be asked again."
  ],
  [
   "Questions come in types",
   "It helps to understand what type of question you face. Descriptive: what happened. Diagnostic: why it happened. Predictive: what will happen. Prescriptive: what to do. The further down the list, the harder the analysis and the more careful the conclusions. Many “why” requests can actually be closed with good descriptive analysis, and that’s worth discussing with the requester before starting."
  ],
  [
   "Clarifying questions for the requester",
   "Before opening the data, ask the requester a few questions. What decision do you want to make? What result would surprise you? What do you already know or suspect? What’s the deadline, and how precise an answer is needed? These questions take ten minutes and save days of work. The model can help prepare them: describe the request and ask for a list of clarifications."
  ],
  [
   "Hypotheses in advance",
   "Write down before the analysis which explanations you expect. “The promotion attracted new customers” or “The promotion just shifted regular customers’ purchases a month earlier.” Hypotheses set the plan: which data and comparisons will test each. And they protect against the temptation to fit conclusions to whatever turns up. AI is good at suggesting alternative hypotheses you didn’t think of — ask it to."
  ],
  [
   "Where AI helps at the first step",
   "At the question stage, the model is useful as a conversation partner. It helps rephrase the request, suggests clarifying questions, alternative hypotheses and metrics, and reminds you of possible traps like seasonality. But the model doesn’t know your business and can’t decide which question matters to the manager. Its suggestions are material for your decision, not the decision itself."
  ],
  [
   "The analysis brief",
   "The result of the first step is a half-page brief: the decision, the analytical question, hypotheses, needed data, answer criteria and the deadline. Agree it with the requester before starting. The brief is a contract: if the question changes along the way, you update the brief rather than quietly doing a different analysis. It will also become the first slide of the final presentation."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The data analysis cycle",
   "steps": [
    "Ask: the question and the decision",
    "Prepare: data and its quality",
    "Process and analyze",
    "Share the conclusion",
    "Act: a decision based on the conclusion"
   ]
  },
  {
   "kind": "split",
   "title": "A request vs an analytical question",
   "bad": "Take a look at what’s going on with sales.",
   "good": "Decision: whether to extend the promotion next month.\nQuestion: did the promotion bring additional profit, after the discount, compared with similar months without a promotion?\nHypotheses: new customers, or regular customers shifting purchases.",
   "note": "A question tied to a decision immediately suggests what data is needed and what to compare."
  },
  {
   "kind": "table",
   "title": "Types of analytical questions",
   "head": [
    "Type",
    "Example",
    "Difficulty"
   ],
   "rows": [
    [
     "Descriptive",
     "How did revenue change over the quarter",
     "Low"
    ],
    [
     "Diagnostic",
     "Why did repeat purchases fall",
     "Medium"
    ],
    [
     "Predictive",
     "How many orders will there be in December",
     "High"
    ],
    [
     "Prescriptive",
     "Which discount to give which segment",
     "High"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: whether to extend a promotion",
  "before": "The request “look at sales.” The analyst builds a dozen charts across every cut; the report doesn’t answer the manager’s question, and the work is redone.",
  "after": "Ten minutes of clarification and a brief with the decision, a question about additional profit, two hypotheses and a list of needed data, agreed with the manager.",
  "result": "The analysis is focused on one question, the report opens with the answer about extending the promotion, and no time is spent on extra charts."
 },
 "err": [
  "Starting analysis with data and charts without finding out which decision it will drive",
  "Taking a vague request for a question and not asking the requester for clarification",
  "Not writing hypotheses down in advance and fitting conclusions to whatever turns up",
  "Letting the model choose the question, which it can’t judge without knowing the business"
 ],
 "why": "Data answers only the questions asked of it. Tying a question to a decision determines what to measure and what to compare with, and hypotheses set the testing plan and protect against fitting. AI speeds up calculations, but an analysis’s value is determined by how precisely the question was chosen — and that choice requires understanding the business.",
 "q": [
  [
   "What’s the best way to figure out which question to ask?",
   [
    "Build as many charts as possible and see which stands out",
    "Ask the model to suggest the most interesting questions for the data",
    "Start with the biggest dataset available to the team",
    "Ask which decision will be made from the answer"
   ],
   3,
   "A question tied to a decision shows what data to use and what to compare."
  ],
  [
   "Which question type asks “why did it happen”?",
   [
    "Diagnostic",
    "Descriptive",
    "Predictive",
    "Prescriptive"
   ],
   0,
   "Many “why” requests can be closed with good descriptive analysis."
  ],
  [
   "Why write hypotheses before the analysis?",
   [
    "To make the report look more solid, with more sections for management to read",
    "They set the testing plan and protect against fitting conclusions to findings",
    "Without hypotheses the model can’t suggest an analysis method",
    "To save time on the analysis brief"
   ],
   1,
   "AI is good at suggesting alternative hypotheses — ask it."
  ],
  [
   "What does the analysis brief do?",
   [
    "It replaces the final report for management",
    "It lists every chart and table that must go into the final report, in the order shown",
    "Acts as a contract: decision, question, hypotheses, data, criteria and deadline",
    "It stores the raw data and intermediate calculations"
   ],
   2,
   "If the question changes, update the brief rather than quietly doing a different analysis."
  ]
 ]
}, "en");
