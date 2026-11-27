/* English lesson continuation (+5 min): ai-design-2-3 (translation of data/ext/ai-design/2-3.js). */
Content.ext("ai-design-2-3", {
 "s": [
  [
   "A remote test",
   "A test can be run remotely: the participant joins by video call, shares their screen and completes tasks with the prototype while you observe and record. It’s easier to organize and lets you find participants from different cities. The downsides: facial expressions and actions are harder to see, and there can be technical difficulties. Check the connection and access to the prototype in advance and ask the participant to turn on their camera if they don’t mind."
  ],
  [
   "Moderated and unmoderated",
   "In a moderated test you’re present and can ask questions. In an unmoderated test the participant completes tasks alone while a service records their screen and voice. The second option is cheaper and faster, but you can’t ask why the person acted one way or another. For early prototypes and complex tasks a moderated test is better; for checking individual fixes on more people, an unmoderated one."
  ],
  [
   "Usability metrics",
   "Besides observations, you can collect simple metrics: did the participant complete the task, how long did it take, how many errors did they make. After each task it’s convenient to ask how easy it was on a simple scale. With few participants these numbers don’t give precise statistics, but they help compare versions and show progress after fixes. Don’t draw grand conclusions from them."
  ],
  [
   "Ethics and consent",
   "A participant should know that the test is voluntary, that the interface is being tested rather than them, and that they can stop at any time. Get consent for recording and explain how it will be used and stored. Don’t share recordings with faces and voices outside the team without separate consent. If you use AI for transcription and analysis, make sure the service is approved for such data."
  ],
  [
   "How to present results",
   "Test results need to reach the team in a way that leads to fixes. Short video clips of a participant getting stuck work best: they persuade more than any words. Add a list of problems with priorities and proposed fixes. AI will help draft a report from the analysis, but choose the clips and phrase the priorities yourself: you saw the test live."
  ],
  [
   "Testing as a habit",
   "The most usable products are made by teams that test regularly, not once before launch. Small tests every few weeks with fresh participants catch problems while they’re cheap to fix. Set up a simple process: a list of waiting participants, a script template, an analysis template with AI prompts. Then a test can be run in a couple of days rather than planned for a month."
  ]
 ],
 "walk": {
  "title": "Walkthrough: testing a workshop booking prototype",
  "task": "A ceramics studio made a prototype of a workshop booking page: choosing a class, a date, the number of spots and payment. Before development, the designer wants to check whether people can book without help, especially those booking with a friend or redeeming a gift certificate.",
  "steps": [
   [
    "Goals and tasks",
    "The test’s goals: can people book a specific class; do they understand how to book for two people; do they find how to use a gift certificate. The model helps draft tasks, and the designer removes hints from them. Example: “You want to go to a pottery wheel workshop with a friend this weekend. Book it.” Not a word about buttons and fields."
   ],
   [
    "Participants",
    "We look for five people resembling the studio’s customers: interested in creative classes but who haven’t been to a workshop yet. We find two among the studio’s followers and three through acquaintances, excluding designers and developers. We explain how long the test takes and get consent to record the screen and voice. We thank participants with a small gift."
   ],
   [
    "Running it",
    "The test runs remotely by video call. The designer reads the script and asks participants to think aloud and complete the tasks. When a participant can’t find where to set the number of spots, the designer stays silent and only asks: “What do you expect to find here?” She replies that she was looking for it next to the price. That phrase later becomes the key to the fix. Each test lasts about twenty minutes."
   ],
   [
    "Analysis with AI",
    "The designer gives the model transcripts of the recordings and asks it to gather problems by screen and participant, count their frequency and pick quotes. The result is a list of nine problems. The designer checks it against the video: the model exaggerated two problems — the participant was just thinking aloud — and missed one: a participant was silent for a long time on the payment screen. The list is refined."
   ],
   [
    "Priorities and a repeat",
    "The main problems: four of five couldn’t find the number-of-spots selector, and three didn’t understand where to enter the certificate code. The designer moves the spots selector next to the price and makes the certificate field prominent at the payment step. A week later there’s a repeat test with three new participants. All book for two without help, and two of three manage the certificate — one more fix is needed."
   ]
  ]
 },
 "faq": [
  [
   "Can design be tested with AI instead of people?",
   "The model can check an interface for known problems: contrast, element sizes, clarity of copy, conformity with typical usability rules. That’s a useful preliminary check. But it doesn’t replace watching real people: the model doesn’t know your users’ context and won’t hesitate where a living person would. Use AI as a filter before a test, not instead of one."
  ],
  [
   "Are five participants really enough?",
   "To find the main problems in one iteration it’s often enough, especially if users are similar to one another. If you have several different user groups, you need several people from each. And repeated small tests after fixes matter more than one big one. Precise quantitative comparisons require many more participants and different methods."
  ],
  [
   "What if a participant says everything is fine but didn’t manage the task?",
   "That’s common: people are polite and often blame themselves rather than the interface. Trust behavior, not words. If a participant didn’t complete a task or did so with difficulty, it’s an interface problem, even if they said everything was clear. At the start of the test, stress again that the interface is being tested, not the person, and that criticism is very helpful."
  ],
  [
   "When should testing happen — on a mockup or a finished product?",
   "The earlier, the cheaper the fixes. The first tests can be run even on paper sketches or simple wireframes to check the logic. Then on a clickable prototype. And, of course, on the finished product after launch, because real use always reveals something new. Several tests at different stages are better than one at the very end."
  ]
 ]
}, "en");
