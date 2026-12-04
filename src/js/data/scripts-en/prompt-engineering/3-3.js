/* English lesson script and theory: prompt-engineering-3-3 (translation of data/scripts/prompt-engineering/3-3.js; q — check questions). */
Content.script("prompt-engineering-3-3", {
 "lead": "You already know the individual techniques: structure, tags, format, examples, reasoning, protection against invention. Work tasks need them all at once. In this lesson we build a complex prompt from scratch in a proven order of parts — from role and context to output format — and see how each block solves its own problem.",
 "hook": "You need a model to process incoming requests for corporate training: understand the client’s need, pick a program from the catalog and write a reply for the account manager. The first three-line version works on simple requests and falls apart on every other complex one. Adding a sentence for every error is a road to chaos.",
 "learn": [
  "Build a complex prompt in a sequence of blocks, understanding each one’s purpose",
  "Combine rules, examples, data, reasoning and format in a single prompt",
  "Debug a large prompt block by block instead of rewriting it entirely"
 ],
 "s": [
  [
   "The order of blocks",
   "A complex prompt has a convenient order that helps you forget nothing. Role and overall task context. Tone and style. A detailed task description and rules. Examples. Input data. The specific question for this request. An instruction to think before answering. Output format. Not every prompt needs every block, but going through this list makes gaps visible immediately rather than after a dozen failed answers."
  ],
  [
   "Role and context",
   "Start with who the model is acting as and in what situation it works. For example: “You help account managers at a company that runs corporate training. Your task is to analyze client requests and prepare a proposal for the manager.” This sets the frame for all the model’s later decisions: what level of detail is appropriate, what it may talk about and what it may not."
  ],
  [
   "Tone and rules",
   "Next: how to write and what to stick to. Tone: businesslike, no marketing exaggeration. Rules: propose only programs from the catalog; if none fits, say so honestly; don’t promise dates or prices not in the request or catalog; if data is missing, draft questions for the client. Rules are best written as short separate sentences, one requirement each."
  ],
  [
   "Examples",
   "For a complex task, two or three example requests with a good analysis are worth a page of explanation. Pick different cases: a simple request, a request with no matching program and a vague one. Wrap each example in tags so the model tells samples apart from real data. And check that the examples themselves follow all your rules, or the model will follow the examples rather than the rules."
  ],
  [
   "Data and the question",
   "Then comes the material for this request: the program catalog and the request text, each in its own tag. After the data, restate the specific task: “Analyze the request in the request tag and prepare a proposal for the manager.” If the data is long, such a reminder after it helps the model not lose track of what exactly is needed now."
  ],
  [
   "Think before answering",
   "For tasks where a client’s need must be matched against a catalog, ask the model to reason first: write down what the client wants, which programs fit and why, and what is missing. The reasoning is best separated with a tag so only the result is shown to the manager later. The model makes hasty choices less often, and you see its line of thought when debugging."
  ],
  [
   "Output format",
   "At the end, describe what the answer should look like. For example: in an analysis tag — the reasoning; in a proposal tag — the recommended program, why it fits, questions for the client, a draft email. A clear format isn’t just cosmetic: if a program processes the answer next, it looks for specific tags or fields, and any deviation breaks the process."
  ],
  [
   "Debugging block by block",
   "Run the finished prompt on a set of different requests and assign each error to a block. The model proposed a program not in the catalog — strengthen the rule and check the examples. The email is too salesy — fix the tone. It misread the need — improve the reasoning step. Change one block at a time and recheck on the whole set so a fix doesn’t break what already worked."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Blocks of a complex prompt and their purpose",
   "head": [
    "Block",
    "What it solves"
   ],
   "rows": [
    [
     "Role and context",
     "The frame for all the model’s decisions"
    ],
    [
     "Tone and rules",
     "How to write and what to stick to"
    ],
    [
     "Examples",
     "Show non-obvious rules in action"
    ],
    [
     "Data and question",
     "The material and task of this request"
    ],
    [
     "Reasoning and format",
     "Quality of choice and easy parsing"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "The skeleton of a complex prompt",
   "text": "You help account managers at a corporate training company.\nTone: businesslike, no exaggeration.\nRules: propose only programs from <catalog>;\nif none fits, say so plainly; don’t invent prices or dates.\n<examples>…three analyzed requests…</examples>\n<catalog>…</catalog>\n<request>…</request>\nAnalyze the request and prepare a proposal for the manager.\nFirst reason in an <analysis> tag, then\ngive the result in a <proposal> tag: program, why,\nquestions for the client, draft email."
  },
  {
   "kind": "flow",
   "title": "Debugging a large prompt",
   "steps": [
    "Run a set of varied inputs",
    "Assign each error to a block",
    "Fix one block",
    "Recheck on the whole set"
   ]
  }
 ],
 "cs": {
  "title": "Example: processing corporate training requests",
  "before": "A three-line prompt: “Analyze the request and suggest a program.” On complex requests the model invents non-existent courses and promises dates that aren’t in the catalog.",
  "after": "The prompt is built in blocks: role, rules, three examples, catalog and request in tags, reasoning before choosing, and a format with a separate draft email.",
  "result": "Proposals rely only on the catalog, incomplete requests get a list of questions for the client, and every new error can be traced to a specific block."
 },
 "err": [
  "Adding a sentence for every error until the prompt becomes a set of contradictions",
  "Giving examples that break your own rules",
  "Putting long data at the end without restating the task after it",
  "Changing several blocks at once without rechecking on the whole set"
 ],
 "why": "Each block of a complex prompt removes its own source of errors: role and rules — wrong decisions; examples — non-obvious style; tags — confusion between data and instructions; reasoning — hasty choices; format — processing failures. The order of blocks makes the prompt readable both for the model and for the person who will maintain it.",
 "q": [
  [
   "The model recommended a program that isn’t in the catalog. Which block do you fix first?",
   [
    "The tone and style of the answer",
    "The output format and field order",
    "The rules (and check the examples against them)",
    "The role description"
   ],
   2,
   "Assign the error to the block responsible: “propose only programs from the catalog” is a rule, and examples must obey it."
  ],
  [
   "Why restate the task after a long block of data?",
   [
    "To make the prompt longer so the model gives the request more attention",
    "Models can’t read the start of a prompt when over a thousand words of data follow it",
    "The model generates the answer faster",
    "So the model doesn’t lose track of what exactly is needed in this request"
   ],
   3,
   "A short reminder after long data keeps the current task in focus."
  ],
  [
   "What happens if your examples break your own rules?",
   [
    "The model follows the examples rather than the rules",
    "The model ignores the examples and relies only on the rules",
    "The model will blend rules and examples equally",
    "Nothing — rules always win"
   ],
   0,
   "Examples are a stronger signal than descriptions, so they must comply with every rule."
  ],
  [
   "What is the right way to debug a large prompt?",
   [
    "Rewrite it from scratch after each error",
    "Change one block at a time and recheck on the whole set of inputs",
    "Change all blocks at once to save time on runs and reach the result more quickly overall",
    "Test only on the input that failed"
   ],
   1,
   "One change at a time on the full set shows whether a fix broke something that worked."
  ]
 ]
}, "en");
