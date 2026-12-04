/* English lesson script and theory: ai-content-2-1 (translation of data/scripts/ai-content/2-1.js; q — check questions). */
Content.script("ai-content-2-1", {
 "lead": "Asking the model to “come up with post ideas” is the fastest way to get twenty banal topics everyone already has. Generating ideas with AI works differently: you give the model raw material — audience questions, data, your experience — and set techniques that take you beyond the obvious. This lesson covers how to get ideas you actually want to make and select the best ones.",
 "hook": "Next month’s content plan is empty, and you ask the model to suggest topics. It produces: “10 productivity tips,” “Trends of the year,” “Why it’s important to...” You’ve seen all of this a hundred times, and so has your audience. The model isn’t to blame: you asked about what everyone writes, and it answered with what everyone writes.",
 "learn": [
  "Give the model raw material for ideas: audience questions, data, experience and constraints",
  "Apply generation techniques that take you beyond banal topics",
  "Select ideas by clear criteria and turn the best ones into short briefs"
 ],
 "s": [
  [
   "Why ideas come out banal",
   "A model predicts the most probable continuation. To a general question like “post topics about marketing,” the most probable answers are the most common topics. To get something unusual, you need to change the input: give the model specifics others don’t have and ask for something other than the most probable. Banality isn’t a property of the model but a consequence of a general request."
  ],
  [
   "Raw material is your advantage",
   "The best raw material for ideas is what only you have. Customer questions from support and comments. Objections that sales hears. Your data and observations. The team’s mistakes and discoveries. Your position on contested industry questions. Give the model such material and ask for ideas based on it. Ideas that grow from your audience’s real questions are by definition not banal."
  ],
  [
   "Quantity first, then quality",
   "At the generation stage, ask for many ideas at once and don’t evaluate them. Twenty or thirty options give a chance to find a few strong ones among the average. Evaluating along the way kills unusual ideas that seem strange at first. Separate generation and selection into different steps, even different requests. Broad first, then strict."
  ],
  [
   "Techniques against the obvious",
   "There are simple techniques that take you beyond the banal. Ask about the opposite: which popular tips in your niche are harmful. Change the angle: the same topic through the eyes of a beginner, a skeptic, an expert from another industry. Narrow it down: not “productivity” but “how an accountant survives the end of the quarter.” Combine distant things: what your topic could borrow from cooking or sports. Ask the model to apply each technique."
  ],
  [
   "Formats as a source of ideas",
   "One topic can become different materials, and the format itself suggests ideas. A breakdown of a mistake, a comparison of two approaches, one customer’s story, a checklist, an answer to one question, an opinion against a popular opinion, behind the scenes of a process. Ask the model to suggest three formats for each strong topic. Often it’s the format that makes an ordinary topic interesting."
  ],
  [
   "Selection criteria",
   "Select ideas by clear criteria, not by mood. Is the idea useful to the audience, and does it answer a real question? Do you have something to say that others don’t: experience, data, a position? Is it connected to the pillars and goals of the content strategy? Are there enough resources to do it well? You can ask the model to rate ideas against these criteria, but the final choice is yours."
  ],
  [
   "From idea to brief",
   "Turn a selected idea into a short brief: for whom, what problem it solves, the main idea in one sentence, the format, sources and examples, what makes the piece different from others. The model will help draft such briefs quickly. An idea without a brief often turns into generic text during writing. A brief keeps focus and makes the work easier if another person or the model writes it."
  ],
  [
   "An idea bank",
   "Not every good idea is needed right now. Keep an idea bank: short entries with the topic, source, format and rating. Replenish it constantly — from customer questions, observations, generation sessions. When it’s time to plan, you choose from what’s ready instead of starting from a blank page. The model can help sort the bank: group similar ideas and find gaps."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A general request and a request with raw material",
   "bad": "Come up with post ideas for an accounting firm.",
   "good": "Here are 30 customer questions from support this month and 5 objections sales hears.\nSuggest 25 post ideas, each an answer to a real question.\nApply techniques: the opposite view, a narrow case, a customer mistake.\nDon’t evaluate yet.",
   "note": "Your questions and objections give the model material competitors don’t have."
  },
  {
   "kind": "table",
   "title": "Idea generation techniques",
   "head": [
    "Technique",
    "Sample request"
   ],
   "rows": [
    [
     "The opposite",
     "Which popular tips in the niche are harmful?"
    ],
    [
     "Changing the angle",
     "The same topic through a skeptic’s or beginner’s eyes"
    ],
    [
     "Narrowing",
     "Not “taxes” but “a freelancer’s first tax return”"
    ],
    [
     "Combining distant things",
     "What could our topic borrow from sports?"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "From raw material to a content plan",
   "steps": [
    "Gather raw material: questions, data, experience",
    "Generation: many ideas without evaluation",
    "Selection by criteria",
    "Briefs for the best ideas",
    "An idea bank for the rest"
   ]
  }
 ],
 "cs": {
  "title": "Example: content for an accounting firm",
  "before": "Given a general request, the model suggests topics like “10 tax tips” and “The importance of bookkeeping.” Posts resemble competitors’ materials, and there’s almost no response.",
  "after": "Raw material: customer questions from support and sales objections. Generation with techniques, selection by criteria, briefs. Topics like “The mistake almost every freelancer makes on their first tax return.”",
  "result": "The content plan consists of answers to real customer questions, pieces prompt questions in the comments, and the idea bank is replenished from support every week."
 },
 "err": [
  "Asking for ideas with a general request without your own raw material and getting banal topics",
  "Evaluating ideas while generating them and cutting off unusual options",
  "Selecting ideas by mood rather than by value to the audience and goals",
  "Going straight from idea to text without a short brief"
 ],
 "why": "A model returns the most probable output for a given input, so general input gives general ideas. Raw material others don’t have and techniques that shift the angle change the input and take you beyond the obvious. Separating generation from selection preserves unusual options, and criteria and a brief turn the best of them into pieces the audience actually needs.",
 "q": [
  [
   "Why does a general request produce banal ideas?",
   [
    "The model is outdated and doesn’t know recent topics and formats",
    "The request is too long, so the model loses the main point",
    "The model deliberately avoids controversial topics",
    "The model returns the most probable answers for a general input"
   ],
   3,
   "Banality is a consequence of a general request, not a property of the model."
  ],
  [
   "What is the best raw material for ideas?",
   [
    "What only you have: customer questions, objections, data, experience",
    "Lists of trending topics from analytics services and weekly roundups",
    "Competitors’ headlines",
    "Random word combinations for freshness"
   ],
   0,
   "Ideas that grow from your audience’s real questions are by definition not banal."
  ],
  [
   "Why separate generation and selection?",
   [
    "To save tokens: evaluating in the same request costs several times more",
    "Evaluating along the way kills unusual ideas that seem strange at first",
    "The model judges ideas poorly while there are few of them",
    "It makes it easier to count the ideas"
   ],
   1,
   "Broad generation first, then strict selection as a separate step."
  ],
  [
   "What should a selected idea become before writing?",
   [
    "Straight into a finished text while the idea is fresh and still has energy",
    "Into a headline and short caption",
    "A short brief: for whom, the main idea, format, what makes it different",
    "Into a poll for followers"
   ],
   2,
   "An idea without a brief often turns into generic text during writing."
  ]
 ]
}, "en");
