/* English lesson continuation (+5 min): vibe-coding-5-3 (translation of data/ext/vibe-coding/5-3.js). */
Content.ext("vibe-coding-5-3", {
 "s": [
  [
   "How a test works inside",
   "Almost any test has three parts. Arrange: create the needed data, such as a cart with two items. Act: call the code under test. Assert: compare the result with the expected one. When reading a test from AI, look for all three parts. If the setup takes half a screen, the test is hard to understand and should be simplified. If there’s a single weak assertion, like “the result exists,” the test protects almost nothing."
  ],
  [
   "The test name as a requirement",
   "A good test name reads like a requirement: “an empty cart gives a total of zero,” “another user gets 403 on delete.” When such a test fails, you immediately understand which rule was broken, without even opening the code. Ask the assistant to name tests this way, in whatever language the project uses. The list of test names also becomes living documentation of how the app should behave."
  ],
  [
   "Tests don’t interfere with each other",
   "Each test must work on its own and in any order. If one test creates a task and a second counts on it already existing, they’ll start failing at random. So each test prepares its own data. Integration tests need a separate test database that’s cleaned before a run — not your working development database and certainly not production. State this to the assistant as a requirement."
  ],
  [
   "Mocking external services",
   "Tests shouldn’t call the real AI API, payment service or email: it’s slow, costs money and depends on the network. Instead, a mock is used — a stub that returns a predefined response. It also makes it easy to check hard cases: the model returned broken JSON, the service answered with an error, the response came back empty. Ask the assistant to make a mock for each external service and tests for each such failure."
  ],
  [
   "Flaky tests",
   "Sometimes a test passes and fails without any code changes. The cause is usually timing, the order of asynchronous operations, dependence on other tests or on the network. Such a test is dangerous: people get used to its failures and miss a real error. Don’t disable it silently. Ask the assistant to find what the result depends on and remove that dependency: fix the time, wait for the right state, isolate the data."
  ],
  [
   "Coverage isn’t the goal",
   "Tools can show coverage: which lines of code ran during tests. It’s a useful hint about where there are no tests at all. But high coverage doesn’t mean good tests: you can execute every line and check nothing properly. If you ask the assistant to raise coverage, it may write lots of empty tests. It’s better to ask for tests on specific requirements and risky places, and to treat coverage as a map of gaps."
  ]
 ],
 "walk": {
  "title": "Walkthrough: tests for a summary endpoint",
  "task": "The app has a POST /api/summary endpoint that checks the user and text length, calls a language model and returns a summary in JSON. We need to cover it with tests that don’t call the real model and catch the main breakages.",
  "steps": [
   [
    "Write the requirements",
    "First we formulate the behavior in our own words. Not signed in — 401. Empty or overly long text — 400, and the model isn’t called. Normal text — 200 and a summary field. The model returned an answer in the wrong format — a clear error, not a server crash. The daily limit is exceeded — a refusal with a message. This is the list of future tests."
   ],
   [
    "Ask for a plan without code",
    "We give the requirements to the assistant: “Draw up a plan of integration tests for this endpoint: test name, setup, expected result. Don’t write code yet.” We compare the plan with the requirements and add what’s missing. For example, the assistant may forget to check that on a length refusal the model really wasn’t called."
   ],
   [
    "Mock the model",
    "We ask for the AI API client in tests to be replaced by a mock whose response can be set: a normal summary, broken JSON, a provider error. The mock also records whether it was called. The tests use a separate test database and test users, and the key for the real API isn’t set in the test environment at all."
   ],
   [
    "Make sure the tests catch errors",
    "We run the tests and see everything green. Now we check their strength: we temporarily remove the length check from the endpoint — the long-text test should fail. We remove the sign-in check — the 401 test should fail. We restore the code. If some test didn’t fail, we ask the assistant to strengthen its assertion."
   ],
   [
    "Build it into the work",
    "We add to the project rules: after any change to the endpoint or the system instruction, run these tests. The set of test inputs for answer quality, discussed in the AI API module, remains a separate check: the tests here check the code’s behavior, not how good the summary itself is."
   ]
  ]
 },
 "faq": [
  [
   "Which testing tool should I choose?",
   "For JavaScript and TypeScript projects, Vitest or Jest are often used for unit and integration tests, and Playwright for browser tests. What matters more than the specific tool is that there’s one per project and it runs with one command. Ask the assistant what’s standard for your framework, ask it to set it up, and record the run command in the project rules and the repository description."
  ],
  [
   "Can tests be written in Lovable or Replit?",
   "Capabilities depend on the service and change, so check the documentation for whether commands and tests can be run there. A reliable path is to sync the project with a repository and run tests locally or in a continuous integration system on every change. Then even if edits are made in a visual service, each one goes through the same check."
  ],
  [
   "How many tests are enough?",
   "The guide isn’t a number but confidence. It’s enough if you calmly ask the assistant for an edit and know that a breakage in the main scenario, calculations, access rights or parsing the model’s answer will be noticed immediately. Start with a few tests on these places and one end-to-end scenario, then add a test for every bug found. That way the suite grows where problems actually occur."
  ],
  [
   "Do tests slow down work?",
   "On the first day, a little, since they need to be written and set up. After that they speed things up: you don’t check old scenarios by hand after every edit and don’t waste time hunting for breakages that surfaced a week later. This is especially noticeable with an AI assistant that changes a lot of code at once. If the tests take very long, split them: fast ones after every edit, slow ones before a commit."
  ]
 ]
}, "en");
