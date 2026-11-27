/* English lesson continuation (+5 min): vibe-coding-6-1 (translation of data/ext/vibe-coding/6-1.js). */
Content.ext("vibe-coding-6-1", {
 "s": [
  [
   "Test the prompt before the code",
   "Before building an app around a model, make sure the model can handle the task at all. Take five to ten real examples of input data and run them in an ordinary chat with the system instruction you plan to use. If the result is poor even by hand, no interface will save it: change the instruction or narrow the task. If it’s good, you already have a prompt and a first set of test inputs."
  ],
  [
   "The prompt is part of the code",
   "The system instruction shouldn’t be hidden in the middle of a function as a long string. Move it into a separate file in the project, keep it in git and change it deliberately, like any other code. Then you can see when and how the instruction changed, and if answers get worse you can return to a previous version. Ask the assistant to do exactly this and not to edit the instruction in passing during other tasks without your knowledge."
  ],
  [
   "A model stub at the start",
   "In the first slices you don’t need the real model. Make a stub that returns a predefined answer in the same format as the model. That way you build the interface, saving and permissions without spending money or waiting for an answer at every check. Then the stub is swapped for the real call with one setting. Bonus: the same stub is useful in tests and lets you check how the interface behaves on error."
  ],
  [
   "An interface for a draft",
   "The model’s result is a suggestion, and the interface should show that. Label the text as generated and worth checking. Let the user correct the result before saving and request a new version. While waiting, show that work is in progress, and on error show what happened and what can be done. Such an interface removes the disappointment of the model’s inevitable misses: the user sees they’re in control."
  ],
  [
   "A plan file for sessions",
   "Between sessions the assistant forgets what’s already been done. Keep a plan file in the project: the list of slices, marks for finished ones, the current step and known problems. At the start of each session, ask it to read the plan along with the spec, and at the end to update it. Then a new session starts with an understanding of where you are, rather than with the assistant trying to reinvent the architecture or redo finished work."
  ],
  [
   "Only the data the model needs",
   "Design in advance which data goes to the model. To analyze meeting notes, the notes text is needed, but not participants’ emails, IDs or the history of all meetings. The less extra in the request, the lower the spending, the lower the risk of leakage and the easier it is to explain to the user what happens to their data. Write this in the spec as a separate line: which fields are sent to the provider and which never are."
  ]
 ],
 "walk": {
  "title": "Walkthrough: from idea to plan — recipes to a shopping list",
  "task": "The idea: the user pastes the text of a recipe or several recipes, and the app compiles one shopping list, grouping products by store section. We need to go from the idea to a plan with which you can open Cursor or Lovable and start the first slice.",
  "steps": [
   [
    "Formulate the value",
    "We write it in two sentences: a person plans a week of cooking and spends time writing out products from several recipes. The app turns the recipes into one list, merges duplicates and sorts by section. If the wording sprawls into a paragraph with a chat, calories and delivery, we go back and cut."
   ],
   [
    "Test the model by hand",
    "We take several real recipes, including awkward ones: with quantities in cups and spoons, with the words “to taste,” with the same products in different recipes. In a chat with the model we try an instruction with a JSON format: product, quantity, unit, section. We see where the errors are, fix the instruction and save the recipes as a test set."
   ],
   [
    "Write the spec",
    "On one page: who the app is for, the main scenario step by step, what’s stored — user, list, items. What the model does — parses the text into JSON. What the code does — validates the format, combines identical products, sorts by section. What isn’t in the first version: delivery, prices, shared access."
   ],
   [
    "Cut into slices",
    "Slice one — sign-in and an empty lists page. Two — adding items by hand and saving. Three — parsing a recipe with a model stub, with editing of the result. Four — the real model call through the backend with limits. Five — merging several recipes. Each slice ends with a browser check and a commit."
   ],
   [
    "Prepare the first session",
    "We create a project rules file and a plan file with the slices. The first message to the assistant: read the spec, the rules and the plan, ask clarifying questions, then propose a project structure and a list of files for the first slice; don’t write code yet. That way the assistant starts with an understanding of the whole project rather than generating an interface at random."
   ]
  ]
 },
 "faq": [
  [
   "What should I choose for the project: Lovable, Replit or Cursor?",
   "Lovable and Replit are convenient for a quick start: the interface, hosting and often a database are available immediately, and edits happen in one window. Cursor and Claude Code work with the project on your computer and give more control over code, git and tests. A sensible path is to choose what you already worked with confidently in the course. If you need more control later, the project can be moved through a repository."
  ],
  [
   "A similar app already exists. Is it worth building my own?",
   "For a learning project — absolutely. Your goal is to go all the way from idea to launch and iterations, and a familiar task even helps: it’s clear what a good result should look like. If you’re thinking of a product, look at how existing solutions are inconvenient for specific people you know. A narrow audience with a concrete pain is a good starting point."
  ],
  [
   "Should I build payments and a subscription right away?",
   "Usually not for the first version. Payments add a lot of work and responsibility: a payment service, error handling, refunds, legal questions. First make sure the main scenario is used and brings value. Meanwhile, keep AI spending in check with per-user limits and a spending cap at the provider. Payments are a good task for one of the next iterations."
  ],
  [
   "The assistant suggests a different stack. Should I agree?",
   "Ask why it suggests that one and how it’s better for your task. If the reason is weighty and you haven’t started yet, you can agree. If the project is already underway, switching stacks midway is almost always more expensive than it seems. Lock the stack into the project rules so the assistant doesn’t drag new frameworks and libraries into the code along the way."
  ]
 ]
}, "en");
