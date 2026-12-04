/* English lesson script and theory: ai-agents-2-3 (translation of data/scripts/ai-agents/2-3.js; q — check questions). */
Content.script("ai-agents-2-3", {
 "lead": "People rarely hand in work from the first draft: they reread, find mistakes, revise. The reflection pattern does the same with a model: one call creates the result, another evaluates it against criteria, a third fixes it. It is one of the simplest ways to noticeably improve quality. This lesson covers how to set up reflection so that it finds real problems rather than nodding along.",
 "hook": "An agent writes product descriptions for a catalog. The first versions are decent, but every fifth one has an error: a feature that isn’t in the data, a text that’s too long or a missing warning. An editor proofreads everything by hand. If the agent checked its own draft against the same criteria the editor uses, most edits would disappear before a person ever saw the text.",
 "learn": [
  "Build a draft–critique–revision loop with clear criteria",
  "Strengthen reflection with external signals: code checks, data, tests",
  "Limit the number of iterations and recognize when reflection doesn’t pay off"
 ],
 "s": [
  [
   "Draft, critique, revision",
   "Reflection consists of three roles. The generator creates a draft. The critic evaluates it against a list of criteria and writes concrete remarks. The generator receives the draft and the remarks and produces a revised version. These can be calls to the same model with different prompts. The loop can repeat until the critic stops finding problems or the iteration limit runs out."
  ],
  [
   "Criteria decide everything",
   "A critic is exactly as useful as its criteria are concrete. “Rate the quality” gives generalities. “Check: are all features present in the data; is it no longer than 80 words; is there an age warning for toys; are there no unjustified superlatives” gives remarks that can be fixed. It helps to take the criteria from the person who currently does this check by hand."
  ],
  [
   "The critic must be able to say “all good”",
   "Ask a critic what to improve and it will almost always find something, even in good text, and start spoiling it with small edits. Give the critic an explicit answer option — “no remarks” — and ask it to flag only violations of the criteria, not matters of taste. Then the loop stops when the work is genuinely ready."
  ],
  [
   "External signals are stronger",
   "A model checking itself may miss its own mistake. Reflection becomes much stronger when the critic relies on external signals. For code — the results of running tests and the error messages. For a product description — a comparison with the data done by a program. For an SQL query — the result of running it on a test database. A model can’t ignore facts from tools as easily as its own impression."
  ],
  [
   "A separate critic",
   "The critic is best made a separate call with its own prompt and, if you like, a different model. A generator and critic with the same mindset tend to agree. A critic told “you are a strict editor; your job is to find rule violations” behaves differently. But don’t turn the critic into a nitpicker: its job is the rules, not rewriting the text to its own taste."
  ],
  [
   "An iteration limit",
   "Each iteration means extra model calls, time and money. The main benefit usually comes in the first or second iteration; after that improvements get smaller. Set a limit, say two iterations, and a rule: if the critic still finds violations after the limit, the task goes to a person with the list of remarks. An endless revision loop is a sign the task needs a different approach."
  ],
  [
   "Where reflection pays off",
   "Reflection is useful where checking is easier than creating and errors are costly: texts for publication, code, database queries, documents for customers. It adds little in simple tasks the model already does almost without errors, and where there are no clear criteria. Before adopting it, compare results with and without reflection on a set of tasks: the improvement should be noticeable."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The reflection loop",
   "steps": [
    "Generator: a draft",
    "External checks: data, tests",
    "Critic: violations by criteria, or “no remarks”",
    "Generator: a revised version",
    "Iteration limit → a person"
   ]
  },
  {
   "kind": "code",
   "title": "A critic prompt",
   "text": "You are a strict catalog editor. Check the description\nin the <draft> tag against these rules:\n1. Every feature appears in <data>.\n2. No longer than 80 words.\n3. Toys have an age warning.\n4. No superlatives without facts.\nFor each violation: rule number, quote,\nwhat to fix. Don’t suggest edits based on taste.\nIf there are no violations, answer: no remarks."
  },
  {
   "kind": "table",
   "title": "When reflection pays off",
   "head": [
    "Task",
    "Reflection",
    "Why"
   ],
   "rows": [
    [
     "Code and SQL",
     "Yes",
     "Tests give a precise signal"
    ],
    [
     "Texts for publication",
     "Yes",
     "Clear rules, costly errors"
    ],
    [
     "Simple field extraction",
     "Rarely",
     "Few errors, checkable by code"
    ],
    [
     "Creative text without criteria",
     "No",
     "The critic has nothing to rely on"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: product descriptions for a catalog",
  "before": "The agent writes a description in one call. Every fifth text has an invented feature, exceeds the length or lacks a mandatory warning. An editor proofreads everything.",
  "after": "A program checks the features against the data, a critic checks the text against the editor’s four rules, and the generator fixes it. No more than two iterations; the rest goes to a person.",
  "result": "Most typical errors are fixed before the editor sees the text, and they receive only texts with a list of remaining remarks, spending their time on genuinely difficult cases."
 },
 "err": [
  "Giving the critic a vague “rate the quality” instead of concrete criteria",
  "Not giving the critic a “no remarks” option — and spoiling good texts",
  "Relying only on the model’s self-check when tests and data are available",
  "Running an endless revision loop with no limit and no hand-off to a person"
 ],
 "why": "Checking a result against clear criteria is easier than creating it without errors in the first place, so a separate checking step catches what the generator missed. External signals — tests, comparisons with data — add information the model didn’t have when writing the draft. And an iteration limit keeps improvement from turning into endless, expensive revision.",
 "q": [
  [
   "What makes a critic in a reflection loop genuinely useful?",
   [
    "Concrete, checkable criteria",
    "A detailed critic role: “you are a strict, experienced editor”",
    "A request to “find and fix everything that could be better”",
    "Using the same prompt as the generator"
   ],
   0,
   "“Rate the quality” gives generalities; concrete rules give fixable remarks."
  ],
  [
   "Why give the critic a “no remarks” option?",
   [
    "To save tokens and time when the text is already short and nearly finished",
    "Otherwise it finds something to change even in good text and spoils it",
    "Otherwise the critic can’t produce an answer in the required format and the loop stops",
    "So the critic sends the text back less often"
   ],
   1,
   "The loop should stop when the work is genuinely ready."
  ],
  [
   "Which signal makes reflection on code most reliable?",
   [
    "How confidently and in how much detail the model describes its own code",
    "A second model’s review of the code’s style and readability",
    "The results of running tests and the error messages",
    "Asking the model to “carefully check your code”"
   ],
   2,
   "Facts from tools are harder to ignore than the model’s own impression."
  ],
  [
   "What should happen if violations remain after the iteration limit?",
   [
    "Keep iterating until they disappear",
    "Publish anyway, since the limit has been reached",
    "Delete the draft and restart the loop from scratch",
    "Send the task to a person with the list of remarks"
   ],
   3,
   "An endless loop signals the task needs a different approach."
  ]
 ]
}, "en");
