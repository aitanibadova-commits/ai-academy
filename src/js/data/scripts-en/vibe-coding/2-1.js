/* English lesson script and theory: vibe-coding-2-1 (translation of data/scripts/vibe-coding/2-1.js; q — check questions). */
Content.script("vibe-coding-2-1", {
 "lead": "A landing page — a one-page site that tells about a product and leads to one action — is the ideal first project. It’s small, the result is visible right away, and it exercises the whole cycle: task, generation, checking, edits. You can build a working page in an evening if you start from content rather than design.",
 "hook": "You ask AI to “make a beautiful landing page for my yoga studio” and get a neat page with phrases like “Discover the harmony within,” invented testimonials and three pricing plans you don’t have. You have to redo almost everything, and the evening goes into fighting someone else’s page.",
 "learn": [
  "Prepare a landing page’s content and structure before asking AI for code",
  "Build the page in stages: skeleton, blocks, styling, mobile version",
  "Check the landing page before showing it: texts, links, buttons, speed and how it looks on a phone"
 ],
 "s": [
  [
   "One page, one action",
   "Before opening a tool, answer two questions: who the visitor is and what single action they should take. Sign up for a trial class, submit a request, download an app. Everything on the page works toward that action. If there are three actions, the page becomes a catalog and the visitor takes none. This goal is worth writing directly into the task for the AI."
  ],
  [
   "Content before design",
   "The model lays out pages excellently but doesn’t know the facts about your product and fills the gaps with generic phrases. So prepare the texts in advance: a headline with the main benefit, three or four advantages, how it works, answers to frequent questions, contacts. A draft can be made together with AI, but the facts — prices, addresses, testimonials — must be yours and real. Invented testimonials on a live site deceive visitors."
  ],
  [
   "A skeleton of blocks",
   "A typical landing page structure: a first screen with a headline and an action button, a benefits block, how it works, testimonials or other proof, frequent questions, a repeated call to action, a footer with contacts. Ask the assistant to first build a skeleton with your texts and simple styling. At this step, what matters is that everything is in place and easy to read, not that it’s beautiful."
  ],
  [
   "Choosing a tool",
   "Both paths work for a landing page. In Lovable or Replit you describe the page in a chat, see a preview and edit with words — convenient if you don’t want to install anything. In Cursor or Claude Code you work with files on your computer: a bit harder at the start, but the code is fully under your control. HTML and CSS are enough for a simple landing page — don’t let the assistant drag in a complex framework without need."
  ],
  [
   "Targeted edits",
   "When the skeleton is ready, improve one block at a time: “in the benefits block, make the cards three columns, don’t add icons, don’t change the texts.” The phrase “don’t change the texts” matters: otherwise the model often rewrites your wording along the way. If you like the style of some site, describe it in words — light background, lots of white space, one accent color — or attach a screenshot if the tool accepts images."
  ],
  [
   "Images and fonts",
   "Use only images you have the rights to: your own photos, stock with a clear license or generated ones. Ask the assistant to compress the images, set their dimensions and add meaningful alt text. One or two fonts are enough. Heavy images on the first screen are a common reason a page opens slowly on a phone."
  ],
  [
   "Checking before showing",
   "Open the page on a phone and on a computer. Read all the texts aloud — leftover template phrases become more noticeable. Click every link and button: placeholders instead of real addresses often go unnoticed. Make sure the action button is visible on the first screen. The Lighthouse check built into Chrome will point out problems with load speed and basic accessibility."
  ]
 ],
 "sx": [
  [
   "Save return points",
   "Even on a small project, record each successful step: skeleton done, blocks done, mobile version done. If the assistant’s next edit spoils everything, you’ll roll back in seconds instead of persuading the model to put things back. Builders like Lovable and Replit have version history for this; in your own project — git commits."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A landing page in an evening: order of work",
   "steps": [
    "The goal and the visitor’s one action",
    "Texts and facts — yours",
    "A skeleton of blocks with simple styling",
    "Targeted style edits, block by block",
    "Checking on phone and computer"
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for a landing page skeleton",
   "text": "Make a one-page landing page in HTML and CSS, no frameworks.\nPage goal: sign-ups for a free trial class.\nBlocks: first screen with a headline and a button, benefits,\nhow a class works, frequent questions, contacts.\nUse only the texts below, don’t invent anything:\n<texts>\n...\n</texts>\nSimple styling: light background, one accent color.\nThe sign-up button is visible on a phone’s first screen.\nShow the structure plan first; code after confirmation."
  },
  {
   "kind": "table",
   "title": "Checking a landing page before showing it",
   "head": [
    "What",
    "How to check"
   ],
   "rows": [
    [
     "Texts",
     "Read aloud, remove template phrases"
    ],
    [
     "Links and buttons",
     "Click each, no placeholders instead of addresses"
    ],
    [
     "Phone view",
     "Open on a phone, no sideways scrolling"
    ],
    [
     "Speed",
     "Lighthouse, weight of first-screen images"
    ],
    [
     "Facts",
     "Prices, addresses, testimonials — real only"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a pottery studio landing page",
  "before": "The first request, “make a beautiful site for the studio,” produced a page with invented testimonials, three pricing plans and buttons that led nowhere. Almost every block would have had to be redone.",
  "after": "They wrote the texts themselves first and defined one action — signing up for a workshop. They asked for a skeleton with only those texts, then edited one block at a time with the note “don’t change the texts” and recorded each step.",
  "result": "By the end of the evening the page was ready: real facts, one prominent sign-up button, a neat look on phones. Two failed edits were rolled back from version history in seconds."
 },
 "err": [
  "Asking AI to invent texts, prices and testimonials and leaving them on the live page",
  "Starting with beauty while structure and content aren’t ready yet",
  "Dragging in a complex framework for a page that only needs HTML and CSS",
  "Not checking links and buttons — placeholders remain instead of addresses"
 ],
 "why": "When content and the goal are set in advance, the model is left with what it does well: typical layout following a clear structure. Targeted edits with an explicit ban on touching anything else keep each step from breaking the previous one, and return points make experiments cheap.",
 "q": [
  [
   "What should a landing page lead the visitor to?",
   [
    "One clear action",
    "As many actions as possible",
    "To reading every block to the end",
    "To following the company on social media"
   ],
   0,
   "If there are three actions, the visitor takes none."
  ],
  [
   "Why prepare texts before asking for code?",
   [
    "AI can’t write website copy and always produces it in a generic tone, however you phrase the request",
    "Otherwise the model fills gaps with generic phrases and invented facts",
    "To make the page longer so it ranks better in search for the company’s key queries",
    "Ready texts make the page load faster"
   ],
   1,
   "Facts — prices, addresses, testimonials — must be yours and real."
  ],
  [
   "Why add “don’t change the texts” to a styling request?",
   [
    "It speeds up the model and shortens the time it takes to reply",
    "Without this phrase the model will break the markup",
    "Otherwise the model often rewrites your wording along the way",
    "So the model’s answer is shorter"
   ],
   2,
   "Targeted edits keep each step from breaking the previous one."
  ],
  [
   "What’s a common reason a landing page opens slowly on a phone?",
   [
    "Too few fonts loaded for the page text",
    "An overly long headline",
    "Too few buttons and links on the first screen",
    "Heavy images on the first screen"
   ],
   3,
   "Compress images and set their dimensions."
  ]
 ]
}, "en");
