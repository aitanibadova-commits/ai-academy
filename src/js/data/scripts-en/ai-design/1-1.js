/* English lesson script and theory: ai-design-1-1 (translation of data/scripts/ai-design/1-1.js; q — check questions). */
Content.script("ai-design-1-1", {
 "lead": "Generative AI can create a beautiful image or an app screen in seconds. But a beautiful picture isn’t design. Design is a process: understand people and the task, come up with solutions, build a prototype, test and improve. The course follows this process. In the first lesson we’ll go through its stages and where AI speeds up the work and where it can lead you astray.",
 "hook": "A startup asked a designer to make an app for booking doctor’s appointments. The designer generated a dozen striking screens in an evening, and the team was thrilled. A month after launch it turned out that elderly patients, the main audience, couldn’t find the booking button, and the most frequent task — rescheduling an appointment — was hidden in the third menu.",
 "learn": [
  "Describe the stages of the design process: research, define, ideate, prototype, test",
  "Understand at which stages AI speeds up the work and where a person is needed",
  "Avoid the pretty-picture trap and keep the focus on the user’s task"
 ],
 "s": [
  [
   "Design is solving a problem",
   "Design answers the question of how to help specific people accomplish a specific task. Beauty matters, but it’s secondary: a beautiful interface where you can’t find the button you need is bad design. So a designer’s work starts not with screens but with understanding people: who they are, what they’re trying to do, what gets in their way. Without this, any screens are guesses, even the most striking ones."
  ],
  [
   "Five stages of the process",
   "One common way to describe the process is five stages. Research: understand users and their context. Define: formulate the main problem. Ideate: find many solution options. Prototype: make a quick model of the solution. Test: show it to people and see whether it works. The stages repeat: testing often leads back to research or new ideas. It’s a cycle, not a straight line."
  ],
  [
   "AI in research",
   "At the research stage, AI helps prepare interview questions, analyze transcripts and find recurring themes, group reviews, and draft a user persona from real data. But talking to people and observing their work must be done by a person. AI won’t replace a live interview: it doesn’t see the user hesitate and won’t ask an unexpected follow-up question."
  ],
  [
   "AI in defining the problem",
   "Defining the problem means picking the main thing out of many observations. The model can suggest wordings and options, help phrase a “how might we...” question and find contradictions in conclusions. But only a team that understands the users and the business goals can decide which problem matters most. A wrongly chosen problem makes everything that follows useless."
  ],
  [
   "AI in ideation",
   "At the ideation stage AI is especially strong: dozens of solution options, unexpected combinations, visual concepts in minutes. This broadens the search and helps move beyond the first obvious idea. But the model tends to suggest typical solutions similar to what it has seen. Use it for quantity and variety, and select by how well an idea solves the defined problem."
  ],
  [
   "AI in prototypes",
   "AI speeds up prototyping: wireframes from a description, interface copy, visual screen variants, even working prototypes with code. This lets you show an idea to people faster. The danger is making a prototype beautiful and detailed too early. A beautiful prototype is harder to throw away, and in testing users discuss colors rather than logic. Start simple."
  ],
  [
   "Testing — only with people",
   "Whether a solution works can only be tested with real users. AI can help prepare a test scenario and tasks for participants and analyze the notes afterward, but it won’t replace watching a live person try to complete a task. A model asked to “evaluate the interface’s usability” will give general advice, not your users’ real problems."
  ],
  [
   "The pretty-picture trap",
   "The main AI trap in design is the temptation to get a beautiful result right away and skip the stages of understanding. A generated screen looks finished, and the team feels the work is done. But behind the picture there’s no answer to whether it solves the user’s task. Keep a rule: before generating screens, formulate for whom and what problem they solve, and how you’ll test it."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The design process",
   "steps": [
    "Research: people and context",
    "Define: the main problem",
    "Ideate: many options",
    "Prototype: a quick model",
    "Test with people and repeat"
   ]
  },
  {
   "kind": "table",
   "title": "Where AI helps at each stage",
   "head": [
    "Stage",
    "AI helps with",
    "A person does"
   ],
   "rows": [
    [
     "Research",
     "Questions, transcript analysis",
     "Interviews and observation"
    ],
    [
     "Define",
     "Wording options",
     "Choosing the main problem"
    ],
    [
     "Ideate",
     "Dozens of options",
     "Selecting by the problem"
    ],
    [
     "Prototype",
     "Wireframes, copy, screens",
     "Deciding what to test"
    ],
    [
     "Test",
     "Test scenario, analyzing notes",
     "Watching people"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "Screens first versus the task first",
   "bad": "Generate a modern design for a doctor’s appointment app.",
   "good": "Users: patients over 60, often with poor eyesight.\nMain tasks: book, reschedule an appointment, get a reminder.\nProblem: they struggle to find actions in complex menus.\nMake a wireframe of the home screen where these three actions are visible right away.",
   "note": "The task and the user turn generation from decoration into a problem-solving tool."
  }
 ],
 "cs": {
  "title": "Example: a doctor’s appointment app",
  "before": "Striking screens generated in an evening without research. After launch, elderly patients can’t find the booking button, and rescheduling is hidden in a menu.",
  "after": "Five interviews with patients, the problem defined, AI suggests home screen options with three key actions, a simple prototype tested on five patients.",
  "result": "The main actions are visible right away and tested on real users, and the visual polish was done after the logic was confirmed."
 },
 "err": [
  "Starting by generating screens, skipping research and problem definition",
  "Trusting the model to judge usability instead of testing with real users",
  "Making a prototype beautiful and detailed too early",
  "Choosing ideas for their impressiveness rather than whether they solve the problem"
 ],
 "why": "Design is judged by whether it solves people’s tasks, and that can only be learned from the people themselves. A process with research and testing protects against decisions based on guesses. AI dramatically speeds up generation and prototyping, which makes it especially important that this speed is aimed at the right problem.",
 "q": [
  [
   "Where does a designer’s work start?",
   [
    "With generating several screen options to show the client a direction straight away, before anything else",
    "With understanding people: who they are, what they’re trying to do, what gets in their way",
    "With choosing a palette and fonts",
    "With a moodboard of references"
   ],
   1,
   "Without understanding people, any screens are guesses."
  ],
  [
   "Which stage can be done only with real people?",
   [
    "Ideation",
    "Writing interface copy",
    "Testing whether the solution works",
    "Building a clickable prototype"
   ],
   2,
   "A model asked to evaluate usability gives general advice, not your users’ real problems."
  ],
  [
   "Why is a too-detailed early prototype dangerous?",
   [
    "It’s expensive and slow to make",
    "AI can’t make detailed prototypes, so they have to be assembled entirely by hand",
    "It’s hard to open on a participant’s phone",
    "It’s harder to throw away, and users discuss colors instead of logic"
   ],
   3,
   "Start simple so testing focuses on the logic."
  ],
  [
   "What is the pretty-picture trap?",
   [
    "Getting a beautiful result right away and skipping the stages of understanding",
    "Using too many colors and effects on a single interface screen at the same time",
    "Generating too few options and choosing a weak one from among them",
    "Rely on a ready-made UI template"
   ],
   0,
   "Before generating screens, formulate for whom and what problem they solve."
  ]
 ]
}, "en");
