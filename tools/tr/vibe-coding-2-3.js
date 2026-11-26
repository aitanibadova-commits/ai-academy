S({
 lead: "Deployment is publishing an app on the internet so it can be opened by link from any device. While a project only works on your computer or in a preview, nobody sees it. In this lesson we look at how deployment works, which option to choose for your project and how not to publish your keys along with the site.",
 hook: "The app works great on your computer. You publish it — and see a blank white screen. The assistant offers five different fixes one after another, but none helps. The cause turns out to be simple: the environment variables that lived in your local file aren’t set on the hosting.",
 learn: [
  "Tell a static site from an app with a server and choose suitable hosting",
  "Configure environment variables on the hosting without exposing secrets",
  "Check the app after publishing and roll back if something broke"
 ],
 s: [
  ["What happens during deployment", "Deployment usually has three steps. Build: the source code turns into files the browser understands — HTML, CSS and JavaScript. Hosting: these files and, if needed, the server part are placed on the hosting. Address: the app gets a link and a certificate for a secure HTTPS connection. Many hosts do all of this automatically after every code update in the repository."],
  ["Static or server", "A landing page or an app that runs entirely in the browser is a static site: it can be placed on static hosting without configuring servers. If you have your own form handler, work with a database or secret keys, you need a server part: a separate server or the hosting provider’s serverless functions. Ask the assistant: “which parts of the project require a server, and why?”"],
  ["Built-in publishing", "Lovable and Replit can publish a project right from their interface: the shortest path for a prototype. If you work in Cursor or Claude Code, the typical path is to push the code to a repository, such as GitHub, and connect it to a host. Then every commit to the main branch is published automatically. The agent will help prepare the project and instructions, but it’s better to set up account access yourself."],
  ["Environment variables", "Keys and settings from the local .env file don’t reach the hosting by themselves — and shouldn’t, since that file isn’t committed. They’re set in the project settings on the hosting. An important subtlety: in many frameworks, variables with a special prefix, such as VITE_ or NEXT_PUBLIC_, are embedded in the browser code and visible to everyone. Only public values can go there; secret keys go only in server variables."],
  ["Before publishing", "Ask the assistant to go through a checklist. The project builds without errors. The repository has no .env file and no keys in code. There are no localhost addresses that only work for you. All needed variables are listed in an example file without real values. Then run the build yourself and open the built version locally: many deployment errors are visible at this step already."],
  ["After publishing", "Open the site at its real address in incognito mode and from a phone, so your cache and saved logins don’t interfere. Go through the main scenario fully: submit the form, make sure the data arrived. Open the browser console and check for loading errors. If something is wrong, the hosting has a build log and an application log — give them to the assistant in full."],
  ["Rollback and previews", "Good hosts keep previous versions and let you return to them in one step: if a new version broke, roll back first, then investigate calmly. Many can create a preview deployment for a separate branch — a temporary link where you can check changes before they reach the main address. Get used to checking on a preview, not on the live site."]
 ],
 sx: [
  ["Your own domain", "The hosting provides a technical address, but for a project you show people it’s better to connect your own domain. It’s bought from a registrar, and the DNS settings get the records the hosting provides. DNS changes don’t take effect instantly, so don’t panic if the site doesn’t open right away. Most hosts issue the HTTPS certificate automatically."]
 ],
 viz: [
  {kind: "flow", title: "Code’s path from editor to user", steps: ["A commit to the repository", "The hosting runs the build", "Environment variables from the hosting settings", "Published at an HTTPS address", "Check: incognito, phone, console"]},
  {kind: "code", title: ".env.example — a list of variables without secrets", text: '# Copy to .env and fill in. Don’t commit .env itself.\n\n# Public: ends up in the browser code\nVITE_SITE_URL=https://example.com\n\n# Secret: only on the server and in the hosting settings\nFORMS_API_KEY=\nDATABASE_URL='},
  {kind: "table", title: "A deployment checklist", head: ["Stage", "What to check"], rows: [["Before publishing", "Builds without errors, no .env or keys in the repository"], ["Variables", "All set on the hosting, secrets without a public prefix"], ["After publishing", "Incognito and phone, the main scenario, the console"], ["If it broke", "Roll back to the previous version, logs to the assistant"]]}
 ],
 cs: {
  title: "Example: a white screen after publishing",
  before: "A class-booking app worked locally but showed a blank page after publishing. The assistant rewrote routing and build settings one after another — with no result.",
  after: "They opened the browser console on the published site and gave the assistant the full error text. It turned out the API address wasn’t set on the hosting. The variable was added to the settings and the project rebuilt.",
  result: "The site worked after the very first rebuild, and all the unnecessary edits were rolled back. An example variables file and a “check the console after deploy” item were added to the project checklist."
 },
 err: [
  "Committing the .env file or putting keys right in the code before publishing",
  "Putting a secret key in a variable with a public prefix like VITE_",
  "Checking the published site only in your own browser with cache and logins",
  "Fixing a broken deployment with edits on the live site instead of rolling back"
 ],
 why: "The local environment and the hosting differ: different variables, different addresses, visitors with a clean cache. Most deployment problems arise from exactly this difference. A checklist before publishing narrows it, a check afterward catches what remains, and rollback makes any error temporary.",
 q: [
  ["Why might an app show a blank screen after publishing but work locally?", ["The internet is slow", "Environment variables from the local .env aren’t set on the hosting", "The browser is too new", "The code is too short"], 1, "The .env file isn’t committed, so variables must be set in the hosting settings."],
  ["Where can a secret key NOT go?", ["A server-only environment variable", "A variable with a public prefix like VITE_ or NEXT_PUBLIC_", "The hosting’s secret settings", "A local .env that isn’t committed"], 1, "Variables with such prefixes are embedded in the browser code."],
  ["How should you check a freshly published site?", ["Only in your usual browser", "In incognito and on a phone, through the main scenario and the console", "By asking the assistant", "By looking at the code"], 1, "Cache and saved logins can hide problems."],
  ["A new version broke the live site. What first?", ["Make quick fixes on the live site", "Roll back to the previous version, then investigate", "Delete the project", "Wait for it to fix itself"], 1, "Rollback makes any error temporary."]
 ]
});
X({
 s: [
  ["How to read a build log", "A build log can be long, and a beginner usually looks at the very bottom. But the last line often just reports that the build failed. Look for the cause higher up: the first line with the word error or a red mark. Everything below it is often just a consequence. Copy that fragment along with a few lines before and after and give it to the assistant with the question: “name the likely cause and how to verify it.” That way you won’t drown in hundreds of log lines."],
  ["Case in file names", "A classic deployment error: everything works locally, but on the hosting the build can’t find a file. The cause is often letter case. File systems on Windows and macOS computers by default don’t distinguish Header.jsx from header.jsx, while Linux servers do. If an import says one thing and the file is named another, it breaks only on the hosting. Ask the assistant to compare all imports with actual file names when the error says a module isn’t found."],
  ["Page reload and a 404 error", "Apps that switch pages themselves in the browser run on a single index.html file. The home page opens, navigating by links inside works, but reloading the page at an inner address gives a 404 error: the server looks for a file that doesn’t exist. The solution is a redirect rule that serves index.html for such addresses. Each host sets it differently, so ask the assistant to write it specifically for your host and check against its documentation."],
  ["The same environment everywhere", "Code isn’t built in a vacuum: the runtime version, such as Node.js, and the exact package versions matter. If one version is local and another on the hosting, strange errors are possible. Two simple habits. Commit the lock file that records the exact dependency versions. And specify the needed runtime version in the project or hosting settings. Ask the assistant to check that this is done and explain where exactly the version is set."],
  ["Test and live keys", "Many services, especially payment ones, issue two sets of keys: test ones, with which nothing real happens, and live ones. On preview deployments and in development, use only test keys. Set live ones only for the main address, in separate environment variables. Then an experiment on a preview won’t charge a real card or send emails to real customers. Hosts usually let you set different variable values for different environments."],
  ["What happens after launch", "The site is published, but the work isn’t finished. Check the application log at least for the first few days: it shows errors that happened to visitors. Many hosts can notify you of a failed build. There are services that periodically open your site and tell you if it’s unavailable. Ask the assistant to help set up one such simple signal so you learn about a problem before your users do."]
 ],
 walk: {
  title: "Walkthrough: a first deployment of an app from an editor",
  task: "A habit tracker built with React and Vite was made in Cursor and works locally. It has a serverless function that sends reminders through an email service using a secret key. We need to publish the project through a GitHub repository and a host with automatic builds.",
  steps: [
   ["Prepare the repository", "We ask the assistant to check that .env is listed in .gitignore and that the project has a .env.example file with a list of variables without values. We look for keys right in the code: we ask it to find strings resembling tokens and passwords. We make sure the lock file is in place. Only then do we create the repository and make the first commit. If the repository is public, we check all this twice."],
   ["Build locally", "We run the build ourselves and open the built version, not development mode. We check the main scenario and the browser console. We look for localhost addresses in the code and replace them with variables. If the build already fails here, we investigate locally: the hosting will have the same error, it just takes longer to find."],
   ["Connect the hosting", "We connect the repository to the host and check that it correctly detected the build command and the output folder. We set the environment variables: the public site address with the VITE_ prefix, the email service key without a prefix, only for the serverless function. We compare with .env.example so nothing is forgotten. For the preview environment we set a test key."],
   ["First deploy and the log", "We start the deploy and read the build log. Suppose the build failed with a message that a module wasn’t found. We look for the first error, see an import of Habits from a file named habits.jsx and remember about case. We rename the file so the name matches the import, commit, and the build passes. We give the assistant only the relevant fragment of the log."],
   ["Check the live site", "We open the site in incognito mode and from a phone. We go to the statistics page and reload it — we get a 404. We ask the assistant to add a redirect rule for our host, rebuild and check again. Then we check the reminder: the email arrives, and the email service key is nowhere in the page code in the browser."]
  ]
 },
 faq: [
  ["The site updated, but I see the old version. Why?", "Most often it’s the cache: the browser or a content delivery network kept the previous files. Open the site in incognito mode or do a hard refresh of the page. Check in the hosting dashboard that the latest deploy really finished successfully and was published to the main address, not just a preview. If the build failed, the host keeps showing the previous working version."],
  ["Should the repository be public or private?", "Both work for a learning project, but private forgives more mistakes: an accidentally committed key won’t be seen by outsiders. Public is convenient if you want to show the code. Then check especially carefully that there are no secrets in the code or in the commit history. Remember that a private repository doesn’t make a key in code safe if that code goes to the browser."],
  ["Can I fully entrust deployment to the agent?", "The agent is good at preparing a project: checking the build, writing configuration, putting together instructions and finding the causes of errors in the log. But signing in to accounts, entering secret keys in the hosting settings and the decision to publish are better kept for yourself. That way keys don’t end up in the conversation history, and you understand how your deployment works when something breaks."]
 ]
});
Q([
 ["Почему приложение после публикации показывает белый экран, хотя локально работает?", ["Медленный интернет", "На хостинге не заданы переменные окружения из локального .env", "Слишком новый браузер", "Слишком короткий код"], 1, "Файл .env не коммитится, поэтому переменные задают в настройках хостинга."],
 ["Куда НЕЛЬЗЯ класть секретный ключ?", ["В серверную переменную окружения", "В переменную с публичным префиксом вроде VITE_ или NEXT_PUBLIC_", "В секретные настройки хостинга", "В локальный .env, который не коммитится"], 1, "Переменные с такими префиксами встраиваются в код для браузера."],
 ["Как проверять только что опубликованный сайт?", ["Только в своём обычном браузере", "В режиме инкогнито и с телефона, по главному сценарию и с консолью", "Спросить ассистента", "Посмотреть на код"], 1, "Кэш и сохранённые входы могут скрыть проблемы."],
 ["Новая версия сломала живой сайт. Что сделать первым?", ["Быстро править прямо на живом сайте", "Откатиться на прошлую версию, а потом разбираться", "Удалить проект", "Подождать, вдруг само пройдёт"], 1, "Откат делает любую ошибку временной."]
]);
