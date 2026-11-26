/* English lesson continuation (+5 min): vibe-coding-4-1 (translation of data/ext/vibe-coding/4-1.js). */
Content.ext("vibe-coding-4-1", {
 "s": [
  [
   "Rules at the database level",
   "Server-side validation is the first line of defense, but the database has its own. In the schema you can forbid empty values, make a field unique and link a task to a user with a foreign key so a task by a nonexistent author can’t be saved. Then even if a check disappears from the API code one day, the database won’t accept corrupted data. Ask the assistant: “Add NOT NULL, UNIQUE and foreign key constraints to the schema where the meaning of the data calls for them, and explain each.”"
  ],
  [
   "Lists aren’t returned whole",
   "While there are ten tasks, an endpoint that returns everything at once works great. When there are several thousand, the page will start opening slowly and the server will push unnecessary data over the network. So for any list, ask for pagination right away: a page-size parameter, a reasonable default maximum and a way to get the next batch. This is easier to build in from day one than to rework the frontend once everything is slow."
  ],
  [
   "Indexes for frequent queries",
   "An index is an internal structure in the database that helps find records by a field quickly, like a book’s alphabetical index. If the app constantly looks up tasks by user_id, an index on that field spares the database from scanning the whole table. You don’t need to understand the subtleties: just ask the assistant which queries the app runs most often and which indexes they need. Indexing every field isn’t worth it — it slows down writes."
  ],
  [
   "Transactions: all or nothing",
   "Sometimes one user action changes several records at once. For example, moving a task to another project updates the task and counters in two projects. If the server crashes in the middle, the data ends up in an inconsistent state. A transaction combines several operations so they execute entirely or not at all. When you see several database writes in a row in AI code, ask: what happens if the second one fails?"
  ],
  [
   "Delete for good or mark",
   "Before AI writes a delete endpoint, decide what deleting means. You can erase a record forever, or set a marker such as a deleted_at field and hide such records from lists. A marker lets you restore something deleted by accident, but then every query must account for it, or deleted items will resurface. If a user asks to delete their account and data, they must be truly deleted. Write the chosen rule explicitly into the task."
  ],
  [
   "Testing the API without an interface",
   "An endpoint can and should be tested before a button is connected to it. The browser’s network tab shows every request and response. For sending requests by hand, the curl utility in the terminal or a REST client — a program where you set the address, method and request body — will do. Ask the assistant to prepare a set of such requests: a correct one, one with an empty field, one with someone else’s ID. If the responses match expectations, the frontend is built on a solid foundation."
  ]
 ],
 "walk": {
  "title": "Walkthrough: comments on tasks in a tracker",
  "task": "A task tracker already has users, tasks and an API for them. We need to add comments: a member can write a comment on their task, see all comments on it and delete their own. It’s important not to break existing data and not to expose other people’s tasks.",
  "steps": [
   [
    "Describe the data",
    "We start not with code but with the schema. We ask the assistant: “Propose a comments table: which fields, types and relations are needed, which constraints and indexes. Don’t write code yet.” We expect to see the comment text with a length limit, references to the task and the author, a creation time and an index on the task, since comments are always selected for one task."
   ],
   [
    "Pin down endpoints and permissions",
    "We write down three operations: get a task’s comments, create a comment, delete a comment. For each, an access rule: reading and writing only on your own tasks, deleting only your own comment. Separately we specify status codes: 400 for empty text, 404 for a nonexistent task, 403 for someone else’s."
   ],
   [
    "Give the assistant the task",
    "We give the schema and the list of endpoints in one message and add boundaries: make the schema change a migration, don’t change existing tables, only parameterized queries, return only the needed fields from the API. We ask it first to list the files it will touch and to write code only after our agreement."
   ],
   [
    "Test with requests",
    "Without opening the interface, we send requests via a REST client or curl: a normal comment, empty text, overly long text, a comment on someone else’s task, deleting someone else’s comment. We compare the status codes and bodies with what we wrote in the second step. Any discrepancy goes back to the assistant with the specific request and the response received."
   ],
   [
    "Connect the interface and commit",
    "Only when the API behaves correctly do we ask it to add a comment list and form to the task page. We check the scenario in the browser, confirm in the network tab that the expected requests go out, and make a commit with the migration and the code together. That way the project history shows when and why the new table appeared."
   ]
  ]
 },
 "faq": [
  [
   "Which database should a beginner choose: SQL or NoSQL?",
   "For most learning and small apps, a relational database with SQL fits, such as PostgreSQL or SQLite: data with explicit relations, a clear schema and plenty of materials. Document databases are convenient for data without a rigid structure, but rules for relations and integrity more often fall on your code there. If you use a ready-made backend service, the choice is often already made for you — learn it rather than replace it."
  ],
  [
   "The assistant suggests an ORM. Do I need one?",
   "An ORM is a library that lets you work with tables as objects in code and builds safe queries itself. For a beginner it’s usually a good choice: less manual SQL and fewer chances of injection. The downside is that complex queries through an ORM can be non-obvious. Agree with the assistant on one way of working with the database for the whole project and write it into the rules, so the code doesn’t end up with three different approaches."
  ],
  [
   "Can I give AI access to the production database?",
   "It’s better not to give the assistant access to a database with real users’ data. It may run a command that deletes or changes records, and there will be no way to undo it. For development, keep a separate database with test data, and make changes to the production database through migrations you’ve read. If the assistant needs to understand the structure, show it the schema, not the data itself."
  ]
 ]
}, "en");
