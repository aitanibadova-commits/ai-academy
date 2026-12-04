/* English lesson script and theory: vibe-coding-6-1 (translation of data/scripts/vibe-coding/6-1.js; q — check questions). */
Content.script("vibe-coding-6-1", {
 "lead": "The final module is your own project: a web application with a language model at its core. Everything from the course comes together here: framing the task, frontend, backend, authentication, the AI API, debugging and tests. In this lesson we look at how to choose an idea you can handle, describe it in a short spec, plan the architecture and build the app in small working steps.",
 "hook": "You open Lovable or Cursor and write: “Make an AI assistant for learning languages with flashcards, a chat, statistics and a subscription.” An hour later you have a beautiful interface where half the buttons do nothing, the chat replies with a placeholder, and when asked to “finish it,” the assistant rewrites what already works. The project didn’t fail — it just had no plan.",
 "learn": [
  "Choose an AI app idea you can handle and narrow it to a minimal version with one main scenario",
  "Write a one-page spec and a plan by which the AI assistant builds the app step by step",
  "Design the model’s role in the app: what it does, what code checks and what happens on failure"
 ],
 "s": [
  [
   "An idea with clear value",
   "A good first-project idea solves one concrete task where a model is genuinely useful: turns meeting notes into a task list, helps draft a reply to a routine email, breaks a recipe down into a shopping list. Test the idea with a question: who is the user, what work do they do now, and what will the app do for them? If the answer takes more than two sentences, the idea is still too broad."
  ],
  [
   "A minimal version",
   "An MVP — minimum viable product — contains one main scenario from start to finish, and it truly works. For a meeting assistant, that’s sign-in, pasting the notes text, a task list from the model, editing and saving. Statistics, teams, payments and themes go on the “later” list. One feature people can use is better than ten that are only drawn."
  ],
  [
   "A one-page spec",
   "Before code, write a short document: who the app is for, the main scenario step by step, what data is stored, what the model does, what definitely isn’t in the first version. You can draft it together with AI: ask it to ask you clarifying questions, then compile the answers into a spec. You’ll give this document to the assistant at the start of every session, and it will stop inventing the product for you."
  ],
  [
   "Architecture from the course",
   "The scheme is assembled from familiar parts. Frontend — pages and forms. Backend — an API with permission checks. Database — users and their records. The model call — only through your backend, with the key in an environment variable, limits and answer-format validation. If you work in Lovable or Replit, the service provides part of this ready-made, but you still set the access rules and where the model is called."
  ],
  [
   "The model’s role in the product",
   "Describe what exactly the model does and what the code does after it. For example: the model receives the notes text and returns JSON with a task list — title, owner and due date if mentioned. The code validates the format, and the user sees a draft and can correct it before saving. The model makes mistakes, so its result is a suggestion, not a final decision. And think through what the user sees if the model is unavailable."
  ],
  [
   "Vertical slices",
   "Build not in layers — first the whole interface, then the whole backend — but in slices: each step adds a small scenario that works from the button to the database. The first slice is sign-in and an empty list. The second is saving a record by hand. The third is calling the model. After each slice you check in the browser, run the tests and commit. If something goes wrong, rolling back costs only one step."
  ],
  [
   "Project rules",
   "Gather the agreements into an instructions file the assistant reads in every session: the stack, folder structure, where secrets are kept, how permissions are checked, that tests run after changes, that dependencies are added only by agreement. Add a link to the spec there too. This is what you practiced separately in previous modules, now gathered in one place."
  ]
 ],
 "sx": [
  [
   "When AI isn’t needed",
   "Not every feature should be given to the model. Sorting, filters, summing totals and format validation are done with ordinary code — fast, free and always the same. The model is needed where the task is about understanding text or generating it: summarize, classify, extract meaning, suggest wording. A clear boundary between these parts makes the app cheaper and more reliable."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A one-page spec",
   "text": "Product: a meeting follow-up assistant.\nFor whom: leads of small teams.\nMain scenario: sign in → paste meeting notes →\n  the model suggests tasks → edit → save.\nData: user, meeting, task (text, owner, due date).\nModel: notes in, JSON with a task list out.\nIf the model is unavailable: a message and adding tasks by hand.\nNot in the MVP: teams, integrations, payments.\nStack and rules: see the project instructions file."
  },
  {
   "kind": "flow",
   "title": "A plan for building in slices",
   "steps": [
    "Sign-in and an empty list of meetings",
    "Creating a meeting and tasks by hand",
    "Calling the model via the backend and validating JSON",
    "Editing the task draft and saving",
    "Tests for the main scenario and access rights"
   ]
  },
  {
   "kind": "split",
   "title": "The project’s first prompt",
   "bad": "Make an AI assistant for meetings with all the necessary features.",
   "good": "Here are the project spec and rules.\nFirst propose a folder structure and data schema.\nThen implement only slice 1: sign-in and an empty list of meetings.\nDon’t connect the model yet. After the slice, run the tests and describe how to check it by hand.",
   "note": "The spec sets the goal, the slice the size of the step, and the check the point where you decide again."
  }
 ],
 "cs": {
  "title": "Example: a meeting follow-up assistant",
  "before": "The first attempt was one prompt for the whole app: a beautiful interface, a placeholder chat, tasks that didn’t save, and the model called from the browser with the key in the code.",
  "after": "They narrowed the idea to one scenario, wrote a spec and project rules, and built the app in four slices with a check and a commit after each. The model call moved to the backend with JSON validation.",
  "result": "The main scenario works end to end, the model’s result can be corrected before saving, and new features are added as separate slices without breaking old ones."
 },
 "err": [
  "Starting with a long list of features instead of one main scenario that works end to end",
  "Building the whole interface first and putting off logic and data until later",
  "Saving the model’s answer as the final result without validation and the option to edit",
  "Not thinking through what the user sees if the AI API is unavailable or returns an error"
 ],
 "why": "The assistant handles bounded tasks well and holds a large, vague idea poorly. A spec and rules give it stable context, slices keep each step small and checkable, and a clear model role separates the probabilistic part from reliable code. As a result, the project grows without falling apart.",
 "q": [
  [
   "What should a first AI-app MVP contain?",
   [
    "One main scenario that truly works end to end",
    "As many features as possible, to learn at once which ones users need",
    "A finished interface for every screen",
    "Sign-up and payments"
   ],
   0,
   "One feature people can use beats ten that are only drawn."
  ],
  [
   "What is a vertical slice?",
   [
    "The complete interface of every app screen built first",
    "A small scenario that works from the button to the database",
    "One database table with every field",
    "A complete backend without an interface"
   ],
   1,
   "After each slice: browser check, tests and a commit."
  ],
  [
   "How should the model’s output be treated in the product?",
   [
    "As the final decision, saved straight to the database",
    "As something to hide from the user, showing only the result after moderator review",
    "As a suggestion the code validates and the user can edit",
    "As a draft that a moderator always edits"
   ],
   2,
   "The model makes mistakes, so its output is a draft to check."
  ],
  [
   "Which task is better done with ordinary code rather than the model?",
   [
    "Summarizing meeting notes",
    "Classifying feedback by topic",
    "Suggesting wording",
    "Sorting and summing totals"
   ],
   3,
   "Ordinary code is fast, free and always the same."
  ]
 ]
}, "en");
