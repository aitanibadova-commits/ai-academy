/* English lesson continuation (+5 min): vibe-coding-6-2 (translation of data/ext/vibe-coding/6-2.js). */
Content.ext("vibe-coding-6-2", {
 "s": [
  [
   "Migrations during deployment",
   "When a new version changes the database schema, order matters. A safe habit is to make migrations compatible: first add a new field so the old code keeps working, deploy code that uses it, and only later, as a separate step, remove what’s no longer needed. Then rolling back the code doesn’t break the database. Before deploying, ask the assistant: will the previous version of the app work with the database after this migration?"
  ],
  [
   "Checking right after deployment",
   "Right after publishing, go through a short scenario on the real site: open the home page, sign in, perform the main action, call the AI feature, sign out. It takes a couple of minutes and catches problems invisible locally: a forgotten variable, a wrong API address, an error in domain settings. While you’re at it, look at the logs and error tracking. If something is wrong, roll back immediately and investigate afterward."
  ],
  [
   "Preview versions",
   "Many hosts can create a temporary copy of the site for each branch or change, with its own address. It’s a convenient place to check a new version under conditions close to real before users see it. It’s important that previews work with a test database and test keys, not production. Ask the assistant to check which environment variables preview versions receive in your setup."
  ],
  [
   "Addresses in external services",
   "When moving from a local computer to a real domain, settings that are easy to forget break. In the auth service and with external sign-in providers, you must specify the addresses the user returns to after signing in. If the frontend and API are at different addresses, the server must allow requests from exactly your domain — this is the CORS setting. Make a list with the assistant of all the places where the app’s address is recorded."
  ],
  [
   "A soft launch",
   "You don’t have to open the app to everyone at once. First invite a small group of people you know who are willing to report problems. That way you see real errors, load and AI spending with few users, when any problem is easy to fix. Sign-up can be temporarily limited to invitations. Widen the circle when the main scenario works stably and the logs show no new errors for several days."
  ],
  [
   "Protect your accounts",
   "Your app is only as secure as the accounts used to manage it: the hosting, the repository, the database, the AI provider’s dashboard and the email they’re tied to. Turn on two-factor authentication everywhere. If someone helped with the project and is no longer involved, revoke their access and reissue the keys they saw. Write down where each secret is stored so that in a leak you quickly know what to change."
  ]
 ],
 "walk": {
  "title": "Walkthrough: deploying a new version with a “priority” field",
  "task": "The app is already in use. A new version adds a “priority” field to tasks with a filter by it. The change touches the database schema, the API and the interface. We need to deploy it without losing data and with the ability to roll back quickly.",
  "steps": [
   [
    "Check the migration",
    "We read the assistant’s migration. The field is added with a default value of “normal,” so old tasks immediately get a correct value, and the previous version of the code, which knows nothing about the field, keeps working. Nothing is deleted or renamed. We ask the assistant how to roll back the migration and save the answer."
   ],
   [
    "Check in a preview",
    "We deploy the branch to a preview with a test database holding a copy of the structure and test data. We apply the migration and go through the scenario: old tasks are in place, new ones are created with a priority, the filter works, tests are green. Separately we check that the server accepts a task without a priority coming from an old client."
   ],
   [
    "Make a backup and deploy",
    "Before changing production, we make sure there’s a fresh database backup and make one by hand if needed. We apply the migration, then deploy the new version of the code. We write down which commit is now on production and which was there before, so we don’t have to guess on rollback."
   ],
   [
    "Check on production",
    "We immediately go through a short scenario on the real site: sign in, task list, creating a task with a priority, the filter, the AI feature. We watch the logs and error tracking for a while after deployment. If users are active at that time, we watch for new errors that weren’t there before the release."
   ],
   [
    "Ready to roll back",
    "If something went wrong, we return the previous deployment on the hosting. Thanks to the compatible migration, the old code works with the new database, and the schema doesn’t need to be rolled back. We investigate the cause without rushing, in a preview. If all is well, a few days later we can take the next step and remove the extra temporary checks."
   ]
  ]
 },
 "faq": [
  [
   "Which hosting should I choose?",
   "If you built the project in Lovable or Replit, it’s easiest to publish it there too. For a project from Cursor or Claude Code, hosts that deploy a site straight from a repository and set environment variables in their settings will do. When choosing, check three things: whether your stack is supported, whether there’s rollback to a past deployment, and logs. Terms and prices change, so check current documentation."
  ],
  [
   "Do I need my own server?",
   "Usually not for a first project. Your own virtual server gives full control, but with it come system updates, security setup, certificates and backups — all on you. Platforms that build and run the app themselves take this work off your hands. Moving to your own server makes sense when a specific reason appears that the platform doesn’t solve."
  ],
  [
   "What if AI spending suddenly spikes?",
   "Act fast. Temporarily turn off the AI feature or lower the limits to stop the spending. Then look at the per-user spending records: one account, many new accounts or general growth. If it looks like abuse, block the accounts and tighten sign-up protection. If you suspect the key leaked, reissue it immediately. The provider’s spending cap should be set in advance."
  ],
  [
   "Does a small project need a privacy policy?",
   "If the app stores users’ data, even just an email, honestly describing what you collect, why, where you store it and whom you share it with is right at any scale. State separately that texts are processed by an external AI service. Specific requirements depend on the country and on who your users are, so for a project with a real audience, check them with a specialist."
  ]
 ]
}, "en");
