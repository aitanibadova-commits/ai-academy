/* English lesson script and theory: ai-content-1-1 (translation of data/scripts/ai-content/1-1.js; q — check questions). */
Content.script("ai-content-1-1", {
 "lead": "People remember stories, not lists of facts. Good content — a post, a video, a newsletter — is almost always built around a story: a hero, their problem, a journey and a change. AI can write smooth text, but without a story it’s quickly forgotten. The course begins with the foundation of all content — storytelling: how a story works and how to use AI without losing living material.",
 "hook": "You asked the model to write a post about how your service helps small businesses. It came out neat: advantages, features, a call to try it. The post got a couple of likes. Meanwhile the story of a customer who nearly closed her bakery, and exactly how she pulled through, told in her own words, was shared dozens of times.",
 "learn": [
  "Build a story on the classic structure: hero, conflict, journey, change",
  "Find real stories in your work and among customers and tell them honestly",
  "Use AI for structure and options while keeping living details and voice"
 ],
 "s": [
  [
   "Why stories work",
   "A story holds attention because it creates a question: what happens next? The reader recognizes themselves in the hero, feels their problem and wants to know how it was resolved. Facts packaged in a story are remembered better and inspire more trust than the same facts as a list. That’s why even expert material benefits from starting with a situation rather than a definition."
  ],
  [
   "The hero isn’t the company",
   "The main mistake of business stories is making the company or product the hero. The hero should be a person similar to your reader: a customer, an employee, yourself at a moment of difficulty. The product or idea in such a story is the hero’s helper, a tool that helped them cope. Readers empathize with a person, not a logo, and it’s through the hero that they see themselves in that place."
  ],
  [
   "Conflict drives the story",
   "Without a problem there’s no story. Conflict is what stops the hero from getting what they want: lack of time, fear, a mistake, an external obstacle. The more specific the conflict, the stronger the story. “It was hard for him” is weak. “He postponed the launch for the third time, and the investor gave him until Friday” is strong. Don’t be afraid to show difficulties and failures: they make the story true."
  ],
  [
   "The journey and the turning point",
   "Next comes what the hero tried, what didn’t work and what became the turning point. The turning point is the moment the hero understood something or found a solution. This is where your idea, advice or product naturally appears, but as part of the journey, not as an ad. A good journey includes at least one failed attempt: it shows the solution isn’t obvious and makes the turning point more valuable."
  ],
  [
   "Change at the end",
   "A story ends with change: what became different for the hero. It doesn’t have to be a resounding success — an honest result and a takeaway useful to the reader are enough. The ending is the place for the thought you want to leave: a lesson, a principle, a question to the reader. Avoid invented, impressive result figures: a truthful “now she calmly goes home at six” persuades more than an unsupported “revenue tripled.”"
  ],
  [
   "Where to find stories",
   "Stories are all around you: customers’ questions and problems, the team’s mistakes and discoveries, your own path, cases from practice. Get into the habit of writing such moments down right away, even in a couple of lines. Ask customers to tell their story and ask permission to publish it. AI can’t invent your real story — it can only help tell it. Invented stories presented as real deceive the audience."
  ],
  [
   "AI as a story editor",
   "The model is useful when you have raw material: a transcript of a conversation with a customer, notes, a draft. Ask it to lay the material out along the story structure, suggest several opening options, find where conflict or specifics are missing. But take the living details — the hero’s exact words, smells, places, small things — from reality. They’re what distinguishes a story from template text."
  ],
  [
   "A story in different formats",
   "One story can be told in a post, a video, a newsletter, a talk. The format changes the length and delivery, but the structure stays: hero, conflict, journey, change. In a short video a scene gets a few seconds, so the conflict must appear immediately. In an article you can describe the journey in detail. The model is good at helping adapt a story to a format if you’ve given it the source."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The structure of a story",
   "steps": [
    "A hero similar to the reader",
    "Conflict: what gets in the way",
    "The journey: attempts and failures",
    "The turning point: a solution or insight",
    "Change and a takeaway for the reader"
   ]
  },
  {
   "kind": "split",
   "title": "Text about a product and a story about a person",
   "bad": "Our service helps small businesses keep their books, save time and grow. Convenient interface, reports, integrations. Try it for free!",
   "good": "Anna had run her bakery for three years and spent every Sunday until late at night reconciling spreadsheets. One day she made a mistake in a flour order and nearly ruined a wedding cake. That’s when she decided...",
   "note": "A heroine, a specific conflict and the question “what happens next” hold attention better than a list of features."
  },
  {
   "kind": "code",
   "title": "Prompt: lay out material along the structure",
   "text": "Here is a transcript of a conversation with a customer (with her consent).\nLay out the material along the story structure: heroine, conflict,\nattempts, turning point, change.\nUse only facts and words from the transcript.\nMark where specifics are missing and suggest questions\nworth asking the heroine.\nGive three options for the post’s first sentence."
  }
 ],
 "cs": {
  "title": "Example: customer stories for a bookkeeping service",
  "before": "Posts list the service’s features and are written by AI from the product description. Response is minimal; readers don’t see themselves in these texts.",
  "after": "A conversation with a baker customer, a transcript with her consent, AI lays it out along the story structure and suggests follow-up questions, and the final text keeps her words.",
  "result": "A story with a real heroine and a specific conflict gets a response and questions in the comments, and the customer stories rubric becomes a regular feature."
 },
 "err": [
  "Making the company or product the hero instead of a person",
  "Removing conflict and failures, leaving a smooth success story",
  "Inventing stories or results and passing them off as real",
  "Handing the model the whole story and losing the hero’s living details and voice"
 ],
 "why": "A story creates a question the reader wants answered and a hero they connect with. Conflict keeps the tension, a journey with failures makes the solution convincing, and concrete details make it true. AI helps with structure and options, but truthfulness and details come only from real material.",
 "q": [
  [
   "Who should be the hero of a business story?",
   [
    "The company",
    "The product",
    "A person similar to the reader",
    "The founder telling the company’s story"
   ],
   2,
   "Readers empathize with a person, not a logo, and see themselves in the hero’s place."
  ],
  [
   "What drives a story forward?",
   [
    "A detailed list of the product’s advantages and how it beats competitors",
    "Vivid language and imagery",
    "Statistics and figures that back up every single claim in the story",
    "Conflict — what stops the hero from getting what they want"
   ],
   3,
   "The more specific the conflict, the stronger the story."
  ],
  [
   "Why include a failed attempt in the hero’s journey?",
   [
    "It shows the solution isn’t obvious and makes the turning point more valuable",
    "To make the text longer so the reader stays on the story page for more time",
    "Failure evokes sympathy, and sympathy boosts reach",
    "Without a setback the story won’t pass platform moderation"
   ],
   0,
   "A journey with failures makes the solution convincing."
  ],
  [
   "What can AI do with a real story?",
   [
    "Invent it from scratch, adding real details at the very end for credibility",
    "Help structure the material and suggest options, while details come from reality",
    "Replace the interview with the hero if it’s hard to get",
    "Add vivid details that never happened, to bring it to life"
   ],
   1,
   "AI can’t invent your real story — only help tell it."
  ]
 ]
}, "en");
