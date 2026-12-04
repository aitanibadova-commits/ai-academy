/* English lesson script and theory: ai-content-1-3 (translation of data/scripts/ai-content/1-3.js; q — check questions). */
Content.script("ai-content-1-3", {
 "lead": "A content plan turns your pillars into a schedule: what goes out, where and when. A neural network helps sketch a month of publications quickly, but the plan works only when it’s realistic for your time and tied to your goals. In this lesson we’ll build such a plan and learn to keep it alive.",
 "hook": "You asked the neural network for a monthly content plan and got a beautiful table of thirty posts. You kept up the first week, skipped two days in the second, and by the third the table was forgotten. The plan was made for an ideal author who has no other work.",
 "learn": [
  "Determine a realistic publishing rhythm and distribute pillars across the weeks",
  "Generate a content plan in ChatGPT as a table with the right columns",
  "Keep a topic bank and a reserve so the plan survives illness, vacations and urgent tasks"
 ],
 "s": [
  [
   "Rhythm first, then topics",
   "Before asking the neural network for a plan, honestly count how many publications a week you can produce without strain. Account not only for writing but also for preparing visuals, video and replying to comments. Three posts a week consistently are better than daily posts that stop after ten days. This rhythm will become the main constraint in the prompt."
  ],
  [
   "A pillar grid",
   "Distribute pillars by day of the week or by slot. For example, Monday — value, Wednesday — a story from practice, Friday — engagement. The grid removes the question “what do I publish today” and keeps the balance of roles we discussed in the previous lesson. The neural network then fills in ready-made cells rather than inventing the structure."
  ],
  [
   "The plan’s columns",
   "A minimal set of columns: date, platform, pillar, topic, key idea, format and status. The most underrated column is the key idea. The topic “Résumé mistakes” says nothing, while the idea “A recruiter decides from the first lines, so start with results” is almost a finished post. Ask the model to fill in exactly that."
  ],
  [
   "A prompt for the plan",
   "Give ChatGPT the pillar cards, the rhythm, the platforms and the month’s important dates. Ask for a table with the required columns and varied topics within each pillar. Add a restriction: topics must not repeat ones already published, and paste in the list of past topics. That way the plan won’t go in circles month after month."
  ],
  [
   "Events and occasions",
   "A plan gets stronger when tied to the audience’s real life: the season, the start of the school year, a reporting period, your launch or webinar. List such occasions in the prompt yourself. Don’t ask the model to guess the dates of holidays and events in your industry — it may get them wrong. Enter verified dates by hand."
  ],
  [
   "A topic bank and a reserve",
   "Besides the plan, keep a topic bank — a list of ideas that didn’t make the schedule. Replenish it from comments, customer questions and the neural network’s generations. Separately, prepare two or three evergreen pieces that don’t depend on a date. That’s the reserve for when something goes wrong, so the plan doesn’t collapse."
  ],
  [
   "Batch work",
   "A plan lets you work in batches: write a week’s drafts in one sitting, make visuals in another, record video in a third. Switching between tasks takes a lot of energy, and the neural network is especially handy in batch mode: one session with one context, several pieces in a row in a consistent style."
  ],
  [
   "The plan is a living document",
   "Once a week, look at the plan: what went out, what was postponed, what got a response. Move topics that didn’t work, add new occasions. Ask the model to help rebuild: give it the table with statuses and ask it to redistribute the remaining topics to the new rhythm. That’s faster than starting over."
  ]
 ],
 "sx": [
  [
   "One piece, several platforms",
   "If you run several platforms, add an adaptation column to the plan. The main piece goes out on the main platform, and its versions in other formats. Then one key idea feeds several channels at once, and the workload doesn’t grow in proportion to the number of platforms."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From pillars to a monthly plan",
   "steps": [
    "Determine a realistic publishing rhythm",
    "Lay out pillars across the week’s slots",
    "Enter occasions and important dates by hand",
    "ChatGPT fills the table with topics and ideas",
    "Check and rebuild the plan weekly"
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: a monthly content plan",
   "text": "Here are my pillar cards: [paste]\nRhythm: 3 publications a week, Monday, Wednesday, Friday.\nPlatform: [name and format].\nThis month’s occasions: [dates and events I have verified].\nPast topics: [list], don’t repeat them.\nMake a 4-week plan as a table with the columns:\ndate | pillar | topic | key idea in one sentence | format.\nThe key idea must be a statement, not a topic."
  },
  {
   "kind": "split",
   "title": "Topic or key idea",
   "bad": "Topic: “Résumé mistakes”",
   "good": "Idea: “A recruiter decides from the first lines, so start your résumé with results, not duties”",
   "note": "A key idea is half a finished post: it immediately shows what to write."
  }
 ],
 "cs": {
  "title": "Example: a small bakery’s channel",
  "before": "The owner posted when she remembered, mostly photos of the display case. An attempt to follow a daily plan made by a neural network ended after a week.",
  "after": "They set a rhythm of three times a week, a grid of three pillars, and entered seasonal occasions by hand. ChatGPT filled in the table with key ideas, and two evergreen posts went into the reserve.",
  "result": "Posts go out on schedule even in busy weeks, because the plan is built for real time, and the reserve covers gaps."
 },
 "err": [
  "A plan for an ideal author: a rhythm that can’t be sustained",
  "Only topics in the plan, no key idea — each post has to be invented again",
  "Trusting the model with event and holiday dates without checking",
  "Not passing the list of past topics — the plan repeats month after month"
 ],
 "why": "A neural network is good at filling in structure but poor at judging your resources and real dates. When you set the rhythm, the grid and the occasions, and the model handles topic variety and phrasing the ideas, each does what it’s good at. The plan comes out both doable and rich.",
 "q": [
  [
   "What should you determine before asking the model for a plan?",
   [
    "A realistic publishing rhythm you can sustain",
    "The color scheme and fonts for all future posts",
    "A set of hashtags for each section",
    "The publishing schedules of the main competitors"
   ],
   0,
   "Three posts a week consistently are better than daily posts that stop after ten days."
  ],
  [
   "Why is the key idea column important?",
   [
    "It makes the table more detailed and clearer for the manager who approves it",
    "A key idea is half a finished post, unlike a bare topic",
    "Platforms require it when you upload scheduled posts via a planner",
    "It replaces the publication date field"
   ],
   1,
   "“Résumé mistakes” says nothing; a stated idea shows what to write."
  ],
  [
   "Who should enter event and holiday dates?",
   [
    "The model, from what it knows about holidays",
    "The scheduling service, automatically",
    "You, by hand, after checking",
    "The model, if asked to cite a source"
   ],
   2,
   "The model may get the dates of holidays and industry events wrong."
  ],
  [
   "Why keep a reserve of evergreen posts?",
   [
    "To post more often than the main plan allows and grow reach faster",
    "So search engines see regular updates",
    "To eventually replace the main plan with it",
    "So the plan survives when something goes wrong"
   ],
   3,
   "Two or three date-independent pieces cover gaps without breaking the plan."
  ]
 ]
}, "en");
