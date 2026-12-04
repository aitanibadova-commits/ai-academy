/* English lesson script and theory: vibe-coding-1-2 (translation of data/scripts/vibe-coding/1-2.js; q — check questions). */
Content.script("vibe-coding-1-2", {
 "lead": "The most common mistake in AI development is to start with “build me an app for…” and get code right away. It’s far more reliable to first spend half an hour on two documents: a PRD — a short description of the product and its requirements — and a wireframe, a sketch of the screens. This is the thinking skill from the first lesson in practice. With them, the assistant builds what you intended rather than what it imagined.",
 "hook": "You asked the assistant to make a habit tracker. A minute later there’s an app with sign-up, charts and a dark theme, but without the main thing — the reminders you started it all for. You ask it to add reminders, it rewrites half the code, breaks the charts, and an hour later you no longer understand what’s left of the first version.",
 "learn": [
  "Write a short PRD: problem, user, key scenarios, requirements and what’s out of scope",
  "Sketch a wireframe of the main screens and describe it in words for the assistant",
  "Split a product into small stages that can be built and checked one at a time"
 ],
 "s": [
  [
   "Why a document before code",
   "An AI assistant fills the gaps in your request with the most typical solutions. If you didn’t say the main thing in the app is reminders, it will make a typical tracker with charts. A PRD, a product requirements document, closes these gaps in advance. It’s not a thick technical spec but one or two pages you write for yourself and the assistant. You can and should attach it to the first request."
  ],
  [
   "The problem and the user",
   "Start with two questions: what problem does the app solve, and for whom. “People forget the habits they want to build and give up after a week. The user is a busy person who sets themselves two or three habits and wants unobtrusive reminders.” These two sentences already cut half the excess: it becomes clear that complex analytics aren’t the point, and reminders are."
  ],
  [
   "Key scenarios",
   "Describe three to five scenarios: what the user does in the app from start to finish. “Adds a habit and a reminder time. Gets a reminder and marks it done. Sees how many days in a row they’ve kept it up.” Scenarios are written with verbs and from the person’s point of view, not the system’s. They’re convenient for checking the finished app later: went through each scenario by hand — it works."
  ],
  [
   "Requirements and constraints",
   "Next come concrete requirements for each scenario and general constraints. Which devices it runs on, whether sign-up is needed, where data is stored, the interface language. If you have technology preferences, state them; otherwise the assistant will choose itself. Requirements must be testable: “the reminder arrives at the chosen time,” not “convenient reminders.”"
  ],
  [
   "What’s out of scope",
   "The most underrated section of a PRD is what you deliberately don’t do in the first version. “No sign-up, no sync between devices, no social features, no charts.” Assistants love adding features nobody asked for, and every extra feature is code that can break. An explicit “out of scope” list keeps the first version small and working."
  ],
  [
   "A wireframe is a sketch of screens",
   "A wireframe is a simple sketch of screens without design: rectangles, labels, buttons, arrows for transitions. You can draw it on paper, in any editor, or ask the model to describe it from your PRD. The goal is to agree on which screens there are, what’s on each and how to move between them. Beauty comes later; right now structure matters."
  ],
  [
   "A wireframe in words",
   "It’s convenient to give the assistant the wireframe as text: “Main screen: a list of habits, each with a name, a day streak and a Done button. At the bottom, an Add button. Add screen: a name field, a reminder time picker, Save and Cancel buttons.” Many assistants understand images too, so a photo of a sketch will also work. But a text description is more precise and useful for checking."
  ],
  [
   "Stages instead of everything at once",
   "The last step is to split the work into stages, each of which can be built and checked. First a list of habits with adding and marking, with data stored in the browser. Then the day streak. Then reminders. Each stage is a separate request to the assistant, after which you check the scenarios and save a working version. That way an error at the third stage doesn’t destroy the first two."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A one-page PRD",
   "text": "Problem: people give up new habits after a week.\nUser: a busy person with 2–3 habits.\nScenarios:\n 1. Add a habit and a reminder time.\n 2. Get a reminder and mark it “done.”\n 3. See a streak of days in a row.\nRequirements: works in a phone browser, data\nis stored on the device, interface in English.\nOut of scope: sign-up, sync, charts,\nsocial features.\nStages: list → streak → reminders."
  },
  {
   "kind": "flow",
   "title": "From idea to first request",
   "steps": [
    "Problem and user",
    "Key scenarios",
    "Requirements and “out of scope”",
    "A wireframe of the screens",
    "Stages and the first request"
   ]
  },
  {
   "kind": "split",
   "title": "A request without preparation vs a request with a PRD",
   "bad": "Make a habit tracker app.",
   "good": "Here’s the PRD and the screen descriptions (below). Build only stage 1: the habit list, adding and marking “done,” data in the browser. Don’t add sign-up or charts. Before writing code, briefly describe the file plan.",
   "note": "The assistant builds what’s described, in exactly the scope that can be checked."
  }
 ],
 "cs": {
  "title": "Example: a habit tracker for yourself",
  "before": "A one-line request. The assistant makes an app with sign-up and charts but no reminders; every revision breaks neighboring parts.",
  "after": "A one-page PRD, a wireframe of two screens in words, three stages. Each stage is a separate request with scenario checks and saving a working version.",
  "result": "The first version does exactly what’s needed and works on a phone, and reminders were added in the third stage without breaking the screens that already worked."
 },
 "err": [
  "Starting with “make an app” without describing the problem and scenarios",
  "Not writing what’s out of scope for the first version and getting extra features",
  "Skipping the wireframe and arguing with the assistant about screen structure in code",
  "Asking it to build the whole app at once instead of small, checkable stages"
 ],
 "why": "The assistant fills any gaps with typical solutions, and the typical rarely matches your intent. A PRD and wireframe remove gaps before they turn into code, and stages limit the size of each change. A small change is easy to check and roll back if needed, so the project stays under control.",
 "q": [
  [
   "Why write a PRD before asking for code?",
   [
    "To close the gaps the assistant would otherwise fill with typical solutions",
    "Assistants refuse to work without one and ask you to describe the project point by point first",
    "So the assistant writes code faster",
    "App stores require it at publication, and without the document the app won’t pass their review"
   ],
   0,
   "A PRD is one or two pages you attach to the first request."
  ],
  [
   "Which PRD section is most often underrated?",
   [
    "The target audience description",
    "What’s out of scope for the first version",
    "The font choice",
    "Timeline and milestones"
   ],
   1,
   "An explicit list keeps the first version small and working."
  ],
  [
   "What is a wireframe?",
   [
    "The final visual design of the screens with colors and fonts",
    "A diagram of the database tables",
    "A simple sketch of screens and transitions without design",
    "A user journey map with emotions at each step"
   ],
   2,
   "Structure matters now; beauty comes later."
  ],
  [
   "Why split the work into stages?",
   [
    "To make the project take longer and give the client more points for approval and payment",
    "Assistants can only write one file at a time and lose the earlier files when moving on to new ones",
    "So the assistant doesn’t need a PRD",
    "So each stage can be built, checked and saved without breaking earlier ones"
   ],
   3,
   "An error at the third stage doesn’t destroy the first two."
  ]
 ]
}, "en");
