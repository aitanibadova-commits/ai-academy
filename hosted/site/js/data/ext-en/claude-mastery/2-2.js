/* English lesson continuation (+5 min): claude-mastery-2-2 (translation of data/ext/claude-mastery/2-2.js). */
Content.ext("claude-mastery-2-2", {
 "s": [
  [
   "A minimal version first",
   "The most common mistake with interactive artifacts is describing everything at once in the first request: ten features, nice design, charts, export. The result is overloaded, and it’s unclear what in it is working wrongly. It’s more reliable to start with a minimal version that solves the main task: “For now, just the input fields and the calculation, no styling.” Test it, then add one feature per request. Each iteration is checked in a minute, and errors don’t pile up."
  ],
  [
   "Your own data inside an artifact",
   "An artifact can work with your data rather than invented examples. Paste a table, a product list or test questions into the request and ask it to build them in: “Use this list of thirty terms with definitions; don’t add your own.” Then a trainer will test real knowledge and a reference tool will show current data. Remember that the data becomes part of the artifact: if you share it, the data goes with it."
  ],
  [
   "What the tool should remember",
   "An interactive artifact may behave differently when reopened: in some cases entered data and ticked boxes are kept, in others everything starts over. Don’t rely on a guess. If it matters that the tool remembers something, say so in the request, and then check yourself: fill in the fields, close and reopen the artifact. If saving doesn’t work as needed, ask at least for a button to export the result to text or a file."
  ],
  [
   "When an artifact doesn’t work",
   "Sometimes instead of a working tool you see an empty window or an error message. Don’t write “doesn’t work, fix it.” Describe exactly what happens: what you did, what you expected to see and what you saw. If there’s error text, copy it in full. “After clicking calculate nothing happens and the fields stay filled in” gets fixed much faster than a general complaint. If two fix attempts didn’t help, go back to the last working version and describe the change differently."
  ],
  [
   "Usability for the user",
   "A tool that’s convenient for you on a big monitor may be inconvenient for a colleague on a phone. Say in advance where and how it will be used: “It will be opened on phones in the warehouse; large buttons; text readable without zooming.” Ask for clear field labels, hints with example values and error messages in plain language. Check yourself in a narrow window. Such details decide whether people keep using the tool after the first try."
  ],
  [
   "When it’s time to move beyond an artifact",
   "An artifact is great for a prototype, an internal tool and a visual demonstration. But if a tool must store many users’ data, work with your internal systems and pass security reviews, it needs proper development. A good path is to use the artifact as a living spec: the team sees how everything should work, and the code and logic can be taken as a basis and developed further, for example in Claude Code, which the next module covers."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a product trainer for new employees",
  "task": "A head of support needs new employees to learn the product’s terms and standard customer replies in their first week. Currently they’re given a twenty-page document. We need to make a small interactive trainer: multiple-choice questions, explanations and a final score, convenient to use on a phone.",
  "steps": [
   [
    "Prepare the material",
    "The trainer is only useful if the questions come from real knowledge. We upload the glossary and the standard-replies document and first ask not for an artifact but for a list: “Write twenty questions with four answer options based on these files. Wrong options should be plausible, the right one strictly per the document. For each, an explanation citing the section.” We proofread the list and fix inaccuracies."
   ],
   [
    "Build a minimal version",
    "Now we ask for the artifact: “Make a trainer from this list of questions. One question per screen; after answering, show whether it’s right and the explanation. At the end, the number of correct answers. No styling, just logic.” We go through the whole trainer ourselves: are answers scored correctly, are explanations shown, are any questions missing?"
   ],
   [
    "Add usability",
    "With the following requests we add, one at a time, what matters to users: large buttons and a readable font for phones, a random question order, and at the end a list of questions answered wrongly so you can repeat exactly those. After each edit we quickly check that nothing old broke. If something disappeared, we roll back to the previous version and word the edit more precisely."
   ],
   [
    "Test edge cases",
    "We test what a real user will do. Click an answer twice. Go through the trainer a second time in a row. Open it on a phone in a narrow window. Close it halfway and reopen. We describe every problem found specifically: what we did and what we saw. Then we ask a colleague who doesn’t know the product to go through the trainer and say where things were unclear."
   ],
   [
    "Share and update",
    "Before publishing, we check that the questions contain no internal information that shouldn’t be shared by link. We publish and send newcomers the link instead of the document. When the product’s terms or replies change, we update the glossary, ask for the question list to be rebuilt and replace it in the artifact. The trainer lives along with the product rather than going stale in an inbox."
   ]
  ]
 },
 "faq": [
  [
   "Who will see a published artifact?",
   "Assume that a published artifact can be opened by anyone with the link, and links are easily forwarded. So don’t publish artifacts with personal data, internal figures, client names or anything not meant for outsiders. If a tool is only needed by your team and you have doubts, it’s better to share the code or document through your usual internal channels with access control."
  ],
  [
   "Can an artifact be used as a full application?",
   "For personal use, a small team, a prototype or a demo — yes, that’s exactly the strength of artifacts. For a service that customers or money depend on — no. Such a service needs reliable data storage, authorization, monitoring, a security review and a clear owner for support. An artifact shows well what needs to be built, but it doesn’t replace the development and operations process."
  ],
  [
   "After several edits the artifact got worse. How do I go back?",
   "Open the version list and find the last one you were happy with. Continue from it and word the next edit more precisely: what to change, where, and what to leave untouched. If there were many intertwined edits, it’s sometimes easier to ask Claude to describe the current good version in words — which features there are and how they work — and start a new artifact from that description in a new chat with a clean context."
  ]
 ]
}, "en");
