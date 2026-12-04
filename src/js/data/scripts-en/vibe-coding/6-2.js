/* English lesson script and theory: vibe-coding-6-2 (translation of data/scripts/vibe-coding/6-2.js; q — check questions). */
Content.script("vibe-coding-6-2", {
 "lead": "In the second module we published a simple landing page. Publishing an app with users, a database and a paid AI API is a different level of responsibility: other people’s data, keys and your costs live here. In this lesson we go through launch preparation: environments and secrets, pre-release checks, monitoring, backups and a rollback plan.",
 "hook": "The app works great on your computer. You click Publish — and see a white screen. It turns out the environment variables aren’t set on the hosting, the test database is connected, and there’s an error in the logs that nobody reads. You fix things on the fly, while the first users already see an error message and leave.",
 "learn": [
  "Separate development and production environments and pass secrets to the hosting correctly",
  "Go through a pre-launch checklist: build, tests, access rights, AI API limits, backups",
  "Set up error collection and a rollback plan to react quickly to problems after release"
 ],
 "s": [
  [
   "Two environments",
   "The development environment is your computer or a sandbox where you can break things. Production is the version people use. They must have different databases and different keys: test data doesn’t mix with real data, and a mistake in an experiment doesn’t delete users’ records. Many services let you create a separate project or key for development — do this before launch, not after the first incident."
  ],
  [
   "Secrets on the hosting",
   "The .env file doesn’t go into the repository, so on the hosting secrets are set separately — in the project’s environment variable settings. A handy practice is to keep a .env.example file in the repository with the names of all variables and no values. Then it’s visible what needs to be configured, and nothing is forgotten. Separately check that only public values reach the frontend: many frameworks pass variables with a special prefix to the browser, and secrets must not go there."
  ],
  [
   "Checks before release",
   "Before launch, build the project with the same command the hosting uses and make sure the build passes without errors. Run the tests. Go through the main scenario from scratch as a new user. Repeat the two-account access test. Ask the AI assistant to check the repository for forgotten keys, debug logs and test stubs. This list takes half an hour and covers the most common causes of a failed launch."
  ],
  [
   "Costs and abuse",
   "A public app with an AI feature is a target: someone may push requests through it. Make sure model calls are available only to signed-in users, that limits on text length and request count apply, and that a spending cap and notifications are set in the AI provider’s dashboard. If there’s sign-up, think about protection against mass account creation: email confirmation already helps noticeably."
  ],
  [
   "Seeing errors",
   "After launch you’re not sitting next to every user, so errors must come to you on their own. The minimum is server logs in the hosting dashboard that you actually look at. Better is an error-tracking service that sends a notification with the text and stack. Make sure passwords, tokens and personal data don’t end up in logs. And make an error page that tells the user in plain words what happened and what to do."
  ],
  [
   "Backups and rollback",
   "Two things people remember too late. Database backups: find out whether your service makes them automatically, how often and how to restore from them — and try a restore at least once. A rollback plan: if a new version broke the app, you must be able to return the previous one in minutes. Many hosts keep past deployments; besides, each version should correspond to a commit in git."
  ],
  [
   "Domain, HTTPS and data",
   "Your own domain makes the app recognizable, and HTTPS is mandatory: without it, passwords and tokens travel over the network in the clear. Most hosts issue a certificate automatically — check that the site opens only over HTTPS. If you store users’ data and send it to an AI provider, describe this honestly in a privacy policy and provide a way to delete an account. Data requirements depend on the country; check them if in doubt."
  ]
 ],
 "sx": [
  [
   "Automated deployment",
   "As a project grows, it’s convenient to automate deployment: on a push to the main branch, the system runs the tests itself and publishes the new version only if they pass. Many hosts can deploy from a repository, and checks can be set up through GitHub Actions, for example. Ask the assistant to write such a config and explain each step before turning it on."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "A pre-launch checklist",
   "head": [
    "What to check",
    "How"
   ],
   "rows": [
    [
     "Build and tests",
     "The same build command as on the hosting; all tests green"
    ],
    [
     "Secrets",
     "Set on the hosting, not in the repository or the frontend"
    ],
    [
     "Access rights",
     "The two-account test on production"
    ],
    [
     "AI costs",
     "Limits in code and a spending cap at the provider"
    ],
    [
     "Incidents",
     "Error tracking, backups, a rollback plan"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A .env.example file in the repository",
   "text": "# Copy to .env and fill in. Don’t commit .env itself.\nDATABASE_URL=\nAI_API_KEY=\nAI_MODEL=\nSESSION_SECRET=\n\n# Public values for the browser — no secrets\nPUBLIC_APP_URL=\n\n# On the hosting, the same variables are set in the project settings,\n# with production keys and database, not development ones."
  },
  {
   "kind": "flow",
   "title": "Launch day",
   "steps": [
    "Check the checklist on the release candidate",
    "Deploy and go through the main scenario on production",
    "Make sure errors and logs reach you",
    "Watch errors and costs for the first few days",
    "On failure — roll back to the previous version, then investigate"
   ]
  }
 ],
 "cs": {
  "title": "Example: launching the meeting assistant",
  "before": "The first deployment: two variables were missing on the hosting, the app connected to the test database, the AI key was shared between development and production, and nobody saw the errors.",
  "after": "They set up a separate database and key for production, added .env.example, went through the checklist, connected error tracking, set a spending cap at the provider and tested restoring from a backup.",
  "result": "The second launch went smoothly. When a new version broke the export, they returned the previous deployment in a couple of minutes and fixed the bug without rushing."
 },
 "err": [
  "Using one database and one set of keys for development and production",
  "Putting secrets in variables the framework passes to the browser",
  "Launching an AI feature without limits in code and without a spending cap at the provider",
  "Not testing a restore from backup and having no rollback plan"
 ],
 "why": "On production, an error affects not you but users and their data. Separating environments keeps experiments from touching real data, a checklist catches predictable slips before launch, and monitoring, backups and rollback turn inevitable failures from a catastrophe into a routine task.",
 "q": [
  [
   "Why separate development and production environments?",
   [
    "To use more servers and spread the load across them",
    "So experiments and test data never touch real users’ data",
    "Without separation the host won’t issue a domain",
    "So production loads faster"
   ],
   1,
   "They need different databases and different keys."
  ],
  [
   "Where should secrets be set for a deployed app?",
   [
    "In the committed .env file, in a private repository",
    "In public browser variables, but with obscure names so they aren’t found",
    "In the hosting’s environment variable settings",
    "In the README marked “do not publish”"
   ],
   2,
   "Keep a .env.example with names but no values in the repository."
  ],
  [
   "What protects a public AI feature from runaway costs?",
   [
    "A cost warning in the interface",
    "A long system prompt asking the model to answer briefly and refuse suspicious users",
    "Caching model answers in the browser",
    "Sign-in only, limits on text and requests, and a spending cap at the provider"
   ],
   3,
   "A public app with an AI feature is a target for abuse."
  ],
  [
   "A new version broke the app. What’s the plan?",
   [
    "Roll back to the previous deployment in minutes, then investigate",
    "Fix it live while users wait, so no time is lost on a rollback",
    "Restore the database from backup",
    "Wait: it might be a temporary glitch"
   ],
   0,
   "Each version should correspond to a commit in git."
  ]
 ]
}, "en");
