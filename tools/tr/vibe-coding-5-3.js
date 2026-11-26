S({
 lead: "The faster AI changes code, the more often something breaks unnoticed. Automated tests are code that checks your code: in seconds and after every edit. In this lesson we look at the kinds of tests, how to have AI write them, how to make sure the tests actually check something, and how to safely ask the assistant for big changes with them in place.",
 hook: "You asked the assistant to add discounts to the cart. Discounts work. A day later a user writes that the page crashes with an empty cart, though everything was fine before. Checking every scenario by hand after each edit is impossible — and you start being afraid to change anything. Tests remove this fear: they re-check the old behavior for you.",
 learn: [
  "Tell unit, integration and end-to-end tests apart and choose what to test first",
  "Give AI a testing task from requirements and check that a test is capable of failing",
  "Run tests after every AI edit and not let the assistant fit tests to a bug"
 ],
 s: [
  ["Why tests in vibe coding", "A test is a small program: it calls your code with given data and compares the result with the expected one. The value of tests is that they remember correct behavior. When AI edits one place and accidentally breaks another, a failing test tells you right away, not a week later from a user. It’s a safety net that lets you change code more boldly."],
  ["Three levels of tests", "Unit tests check one function on its own: a sum calculation, an email check, date formatting. They’re fast and show exactly where the error is. Integration tests check a combination of parts, such as an API endpoint together with the database. End-to-end tests drive a real browser and go through a scenario like a user: sign in, create a task, sign out. They’re closest to reality but slower and more temperamental."],
  ["Where to start", "You don’t need to cover everything with tests. Start where an error costs the most: money and quantity calculations, access rules, saving data, parsing an AI API response. Add one end-to-end test for the app’s main scenario. And a rule for the future: lock every bug you find into a test that reproduces it first, and only then fix it. That way it won’t come back."],
  ["Tests from requirements", "Ask AI to write tests from behavior, not from code: “Write tests for calcTotal per the requirements: the sum is price times quantity; an empty cart is zero; a negative quantity is an error; a discount doesn’t make the total less than zero.” If you give the assistant only the code, it will write tests that confirm what the code does now — errors included. You formulate the requirements; AI translates them into code."],
  ["A test must be able to fail", "A test that always passes checks nothing. Verify it with a simple trick: deliberately break the code — for example, change a plus to a minus — and run the tests. If they didn’t fail, they don’t protect anything. Also check that the test actually contains assertions about the expected result, not just a call to the function. An empty test that compares nothing is always green."],
  ["Don’t fit the test to the bug", "When a test fails after an edit, the assistant is tempted to “fix” the test: change the expected value to whatever the code produces, or skip the check. Sometimes a test really is outdated, but you decide that. Add a rule to the task: “Don’t change existing tests without my consent; if a test fails, explain why.” In the diff, look especially carefully at changes in test files."],
  ["Tests in every cycle", "Build running tests into your normal work rhythm. Ask the assistant in Cursor or Claude Code to run the tests after every change and show the result; these tools can execute terminal commands. Before a commit, all tests are green. And on publishing, continuous integration systems such as GitHub Actions can run tests automatically and block a release if something failed."]
 ],
 sx: [
  ["An access-rights test", "The test from the authorization lesson is worth automating: create two users and a record by the first, then try to read, change and delete it as the second, expecting a 403 or 404 refusal. Such an integration test protects against the most dangerous regression — an accidentally removed permission check that the assistant might have considered unnecessary during some edit."]
 ],
 viz: [
  {kind: "table", title: "Which tests for what", head: ["Kind", "What it checks", "Example"], rows: [["Unit", "One function on its own", "calcTotal for an empty cart"], ["Integration", "API and database together", "POST /api/tasks saves a task"], ["End-to-end", "A scenario in the browser", "Sign in → create a task → it’s in the list"], ["Regression", "That an old bug didn’t return", "Repeating the steps from a bug report"]]},
  {kind: "code", title: "Unit tests in Vitest from requirements", text: "import { describe, it, expect } from 'vitest';\nimport { calcTotal } from './cart.js';\n\ndescribe('calcTotal', () => {\n  it('sums price × quantity', () => {\n    expect(calcTotal([{ price: 100, qty: 2 }, { price: 50, qty: 1 }])).toBe(250);\n  });\n  it('empty cart is 0', () => expect(calcTotal([])).toBe(0));\n  it('negative quantity is an error', () => {\n    expect(() => calcTotal([{ price: 100, qty: -1 }])).toThrow();\n  });\n});"},
  {kind: "flow", title: "Fixing a bug through a test", steps: ["Describe the bug and the expected behavior", "Write a test that reproduces the bug and fails", "Ask AI to fix the code without touching the test", "Run all tests — green", "Commit the test together with the fix"]}
 ],
 cs: {
  title: "Example: a cart with discounts",
  before: "After discounts were added, an empty cart broke the page, and a promo code could make the total negative. Everything was checked by hand, and nobody clicked through such cases.",
  after: "They formulated requirements for the calculation and asked AI to write unit tests from them. They confirmed the tests fail on deliberately broken code, then fixed the calculation, forbidding the assistant to change the tests.",
  result: "Both bugs are covered by tests, and the assistant makes subsequent discount edits with the tests running: regressions show up immediately, not from users."
 },
 err: [
  "Asking AI to write tests from finished code — they’ll lock in current behavior, errors included",
  "Not checking that a test can fail: a test without assertions is always green",
  "Letting the assistant change expected values in tests to make them pass",
  "Writing tests once and not running them after every edit"
 ],
 why: "A test turns a requirement into a check that the machine repeats without fatigue or forgetfulness. AI changes code quickly but doesn’t remember every agreement about behavior; tests keep that memory in the project. When tests are written from requirements and can fail, any accidental violation of behavior becomes visible immediately.",
 q: [
  ["Which kind of test checks a single function on its own?", ["End-to-end", "Unit", "Integration", "Load"], 1, "Unit tests are fast and show exactly where the error is."],
  ["Why write tests from requirements rather than from code?", ["It’s faster", "Tests written from code confirm what it does now, errors included", "Code can’t be tested", "Requirements are shorter"], 1, "You formulate the requirements; AI translates them into code."],
  ["How do you check that a test actually protects anything?", ["Run it once", "Deliberately break the code and see whether the test fails", "Count its lines", "Ask the assistant"], 1, "A test that always passes checks nothing."],
  ["A test fails after an AI edit. What must the assistant not do on its own?", ["Explain why it fails", "Change the test’s expected value to match the code", "Run the other tests", "Show the diff"], 1, "Whether a test is outdated is your decision."]
 ]
});
X({
 s: [
  ["How a test works inside", "Almost any test has three parts. Arrange: create the needed data, such as a cart with two items. Act: call the code under test. Assert: compare the result with the expected one. When reading a test from AI, look for all three parts. If the setup takes half a screen, the test is hard to understand and should be simplified. If there’s a single weak assertion, like “the result exists,” the test protects almost nothing."],
  ["The test name as a requirement", "A good test name reads like a requirement: “an empty cart gives a total of zero,” “another user gets 403 on delete.” When such a test fails, you immediately understand which rule was broken, without even opening the code. Ask the assistant to name tests this way, in whatever language the project uses. The list of test names also becomes living documentation of how the app should behave."],
  ["Tests don’t interfere with each other", "Each test must work on its own and in any order. If one test creates a task and a second counts on it already existing, they’ll start failing at random. So each test prepares its own data. Integration tests need a separate test database that’s cleaned before a run — not your working development database and certainly not production. State this to the assistant as a requirement."],
  ["Mocking external services", "Tests shouldn’t call the real AI API, payment service or email: it’s slow, costs money and depends on the network. Instead, a mock is used — a stub that returns a predefined response. It also makes it easy to check hard cases: the model returned broken JSON, the service answered with an error, the response came back empty. Ask the assistant to make a mock for each external service and tests for each such failure."],
  ["Flaky tests", "Sometimes a test passes and fails without any code changes. The cause is usually timing, the order of asynchronous operations, dependence on other tests or on the network. Such a test is dangerous: people get used to its failures and miss a real error. Don’t disable it silently. Ask the assistant to find what the result depends on and remove that dependency: fix the time, wait for the right state, isolate the data."],
  ["Coverage isn’t the goal", "Tools can show coverage: which lines of code ran during tests. It’s a useful hint about where there are no tests at all. But high coverage doesn’t mean good tests: you can execute every line and check nothing properly. If you ask the assistant to raise coverage, it may write lots of empty tests. It’s better to ask for tests on specific requirements and risky places, and to treat coverage as a map of gaps."]
 ],
 walk: {
  title: "Walkthrough: tests for a summary endpoint",
  task: "The app has a POST /api/summary endpoint that checks the user and text length, calls a language model and returns a summary in JSON. We need to cover it with tests that don’t call the real model and catch the main breakages.",
  steps: [
   ["Write the requirements", "First we formulate the behavior in our own words. Not signed in — 401. Empty or overly long text — 400, and the model isn’t called. Normal text — 200 and a summary field. The model returned an answer in the wrong format — a clear error, not a server crash. The daily limit is exceeded — a refusal with a message. This is the list of future tests."],
   ["Ask for a plan without code", "We give the requirements to the assistant: “Draw up a plan of integration tests for this endpoint: test name, setup, expected result. Don’t write code yet.” We compare the plan with the requirements and add what’s missing. For example, the assistant may forget to check that on a length refusal the model really wasn’t called."],
   ["Mock the model", "We ask for the AI API client in tests to be replaced by a mock whose response can be set: a normal summary, broken JSON, a provider error. The mock also records whether it was called. The tests use a separate test database and test users, and the key for the real API isn’t set in the test environment at all."],
   ["Make sure the tests catch errors", "We run the tests and see everything green. Now we check their strength: we temporarily remove the length check from the endpoint — the long-text test should fail. We remove the sign-in check — the 401 test should fail. We restore the code. If some test didn’t fail, we ask the assistant to strengthen its assertion."],
   ["Build it into the work", "We add to the project rules: after any change to the endpoint or the system instruction, run these tests. The set of test inputs for answer quality, discussed in the AI API module, remains a separate check: the tests here check the code’s behavior, not how good the summary itself is."]
  ]
 },
 faq: [
  ["Which testing tool should I choose?", "For JavaScript and TypeScript projects, Vitest or Jest are often used for unit and integration tests, and Playwright for browser tests. What matters more than the specific tool is that there’s one per project and it runs with one command. Ask the assistant what’s standard for your framework, ask it to set it up, and record the run command in the project rules and the repository description."],
  ["Can tests be written in Lovable or Replit?", "Capabilities depend on the service and change, so check the documentation for whether commands and tests can be run there. A reliable path is to sync the project with a repository and run tests locally or in a continuous integration system on every change. Then even if edits are made in a visual service, each one goes through the same check."],
  ["How many tests are enough?", "The guide isn’t a number but confidence. It’s enough if you calmly ask the assistant for an edit and know that a breakage in the main scenario, calculations, access rights or parsing the model’s answer will be noticed immediately. Start with a few tests on these places and one end-to-end scenario, then add a test for every bug found. That way the suite grows where problems actually occur."],
  ["Do tests slow down work?", "On the first day, a little, since they need to be written and set up. After that they speed things up: you don’t check old scenarios by hand after every edit and don’t waste time hunting for breakages that surfaced a week later. This is especially noticeable with an AI assistant that changes a lot of code at once. If the tests take very long, split them: fast ones after every edit, slow ones before a commit."]
 ]
});
Q([
 ["Какой вид тестов проверяет одну функцию отдельно?", ["End-to-end", "Unit", "Интеграционный", "Нагрузочный"], 1, "Unit-тесты быстрые и точно показывают, где ошибка."],
 ["Почему тесты стоит писать от требований, а не от кода?", ["Так быстрее", "Тесты по коду подтверждают то, что он делает сейчас, вместе с ошибками", "Код нельзя тестировать", "Требования короче"], 1, "Требования формулируете вы, AI переводит их в код."],
 ["Как проверить, что тест действительно защищает?", ["Запустить его один раз", "Намеренно сломать код и посмотреть, упадёт ли тест", "Посчитать его строки", "Спросить ассистента"], 1, "Тест, который проходит всегда, ничего не проверяет."],
 ["Тест упал после правки AI. Чего ассистент не должен делать сам?", ["Объяснять, почему тест падает", "Менять ожидаемое значение в тесте под результат кода", "Запускать остальные тесты", "Показывать diff"], 1, "Решение, устарел ли тест, принимаете вы."]
]);
