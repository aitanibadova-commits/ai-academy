/* English lesson script and theory: vibe-coding-4-1 (translation of data/scripts/vibe-coding/4-1.js; q — check questions). */
Content.script("vibe-coding-4-1", {
 "lead": "While an app lives only in the browser, data disappears on reload, and each user has their own. To store data reliably and share it, you need a backend: a server with an API and a database. In this lesson we look at how they work, how to give an AI assistant a backend task and what you must check in the code it writes.",
 "hook": "You built a task tracker, and it works great — until you open it on your phone. It’s empty there: everything was stored in the laptop’s browser. You ask AI to “add a database,” and in a minute it produces a dozen files, tables and some routes. It works, but you don’t understand where the data lives, who can read it and what will break when there are two users.",
 "learn": [
  "Explain how the browser, the API and the database exchange data in your app",
  "Give AI a backend task: data schema, endpoints, access rules, input validation",
  "Check API code for the main risks: concatenated SQL, missing validation and extra fields in responses"
 ],
 "s": [
  [
   "Three layers of an app",
   "The frontend is what runs in the browser: buttons, forms, lists. The backend is a program on the server that accepts requests and decides what can be done. The database stores data and survives reloads and device changes. The browser never goes to the database directly: it asks the backend, which checks permissions and then accesses the database. This boundary is the main place where your data is protected."
  ],
  [
   "What an API is",
   "An API is the contract by which the frontend talks to the backend. Each operation is an endpoint: an address plus a method. By the REST convention, GET reads data, POST creates, PUT or PATCH modifies, DELETE removes. For example, GET /api/tasks returns the task list, and POST /api/tasks creates a new one. Data is usually passed in JSON format — a text representation of objects that both the browser and the server understand."
  ],
  [
   "Status codes tell the truth",
   "Besides data, the server returns a status code. 200 means success, 201 created, 400 the request is invalid, 401 the user isn’t signed in, 403 signed in but without permission, 404 not found, 500 a server error. If AI wrote an API that answers every problem with 200 and an error message inside, the frontend can’t react properly. Ask explicitly: return correct codes and a clear error message."
  ],
  [
   "The data schema first",
   "Before code, describe which entities the app has and how they’re related. User, task, project: a task has an author and a project, a project has an owner. Ask AI to propose a table schema with fields, types and relations and explain each decision. A schema is easy to fix on paper and expensive once data is already in the database. A good question for the assistant: which queries will the app run most often, and does this schema suit them?"
  ],
  [
   "A ready-made backend or your own",
   "There are two paths. The first is services that provide a database, authentication and an API out of the box, such as Supabase or Firebase; such combinations are often connected in Lovable and Replit. The second is your own server, for example on Node.js, which AI writes in Cursor or Claude Code. A ready service is faster to start; your own server is more flexible. In both cases you’ll have to think through the data access rules yourself: the service won’t guess them."
  ],
  [
   "Never concatenate SQL",
   "The most dangerous mistake in database code is building a query by concatenating strings with user input. Then specially crafted text in a search field turns into a command for the database: this is called SQL injection. The right way is parameterized queries, where data is passed separately from the query text, or an ORM, a library that does this for you. Look in AI code for queries built with a plus sign or a template string with a variable inside."
  ],
  [
   "The server doesn’t trust the client",
   "Checks in a frontend form are convenient for the user but don’t protect anything: a request to the API can be sent bypassing the form. So the backend re-checks everything that arrives: required fields, types, length, allowed values. Ask AI to add server-side validation for every endpoint and return 400 with a clear reason. And one more check: the API should return only the needed fields, not the whole database record."
  ]
 ],
 "sx": [
  [
   "Migrations instead of manual edits",
   "The database structure changes along with the app: a field is added, a new table appears. Doing this by hand in the database dashboard is risky — later nobody remembers what changed and when. Migrations are files describing schema changes that are kept in the project and applied in order. Ask AI to make every schema change a migration and not to drop columns with data without your explicit consent."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A request’s path from button to database",
   "steps": [
    "The user clicks Save in the browser",
    "The frontend sends POST /api/tasks with JSON",
    "The backend validates input and user permissions",
    "The backend writes the record with a parameterized query",
    "A 201 response with the created task returns to the browser"
   ]
  },
  {
   "kind": "split",
   "title": "A backend task: vague vs concrete",
   "bad": "Add a database so tasks are saved.",
   "good": "Add task storage in a database.\nEntities: user, task (title up to 200 characters, done, created_at, user_id).\nEndpoints: GET, POST, PATCH, DELETE /api/tasks — only the user’s own tasks.\nServer-side validation, codes 400/401/404, parameterized queries.\nShow the schema and file list first; code after my okay.",
   "note": "A concrete task sets boundaries: what to store, who sees what and how the API behaves on error."
  },
  {
   "kind": "code",
   "title": "An endpoint with a parameterized query",
   "text": "// GET /api/tasks — the current user’s tasks\napp.get('/api/tasks', requireAuth, async (req, res) => {\n  const rows = await db.all(\n    'SELECT id, title, done FROM tasks WHERE user_id = ?',\n    [req.user.id] // data separate from the query text\n  );\n  res.json(rows);\n});\n\n// Dangerous: 'SELECT ... WHERE title = ' + req.query.q"
  }
 ],
 "cs": {
  "title": "Example: a family shopping list",
  "before": "The shopping list was stored in the browser. When it was opened on a second phone, it was empty, and after clearing the cache everything disappeared. Asked to “make a database,” AI generated a table with no link to the user.",
  "after": "First they asked AI to describe the schema: family, member, item linked to the family. Then — endpoints checking that the user belongs to the family, server-side validation and parameterized queries. Each step was checked with a request from the browser.",
  "result": "The list syncs between devices, other families can’t see each other’s lists, and the server rejects an empty or overly long item name with a clear message."
 },
 "err": [
  "Asking to “add a database” without a data schema — AI will invent a structure that’s hard to change later",
  "Building an SQL query by concatenating strings with user input instead of parameters",
  "Validating data only in the frontend form and fully trusting whatever reaches the API",
  "Returning the whole database record from the API, including internal and other users’ fields"
 ],
 "why": "The backend is the only place a user can’t change in their own browser. So all checks and access rules that truly protect data live on the server. When you give AI the schema, endpoints and rules in advance, it builds code around these boundaries instead of inventing them on the fly.",
 "q": [
  [
   "Why doesn’t the browser access the database directly?",
   [
    "The browser is too slow to work with a database",
    "Databases don’t accept requests over HTTPS",
    "The backend must check permissions and validate data before touching the database",
    "It’s just a developer convention with no technical reason behind it"
   ],
   2,
   "This boundary is the main place where your data is protected."
  ],
  [
   "Which HTTP method creates a new record by REST convention?",
   [
    "GET",
    "PATCH",
    "HEAD",
    "POST"
   ],
   3,
   "GET reads, POST creates, PUT or PATCH modifies, DELETE removes."
  ],
  [
   "How do you prevent SQL injection?",
   [
    "Use parameterized queries or an ORM instead of concatenating strings",
    "Hide the database address from users",
    "Use a longer password",
    "Validate only in the browser before the form is sent, so bad input never reaches the server"
   ],
   0,
   "Data must be passed separately from the query text."
  ],
  [
   "Why repeat validation on the server if the form already checks input?",
   [
    "Re-checking speeds up the server’s response",
    "Requests to the API can be sent bypassing the form",
    "Forms can’t validate complex rules like a date format",
    "Without server checks the API won’t accept JSON"
   ],
   1,
   "The backend re-checks everything that arrives."
  ]
 ]
}, "en");
