/* English lesson script and theory: vibe-coding-2-3 (translation of data/scripts/vibe-coding/2-3.js; q — check questions). */
Content.script("vibe-coding-2-3", {
 "lead": "Deployment is publishing an app on the internet so it can be opened by link from any device. While a project only works on your computer or in a preview, nobody sees it. In this lesson we look at how deployment works, which option to choose for your project and how not to publish your keys along with the site.",
 "hook": "The app works great on your computer. You publish it — and see a blank white screen. The assistant offers five different fixes one after another, but none helps. The cause turns out to be simple: the environment variables that lived in your local file aren’t set on the hosting.",
 "learn": [
  "Tell a static site from an app with a server and choose suitable hosting",
  "Configure environment variables on the hosting without exposing secrets",
  "Check the app after publishing and roll back if something broke"
 ],
 "s": [
  [
   "What happens during deployment",
   "Deployment usually has three steps. Build: the source code turns into files the browser understands — HTML, CSS and JavaScript. Hosting: these files and, if needed, the server part are placed on the hosting. Address: the app gets a link and a certificate for a secure HTTPS connection. Many hosts do all of this automatically after every code update in the repository."
  ],
  [
   "Static or server",
   "A landing page or an app that runs entirely in the browser is a static site: it can be placed on static hosting without configuring servers. If you have your own form handler, work with a database or secret keys, you need a server part: a separate server or the hosting provider’s serverless functions. Ask the assistant: “which parts of the project require a server, and why?”"
  ],
  [
   "Built-in publishing",
   "Lovable and Replit can publish a project right from their interface: the shortest path for a prototype. If you work in Cursor or Claude Code, the typical path is to push the code to a repository, such as GitHub, and connect it to a host. Then every commit to the main branch is published automatically. The agent will help prepare the project and instructions, but it’s better to set up account access yourself."
  ],
  [
   "Environment variables",
   "Keys and settings from the local .env file don’t reach the hosting by themselves — and shouldn’t, since that file isn’t committed. They’re set in the project settings on the hosting. An important subtlety: in many frameworks, variables with a special prefix, such as VITE_ or NEXT_PUBLIC_, are embedded in the browser code and visible to everyone. Only public values can go there; secret keys go only in server variables."
  ],
  [
   "Before publishing",
   "Ask the assistant to go through a checklist. The project builds without errors. The repository has no .env file and no keys in code. There are no localhost addresses that only work for you. All needed variables are listed in an example file without real values. Then run the build yourself and open the built version locally: many deployment errors are visible at this step already."
  ],
  [
   "After publishing",
   "Open the site at its real address in incognito mode and from a phone, so your cache and saved logins don’t interfere. Go through the main scenario fully: submit the form, make sure the data arrived. Open the browser console and check for loading errors. If something is wrong, the hosting has a build log and an application log — give them to the assistant in full."
  ],
  [
   "Rollback and previews",
   "Good hosts keep previous versions and let you return to them in one step: if a new version broke, roll back first, then investigate calmly. Many can create a preview deployment for a separate branch — a temporary link where you can check changes before they reach the main address. Get used to checking on a preview, not on the live site."
  ]
 ],
 "sx": [
  [
   "Your own domain",
   "The hosting provides a technical address, but for a project you show people it’s better to connect your own domain. It’s bought from a registrar, and the DNS settings get the records the hosting provides. DNS changes don’t take effect instantly, so don’t panic if the site doesn’t open right away. Most hosts issue the HTTPS certificate automatically."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Code’s path from editor to user",
   "steps": [
    "A commit to the repository",
    "The hosting runs the build",
    "Environment variables from the hosting settings",
    "Published at an HTTPS address",
    "Check: incognito, phone, console"
   ]
  },
  {
   "kind": "code",
   "title": ".env.example — a list of variables without secrets",
   "text": "# Copy to .env and fill in. Don’t commit .env itself.\n\n# Public: ends up in the browser code\nVITE_SITE_URL=https://example.com\n\n# Secret: only on the server and in the hosting settings\nFORMS_API_KEY=\nDATABASE_URL="
  },
  {
   "kind": "table",
   "title": "A deployment checklist",
   "head": [
    "Stage",
    "What to check"
   ],
   "rows": [
    [
     "Before publishing",
     "Builds without errors, no .env or keys in the repository"
    ],
    [
     "Variables",
     "All set on the hosting, secrets without a public prefix"
    ],
    [
     "After publishing",
     "Incognito and phone, the main scenario, the console"
    ],
    [
     "If it broke",
     "Roll back to the previous version, logs to the assistant"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a white screen after publishing",
  "before": "A class-booking app worked locally but showed a blank page after publishing. The assistant rewrote routing and build settings one after another — with no result.",
  "after": "They opened the browser console on the published site and gave the assistant the full error text. It turned out the API address wasn’t set on the hosting. The variable was added to the settings and the project rebuilt.",
  "result": "The site worked after the very first rebuild, and all the unnecessary edits were rolled back. An example variables file and a “check the console after deploy” item were added to the project checklist."
 },
 "err": [
  "Committing the .env file or putting keys right in the code before publishing",
  "Putting a secret key in a variable with a public prefix like VITE_",
  "Checking the published site only in your own browser with cache and logins",
  "Fixing a broken deployment with edits on the live site instead of rolling back"
 ],
 "why": "The local environment and the hosting differ: different variables, different addresses, visitors with a clean cache. Most deployment problems arise from exactly this difference. A checklist before publishing narrows it, a check afterward catches what remains, and rollback makes any error temporary.",
 "q": [
  [
   "Why might an app show a blank screen after publishing but work locally?",
   [
    "Users have slow internet, so the scripts don’t manage to load before the page times out",
    "The browser is too new to support code built for older versions of the hosting platform",
    "Environment variables from the local .env aren’t set on the hosting",
    "The host doesn’t support the chosen framework"
   ],
   2,
   "The .env file isn’t committed, so variables must be set in the hosting settings."
  ],
  [
   "Where can a secret key NOT go?",
   [
    "A server-only environment variable that only backend code on the hosting can read",
    "The hosting’s secret settings",
    "A local .env that isn’t committed and only exists on your own computer",
    "A variable with a public prefix like VITE_ or NEXT_PUBLIC_"
   ],
   3,
   "Variables with such prefixes are embedded in the browser code."
  ],
  [
   "How should you check a freshly published site?",
   [
    "In incognito and on a phone, through the main scenario and the console",
    "Only in your usual browser, where you’re already signed in to all the accounts and services",
    "Ask the assistant to check the site from the link",
    "Check that the build on the host finished without errors"
   ],
   0,
   "Cache and saved logins can hide problems."
  ],
  [
   "A new version broke the live site. What first?",
   [
    "Make quick fixes on the live site before users notice anything",
    "Roll back to the previous version, then investigate",
    "Take the site offline until the cause is found",
    "Wait for it to fix itself once every user’s browser cache has refreshed"
   ],
   1,
   "Rollback makes any error temporary."
  ]
 ]
}, "en");
