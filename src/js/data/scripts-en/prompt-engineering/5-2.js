/* English lesson script and theory: prompt-engineering-5-2 (translation of data/scripts/prompt-engineering/5-2.js; q — check questions). */
Content.script("prompt-engineering-5-2", {
 "lead": "A prompt seems good until it has been tested on a dozen different inputs. In this lesson you will learn first to agree on what a good answer is, then to build a test set and a rubric, and only then to compare prompt versions fairly: one change at a time, blind and with a decision rule set in advance.",
 "hook": "A colleague says their version of the prompt is better. You try both on one email — and indeed, their answer is nicer. A week later it turns out their version mixes up facts on complaints. One example wasn’t enough, and there were no criteria at all.",
 "learn": [
  "Describe answer-quality criteria as a rubric with levels and mandatory requirements",
  "Build a test set of inputs, including hard and borderline cases",
  "Compare prompt versions one change at a time with a decision rule set in advance"
 ],
 "s": [
  [
   "First decide what good means",
   "Evaluation begins before the first run. Write down what the prompt exists for and what answer you would accept without edits. Usually that is three to five criteria: factual accuracy, completeness, respecting constraints, format, tone. The prompt criteria discussed in the first module become a checking checklist here. If a criterion can’t be checked by looking at the answer, it needs rephrasing."
  ],
  [
   "A rubric with levels",
   "A score of “seven out of ten” says nothing if it isn’t clear how seven differs from eight. For each criterion, describe two or three levels in words. For example, completeness: “0 — a key customer question was missed; 1 — all questions were touched on, but one wasn’t answered substantively; 2 — every question has a concrete answer.” Different people, and you yourself a month later, will apply such a scale the same way."
  ],
  [
   "A test set of inputs",
   "One example proves nothing. Collect ten to twenty real inputs: typical cases that occur most often, borderline ones where it is easy to go wrong, and awkward ones — with incomplete data, an ambiguous request, a rude tone. Save the set separately and don’t change it between prompt versions. Then every change is tested on the same material."
  ],
  [
   "The model as a reviewer",
   "Part of the checking can be given to a model: give it the rubric, the source data and the answer and ask it to rate each criterion with a justification. This speeds up work on large sets, but such a reviewer also makes mistakes and tends to be lenient with smooth text. So spot-check its ratings against your own, and check critical criteria such as factual accuracy yourself."
  ],
  [
   "One change at a time",
   "If in version two you changed the role, added an example and rewrote the format all at once, then whatever the result, it is unclear what worked. Change one thing: added an example — compare; reordered the blocks — compare. If there are many changes, run a series of tests, each time keeping the winner as the new baseline."
  ],
  [
   "Hold everything else fixed",
   "A fair comparison needs identical conditions. The same model, the same settings such as temperature, the same test set, the same input data. If version A ran in one service and B in another, you are comparing services, not prompts. Record the test conditions next to the results so the test can be repeated."
  ],
  [
   "Blind comparison",
   "If you know which answer came from your new version, you will unconsciously rate it more kindly. Shuffle the answers, remove the A and B labels, then rate against the rubric. Pairwise comparison is even easier: two answers to one input side by side and one question — which is better on a given criterion and why. Choosing between two is easier and more reliable than giving an absolute score."
  ],
  [
   "A decision rule",
   "Agree in advance when a new version replaces the old one. For example: “B wins if it wins on the main criterion on most inputs and loses on none of the mandatory criteria.” A draw is also a result: then keep the shorter, clearer prompt. It is easier to maintain and has fewer places that can break."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The prompt evaluation procedure",
   "steps": [
    "Write criteria: mandatory and desirable",
    "Describe levels for each criterion",
    "Build a fixed test set of inputs",
    "Run and rate against the rubric",
    "Analyze failures by error type"
   ]
  },
  {
   "kind": "flow",
   "title": "How to run an A/B test of prompts",
   "steps": [
    "State a hypothesis and a criterion",
    "Change one thing in version B",
    "Run both versions on the same set",
    "Compare blind or pairwise",
    "Decide by the rule and log it"
   ]
  },
  {
   "kind": "table",
   "title": "The error type suggests what to fix",
   "head": [
    "Error in the answer",
    "What to change in the prompt"
   ],
   "rows": [
    [
     "Misunderstood the task",
     "The task wording and goal"
    ],
    [
     "Invented a fact",
     "The requirement to rely only on the data"
    ],
    [
     "Broke the format",
     "The format description and a sample answer"
    ],
    [
     "Wrong tone",
     "The reader description and a sample phrase"
    ],
    [
     "Skipped part of the data",
     "The input structure and a list of what to cover"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: evaluating a prompt for replies to reviews",
  "before": "A prompt for replying to product reviews was judged by eye on two or three recent reviews. Edits were made on impressions, and after each edit colleagues raised new complaints.",
  "after": "Fifteen reviews of different types were collected, a four-criterion rubric with levels was written, and prohibitions were marked separately. Each version was run on the whole set and the type of each error recorded.",
  "result": "It became clear the main problem was promises not covered by the store’s policy. One rule fixed it, and arguments about style stopped because there was now a shared scale."
 },
 "err": [
  "Judging a prompt by one good example and assuming it works",
  "Giving an overall score with no level descriptions — different people’s ratings aren’t comparable",
  "Changing several things in a new version at once — it is unclear what had the effect",
  "Comparing versions on different inputs, in different services or with different settings"
 ],
 "why": "A prompt changes in small steps, and each step can improve one thing and spoil another. A fixed set of inputs and a rubric with levels make results measurable and comparable between versions, and analyzing errors by type links a specific failure to a specific part of the prompt.",
 "q": [
  [
   "Why describe levels for each rubric criterion?",
   [
    "To make the rubric look thorough and detailed",
    "Without levels the model can’t give a score",
    "So scores are precise to a tenth",
    "So different people apply the scale the same way"
   ],
   3,
   "“Seven out of ten” means nothing unless it is clear how seven differs from eight."
  ],
  [
   "Version B changed the role, added an example and rewrote the format. What is the problem?",
   [
    "Whatever the result, you can’t tell which change had the effect",
    "Nothing — the more changes at once, the faster the best prompt is found",
    "The prompt becomes too long for the test",
    "Models can’t handle three changes at once and will undo some of them"
   ],
   0,
   "Change one thing at a time, keeping each winner as the new baseline."
  ],
  [
   "Why compare answers blind?",
   [
    "Scoring goes faster",
    "Knowing which version produced an answer biases your rating",
    "When blind, you can do without a scoring rubric",
    "It removes the need for a rubric, since blind ratings are objective anyway"
   ],
   1,
   "Shuffle the answers and remove the A/B labels before rating."
  ],
  [
   "Versions A and B score about the same. What should you do?",
   [
    "Keep running the test over and over until one wins",
    "Merge both prompts into one",
    "Keep the shorter, clearer prompt",
    "Keep whichever scored slightly higher"
   ],
   2,
   "A draw means the change barely matters; the simpler prompt is easier to maintain."
  ]
 ]
}, "en");
