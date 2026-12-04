/* English lesson script and theory: prompt-engineering-5-1 (translation of data/scripts/prompt-engineering/5-1.js; q — check questions). */
Content.script("prompt-engineering-5-1", {
 "lead": "You can try to solve a big task with one enormous prompt, or you can break it into several steps where the result of one step becomes the input of the next. That is a prompt chain. It gives you control: each step is simpler and easier to check, and an error shows up where it occurred rather than at the very end.",
 "hook": "You ask a model, in one go, to read twenty customer reviews, pick out the problems, group them, rate their importance and write an improvement plan. You get a smooth document, but half the problems have vanished, groups overlap, and you can’t tell where a plan item came from. You want to redo everything, although the error was at one stage.",
 "learn": [
  "Break a complex task into steps with a clear input and output for each",
  "Pass results between steps so the next prompt receives everything it needs",
  "Set checkpoints and fix the chain at the step where the error arose"
 ],
 "s": [
  [
   "When one prompt isn’t enough",
   "Signs that a task should be split: the prompt contains several different kinds of work, such as find, group and write; the answer is uneven; when there is an error, it is unclear where it arose. Subtasks can be numbered inside one prompt too, but then they share the model’s attention and a single check. A chain goes further: each subtask gets its own prompt and its own check."
  ],
  [
   "A step is one operation",
   "A good chain step performs one transformation: extract, classify, compare, summarize, write, edit. For review analysis it might go like this: step one — list the problems in each review as quotes; step two — group them by topic; step three — rate the importance of each group; step four — write the plan. Each step is simpler than the whole and is checked separately."
  ],
  [
   "Input and output of each step",
   "For each step, decide in advance what it receives and what it hands on. One step’s output should be a convenient input for the next. So intermediate results are best requested in a clear format: a list, a table with fixed columns, numbered items. Free text at an intermediate step makes the next prompt’s job — and your check — harder."
  ],
  [
   "Passing results between steps",
   "The next prompt doesn’t remember what happened in another chat, and in a long conversation important things easily get lost among the extras. Pass the result explicitly: paste the previous step’s output as a separate labeled block and restate the whole task. For example: “Below is a list of problems from reviews. Group them by topic without adding new problems.” Every prompt in the chain should make sense on its own."
  ],
  [
   "Checkpoints",
   "The main value of a chain is the ability to stop and check. After the steps where an error is most expensive, look at the result yourself: were all problems extracted, are any invented, is the grouping right? If something is wrong, fix or rerun just that step. Later steps then build on a verified foundation instead of accumulated errors."
  ],
  [
   "A review-and-edit step",
   "A separate “critique” step often gives more than trying to write perfectly the first time. First the model writes a draft. Then, in a new prompt, it receives the draft and the criteria and looks for mismatches: “find plan items that don’t rest on any problem from the list.” Then a third prompt fixes what was found. A fresh look at finished text catches what is missed while writing."
  ],
  [
   "Branching on the result",
   "A chain doesn’t have to be linear. A step’s result can determine what happens next: if a request is classified as a complaint, the complaint-reply prompt runs; if as a question, the reference prompt runs. Each prompt stays narrow and well tuned to its case instead of one universal prompt that does everything averagely."
  ],
  [
   "Don’t over-split",
   "A chain has a cost: more steps, more time and more places where information can be lost in transfer. If a task is solved well by one prompt, a chain isn’t needed. Split where you see a concrete problem: omissions, stages mixed together, errors that can’t be located. Three to five steps are usually enough."
  ]
 ],
 "sx": [
  [
   "Parallel steps",
   "Some steps don’t depend on each other and can run in parallel. For example, analyze each of five documents with a separate prompt from the same template, then compare the five finished summaries with one final prompt. This helps when there is a lot of material: each prompt works with a small amount and misses less. In API automation such steps are launched simultaneously."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A chain for analyzing reviews",
   "steps": [
    "Extract: problems from each review as quotes",
    "Group: topics, with no new problems",
    "Rate: the importance of each topic with reasons",
    "Write: an improvement plan by topic",
    "Check: every plan item rests on a topic"
   ]
  },
  {
   "kind": "code",
   "title": "A second-step prompt that receives the result",
   "text": "Task: group the customers’ problems by topic.\nThis is the second step of a review analysis. In the first step\nthe problems were already extracted — they are below.\n\nRules:\n— don’t add problems that aren’t on the list;\n— each problem goes into exactly one topic;\n— format: topic, then problem numbers separated by commas.\n\nList of problems:\n{result of step 1}"
  },
  {
   "kind": "table",
   "title": "One prompt or a chain",
   "head": [
    "Sign",
    "One prompt",
    "A chain"
   ],
   "rows": [
    [
     "Kinds of work in the task",
     "One or two",
     "Three or more"
    ],
    [
     "Amount of material",
     "Fits and is read whole",
     "Many documents or a long text"
    ],
    [
     "Cost of error",
     "Easy to spot in the result",
     "Needs checking along the way"
    ],
    [
     "Repeatability",
     "A one-off task",
     "A regular process"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a monthly review of customer requests",
  "before": "One big prompt on the whole export of requests produced a review where some topics got lost and conclusions couldn’t be linked to specific requests.",
  "after": "It was split into four steps: extracting problems with request numbers, grouping into a table, rating importance, writing the review with references to topics. A manual check after grouping.",
  "result": "Every conclusion in the review can be traced back to specific requests. Grouping errors are fixed at step two without rewriting the whole review."
 },
 "err": [
  "Free text at intermediate steps — hard for the next prompt to work with",
  "Hoping a new prompt remembers the previous step instead of passing the result explicitly",
  "Not checking intermediate results — an error from step one reaches the end",
  "Splitting a simple task into many steps where one prompt would do"
 ],
 "why": "Each chain step is a narrow task on which the model concentrates fully, without competing requirements. Clear intermediate results turn implicit work into visible work: it can be checked, fixed and reused. An error stays local and doesn’t multiply across the whole result.",
 "q": [
  [
   "What is the best sign that a task should become a chain?",
   [
    "The prompt is longer than three lines and won’t fit on screen",
    "You want a longer, more detailed answer than the model gives in one go",
    "It mixes several kinds of work and errors can’t be located",
    "The task needs an answer longer than a page"
   ],
   2,
   "Split where you see a concrete problem: omissions, mixed stages, untraceable errors."
  ],
  [
   "In what format should intermediate results be requested?",
   [
    "Free text, whatever reads best",
    "Whatever the model prefers: it will choose the format that best carries meaning to the next step",
    "A single short sentence with the step’s main conclusion, keeping the next prompt compact",
    "A clear format: a list, a fixed-column table, numbered items"
   ],
   3,
   "A structured output is a convenient input for the next step and easy to check."
  ],
  [
   "Why paste the previous step’s result explicitly into the next prompt?",
   [
    "The next prompt doesn’t remember other chats, and each prompt must make sense on its own",
    "Models remember previous chats anyway, but pasting explicitly speeds up generation and saves tokens",
    "The next answer comes out shorter",
    "Without it the API won’t link the steps into a chain"
   ],
   0,
   "Explicit passing keeps every step self-contained."
  ],
  [
   "A chain’s output is wrong. What is the efficient way to debug it?",
   [
    "Rerun the whole chain from the start",
    "Find the first step whose output is wrong and fix only its prompt",
    "Add a final step that checks the result",
    "Change all prompts at once and compare the new output with the old one to see if it improved"
   ],
   1,
   "Fixing one step at a time on saved inputs shows exactly what solved the problem."
  ]
 ]
}, "en");
