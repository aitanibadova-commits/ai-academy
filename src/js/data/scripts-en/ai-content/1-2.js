/* English lesson script and theory: ai-content-1-2 (translation of data/scripts/ai-content/1-2.js; q — check questions). */
Content.script("ai-content-1-2", {
 "lead": "Content pillars are a short list of recurring topics your content is made of. They answer the question “what do I write about and why” before the first post appears. With them, a neural network stops producing random ideas and starts working for your audience and your goal.",
 "hook": "You open ChatGPT and type: “Come up with post ideas about fitness.” You get twenty topics, half of which everyone already has, and the other half don’t suit your readers. A week later you’re sitting in front of a blank screen again. The problem isn’t ideas — it’s that your content has no framework.",
 "learn": [
  "Build a set of four to six pillars tied to the audience’s needs and the author’s goals",
  "Describe each pillar with a card: goal, format, tone, sample headline",
  "Use ChatGPT to find audience questions and test pillars for viability"
 ],
 "s": [
  [
   "What a pillar is",
   "A pillar is a recurring type of material with a clear purpose. For example, “Mistake of the week,” “A follower’s question,” “Behind the scenes.” A pillar has a fixed form, so each new installment doesn’t have to be invented from scratch. Readers quickly get used to it too: they know a practical breakdown comes on Wednesdays and look forward to it."
  ],
  [
   "Start with the audience",
   "Pillars are born not from what the author wants to say but from what readers come with. Write down who your reader is, what their tasks, fears and frequent questions are. If there’s little data, collect it from comments, direct messages and customer questions. This raw material is far more valuable than any collection of “trending topics.”"
  ],
  [
   "ChatGPT as an interviewer",
   "Ask the model not to invent topics but to ask you questions. For example: “You’re a content strategist. Ask me one question at a time about my audience, my product and my goals until you’ve gathered enough for a set of content pillars.” This way the model draws out knowledge of yours that isn’t on the internet. The answers then become context for the next step."
  ],
  [
   "Four roles of content",
   "It’s convenient to check pillars by role. Value — the material solves a reader’s problem. Trust — it shows your experience, process and results. Engagement — it gives a reason to reply, argue or share. Sales — it explains how to work with you. If all pillars are about value, people read you but don’t know you. If almost all are about sales, people stop reading."
  ],
  [
   "The pillar card",
   "Describe each pillar with a short card: name, goal for the reader, goal for the author, format, tone and two or three sample headlines. The card isn’t for show. You’ll paste it into the prompt when you ask the neural network to write the next installment, and the model will immediately understand what’s expected."
  ],
  [
   "Testing for a supply of topics",
   "A good pillar survives a long life. Ask ChatGPT to suggest twenty topics for each pillar, taking your audience into account. If the model quickly starts repeating itself or drifts into platitudes, the pillar is too narrow or too vague. Then it’s worth broadening it, merging it with a neighbor or rephrasing its purpose."
  ],
  [
   "Fewer, but regular",
   "Beginners want ten pillars right away. In practice, four to six well-described pillars give more than ten you don’t have time to keep up. Start small, and after a month see which pillars get a response and which are written with effort. A set of pillars is a working tool; it’s normal to revise it."
  ]
 ],
 "sx": [
  [
   "Pillars for different formats",
   "One pillar can live in several formats: a long post, a short video, a carousel. In the pillar card, note the main format and acceptable variations. This will come in handy in the course’s later modules, when you turn the same material into text, a script and a voiceover."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "How to build content pillars with a neural network",
   "steps": [
    "Describe the audience: tasks, questions, fears",
    "ChatGPT asks clarifying questions",
    "Group topics into four to six pillars",
    "Describe each pillar with a card",
    "Test the supply of topics: 20 ideas per pillar"
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: a draft set of pillars",
   "text": "You are a content strategist for an expert blog.\nAudience: [who the reader is, their tasks and frequent questions]\nMy goal: [trust, leads, course sales, etc.]\nSuggest five pillars. For each, state:\n1) the name;\n2) why the reader needs it;\n3) why I need it;\n4) its role: value, trust, engagement or sales;\n5) the format and three sample headlines.\nDon’t suggest generic topics that would suit any blog."
  },
  {
   "kind": "table",
   "title": "A pillar card",
   "head": [
    "Field",
    "Example"
   ],
   "rows": [
    [
     "Name",
     "Mistake of the week"
    ],
    [
     "Goal for the reader",
     "Learn about a mistake and how to avoid it"
    ],
    [
     "Goal for the author",
     "Show expertise"
    ],
    [
     "Format and tone",
     "A post up to 1,500 characters, calm and direct"
    ],
    [
     "Sample headlines",
     "“Why the client goes quiet after a proposal”"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a private psychologist’s blog",
  "before": "The author asked the neural network for “post ideas” and published everything: quotes, tips, personal thoughts. Readers didn’t know what to expect from the blog, and she spent a long time looking for a topic every time.",
  "after": "Through a dialogue with ChatGPT they gathered clients’ questions and identified five pillars: “Myth of the week,” “A question from practice,” “A five-minute exercise,” “How a session works,” “Bookshelf.” A card was made for each.",
  "result": "Topics now come from the cards, and the prompt for each post is shorter and more precise. The blog became recognizable: readers have favorite pillars."
 },
 "err": [
  "Pillars from the author’s head rather than from the audience’s questions and needs",
  "All pillars about one thing: only value or only sales",
  "Too many pillars at once — half can’t be kept up regularly",
  "A pillar without a card: it has to be explained in the prompt every time"
 ],
 "why": "Without boundaries, a neural network produces the most probable — that is, the most generic — ideas. A set of pillars gives it a frame: for whom, about what and for what purpose. The pillar card works as ready-made context, so each new generation hits the right audience and tone instead of starting from zero.",
 "q": [
  [
   "What is a content pillar?",
   [
    "A single viral post that is then repeated in different formats on every platform",
    "A list of hashtags",
    "A monthly publishing schedule with dates, times and platforms for every post",
    "A recurring type of material with a clear purpose and fixed form"
   ],
   3,
   "A fixed form means each installment doesn’t need to be invented from scratch."
  ],
  [
   "Where should pillars come from?",
   [
    "The audience’s questions, tasks and fears",
    "From the week’s trending topics on social media",
    "From the sections of successful competitor blogs",
    "From model suggestions and lists of popular queries"
   ],
   0,
   "Questions from comments and customers are more valuable than any collection of trends."
  ],
  [
   "What happens if almost all pillars are about sales?",
   [
    "Sales will grow, just more slowly",
    "People stop reading",
    "Reach will hold up if the writing is good",
    "Engagement will grow among those ready to buy"
   ],
   1,
   "Check pillars by role: value, trust, engagement and sales."
  ],
  [
   "How do you test whether a pillar is viable?",
   [
    "Ask friends and colleagues whether the topic interests them and count how many say yes",
    "Publish one post in the pillar and see how many likes it collects in a day",
    "Ask the model for twenty topics and see whether it starts repeating",
    "Compare it with competitors’ sections"
   ],
   2,
   "If the model quickly repeats itself, the pillar is too narrow or too vague."
  ]
 ]
}, "en");
