/* English lesson continuation (+5 min): vibe-coding-2-3 (translation of data/ext/vibe-coding/2-3.js). */
Content.ext("vibe-coding-2-3", {
 "s": [
  [
   "How to read a build log",
   "A build log can be long, and a beginner usually looks at the very bottom. But the last line often just reports that the build failed. Look for the cause higher up: the first line with the word error or a red mark. Everything below it is often just a consequence. Copy that fragment along with a few lines before and after and give it to the assistant with the question: “name the likely cause and how to verify it.” That way you won’t drown in hundreds of log lines."
  ],
  [
   "Case in file names",
   "A classic deployment error: everything works locally, but on the hosting the build can’t find a file. The cause is often letter case. File systems on Windows and macOS computers by default don’t distinguish Header.jsx from header.jsx, while Linux servers do. If an import says one thing and the file is named another, it breaks only on the hosting. Ask the assistant to compare all imports with actual file names when the error says a module isn’t found."
  ],
  [
   "Page reload and a 404 error",
   "Apps that switch pages themselves in the browser run on a single index.html file. The home page opens, navigating by links inside works, but reloading the page at an inner address gives a 404 error: the server looks for a file that doesn’t exist. The solution is a redirect rule that serves index.html for such addresses. Each host sets it differently, so ask the assistant to write it specifically for your host and check against its documentation."
  ],
  [
   "The same environment everywhere",
   "Code isn’t built in a vacuum: the runtime version, such as Node.js, and the exact package versions matter. If one version is local and another on the hosting, strange errors are possible. Two simple habits. Commit the lock file that records the exact dependency versions. And specify the needed runtime version in the project or hosting settings. Ask the assistant to check that this is done and explain where exactly the version is set."
  ],
  [
   "Test and live keys",
   "Many services, especially payment ones, issue two sets of keys: test ones, with which nothing real happens, and live ones. On preview deployments and in development, use only test keys. Set live ones only for the main address, in separate environment variables. Then an experiment on a preview won’t charge a real card or send emails to real customers. Hosts usually let you set different variable values for different environments."
  ],
  [
   "What happens after launch",
   "The site is published, but the work isn’t finished. Check the application log at least for the first few days: it shows errors that happened to visitors. Many hosts can notify you of a failed build. There are services that periodically open your site and tell you if it’s unavailable. Ask the assistant to help set up one such simple signal so you learn about a problem before your users do."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a first deployment of an app from an editor",
  "task": "A habit tracker built with React and Vite was made in Cursor and works locally. It has a serverless function that sends reminders through an email service using a secret key. We need to publish the project through a GitHub repository and a host with automatic builds.",
  "steps": [
   [
    "Prepare the repository",
    "We ask the assistant to check that .env is listed in .gitignore and that the project has a .env.example file with a list of variables without values. We look for keys right in the code: we ask it to find strings resembling tokens and passwords. We make sure the lock file is in place. Only then do we create the repository and make the first commit. If the repository is public, we check all this twice."
   ],
   [
    "Build locally",
    "We run the build ourselves and open the built version, not development mode. We check the main scenario and the browser console. We look for localhost addresses in the code and replace them with variables. If the build already fails here, we investigate locally: the hosting will have the same error, it just takes longer to find."
   ],
   [
    "Connect the hosting",
    "We connect the repository to the host and check that it correctly detected the build command and the output folder. We set the environment variables: the public site address with the VITE_ prefix, the email service key without a prefix, only for the serverless function. We compare with .env.example so nothing is forgotten. For the preview environment we set a test key."
   ],
   [
    "First deploy and the log",
    "We start the deploy and read the build log. Suppose the build failed with a message that a module wasn’t found. We look for the first error, see an import of Habits from a file named habits.jsx and remember about case. We rename the file so the name matches the import, commit, and the build passes. We give the assistant only the relevant fragment of the log."
   ],
   [
    "Check the live site",
    "We open the site in incognito mode and from a phone. We go to the statistics page and reload it — we get a 404. We ask the assistant to add a redirect rule for our host, rebuild and check again. Then we check the reminder: the email arrives, and the email service key is nowhere in the page code in the browser."
   ]
  ]
 },
 "faq": [
  [
   "The site updated, but I see the old version. Why?",
   "Most often it’s the cache: the browser or a content delivery network kept the previous files. Open the site in incognito mode or do a hard refresh of the page. Check in the hosting dashboard that the latest deploy really finished successfully and was published to the main address, not just a preview. If the build failed, the host keeps showing the previous working version."
  ],
  [
   "Should the repository be public or private?",
   "Both work for a learning project, but private forgives more mistakes: an accidentally committed key won’t be seen by outsiders. Public is convenient if you want to show the code. Then check especially carefully that there are no secrets in the code or in the commit history. Remember that a private repository doesn’t make a key in code safe if that code goes to the browser."
  ],
  [
   "Can I fully entrust deployment to the agent?",
   "The agent is good at preparing a project: checking the build, writing configuration, putting together instructions and finding the causes of errors in the log. But signing in to accounts, entering secret keys in the hosting settings and the decision to publish are better kept for yourself. That way keys don’t end up in the conversation history, and you understand how your deployment works when something breaks."
  ]
 ]
}, "en");
