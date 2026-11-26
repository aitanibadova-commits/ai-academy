/* English lesson continuation (+5 min): vibe-coding-1-2 (translation of data/ext/vibe-coding/1-2.js). */
Content.ext("vibe-coding-1-2", {
 "s": [
  [
   "A PRD together with the model",
   "You don’t have to write a PRD alone. Tell the model your idea in your own words and ask it to ask you questions that will help write the PRD: for whom, what scenarios, what matters, what doesn’t. Answer the questions and ask it to assemble the document. The model is good at spotting gaps: a forgotten delete scenario, the question of what a new user sees. But the decisions in the document are yours; the model only helps phrase them."
  ],
  [
   "User stories",
   "Scenarios are convenient to write as user stories: “As a busy person, I want to get a reminder at the chosen time so I don’t forget my habit.” Such a sentence has who, what and why. The “why” is especially useful: if the assistant proposes a solution that doesn’t serve that goal, you’ll notice right away. Acceptance criteria can be added to each story — how to check that it works."
  ],
  [
   "Acceptance criteria",
   "Acceptance criteria are testable conditions for each scenario. “If the user marks a habit twice in one day, the streak doesn’t increase twice.” “If a reminder arrives while the app is closed, marking still works.” You later check such conditions by hand or ask the assistant to write tests for them. The earlier criteria are written down, the fewer arguments about whether the app is done."
  ],
  [
   "Screen states",
   "A wireframe is usually drawn for a screen full of data. But every screen has other states too: empty — when there are no habits yet; loading; error — for example, no permission for notifications. Describe them at least in words. Assistants often forget empty and error states, and the app looks broken precisely for a new user who hasn’t added anything yet."
  ],
  [
   "The document lives with the project",
   "Save the PRD in the project as a separate file and update it when decisions change. If along the way you decide to add sync, first update the document, then ask the assistant. Many tools let you attach such a file as permanent project context. Then in every conversation the assistant remembers what you’re building and what you’re not, and there’s no need to explain again."
  ],
  [
   "An overly detailed PRD is a problem too",
   "The opposite extreme is a twenty-page document describing every pixel. Nobody reads it, including you, and it quickly goes stale. For the first version of a small app, one or two pages are enough. Decide the details as the stages go: whatever doesn’t matter for checking a scenario can be left to the assistant’s discretion and fixed later."
  ]
 ],
 "walk": {
  "title": "Walkthrough: bookings for an independent professional",
  "task": "A nail technician wants a simple web app where clients choose a free time slot and book themselves, while she sees the schedule for the week. Currently bookings happen through messenger chats, and times sometimes get mixed up. We’ll prepare a PRD, a wireframe and stages before the first line of code.",
  "steps": [
   [
    "Problem and users",
    "We write down: booking through chats takes time and leads to double bookings. Two users: a client who wants to quickly choose a convenient time from her phone, and the technician, who needs to see the schedule and close days. This immediately shows there are two kinds of screens — for clients and for the technician — and that everything must work well on a phone."
   ],
   [
    "Scenarios and “out of scope”",
    "Client scenarios: choose a service, choose a free time, leave a name and phone number, get a confirmation. Technician scenarios: see the week’s bookings, close a day, cancel a booking. Out of scope for the first version: online payment, SMS reminders, reviews, multiple technicians. The technician agrees: payment and reminders can be added later, once booking works."
   ],
   [
    "A wireframe in words",
    "We describe the screens. For the client: a list of services with durations; a week calendar with free slots; a form with name and phone; a confirmation screen. For the technician: the week’s schedule by day, each booking with a name, service and Cancel button; a “day closed” toggle. Separately we describe empty states: “No slots this week.”"
   ],
   [
    "Data requirements",
    "We decide where bookings are stored: a simple database is needed, because the technician and clients work from different devices. The technician signs in with a password; clients don’t need to register. Personal data — only name and phone, nothing extra. We write these decisions into the PRD so the assistant doesn’t choose browser storage, which won’t work here."
   ],
   [
    "Stages and the first request",
    "Stage 1: a services page and a calendar with free slots based on a set schedule, without saving. Stage 2: a booking form and saving to the database. Stage 3: the technician’s screen with the schedule and cancellation. Stage 4: closing days. The first request to the assistant: the PRD, the wireframe and a request to build only stage 1, describing the file plan first. We check, save a version, move on."
   ]
  ]
 },
 "faq": [
  [
   "How much time should I spend on a PRD for a small project?",
   "For a small app, half an hour to an hour including the wireframe is enough. It pays off many times over: you don’t spend hours fixing what the assistant got wrong because of gaps in the request. If the project is tiny, such as one page with a form, a few lines are enough: problem, scenario, what’s out of scope."
  ],
  [
   "Do I need to draw a wireframe if I’m not a designer?",
   "Yes, and no design skills are needed: rectangles and labels on paper are fine. The goal is to agree on the structure of the screens, not on beauty. If you don’t feel like drawing, describe the screens in words or ask the model to propose a structure from your PRD and adjust it. The main thing is that before code it’s clear which screens exist and what’s on them."
  ],
  [
   "What if along the way I realize I need something else?",
   "That’s normal: a working version often shows that the idea was imprecise. Stop, update the PRD — what changes and why — and only then ask the assistant. Don’t try to change direction with a series of small requests in the middle of a conversation: it’s simpler and more reliable to start a new stage with the updated document."
  ],
  [
   "The assistant still adds things that aren’t in the PRD. What do I do?",
   "Repeat the constraints right in the stage request: “Don’t add sign-up or charts — only what’s described in this stage.” Ask for a plan of changes before code and check it. If something extra has already appeared, ask it to remove it as a separate step. And keep the PRD in permanent project context so the assistant sees the “out of scope” section in every conversation."
  ]
 ]
}, "en");
