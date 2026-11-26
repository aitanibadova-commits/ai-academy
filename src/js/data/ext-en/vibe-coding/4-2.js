/* English lesson continuation (+5 min): vibe-coding-4-2 (translation of data/ext/vibe-coding/4-2.js). */
Content.ext("vibe-coding-4-2", {
 "s": [
  [
   "Public and service keys",
   "Ready-made backend services often have two kinds of keys. The public one is meant for the browser and is visible to everyone, so the database’s access rules must protect the data. The service key bypasses those rules and lives only on the server. A dangerous beginner mistake is to turn off the rules because “nothing worked” with them, or to put the service key in the frontend. Ask the assistant to show which key is used where and whether rules are enabled for every table."
  ],
  [
   "Sign-in error messages",
   "Error text can give away too much too. If a login form answers “no such email” in one case and “wrong password” in another, anyone can check whether a specific person is registered in your app. A uniform message is safer: “wrong email or password.” The same goes for account recovery: “if such an address exists, we’ve sent an email.” Check these texts in AI code — the assistant often makes them too detailed out of concern for convenience."
  ],
  [
   "Protection against password guessing",
   "A login form can be attacked automatically by trying passwords one after another. The protection is rate limiting: after several failed attempts in a row, requests from that address or for that account are temporarily rejected. Auth services usually do this themselves, and for your own server there are ready-made rate-limiting libraries. Ask the assistant directly: what happens if a hundred wrong passwords are sent to sign-in in a row?"
  ],
  [
   "Signing out and changing the password",
   "Signing out must not just remove buttons from the screen but invalidate the pass. Check it: copy a request from the network tab, sign out and repeat it — the server should answer 401. When a password is changed, it’s sensible to end the user’s other sessions, since passwords are often changed when a break-in is suspected. If you use long-lived tokens, ask the assistant how they’re revoked in your setup."
  ],
  [
   "A random id isn’t protection",
   "AI sometimes suggests replacing record numbers with long random identifiers so they can’t be guessed. That’s useful: neighboring numbers can no longer be tried. But it’s no substitute for a permission check. Links get forwarded, they stay in browser history and in logs, and then anyone with the address can open the record. A random identifier supplements the ownership check on the server; it doesn’t replace it."
  ],
  [
   "Cookies and other sites",
   "When the pass is in a cookie, the browser attaches it to requests to your site automatically, even if a foreign page initiated the request. The CSRF attack is built on this: the user opens an outside site, and it sends a request to your app on their behalf. The cookie’s SameSite attribute protects against this, and for important actions so do special one-time tokens. Ask the assistant to explain how your app is protected against CSRF, and don’t accept the answer “it isn’t, it’s not needed.”"
  ]
 ],
 "walk": {
  "title": "Walkthrough: shared access to a task list",
  "task": "In an app, each user has their own task lists. We need to add invitations: a list owner invites another user by email, and that user gets read-only access. The owner can revoke access. Other users still can’t see other people’s lists.",
  "steps": [
   [
    "Write the permissions as a table",
    "Before talking to the assistant, we make a table: rows are actions, columns are roles. The owner reads, changes and deletes the list and manages members. A reader only reads. An outsider can do nothing and gets a refusal on any attempt. Such a table removes ambiguity that AI would otherwise fill in at its own discretion."
   ],
   [
    "Describe the data and checks",
    "We ask the assistant to add a list-members table with references to the list, the user and the role. The requirement: every endpoint for the list and its tasks checks on the server that the current user is the owner or a member with the needed role. If you’re on a ready-made backend service, the same rules are written as table access policies."
   ],
   [
    "Ask for a report on the checks",
    "After the changes we ask the assistant to list all endpoints related to lists and tasks and name the permission check for each. Separately we ask which old endpoints it changed. We look especially at removed lines in the diff: when adding a new role, it’s easy to accidentally weaken the old ownership check."
   ],
   [
    "Test with three accounts",
    "We create an owner, a reader and an outsider. As the reader, we try to change and delete a task and to invite someone else, sending requests both through the interface and by hand. As the outsider, we try to open the list by its direct address. Then the owner revokes access, and we check that the reader loses it immediately, even if their page is already open."
   ],
   [
    "Lock in the result",
    "We save the permissions table in the project documentation and ask for the three-account scenarios to become an automated test, so the next edit doesn’t quietly weaken the check. We check the email invitation for a non-obvious case: what if the address isn’t among the users? The response must not reveal whether the person is registered."
   ]
  ]
 },
 "faq": [
  [
   "Do I need sign-in with Google and other accounts?",
   "Signing in with an external account is convenient for users and spares you from storing passwords. Auth services usually enable it with a few settings. But remember two things: in the external provider’s settings you must specify the exact addresses of your app where it returns the user after sign-in, and permissions inside the app are still checked by you. Signing in with Google answers “who are you,” but not “what may you do.”"
  ],
  [
   "Can I store a token in localStorage?",
   "It’s commonly done, but this method has a weakness: any script on the page can read localStorage. If foreign code gets injected into the site, for example through unescaped output of user text, the token goes to the attacker. A cookie with the HttpOnly flag isn’t accessible to scripts. If your auth service stores the token its own way, don’t rework it blindly — ask the assistant what risks the current setup has and how they’re covered."
  ],
  [
   "A key got into git. Is deleting it from the code enough?",
   "No. Old commits keep the key, and the repository may have been copied or read before deletion. The main action is to immediately reissue the key with the provider so the old one stops working, and update the environment variables. Then check the service’s dashboard for suspicious usage. Cleaning git history is an additional measure, not a substitute for reissuing."
  ],
  [
   "How do I assign the first administrator?",
   "Don’t make the administrator role something that can be chosen at sign-up or passed in a request: a user can easily supply such a field themselves. The first administrator is usually assigned by hand — by a change in the database or a separate command on the server that only you run. Ask the assistant to do exactly that, and check that the API never accepts a role from an ordinary user’s request body."
  ]
 ]
}, "en");
