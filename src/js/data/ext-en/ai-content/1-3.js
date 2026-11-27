/* English lesson continuation (+5 min): ai-content-1-3 (translation of data/ext/ai-content/1-3.js). */
Content.ext("ai-content-1-3", {
 "s": [
  [
   "One goal for the month",
   "A plan without a goal becomes just a schedule. Before drawing up the plan, decide what you want to achieve this month: newsletter sign-ups, consultation requests, discussion in the comments, recognition for a new pillar. One main goal is enough. Put it into the prompt and ask the model to mark in the table which publications work toward that goal directly. If there are almost none, or they’re all in one week, the plan needs rebalancing."
  ],
  [
   "The month’s story arc",
   "Publications are stronger when connected by a common line. Choose one big theme for the month and develop it through different pillars: value gives a technique, a story from practice shows it in action, engagement asks about readers’ experience, sales offers to go the path together with you. Ask ChatGPT to suggest three arc options and lay each out by week. Even if a reader sees only one post, the whole series works toward one idea."
  ],
  [
   "A plan built backward from a date",
   "If the month has a launch, a webinar or an enrollment opening, build the plan in reverse. First put the event itself in the table, then the publications leading up to it: the problem it will address, a story, handling doubts, an announcement, a reminder. Ask the model to place these steps backward from the date and leave regular pillar installments between them. That way the build-up doesn’t turn into nonstop advertising."
  ],
  [
   "Statuses and deadlines",
   "The status column only works when the stages are clear. A convenient chain: idea, thesis, draft, visual, ready, published. For each publication, set an internal ready-by date a few days before it goes out. This margin saves you when something goes wrong. Once a week, look at the column: if the nearest publications are still at “idea,” that’s a signal to use reserve material rather than writing the night before."
  ],
  [
   "The model as a reviewer",
   "It’s useful to hand the finished plan to the model for review in a separate request. Ask it to find similar publications in a row, a skew of roles in some week, topics that nearly duplicate each other and complex formats placed on busy days. Say directly: “Don’t rewrite the plan; output a list of problems with references to dates.” You make the decisions about moving things, because only you know your calendar."
  ],
  [
   "A table that’s easy to work with",
   "Ask the model to output the plan in a form that’s easy to move to wherever you keep it: a spreadsheet, a task board, notes. For a spreadsheet, delimited markup such as CSV is convenient, since it can be pasted without retyping. Keep column names the same from month to month. Then past plans are easy to compare, and the list of already published topics for the next prompt can be gathered in a minute."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a monthly plan with a challenge launch",
  "task": "A fitness trainer runs a blog and at the end of the month opens enrollment for an online morning-exercise challenge. He can post three times a week, he has four pillars, and his last launch was remembered by followers as a stream of ads. He needs a four-week plan that leads up to the launch without pressure.",
  "steps": [
   [
    "Fixing the framework",
    "We write down what the author himself sets: the month’s goal — challenge sign-ups, the rhythm — three posts a week, the enrollment date, four pillar cards and the list of past months’ topics. Separately we mark weeks when the trainer has many live sessions: only simple formats go there. We don’t trust the model with this framework; we give it to the model ready-made."
   ],
   [
    "Choosing the arc",
    "We ask ChatGPT for three month-long arc options related to morning exercise. We choose the line “from excuses to habit”: week one is about why it’s hard to start in the morning, week two about short exercises, week three stories of people already doing it, with their consent, and week four the invitation to the challenge. The arc immediately suggests the key ideas."
   ],
   [
    "Placing the launch and working backward",
    "We enter the enrollment date in the table and ask the model to place the lead-up publications backward from it: an answer to a common doubt, a description of the challenge format, an announcement, a last-day reminder. Regular pillar installments stay between them. We check that there are fewer selling posts than value posts and that they don’t come in a row."
   ],
   [
    "Filling in the table",
    "Now we ask for the full plan as a table with the columns: date, pillar, topic, key idea, format, link to the goal, status. We add a ban on repeating topics from the past months’ list. We ask for key ideas to be phrased as statements. Each publication gets an internal ready-by date a few days before it goes out."
   ],
   [
    "Checking and building a safety net",
    "In a separate request we ask the model to find problems in the plan: similar posts in a row, a skew toward advertising, complex formats in busy weeks. We accept two fixes and reject one. Finally we add two evergreen reserve pieces on exercise technique. If a week falls apart, the reserve covers the gap and the line toward the launch is preserved."
   ]
  ]
 },
 "faq": [
  [
   "How do I respond to news and occasions that aren’t in the plan?",
   "Leave flexible slots in the plan: for example, one publication a week without a fixed topic. If a strong occasion comes up, it goes there. If not, a piece from the topic bank goes out. When an occasion is so important that it displaces a planned post, move the displaced piece rather than deleting it. Ask the model to rebuild the rest of the plan to account for the move while keeping the month’s arc."
  ],
  [
   "What’s the best time to publish?",
   "There’s no universal answer: it all depends on the platform and your particular audience’s habits. Start with a time convenient for you and stick to it so readers get used to the rhythm. Then look at the platform’s built-in analytics: it usually shows when your followers are active. Change the time deliberately and one step at a time, so you understand what affected the response."
  ],
  [
   "How far ahead does it make sense to plan?",
   "For most authors, a detailed month plus the following month in broad strokes works well: goal, arc, important dates. A detailed six-month plan almost always goes stale, because occasions, readers’ interests and your tasks change. The exception is big events like a launch, whose preparation is best sketched out in advance and then built into the monthly plan."
  ],
  [
   "How do I keep a shared plan if several people write?",
   "Add an owner column and agree on a single style guide and pillar cards: then texts by different authors sound consistent. Ready-by dates are especially important in this case, because a review step appears between draft and publication. The model can help distribute topics among authors if you list who is strong at what, but the final distribution is better discussed together."
  ]
 ]
}, "en");
