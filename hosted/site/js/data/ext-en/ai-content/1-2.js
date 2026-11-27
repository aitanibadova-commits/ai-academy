/* English lesson continuation (+5 min): ai-content-1-2 (translation of data/ext/ai-content/1-2.js). */
Content.ext("ai-content-1-2", {
 "s": [
  [
   "Grouping questions by task",
   "Once raw audience questions are collected, it’s easy to sort them wrongly — by words rather than meaning. “How to start running” and “why I quit workouts after a week” sound different, but behind them is one task: building a habit. Ask ChatGPT to group the list not by topic but by the task the person is trying to accomplish, and to name each group with a verb. A group with a verb is almost ready to become a pillar, while a group of one or two questions is more likely a topic for the idea bank."
  ],
  [
   "A name that needs no explanation",
   "A pillar’s name works as a promise. “Friday thoughts” says nothing to a new reader, while “Mistake of the week” immediately explains what’s inside and why to read it. Ask the model for ten names for each pillar and immediately discard those that need explaining. The test is simple: show the name to someone from your audience and ask what they expect to find there. If the answer matches the pillar card, the name works."
  ],
  [
   "Your own angle in a crowded niche",
   "Almost any pillar already exists somewhere in your niche. That’s normal: what makes it unique isn’t the topic but the angle — your experience, your format, your position. Describe your pillars to the model and ask: “Which of these sound like any blog in this niche could run them? For each, suggest an angle that rests on my experience from the profile above.” If no angle can be found, the pillar rests on general knowledge, and readers have no reason to choose you."
  ],
  [
   "Pillars that lead to one another",
   "A strong set of pillars isn’t a collection of separate columns but a path for the reader. Value introduces you, trust shows how you work, engagement gives a reason to start a conversation, and sales explains the next step. Think about where a reader might go after each pillar’s installment. For example, “A follower’s question” ends by inviting readers to ask their own, and “How a session works” addresses the fears that surfaced in those questions."
  ],
  [
   "When it’s time to retire a pillar",
   "Pillars aren’t eternal. Signals for revision: installments are written with effort, topics have started repeating, and readers’ reactions are noticeably weaker than for neighboring pillars. You don’t have to close a pillar quietly, but don’t keep it out of a sense of duty either. Before replacing it, ask yourself what didn’t work: the reader’s task itself, the format or the delivery. Sometimes changing the format is enough, for example turning a long post into a short video, and the pillar comes back to life."
  ],
  [
   "The pillar set as a document",
   "Keep your pillars in one place next to your style guide: all the cards on one page, below them a topic bank for each pillar and short notes on what worked. Such a document is easy to paste into a prompt in full when you ask the model for a content plan or a new installment. And when an assistant or editor joins the work, there’s no need to explain your logic from scratch: everything is written on one page."
  ]
 ],
 "walk": {
  "title": "Walkthrough: content pillars for an English tutor’s blog",
  "task": "An English tutor for adults runs a blog and wants more lesson inquiries. Posts currently come out chaotically: a grammar rule one day, a motivational quote the next. She has correspondence with students and a list of questions from trial lessons. The task is to build a set of four or five pillars and test it before launch.",
  "steps": [
   [
    "Collecting raw questions",
    "We write down everything students asked about in correspondence and trial lessons, verbatim, the way they phrased it. The result is a long, messy list: about fear of speaking, time for lessons, grammar, TV series. We don’t tidy it up: the living wording will be useful for headlines later. Separately we write down her goal: more inquiries from adults who gave up the language long ago."
   ],
   [
    "Grouping by task",
    "We give the list to ChatGPT, asking it to group the questions by the student’s task and name the groups with verbs. We get groups like “stop being afraid to speak,” “find the time,” “figure out where to start again.” We check by eye: the model may have merged different tasks into one group or invented a group that isn’t in the list. We fix such places by hand."
   ],
   [
    "Assigning roles",
    "For each group we decide what role it plays. Fear of speaking is value and trust: short exercises and students’ stories, with their permission. Lack of time is value. We separately add a sales pillar, “How the first lesson works,” because the questions show a lot of anxiety about the unknown. We make sure not all pillars end up being about value."
   ],
   [
    "Writing cards and names",
    "For each pillar we ask the model to fill in the card: goal for the reader, goal for the author, format, tone, sample headlines. We choose names from the options by the rule “clear without explanation”: “Speaking without fear” instead of an abstract “Courage.” We take the tone from the author’s style guide, if there already is one, so the cards don’t sound like someone else’s voice."
   ],
   [
    "Stress-testing",
    "For each pillar we ask for twenty topics and see where the model starts repeating itself. Then we ask about the angle: which pillars sound like any tutor could run them. We rephrase one grammar pillar through the author’s experience: “A mistake almost all my adult students make.” The set of pillars is ready for the first content plan."
   ]
  ]
 },
 "faq": [
  [
   "What if there’s no audience yet and nowhere to get questions?",
   "Start with people similar to your future readers: acquaintances, colleagues, offline clients, members of niche communities. Five to seven short conversations are enough to see recurring tasks. Public discussions in the niche also work as a source of wording, as long as you take questions from them rather than other people’s texts. You can ask the model to play a reader, but such questions are a hypothesis worth checking with real people."
  ],
  [
   "Should readers see the pillar names?",
   "Not necessarily, but it’s often useful. A recognizable name at the start of a post or on a cover tells regular readers what to expect and helps them find past installments, for example via a shared tag. If the platform or your style doesn’t suit labels, a pillar can live only in your plan: readers will recognize it by its fixed form and tone, and for you it remains a frame for prompts."
  ],
  [
   "Can one pillar run differently on different platforms?",
   "Yes, and that’s normal practice. The pillar’s goal and the reader’s task stay the same, while the format and length change for the platform: a full post on the blog, a short version in a messenger, a video in a video feed. Note the main format and acceptable adaptations in the pillar card. Then the model, given the card, understands what changes from platform to platform and what must stay the same."
  ]
 ]
}, "en");
