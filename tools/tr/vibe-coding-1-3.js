S({
 lead: "You don’t need to be able to write code from scratch to check AI code. But you do need to be able to read it: understand the structure, find where the main things happen and notice dangerous spots. This skill separates a person who directs the assistant from a person who hopes for luck.",
 hook: "The assistant reports: “Done, everything works.” You open the app — and indeed, the button works. A week later it turns out that in the same edit it removed an access check in a neighboring file, and the payment service key ended up right in the code that went into a public repository.",
 learn: [
  "Read AI changes through a diff and understand exactly what changed in the project",
  "Ask the assistant to explain code in a way that makes the explanation checkable",
  "Check the result with a short checklist: run, scenarios, edge cases, security"
 ],
 s: [
  ["Read changes, not files", "After the assistant’s edit, look at the diff — a list of changes where removed and added lines are marked in different colors. Cursor, Claude Code and other tools show changes before you accept them, and in your own project they’re always visible through git. The main question for a diff: does everything that changed relate to the task? If you asked to fix a button and five files changed, find out why before accepting."],
  ["A project map first", "Before reading code line by line, understand the structure. Ask: “describe the project structure: which folders are responsible for what, where the entry point is, where data is stored, where external services are called.” Then open those places yourself and compare with the description. After a few such checks you’ll start finding your way around the project and know where to look when something breaks."],
  ["An explanation tied to lines", "Ask it to explain a specific fragment: what the function takes, what it returns, what happens with empty input. A good wording is “explain step by step, with references to lines, and separately list the inputs on which this code can break.” The explanation can be wrong too, so check it by running: if it says an empty field is handled, try submitting an empty one."],
  ["Run it and go through the scenarios", "The most reliable check is running it. Go through the scenarios from the done criteria, then try to break it: empty fields, very long text, double-clicking a button, reloading the page in the middle of an action. Open the browser’s developer console: red errors there are a warning sign, even if everything looks fine on the surface."],
  ["Red flags in code", "Some changes always need special attention. Keys and passwords right in the code. New dependencies you didn’t ask for: check that such a package exists and is widely used, since the model can invent a name. Removed checks, error handling or tests. An empty error-handling block that quietly swallows a failure. If you see this, ask the assistant why it was done and decide yourself."],
  ["Secrets don’t live in code", "API keys, database passwords and tokens are kept in environment variables, usually in a .env file that’s added to .gitignore and doesn’t go into the repository. If a key has ever ended up in a commit or another public place, removing it from the code isn’t enough: the key must be revoked and a new one issued in the service’s dashboard. And remember: anything sent to the browser can be read by any visitor."],
  ["An error is a hint", "When something doesn’t work, don’t just write “it doesn’t work” to the assistant. Give it the full error text from the console or terminal, the steps that led to it and what you expected to see. Ask it to first name the likely cause and a way to verify it, rather than rewriting code right away. We’ll cover debugging in detail in the quality module, but this habit is needed from day one."]
 ],
 sx: [
  ["A second opinion", "A useful technique is to ask the assistant to check code as a reviewer, preferably in a new conversation: “find errors, security problems and places where behavior differs from the task in these changes.” A fresh context doesn’t push the model to defend a solution it already wrote. It’s no substitute for your own check, but a good way to find what you missed."]
 ],
 viz: [
  {kind: "table", title: "A checklist for reviewing AI changes", head: ["What to check", "How"], rows: [["Scope of changes", "Diff: does everything relate to the task"], ["Works per scenario", "Run it and go through the done criteria"], ["Edge cases", "Empty input, long text, repeated clicks"], ["Secrets and access", "No keys in code, .env in .gitignore"], ["Dependencies", "New packages are real and actually needed"]]},
  {kind: "code", title: "Prompt: explain changes before accepting", text: 'Explain the changes in this diff for a beginner:\n1. Which files changed and why, for each.\n2. What each changed function does — with line references.\n3. On what inputs the code could break.\n4. Are there new dependencies, secrets in code\n   or removed checks?\nDon’t fix anything — just explain.'},
  {kind: "code", title: "A secret in code vs in an environment variable", text: "// Bad: the key will end up in the repository\nconst apiKey = 'sk_live_example';\n\n// Good: the key is read from the environment on the server\nconst apiKey = process.env.PAYMENT_API_KEY;\nif (!apiKey) throw new Error('PAYMENT_API_KEY is not set');\n\n// .gitignore should contain the line: .env"}
 ],
 cs: {
  title: "Example: a “quick” login form fix",
  before: "They asked the assistant to stop the error message on the login form from flickering. It replied that everything was done, and the form indeed stopped flickering.",
  after: "In the diff they noticed that along with the animation, the empty-password check was removed, and the request address was changed in another file. They asked it to explain each change and revert everything unrelated to the task.",
  result: "The edit shrank to a single stylesheet file. The password check stayed in place, and the team got into the habit of looking at the diff before accepting any changes."
 },
 err: [
  "Accepting changes wholesale without looking at the diff and the list of affected files",
  "Believing the assistant’s explanation without checking it by running on the same data",
  "Letting new dependencies through without checking that the package exists and is needed",
  "Removing a leaked key from the code without revoking it in the service’s dashboard"
 ],
 why: "AI code errs not randomly but typically: extra edits, invented packages, missed edge cases, simplification at the expense of security. The diff shows where to look, running shows the facts, and a checklist covers blind spots. Together they let you check code faster than writing it yourself.",
 q: [
  ["What’s the main question to ask of a diff?", ["Is the code pretty?", "Does everything that changed relate to the task?", "How many lines were added?", "Which model wrote it?"], 1, "If five files changed for a button fix, find out why before accepting."],
  ["How should you check an assistant’s explanation of code?", ["Trust it if it sounds confident", "Run the code on the inputs the explanation mentions", "Ask the same question again", "Skip it"], 1, "The explanation can be wrong too."],
  ["A key ended up in a public commit. What must you do?", ["Delete it from the code — that’s enough", "Revoke the key and issue a new one in the service’s dashboard", "Make the repository private later", "Nothing"], 1, "Once a key is public, removing it from code isn’t enough."],
  ["Which change is a red flag?", ["A renamed CSS class", "A new dependency you didn’t ask for", "A fixed typo in a comment", "A new blank line"], 1, "Check that the package exists and is widely used — the model can invent names."]
 ]
});
X({
 s: [
  ["Follow the path of the data", "Unfamiliar code is easier to read not top to bottom but along the path of the data. Pick one user action, such as clicking Save, and follow it: which handler fires, which function it calls, where the data is sent and what comes back. Ask the assistant to name this chain with files and functions, then open each link yourself. That way even a large project breaks down into understandable routes."],
  ["Unfamiliar syntax isn’t a dead end", "AI code often contains constructs you’re seeing for the first time. That’s no reason to take them on faith. Select the line and ask: “what’s happening here, and how could the same thing be written more simply?” The assistant often proposes a clearer version that does the same thing. For important functions, check against the library’s official documentation: it’s more reliable than the model’s retelling, especially for recent versions."],
  ["Checking a new dependency", "When the assistant adds a package, check it before accepting. Find the package page in the registry, such as npm for JavaScript: does the name match letter for letter, is there a repository link, how recently was it updated, do many people use it. Attackers publish packages with names similar to popular ones, counting on a typo. And the model may name a package that doesn’t exist, and someone could register that name."],
  ["Dangerous commands", "Agents propose not just code but terminal commands. Some need special attention: deleting files and folders, commands with administrator rights, downloading a script from the internet and running it immediately, forcibly rewriting git history. Before allowing such a command, ask why it’s needed and what happens if something goes wrong. If the answer isn’t convincing, it’s better to do the step by hand or find a safer path."],
  ["Accept in parts", "Changes don’t have to be accepted wholesale. In Cursor and other editors you can accept some fragments of a diff and reject others. In your own project, git lets you revert a single file to the last commit. If an edit is good overall but touched extra things, keep the useful part, reject the rest and tell the assistant what you reverted and why. Then it will take that into account in the next steps of the same conversation."],
  ["A last look before committing", "Before every commit, look at exactly what goes into it. The git status command shows the list of files, and git diff with the staged flag shows the prepared changes. Look for the .env file, keys and passwords, temporary files, large dependency folders. Large code hosts have automatic scanning for leaked keys, but that’s insurance, not a substitute for your own check. A key that got into the history must be revoked, even if the commit was deleted right away."]
 ],
 walk: {
  title: "Walkthrough: reviewing a “contact search” edit",
  task: "A contacts app was asked to get search by name and phone number. The agent reported the task done and showed changes in four files. Search works on screen. We need to decide whether the changes can be accepted and committed.",
  steps: [
   ["Look at the list of files", "First only the file names, no code. The contact list component and a new search field — expected. A stylesheet — probably the field’s styling. But a changed dependencies file raises a question: searching a list doesn’t usually need a new library. We note this question and move on to the code, starting with the task’s main file."],
   ["Read the main diff", "In the list component we look at how search works. A good sign: the filtered list is computed from the original, and the original list itself doesn’t change. A warning sign: the filter overwrites the original data — then after clearing the search some contacts disappear. We check whether text is converted to one case and how spaces in phone numbers are handled."],
   ["Ask about the red flags", "We ask about the new dependency: “why was this package added, and can we do without it?” Suppose the assistant replies that it used a fuzzy-search library, but ordinary string comparison is enough for the task. We ask it to remove the package and rewrite without it. We also ask it to list inputs on which search might work incorrectly."],
   ["Try to break it", "We run the app and go through the scenarios. Search by part of a name, by a name with a capital letter, by a number with and without spaces, by a nonexistent name — a clear message should appear, not an empty screen. We clear the search field and make sure all contacts are back. We open the browser console and check for errors."],
   ["Check before committing", "We look at the prepared changes: the dependencies file is back to its original state, there are no extra files, no keys and no temporary files. We commit with a clear description, such as “search by name and phone.” If something breaks a week later, such a description makes it easy to find which edit might be the cause."]
  ]
 },
 faq: [
  ["I don’t understand half the code. How do I check it?", "Start with what can be checked without deep understanding: the list of changed files, running it, scenarios, edge cases, no keys in the code. That already catches most problems. Ask for unclear parts to be explained one function at a time. With each project there will be less you don’t understand. The main thing is not to accept changes in places dealing with data, access and money until you understand them."],
  ["How much time should I spend checking each edit?", "Checking time depends on risk, not on the amount of code. A button color change just needs to be seen on screen. An edit to login, payment or saving data is worth reading carefully, going through scenarios and edge cases. A good guideline: if an error in this place could harm a user or lose data, the check should be thorough enough that you can explain why the code works."],
  ["Can I ask AI to check its own code?", "You can, and it’s useful, especially in a new conversation where the model isn’t defending its solution. Ask it to find errors, security problems and discrepancies with the task. But treat such a review as a hint, not a verdict: the model may miss a problem or find one that doesn’t exist. The final check is running it, the scenarios and your own look at the diff."]
 ]
});
Q([
 ["Какой главный вопрос нужно задать к diff?", ["Красив ли код?", "Всё ли изменённое относится к задаче?", "Сколько строк добавлено?", "Какая модель его написала?"], 1, "Если ради кнопки изменились пять файлов, разберитесь почему, прежде чем принимать."],
 ["Как проверить объяснение кода от ассистента?", ["Поверить, если звучит уверенно", "Запустить код на тех входных данных, о которых говорит объяснение", "Задать тот же вопрос ещё раз", "Пропустить проверку"], 1, "Объяснение тоже может ошибаться."],
 ["Ключ попал в публичный коммит. Что обязательно сделать?", ["Удалить его из кода — этого достаточно", "Отозвать ключ и выпустить новый в кабинете сервиса", "Позже сделать репозиторий закрытым", "Ничего"], 1, "Если ключ стал публичным, удалить его из кода мало."],
 ["Какое изменение — красный флаг?", ["Переименованный класс стилей", "Новая зависимость, о которой вы не просили", "Исправленная опечатка в комментарии", "Новая пустая строка"], 1, "Проверьте, что пакет существует и широко используется: модель может выдумать название."]
]);
