/* English lesson continuation (+5 min): vibe-coding-1-1 (translation of data/ext/vibe-coding/1-1.js). */
Content.ext("vibe-coding-1-1", {
 "s": [
  [
   "One request, different answers",
   "If you ask the assistant the same question twice, the code will almost certainly differ. That’s normal: the model chooses a likely continuation anew each time, and there are usually several paths to a solution. The practical conclusion: save a good result right away, with a commit or a restore point, rather than hoping to repeat it with the same prompt. Conversely, if an answer came out strange, sometimes it’s enough to ask again in a new conversation to get a simpler option."
  ],
  [
   "The model’s knowledge has a date",
   "The model was trained on data collected up to a certain point. Libraries keep changing after that: new functions appear, old ones are deprecated. So the assistant may confidently write code for a previous version of a tool. A simple rule helps: name the library version from your project and ask it to write for exactly that. And if code doesn’t build because of an unfamiliar function, attach a fragment of the current documentation and ask it to check the solution against it."
  ],
  [
   "How an agent finds what it needs",
   "An agent doesn’t hold the whole project in its head. It searches for files by name and by words in the code, opens what it finds and decides what to read next. If the project has two similar functions, it may find the wrong one. So name files and functions directly: “the edit is needed in cart.js, in the calculateTotal function.” This saves context and reduces the risk of the agent fixing the wrong place. The more precise the address, the less guessing."
  ],
  [
   "The agent’s permissions",
   "An agent can run commands, which means it can install a package, delete a file or change git history. Most agents can ask for confirmation before such actions, and for a beginner it’s better to keep these prompts on. Read a command before allowing it: if you don’t understand what it does, ask about it in the same conversation. Don’t give the agent access to the production database and live keys: experiments need separate test ones."
  ],
  [
   "Where AI is strong and where it isn’t",
   "The assistant handles typical code well: forms, lists, requests to well-known services, translating code from one language to another, explaining an unfamiliar error. It’s weaker where knowledge that isn’t in the text is needed: your business rules, non-obvious constraints, decisions about security and data. Distribute your attention accordingly. For typical code it’s enough to run it and go through the scenario, but read calculation logic, access control and personal-data handling carefully."
  ],
  [
   "When to start a new conversation",
   "A long conversation accumulates not only useful things but failed attempts that the model keeps building on. Good reasons to start over: you’re moving to a new task, the assistant repeats the same mistake, answers have started getting details mixed up. Before that, ask for a short summary: what’s been done, what decisions were made, what remains. Move the important parts into the project rules file or the first message of the new conversation, and work continues from a clean slate without losing agreements."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a first task for an agent in your own project",
  "task": "There’s a small React app for tracking household expenses. The expense list needs to be sortable by date and by amount. We’re working with an agent in the terminal and want it to do only this, without breaking anything or adding extra libraries.",
  "steps": [
   [
    "Give the agent a map of the project",
    "We start not with the task but with context. If there’s no rules file yet, we create a short one: stack, run command, build command, a ban on new libraries without agreement. The agent will read it automatically. Then we ask: “read the project and describe in five lines where the expense list is stored and which component displays it.” That way we check that the agent found the right place before it changes anything."
   ],
   [
    "Set the task with an address",
    "We phrase the task in terms of behavior and with an exact address: “in the ExpenseList component, add a sort toggle for date and amount; by default newest expenses first; don’t modify the original list.” The last phrase matters: it hints that a copy of the data should be sorted. We add: “first a plan, edits after my confirmation.”"
   ],
   [
    "Keep confirmations on",
    "While the agent works, it may ask permission for commands. Running a build or check is fine. Installing a new package is a reason to stop and ask why it’s needed: sorting is done with the language’s built-in features. Any command we don’t understand, we ask it to explain in one sentence before allowing it. This takes seconds and protects against surprises."
   ],
   [
    "Ask it to check itself",
    "We ask the agent to run the build and read the errors if any appear. The agent loop only works when there’s feedback from a real run. If the project has tests, we ask it to run those too. At the end the agent should briefly write what was changed and how to check it by hand, not just report that everything is done."
   ],
   [
    "Look at the result ourselves",
    "We open the list of changes: we expect one or two files. We run the app and check both sorts, as well as expenses with the same date and an empty list. If everything works, we record the result with a commit. If the agent touched something extra, we ask it to revert those changes and repeat the check."
   ]
  ]
 },
 "faq": [
  [
   "Which tool should I start with if I’ve never written code?",
   "The easiest start is a builder like Lovable or Replit: nothing to install, and the result is visible right away. When you want more control over the code, move to Cursor or Claude Code. The skills from this course work the same everywhere: setting the task, checking changes, working in small steps. You can change the tool, and the habits will stay."
  ],
  [
   "Why does the assistant confidently state things that aren’t true?",
   "The model is trained to produce coherent, plausible text, and a confident tone is part of such text. It has no internal “I don’t know” signal unless you ask for one. So ask it to separately mark assumptions and places where it’s unsure. And most importantly, check facts by running: the code either works on your data or it doesn’t, whatever the tone of the explanation."
  ],
  [
   "Do I need to learn programming to build apps with AI?",
   "To assemble a prototype, deep knowledge isn’t needed. But the more you understand, the better you set tasks and the faster you notice errors. A good strategy is to learn along the way: ask the assistant to explain each change, get to know your project’s structure, read error messages. After a few projects, the basics will become clear without special training."
  ]
 ]
}, "en");
