/* English lesson script and theory: ai-design-6-2 (translation of data/scripts/ai-design/6-2.js; q — check questions). */
Content.script("ai-design-6-2", {
 "lead": "A designer’s work doesn’t end with mockups: it has to be shown to the client so they understand the decisions, and then turned into a case study that brings the next clients. This lesson covers a presentation structure with a reason for every decision and a portfolio case study that people skim and still understand.",
 "hook": "You showed a client eight logo options, and the meeting turned into an argument about colors. A month later the project is closed, but in your portfolio there’s only a grid of pretty pictures about it, with no explanation of what problem you were solving.",
 "learn": [
  "Structure a client presentation: few options, every decision with a reason",
  "Assemble a portfolio case study: the first screen, the story structure, an honest AI process",
  "Turn client feedback into concrete revisions and record agreements"
 ],
 "s": [
  [
   "Fewer options",
   "AI makes options almost free, and that’s a trap for presentations. The more options you show, the more the client compares details rather than ideas, and the stronger the feeling that you yourself don’t know what’s right. Show one recommended concept or two or three fundamentally different ones, each a complete system. Selection is your job, and that’s what the client pays for. Rejected options stay in the decision log in case of questions."
  ],
  [
   "Presentation structure",
   "The working sequence is this. First, restate the task in the client’s words — they should recognize their brief. Then the insight: what you learned about the audience and competitors. Then the idea that follows from it, in one sentence. Only after that — the visual solution: mark, color, type, graphics, image style. Then applications in context, and at the end, next steps. If you start right with the logo, the client judges it by taste, not by the task."
  ],
  [
   "Every decision with a reason",
   "For each element of the system, prepare a one-sentence rationale tied to the strategy. Not “we chose orange because it’s bright,” but “warm orange sets you apart from competitors in cold blue tones and conveys the friendliness that matters to the new audience.” The decision log from the previous lesson comes in handy here. A rationale turns a “like it or not” conversation into a “does it solve the task” conversation — and in the second you’re stronger."
  ],
  [
   "After the meeting",
   "The same day, send a summary email: what was agreed, which revisions and in what form, what you’ll clarify and by when. This protects both sides from “I never said that.” Ask a text model to draft the email from your notes, but check every point. Make revisions from the list and start the next presentation with them: the client should see they were heard."
  ],
  [
   "Case studies are skimmed",
   "Someone looking at a portfolio usually skims a case study in a minute first and only then, if hooked, reads in detail. So a case study must work on two levels. The first is pictures and short subheadings that convey the whole story. The second is captions and paragraphs for those who stop. The test is simple: read only the headings and look only at the images — is it clear what the task was and what you did?"
  ],
  [
   "The story structure",
   "Within a case study, keep to a simple line. Context: who the client is and in what situation. The task and constraints. The insight the idea is built on. The process: how you searched for a solution and what you rejected. Decisions: mark, color, type, graphics — each with one sentence on the reason. The result: applications, video, rules. You already have all of this in the decision log and the client presentation — the case study is assembled from them, not written from scratch."
  ],
  [
   "The AI process without embarrassment",
   "Don’t hide your work with AI, and don’t make it the main character. Show how you directed it: a mood board of several directions and which one was chosen; a row of generated mark sketches and next to it your vector version with a note on what was fixed; the image style block and a series made with it. Such an “AI option → your decision” pair shows exactly what employers look for: taste, selection and craft."
  ],
  [
   "Results without fabrication",
   "Don’t invent metrics. If the project is a learning one, it has no sales growth — and that’s fine. The result of a learning case study can be the system itself: what it can do, on how many applications it works, how other people use it. If the project is real and the client has data, cite only what they’ve allowed you to publish. An honest “conceptual project” inspires more trust than suspiciously round impact figures."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Identity presentation structure",
   "steps": [
    "The task in the client’s words",
    "Insight: what we learned about the audience",
    "The idea in one sentence",
    "The system and applications in context",
    "Next steps and deadlines"
   ]
  },
  {
   "kind": "flow",
   "title": "Portfolio case study structure",
   "steps": [
    "First screen: the best shot, the task, your role",
    "Context, task and constraints",
    "Insight and idea",
    "Process: AI options and your decisions",
    "System, applications, motion, outcome"
   ]
  },
  {
   "kind": "table",
   "title": "Client feedback and a clarifying question",
   "head": [
    "The client says",
    "What to ask",
    "Common real reason"
   ],
   "rows": [
    [
     "It’s kind of boring",
     "On which application? Compared to what?",
     "Not enough contrast on the storefront"
    ],
    [
     "Make it more modern",
     "Which brand seems modern to you?",
     "A heavy font, small details"
    ],
    [
     "It doesn’t grab me",
     "What should the customer feel?",
     "The idea wasn’t explained"
    ],
    [
     "Make the logo bigger",
     "Where does it get lost?",
     "Not enough space around the mark"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: presenting a bike repair shop identity",
  "before": "The designer showed two dozen logos on white slides and asked what the client liked. The client chose by taste, asked to mix three options, and the discussion drifted into details.",
  "after": "A new presentation: the task in the client’s words, an audience insight, one idea, the system with a rationale for each element, applications in lifelike scenes and a short video. A separate slide on AI’s role and rights.",
  "result": "The conversation was about whether the system solves the task. After clarification, the “boring” feedback came down to the sign’s contrast, and the meeting’s outcomes were recorded in an email the same day."
 },
 "err": [
  "Showing dozens of generated options and shifting the choice onto the client",
  "Starting with the logo without restating the task and idea — it gets judged by taste",
  "Posting a feed of generations without the task, decisions and your role",
  "Hiding the work with AI or, conversely, making the service the case study’s main character"
 ],
 "why": "A client evaluates a solution through the frame you give them. If the frame is the task and strategy, they check whether the task is solved; if there’s no frame, they choose by taste. Lifelike scenes remove the need to imagine, and clarifying questions turn emotions into checkable requirements.",
 "q": [
  [
   "How many options should you show a client?",
   [
    "As many as AI can generate, so the client can pick the one they like",
    "Exactly ten, so there’s a choice",
    "All the sketches, so the client sees the process",
    "One recommended concept or two or three fundamentally different ones"
   ],
   3,
   "Selection is your job, and that’s what the client pays for."
  ],
  [
   "What should a presentation start with?",
   [
    "The task in the client’s words",
    "With the final logo, large",
    "With cost and timeline",
    "With an overview of the tools used"
   ],
   0,
   "If you start with the logo, the client judges it by taste, not by the task."
  ],
  [
   "How should AI work be shown in a portfolio case study?",
   [
    "Hidden completely",
    "As “AI option → your decision” pairs showing selection and craft",
    "Make AI the main character of the case, showing how it came up with everything itself",
    "As a list of prompts for each image"
   ],
   1,
   "Employers look for taste, selection and craft."
  ],
  [
   "What should a learning project’s results be?",
   [
    "The client’s expected sales growth",
    "An estimated effect in percent based on similar projects",
    "The system itself: what it can do and where it works",
    "The client’s feedback on the work"
   ],
   2,
   "An honest “conceptual project” inspires more trust than invented numbers."
  ]
 ]
}, "en");
