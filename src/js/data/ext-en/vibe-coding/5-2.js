/* English lesson continuation (+5 min): vibe-coding-5-2 (translation of data/ext/vibe-coding/5-2.js). */
Content.ext("vibe-coding-5-2", {
 "s": [
  [
   "The order of reading a diff",
   "Don’t start a review with the first line of the first file. First look at the list of changed files: does it match the task? If you asked to fix a form and the build settings and database schema changed, that’s already a question for the assistant. Then read the most important file, where the logic is concentrated, and only then the supporting ones. Look at tests last: compare what they check with what you asked to be done."
  ],
  [
   "Swallowed errors",
   "Look separately for error handling. The dangerous pattern looks like this: the code catches an exception and does nothing, or logs it to the console and carries on as if nothing happened. Then a save failure turns into silent data loss. For every place an error is caught, ask: will the user learn something went wrong, and will you? If not, that’s a review comment."
  ],
  [
   "A copy instead of reuse",
   "The assistant often solves a task by copying a similar piece of code instead of using an existing function. It works today, but tomorrow you’ll fix a bug in one copy and forget the other. The sign is lines in the diff that almost match ones already in the project. Ask: “Is there a function in the project that already does this? Use it instead of creating a new one.” This makes the code shorter and simpler for the next edits."
  ],
  [
   "Database schema changes",
   "Read migrations most carefully of all, since a mistake there affects data, not just code. Look for dropped columns and tables, renames, field type changes and a new required field without a default: on a table that already has records, such a migration may fail or corrupt data. Ask the assistant what will happen to old records and whether this migration can be rolled back. If the answer is unclear, test the migration on a copy of the database."
  ],
  [
   "A commit as the result of review",
   "When a change is accepted, record it with a commit and a clear message: what was done and why, not “edits” or “fix.” A month later these messages are exactly how you’ll find when strange behavior appeared. You can ask the assistant to propose a message from the diff, but read it: it should contain what actually changed. If one message can’t hold one idea, maybe the change should have been split."
  ],
  [
   "Review in visual builders",
   "In builders like Lovable and Replit, changes are often applied immediately, and the diff isn’t prominent. Use what’s available: version history with the ability to go back, and syncing the project with a repository if the service supports it. Then every change is visible as a commit and can be read just as in an editor. If you can’t view the diff, ask the assistant to list the changed files and summarize the changes."
  ]
 ],
 "walk": {
  "title": "Walkthrough: reviewing a CSV export of tasks",
  "task": "The assistant added a button to the tracker that exports tasks to a CSV file, which opens in spreadsheets. The change touched five files. We need to review it before committing: make sure the export does exactly what was asked and doesn’t expose anything extra.",
  "steps": [
   [
    "The file list and size",
    "We look at which files changed: a new export endpoint, a button on the page, a helper function and, unexpectedly, the dependencies file and the shared stylesheet. We write down two questions: why a new library, and why did the shared styles change? The rest is expected. The size is small, so the change doesn’t need splitting."
   ],
   [
    "Permissions and data",
    "We open the export endpoint. We check that it requires sign-in and selects only the current user’s tasks, not all tasks in the database. We look at which fields go into the file: we need the title, status and date, while internal fields and other users’ IDs don’t belong there. We check that the database query is parameterized."
   ],
   [
    "Edge cases",
    "We ask the assistant questions about the code: what happens with an empty task list, with a comma or quote in a title, with a line break inside a title. Separately we ask about values starting with an equals sign: spreadsheet programs may treat them as a formula. We ask it to show where in the code this is handled, and if nowhere, to add it."
   ],
   [
    "The dependency and extra edits",
    "We ask why a new library was needed. If generating CSV fits in a few lines, we ask it to do without; if it’s really needed, we check the name against the official documentation. We roll back the shared-style change and ask for it to become a separate task: it has nothing to do with the export."
   ],
   [
    "A second look and a commit",
    "We give the final diff to an AI reviewer in a new session with criteria: permissions, field leakage, error handling, edge cases. We check every one of its comments ourselves. Then we try the export in the browser under two accounts and make a commit with a message saying that only the user’s own tasks are exported and which fields the file includes."
   ]
  ]
 },
 "faq": [
  [
   "How much time should I spend on review?",
   "Enough that you can explain the change in your own words. For a small task that’s usually a few minutes: the file list, the logic, a security pass. If review drags on, it’s a sign the change is too big or unclear, and it’s better to split or simplify it. Changes to authentication, payments, the database schema and data deletion deserve the most attention."
  ],
  [
   "What if I barely understand the code?",
   "That’s normal at the start. Ask the assistant to walk through the diff and explain each block in plain words: what it does, why it’s needed, what happens without it. Even without deep knowledge of the syntax, you can check the main things: do the files match the task, are there keys in the code, are permissions checked, was anything important removed. With each review there will be fewer unfamiliar constructs."
  ],
  [
   "Can I fully entrust review to AI?",
   "No — an AI reviewer is a helper, not a replacement for you. It may miss a problem it can’t see without product context, and it may confidently point to a problem that isn’t there. Only you know what exactly was supposed to change and which rules apply in the project. A sensible split: AI finds candidate problems, you decide which are real and accept the change."
  ],
  [
   "The assistant applies edits itself. How do I review then?",
   "In agent mode the assistant changes files itself, but that doesn’t prevent review: look at the final diff in git before committing. A convenient rhythm is to let the agent work on one small task, then stop, read the changes and commit or roll back. If the tool lets you confirm each change, turn that on for risky parts of the project, such as authentication and migrations."
  ]
 ]
}, "en");
