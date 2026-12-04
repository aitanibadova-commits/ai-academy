/* English lesson script and theory: ai-design-1-3 (translation of data/scripts/ai-design/1-3.js; q — check questions). */
Content.script("ai-design-1-3", {
 "lead": "After research, a designer has many observations: quotes, notes, recurring complaints. The hardest part is turning them into a clear problem and a solution concept. This lesson covers how to extract an insight from observations, frame the design task as a “how might we” question, generate solution options with AI and select a concept worth prototyping.",
 "hook": "A team conducted ten interviews with users of an expense-tracking app. The wall is covered with sticky notes of quotes, and everyone agrees they learned a lot. But when it’s time to make screens, everyone proposes something different: some want charts, some reminders, some gamification. There are many observations but no shared understanding of which problem to solve.",
 "learn": [
  "Group research observations and extract insights from them",
  "Frame the design task as a “how might we...” question based on an insight",
  "Generate solution options with AI and select a concept for a prototype"
 ],
 "s": [
  [
   "Observation, conclusion, insight",
   "An observation is what you saw or heard: “The user said they forget to record small expenses.” A conclusion is what it means: “Small expenses don’t make it into the records.” An insight is a non-obvious understanding of cause and motive: “People don’t want to spend effort recording an expense that seems unimportant to them, even though it’s the small expenses that surprise them most at the end of the month.” An insight explains behavior and suggests where to look for a solution."
  ],
  [
   "Grouping observations",
   "The first step is to gather all observations and sort them into groups of similar ones. This method is called an affinity map. AI helps with a large volume: give the model interview notes and transcripts and ask it to group them by theme with quotes. But check the groups yourself: the model may merge observations that are similar in words but different in meaning. And look at which groups are large and which are single opinions."
  ],
  [
   "Looking for tension",
   "Strong insights often hide in contradictions: people say one thing and do another, or want opposite things at once. “I want to control my spending, but I don’t want to think about money every day.” Look for such tensions in the observation groups. Ask the model to find contradictions between what users say and what they do, based on your notes. Tension suggests where a solution might be non-obvious."
  ],
  [
   "Formulating an insight",
   "A good insight is formulated in one or two sentences: who, what they do or feel, and why. It should be based on data, not the team’s opinion, and suggest a direction without dictating a specific solution. Formulate two or three insights from the strongest groups. The model will help suggest wordings, but check that each rests on real quotes and observations."
  ],
  [
   "The “how might we” question",
   "An insight becomes a design task through a “how might we...” question. For example: “How might we make recording small expenses so easy that it takes no effort?” The question shouldn’t be too broad — “how to improve money tracking” — or too narrow — “how to add a quick-entry button.” A good question opens up many possible solutions but keeps the focus on the problem."
  ],
  [
   "Generating options with AI",
   "Now it’s time for ideas. Give the model the insight, the “how might we” question, the user persona and the constraints, and ask for many different solution options. Use techniques: a solution with no screen at all, a solution for the busiest user, a solution from another industry. AI is good at broadening the search. Add your own ideas and the team’s: the best concepts are often born at the intersection."
  ],
  [
   "Selecting a concept",
   "Select options by criteria: how directly it solves the problem in the question, how valuable it is to the user, whether it’s feasible within the constraints, how much it differs from what already exists. It’s convenient to rate on two axes — value to the user and implementation complexity. Choose one or two concepts for a prototype. Don’t throw away rejected ideas: they may come in handy if the first concept fails testing."
  ],
  [
   "Describing the concept",
   "Describe the chosen concept briefly: a name, which problem it solves, how it works in one user scenario, how it differs from the current solution, what needs testing. You can add a quick sketch or a generated illustration of the idea. Such a description helps the team talk about the same thing and becomes the basis for the prototype in the next block of the course."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From observations to a concept",
   "steps": [
    "Observations from research",
    "Groups of similar observations",
    "Insight: behavior and cause",
    "A “how might we...” question",
    "Options and selecting a concept"
   ]
  },
  {
   "kind": "table",
   "title": "Observation, conclusion and insight",
   "head": [
    "Level",
    "Example"
   ],
   "rows": [
    [
     "Observation",
     "“I forget to record small expenses”"
    ],
    [
     "Conclusion",
     "Small expenses don’t make it into the records"
    ],
    [
     "Insight",
     "Recording feels like effort for something “unimportant,” yet small items surprise people at month’s end"
    ],
    [
     "Question",
     "How might we make recording small expenses almost effortless?"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for generating options",
   "text": "Insight: people don’t record small expenses — it feels like\neffort for something unimportant, yet at the end of the month\nit’s the small items that surprise them.\nQuestion: how might we make recording small expenses almost effortless?\nUser: a busy person who always has a phone at hand.\nConstraints: a mobile app, no bank access.\nSuggest 20 different solutions. Include options with\nno screen, from other industries, and for the busiest user."
  }
 ],
 "cs": {
  "title": "Example: an expense-tracking app",
  "before": "Ten interviews, a wall of sticky notes, everyone on the team proposing their own solution. Discussions go in circles, and no prototype has been started.",
  "after": "AI groups the observations, the team checks the groups and formulates an insight about small expenses and a “how might we” question. Twenty options from AI and the team, selected by value and complexity.",
  "result": "The team agrees on the problem, a concept of one-tap voice expense entry is chosen, and there’s a clear description of what to test in the prototype."
 },
 "err": [
  "Passing off an observation or the team’s opinion as an insight without data to back it",
  "Accepting the model’s grouping without checking the observations’ meaning",
  "Framing the “how might we” question too broadly or with a ready-made solution",
  "Choosing a concept for its impressiveness rather than whether it solves the insight’s problem"
 ],
 "why": "Without a clear problem, each team member solves their own, and discussions go in circles. An insight explains the cause of behavior, a “how might we” question turns it into a task with room for solutions, and selection criteria tie the choice of concept to that task. AI speeds up grouping and broadens the search, while meaning and choice stay with the team.",
 "q": [
  [
   "How does an insight differ from an observation?",
   [
    "It’s longer",
    "It’s the team’s shared opinion about what users think of the product overall",
    "It’s a respondent’s verbatim quote",
    "It’s a non-obvious understanding of the cause and motive behind behavior"
   ],
   3,
   "An insight explains behavior and suggests where to look for a solution."
  ],
  [
   "Where do strong insights often hide?",
   [
    "In tensions: people say one thing and do another",
    "Only in the largest group of respondents",
    "In competitors’ apps that have already solved a similar problem",
    "In the conclusions the model suggests"
   ],
   0,
   "Tension suggests where a solution might be non-obvious."
  ],
  [
   "What makes a good “how might we” question?",
   [
    "As broad as possible, so the team’s imagination isn’t limited",
    "It opens many solutions but keeps the focus on the problem",
    "It already contains the solution, so the team doesn’t waste time searching",
    "A yes-or-no question about the problem"
   ],
   1,
   "Not “how to improve money tracking” and not “how to add a button.”"
  ],
  [
   "By which criteria should a concept be selected?",
   [
    "By how impressive it looks",
    "Which one the model liked most when it compared all the concepts on a ten-point scale",
    "How directly it solves the problem, its value, feasibility and difference from existing solutions",
    "By how many features it covers"
   ],
   2,
   "Rating on value to the user and complexity is convenient."
  ]
 ]
}, "en");
