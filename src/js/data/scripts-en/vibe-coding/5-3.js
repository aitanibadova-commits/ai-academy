/* English lesson script and theory: vibe-coding-5-3 (translation of data/scripts/vibe-coding/5-3.js; q — check questions). */
Content.script("vibe-coding-5-3", {
 "lead": "The faster AI changes code, the more often something breaks unnoticed. Automated tests are code that checks your code: in seconds and after every edit. In this lesson we look at the kinds of tests, how to have AI write them, how to make sure the tests actually check something, and how to safely ask the assistant for big changes with them in place.",
 "hook": "You asked the assistant to add discounts to the cart. Discounts work. A day later a user writes that the page crashes with an empty cart, though everything was fine before. Checking every scenario by hand after each edit is impossible — and you start being afraid to change anything. Tests remove this fear: they re-check the old behavior for you.",
 "learn": [
  "Tell unit, integration and end-to-end tests apart and choose what to test first",
  "Give AI a testing task from requirements and check that a test is capable of failing",
  "Run tests after every AI edit and not let the assistant fit tests to a bug"
 ],
 "s": [
  [
   "Why tests in vibe coding",
   "A test is a small program: it calls your code with given data and compares the result with the expected one. The value of tests is that they remember correct behavior. When AI edits one place and accidentally breaks another, a failing test tells you right away, not a week later from a user. It’s a safety net that lets you change code more boldly."
  ],
  [
   "Three levels of tests",
   "Unit tests check one function on its own: a sum calculation, an email check, date formatting. They’re fast and show exactly where the error is. Integration tests check a combination of parts, such as an API endpoint together with the database. End-to-end tests drive a real browser and go through a scenario like a user: sign in, create a task, sign out. They’re closest to reality but slower and more temperamental."
  ],
  [
   "Where to start",
   "You don’t need to cover everything with tests. Start where an error costs the most: money and quantity calculations, access rules, saving data, parsing an AI API response. Add one end-to-end test for the app’s main scenario. And a rule for the future: lock every bug you find into a test that reproduces it first, and only then fix it. That way it won’t come back."
  ],
  [
   "Tests from requirements",
   "Ask AI to write tests from behavior, not from code: “Write tests for calcTotal per the requirements: the sum is price times quantity; an empty cart is zero; a negative quantity is an error; a discount doesn’t make the total less than zero.” If you give the assistant only the code, it will write tests that confirm what the code does now — errors included. You formulate the requirements; AI translates them into code."
  ],
  [
   "A test must be able to fail",
   "A test that always passes checks nothing. Verify it with a simple trick: deliberately break the code — for example, change a plus to a minus — and run the tests. If they didn’t fail, they don’t protect anything. Also check that the test actually contains assertions about the expected result, not just a call to the function. An empty test that compares nothing is always green."
  ],
  [
   "Don’t fit the test to the bug",
   "When a test fails after an edit, the assistant is tempted to “fix” the test: change the expected value to whatever the code produces, or skip the check. Sometimes a test really is outdated, but you decide that. Add a rule to the task: “Don’t change existing tests without my consent; if a test fails, explain why.” In the diff, look especially carefully at changes in test files."
  ],
  [
   "Tests in every cycle",
   "Build running tests into your normal work rhythm. Ask the assistant in Cursor or Claude Code to run the tests after every change and show the result; these tools can execute terminal commands. Before a commit, all tests are green. And on publishing, continuous integration systems such as GitHub Actions can run tests automatically and block a release if something failed."
  ]
 ],
 "sx": [
  [
   "An access-rights test",
   "The test from the authorization lesson is worth automating: create two users and a record by the first, then try to read, change and delete it as the second, expecting a 403 or 404 refusal. Such an integration test protects against the most dangerous regression — an accidentally removed permission check that the assistant might have considered unnecessary during some edit."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Which tests for what",
   "head": [
    "Kind",
    "What it checks",
    "Example"
   ],
   "rows": [
    [
     "Unit",
     "One function on its own",
     "calcTotal for an empty cart"
    ],
    [
     "Integration",
     "API and database together",
     "POST /api/tasks saves a task"
    ],
    [
     "End-to-end",
     "A scenario in the browser",
     "Sign in → create a task → it’s in the list"
    ],
    [
     "Regression",
     "That an old bug didn’t return",
     "Repeating the steps from a bug report"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "Unit tests in Vitest from requirements",
   "text": "import { describe, it, expect } from 'vitest';\nimport { calcTotal } from './cart.js';\n\ndescribe('calcTotal', () => {\n  it('sums price × quantity', () => {\n    expect(calcTotal([{ price: 100, qty: 2 }, { price: 50, qty: 1 }])).toBe(250);\n  });\n  it('empty cart is 0', () => expect(calcTotal([])).toBe(0));\n  it('negative quantity is an error', () => {\n    expect(() => calcTotal([{ price: 100, qty: -1 }])).toThrow();\n  });\n});"
  },
  {
   "kind": "flow",
   "title": "Fixing a bug through a test",
   "steps": [
    "Describe the bug and the expected behavior",
    "Write a test that reproduces the bug and fails",
    "Ask AI to fix the code without touching the test",
    "Run all tests — green",
    "Commit the test together with the fix"
   ]
  }
 ],
 "cs": {
  "title": "Example: a cart with discounts",
  "before": "After discounts were added, an empty cart broke the page, and a promo code could make the total negative. Everything was checked by hand, and nobody clicked through such cases.",
  "after": "They formulated requirements for the calculation and asked AI to write unit tests from them. They confirmed the tests fail on deliberately broken code, then fixed the calculation, forbidding the assistant to change the tests.",
  "result": "Both bugs are covered by tests, and the assistant makes subsequent discount edits with the tests running: regressions show up immediately, not from users."
 },
 "err": [
  "Asking AI to write tests from finished code — they’ll lock in current behavior, errors included",
  "Not checking that a test can fail: a test without assertions is always green",
  "Letting the assistant change expected values in tests to make them pass",
  "Writing tests once and not running them after every edit"
 ],
 "why": "A test turns a requirement into a check that the machine repeats without fatigue or forgetfulness. AI changes code quickly but doesn’t remember every agreement about behavior; tests keep that memory in the project. When tests are written from requirements and can fail, any accidental violation of behavior becomes visible immediately.",
 "q": [
  [
   "Which kind of test checks a single function on its own?",
   [
    "End-to-end",
    "Unit",
    "Integration",
    "Load"
   ],
   1,
   "Unit tests are fast and show exactly where the error is."
  ],
  [
   "Why write tests from requirements rather than from code?",
   [
    "Requirement-based tests are faster to write",
    "Code can’t be tested directly, so tests are only ever written from requirements and mockups",
    "Tests written from code confirm what it does now, errors included",
    "Requirements are shorter and never change, so tests based on them never need rewriting"
   ],
   2,
   "You formulate the requirements; AI translates them into code."
  ],
  [
   "How do you check that a test actually protects anything?",
   [
    "Run it once and make sure it passes",
    "Check that it covers many lines of code",
    "Ask the assistant to evaluate the test",
    "Deliberately break the code and see whether the test fails"
   ],
   3,
   "A test that always passes checks nothing."
  ],
  [
   "A test fails after an AI edit. What must the assistant not do on its own?",
   [
    "Change the test’s expected value to match the code",
    "Explain why the test fails and suggest possible fixes",
    "Run the other tests to see whether anything else broke",
    "Add new tests next to the failing one"
   ],
   0,
   "Whether a test is outdated is your decision."
  ]
 ]
}, "en");
