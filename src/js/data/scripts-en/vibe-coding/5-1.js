/* English lesson script and theory: vibe-coding-5-1 (translation of data/scripts/vibe-coding/5-1.js; q — check questions). */
Content.script("vibe-coding-5-1", {
 "lead": "There will always be bugs — both in code you write and in code from AI. The difference between an hour and five minutes of debugging is method. In this lesson we look at how to gather evidence, how to describe a bug to the assistant so it finds the cause rather than papering over the symptom, and how not to get stuck in an endless “fix it — it broke again” loop.",
 "hook": "The Save button stopped working. You write to the assistant “it doesn’t work, fix it,” it changes three files, and things get worse. You write again “still doesn’t work,” it rewrites something else, and half an hour later half the app is broken while the original cause still hasn’t been found. A familiar loop — and what gets you out isn’t a new prompt but an order of actions.",
 "learn": [
  "Reproduce a bug and gather evidence: error text, browser console, network requests, server logs",
  "Describe a bug to the AI assistant with a template so it finds the cause first and then proposes a fix",
  "Break out of a loop of failed fixes: roll back, form hypotheses, make one fix at a time"
 ],
 "s": [
  [
   "Reproduce first",
   "A bug you can’t trigger again can’t be reliably fixed — you can’t even check that the fix worked. Write down the exact steps: what you opened, what you entered, what you clicked. Check whether it always happens, only for one user, only in one browser or only with certain data. These observations alone often narrow the search to one place in the code."
  ],
  [
   "Read the error text",
   "An error message is a hint, not noise. It contains the error type, the text and the stack trace: the chain of functions with file names and line numbers where it all happened. Look in the stack for the first line from your code, not from libraries. An error like “cannot read properties of undefined” almost always means the data the code expected wasn’t there — and the question is why."
  ],
  [
   "Where to look for evidence",
   "In the browser, open the developer tools. The console tab shows JavaScript errors. The network tab shows every API request: the address, the status code and exactly what the server returned. If a request went out with a 500 error, the problem is on the server — look at its logs in the terminal or the hosting dashboard. If the response is 200 but the screen is empty, the problem is in the frontend: the data arrived but rendered wrong."
  ],
  [
   "How to describe a bug to the assistant",
   "A good bug report answers four questions: what I did, what I expected, what I got, what the error text is. Add what changed before it broke and name the files that are most likely involved. In Cursor and Claude Code the assistant can read the files and run commands itself, but it still needs your steps and observations — it can’t see your screen."
  ],
  [
   "The cause before the fix",
   "Ask the assistant to explain first, not fix: “Give two or three hypotheses for why this happens and how to check each. Don’t change the code yet.” Once the cause is confirmed, the fix is usually small. If AI immediately rewrites several files, that’s a sign it’s treating the symptom. A good question after the fix: why didn’t this show up earlier, and where else in the code could the same error be?"
  ],
  [
   "Logs as a flashlight",
   "When the cause isn’t obvious, add temporary console output at key points: what data came into a function, what a request returned, which branch of a condition ran. You can ask AI to place such logs along the data’s path from the button to the database. Run the scenario and see where values first became wrong — the bug is between the last correct point and the first incorrect one. Then remove the logs."
  ],
  [
   "Breaking the loop of fixes",
   "If two fix attempts didn’t help, stop. Roll back the changes to the last working state — that’s what git with frequent commits is for. Start a new chat with a clean context and a full description of the bug: a long conversation full of failed attempts confuses the model. Make one fix at a time and check the result. If the code has become too tangled, ask it to simplify the section rather than add yet another condition."
  ]
 ],
 "sx": [
  [
   "A minimal reproduction",
   "If a bug hides in a large app, try to reproduce it in a minimal example: one page, one component, hard-coded data. Often you find the cause yourself along the way. And if not, such an example is easy to show the assistant in full — without hundreds of lines of unrelated code that pull its attention aside."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The order of debugging",
   "steps": [
    "Reproduce the bug with exact steps",
    "Gather evidence: error, console, network, server logs",
    "Ask AI for hypotheses and how to check them",
    "Confirm the cause and make one small fix",
    "Check the scenario and neighboring features, commit"
   ]
  },
  {
   "kind": "code",
   "title": "A bug report template for AI",
   "text": "Bug: after clicking “Save,” the task doesn’t appear in the list.\nSteps: signed in → opened /tasks → entered a title → “Save.”\nExpected: the task in the list without a reload.\nGot: the list doesn’t change; after F5 the task is there.\nNetwork: POST /api/tasks → 201, the response with the task arrives.\nConsole: no errors.\nRecently changed: moved the list into the TaskList component.\nTask: give 2–3 hypotheses and how to check each.\nDon’t change the code yet."
  },
  {
   "kind": "split",
   "title": "How to ask for help with a bug",
   "bad": "Saving doesn’t work, fix it.",
   "good": "Described the steps, expectation and result, attached the error text and the API response.\nAsked for hypotheses without code changes.\nChecked a hypothesis with a log, then asked for one targeted fix.",
   "note": "Evidence and hypotheses turn guessing into verification."
  }
 ],
 "cs": {
  "title": "Example: a task saves but doesn’t appear",
  "before": "Three attempts at “fix saving” led to a rewritten API and broken authentication, even though the server had worked correctly all along.",
  "after": "They rolled back to a working commit and saw in the network tab that the server returns the created task. They asked AI for frontend hypotheses; a log showed the list didn’t update its state after the response.",
  "result": "The fix took a few lines in one component. The server wasn’t touched, and a check of neighboring lists with the same logic was added to the bug report."
 },
 "err": [
  "Writing “it doesn’t work, fix it” without steps, expectations and error text",
  "Letting AI change code right away without finding the cause of the bug",
  "Continuing to fix on top of failed attempts instead of rolling back to a working state",
  "Not looking at the network tab and server logs and guessing whether the problem is frontend or backend"
 ],
 "why": "The model proposes a fix based only on what it sees in context. Without evidence it picks the most likely change, which often misses. Steps, errors and API responses narrow the range of causes, hypotheses turn a fix into a check, and rollback plus a clean context keep errors from piling up.",
 "q": [
  [
   "What’s the first step in debugging?",
   [
    "Ask AI to rewrite the code entirely",
    "Reinstall all the project’s dependencies",
    "Add logging to every function",
    "Reproduce the bug with exact steps"
   ],
   3,
   "A bug you can’t trigger again can’t be reliably fixed."
  ],
  [
   "An API request returns 200, but the screen is empty. Where is the problem likely?",
   [
    "In the frontend: the data arrived but rendered wrong",
    "On the server, in the request handler returning an empty array",
    "In the database: the query returned an empty set without an error",
    "In the server’s CORS settings"
   ],
   0,
   "A 500 would point to the server; a 200 with an empty screen points to the frontend."
  ],
  [
   "What should you ask the assistant before it changes code?",
   [
    "To fix the most likely cause right away",
    "For two or three hypotheses and how to check each",
    "To rewrite all files related to the bug right away",
    "To fully refactor the module with the bug"
   ],
   1,
   "Once the cause is confirmed, the fix is usually small."
  ],
  [
   "Two fix attempts failed. What now?",
   [
    "Keep fixing on top, adding more details about the error and the logs to each new attempt",
    "Switch to another model and try there",
    "Roll back to a working state and start a new chat with the full bug description",
    "Wrap the failing spot in try/catch"
   ],
   2,
   "A long conversation full of failed attempts confuses the model."
  ]
 ]
}, "en");
