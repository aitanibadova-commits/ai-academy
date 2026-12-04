/* English lesson script and theory: vibe-coding-4-2 (translation of data/scripts/vibe-coding/4-2.js; q — check questions). */
Content.script("vibe-coding-4-2", {
 "lead": "As soon as an app has users, a question arises: who are you, and what are you allowed to do. Mistakes here cost the most — a leak of other people’s data or an account takeover. We’ll look at how sign-in and access rights work, why you shouldn’t write password storage from scratch, where to keep secrets and how to check that AI didn’t leave a hole.",
 "hook": "You added sign-in to a notes app, and everything looks secure: you can’t get in without a password. But the address of an open note shows /notes/41. You change the number to 42 — and read someone else’s note. There was a login form, but there was no check on the server of whose note it is. AI easily leaves exactly such holes if you don’t ask about them.",
 "learn": [
  "Tell authentication from authorization and check both on the server for every request",
  "Connect sign-in through a proven service or library and store secrets and keys correctly",
  "Test access rights with two accounts and find requests that expose other users’ data"
 ],
 "s": [
  [
   "Who you are and what you may do",
   "These are two different questions. Authentication answers who the user is: they prove it with a password, a link from an email or signing in with an external account. Authorization answers what this user is allowed to do: read only their own notes, and edit a project only if they’re the owner. Most holes in apps aren’t in sign-in but in authorization: the user honestly signed in but got access to someone else’s data."
  ],
  [
   "Don’t reinvent sign-in",
   "Password storage, account recovery, brute-force protection — this is an area where it’s easy to make mistakes unnoticed. So sign-in is better entrusted to a proven solution: an auth service like the one in Supabase or Firebase, or a mature library for your framework. If passwords are stored on your side after all, only as a hash made with a password algorithm such as bcrypt or Argon2. A plain-text password in the database is unacceptable in any prototype."
  ],
  [
   "Session and token",
   "After sign-in, the server gives the browser a pass — a session identifier or a token — and the browser attaches it to every request. The pass is conveniently kept in a cookie with the HttpOnly and Secure flags: then scripts on the page can’t read it, and it’s only sent over HTTPS. Ask AI to explain where the pass is stored in your app, how long it lives and what happens on sign-out."
  ],
  [
   "A check on every request",
   "Hiding the Delete button from others is an interface convenience, not protection. A request to the API can be sent by hand, bypassing the button. So every endpoint on the server checks for itself: the user is signed in, and the record belongs to them or they have the required role. If not — 401 or 403. If you use a ready-made backend, the same logic is set by access rules at the database level, such as Row Level Security policies."
  ],
  [
   "Secrets don’t reach the browser",
   "The database password, keys for payment and AI services, a backend service’s service key — these are secrets. They’re kept in environment variables on the server, in a .env file only locally, and that file is added to .gitignore so it doesn’t get into the repository. Anything that ends up in frontend code is visible to every user. If a secret has ever appeared in public code or in a chat, deleting it isn’t enough — the key must be reissued."
  ],
  [
   "How to give AI the task",
   "Phrase access rules explicitly, as requirements. For example: “A user sees and changes only their own notes. A project owner can invite members; a member can only read. Check permissions on the server in every endpoint; on refusal return 403. Take secrets only from environment variables.” And add a request: after the changes, list all endpoints and for each one which permission check it performs."
  ],
  [
   "The two-account test",
   "The most useful check takes ten minutes. Create two accounts. Under the first, create a record and note its address or ID. Under the second, try to open, change and delete that record, substituting the ID into the address and into requests. Look in the network tab of the developer tools at what the API returns. Any response other than a refusal is a hole that must be closed before publishing."
  ]
 ],
 "sx": [
  [
   "Roles and least privilege",
   "When there are several roles, such as user, moderator and administrator, describe in one table who can do what and give it to AI as a requirement. The principle of least privilege: each role gets only what it needs to work. Administrative actions are checked on the server just as strictly as the rest, not merely by hiding a section in the menu."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Authentication and authorization",
   "head": [
    "",
    "Authentication",
    "Authorization"
   ],
   "rows": [
    [
     "Question",
     "Who are you?",
     "What may you do?"
    ],
    [
     "When",
     "At sign-in",
     "On every data request"
    ],
    [
     "Solved by",
     "An auth service, a password, signing in with an account",
     "Checking the owner and role on the server"
    ],
    [
     "Typical mistake",
     "Weak password storage",
     "Access to someone else’s record by its id"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "Checking the owner before deleting",
   "text": "app.delete('/api/notes/:id', requireAuth, async (req, res) => {\n  const note = await notes.findById(req.params.id);\n  if (!note) return res.status(404).end();\n  // signed in doesn’t yet mean the note is theirs\n  if (note.userId !== req.user.id) return res.status(403).end();\n  await notes.remove(note.id);\n  res.status(204).end();\n});"
  },
  {
   "kind": "split",
   "title": "Where a secret key lives",
   "bad": "const API_KEY = 'sk-...';  // right in the page code\nThe key is visible to anyone who opens the developer tools, and it ends up in the repository.",
   "good": "The key is in an environment variable on the server.\nLocally — in .env, which is added to .gitignore.\nThe browser calls your API, and the API calls the external service.\nA leaked key is reissued immediately.",
   "note": "Everything sent to the browser is public. Secrets live only on the server."
  }
 ],
 "cs": {
  "title": "Example: a team task board",
  "before": "AI built sign-in and hid other teams’ projects from the list. But any team’s tasks opened via a project’s direct address, and any signed-in user could delete a task by sending a request by hand.",
  "after": "They described access rules in a roles table and asked AI to add a project-membership check to every endpoint and list the checks. Then they ran the two-account test on all addresses.",
  "result": "Other teams’ projects return 403 at their direct address, deleting is available only to the owner, and the list of endpoints with their checks became part of the project documentation."
 },
 "err": [
  "Treating a hidden button or menu section as protection — an API request can bypass the interface",
  "Checking only that the user is signed in, not that the record belongs to them",
  "Keeping keys and passwords in code or the repository instead of server environment variables",
  "Writing password storage from scratch instead of using a proven auth service or library"
 ],
 "why": "The browser is fully under the user’s control: they can change any request and read any page code. Protection only works where the user can’t reach — on the server and in database rules. Checking permissions on every request and keeping secrets out of the browser close both main paths of leakage.",
 "q": [
  [
   "What does authorization answer?",
   [
    "Who the user is",
    "How fast the server responds to this user",
    "Which browser and device are used to sign in",
    "What this user is allowed to do"
   ],
   3,
   "Most holes are in authorization, not sign-in."
  ],
  [
   "Is hiding the Delete button from other users enough protection?",
   [
    "No — the server must check ownership, since requests can bypass the interface",
    "Yes, if the button isn’t in the interface",
    "Yes, as long as it’s hidden in the mobile version as well",
    "Yes, if the site uses HTTPS"
   ],
   0,
   "Every endpoint checks permissions itself."
  ],
  [
   "How should passwords be stored if you store them yourself?",
   [
    "In plain text",
    "Only as a hash made with a password algorithm like bcrypt or Argon2",
    "Encoded in Base64 so they can’t be read at a casual glance at the database",
    "As an MD5 hash for fast checks at login"
   ],
   1,
   "A plain-text password in the database is unacceptable in any prototype."
  ],
  [
   "What’s the quickest way to find access holes?",
   [
    "Read the code of the login pages",
    "Ask the assistant if it’s secure and have it list every place in the code it has checked",
    "Test with two accounts, trying to open and change one account’s records from the other",
    "Check that pages don’t open without logging in"
   ],
   2,
   "Any response other than a refusal is a hole."
  ]
 ]
}, "en");
