/* English lesson script and theory: claude-mastery-2-2 (translation of data/scripts/claude-mastery/2-2.js; q — check questions). */
Content.script("claude-mastery-2-2", {
 "lead": "An artifact is a piece of Claude’s output moved out of the conversation into a separate window: a document, code, a web page, a diagram or a small interactive app. You can edit it piece by piece, view past versions, download it and share it. In this lesson we look at when an artifact is more convenient than an ordinary answer and how to work with it effectively.",
 "hook": "You asked Claude to prepare a policy for your team and then asked for something to be fixed five times. Now the chat has five nearly identical versions, and to find the latest you have to scroll up. And you send a colleague a screenshot because copying the text with formatting intact didn’t work.",
 "learn": [
  "Understand which results are worth making as artifacts: documents, code, pages, diagrams",
  "Edit an artifact with targeted requests and return to past versions",
  "Create simple interactive tools — a calculator, a checklist, a page prototype"
 ],
 "s": [
  [
   "What an artifact is",
   "An ordinary answer lives inside the conversation. An artifact opens next to the chat as a separate object you keep working with. Claude creates one when the result is self-contained and substantial: a document you’ll use, code, a web page, a diagram. If an artifact didn’t appear but you need one, just ask: “Make this an artifact.” If the feature is turned off, you can enable it in settings."
  ],
  [
   "Kinds of artifacts",
   "The most common kinds are formatted text documents, code in any language, HTML pages, interactive components, vector graphics and diagrams, such as process diagrams in Mermaid format. Pages and components aren’t just shown as code but work right in the artifact window: buttons click, forms calculate. This lets you get a working prototype in a few minutes."
  ],
  [
   "Targeted edits, not starting over",
   "The main advantage of an artifact is iteration. Don’t ask to “redo everything”; name the specific place: “In the vacation section, add a clause about carrying days over. Leave the rest unchanged.” Claude will update the artifact rather than write it from scratch. The more precise the address of the edit, the lower the risk that something you were already happy with quietly changes along with it."
  ],
  [
   "Versions and rollback",
   "Each edit creates a new version of the artifact, and you can switch between versions. It’s insurance: if the next revision made the result worse, go back to the good version and continue from there. A useful habit after a major edit is to quickly compare with the previous version and check that no sections or features you didn’t ask about have disappeared."
  ],
  [
   "Interactive tools",
   "An artifact can be a small app for your work. For example: “Make a payback calculator: fields for implementation cost, monthly savings and term; the result is the payback period and a chart.” Or an interactive launch checklist with checkboxes, or a flashcard trainer for onboarding newcomers. Describe who will use the tool, which input fields are needed and what to show in the result."
  ],
  [
   "Prototypes and diagrams",
   "Artifacts are handy for quickly visualizing ideas. You can describe a landing page in words and get a draft page to show the team the structure before a designer starts. You can ask for a diagram of an approval process or an org chart and then edit it with remarks: “Add a legal review step after budget approval.” It’s faster than drawing by hand and easy to change."
  ],
  [
   "How to share the result",
   "A document from an artifact can be copied or downloaded, and code saved to a file. An artifact can also be published and a link sent, and colleagues can open it themselves and adapt it to their task if they wish. Before publishing, check the contents: have internal data, client names or figures not meant for outside eyes ended up in it?"
  ],
  [
   "Check how it works",
   "An interactive artifact looks finished, but that’s no guarantee it’s correct. Test a calculator on an example where you know the answer in advance. Go through a form with empty and odd values. If something broke, describe it specifically: “With zero savings, infinity is shown instead of an error message. Fix it.” A specific description of a bug gets fixed on the first try."
  ]
 ],
 "sx": [
  [
   "Artifacts with AI inside",
   "An artifact can do more than calculate with formulas — it can call Claude itself. That produces small apps: a negotiation trainer, a customer-reply generator based on your template, a request-triage assistant. Describe the user scenario step by step, and Claude will build the interface and logic. For such tools it’s especially important to test unusual inputs before sharing them with colleagues."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A request for an interactive artifact",
   "text": "Make an artifact: a payback calculator for the sales team.\nThe user is a manager in a client meeting, with no technical knowledge.\nInput fields: implementation cost, monthly savings, contract term.\nResult: payback period in months and a simple chart of cumulative benefit.\nIf savings are zero, show a clear message, not an error.\nInterface in English, large fonts, no unnecessary elements."
  },
  {
   "kind": "split",
   "title": "Starting over vs a targeted edit",
   "bad": "Redo the policy, something’s off.",
   "good": "In section 3 “Vacations,” add a clause about carrying over unused days.\nMake the wording in section 5 shorter.\nLeave the other sections unchanged.",
   "note": "A precise edit address preserves what already works."
  },
  {
   "kind": "table",
   "title": "What to make as an artifact",
   "head": [
    "Task",
    "Kind of artifact"
   ],
   "rows": [
    [
     "A policy, instructions, an email template",
     "Document"
    ],
    [
     "A script, function, configuration",
     "Code"
    ],
    [
     "A draft landing page, a form prototype",
     "HTML page"
    ],
    [
     "A calculator, checklist, trainer",
     "Interactive component"
    ],
    [
     "A process, an org chart",
     "Diagram"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: an onboarding checklist for a newcomer",
  "before": "A department head sent new employees a long email with a list of tasks for their first weeks. The email got lost, and what had been done had to be checked in chat.",
  "after": "He asked Claude to make an interactive checklist as an artifact: tasks by week, checkboxes, placeholder links to documents. He refined it with targeted edits and tested it on himself.",
  "result": "Newcomers get a link to a clear tool instead of an email. Updating the task list is now one edit to the artifact, without rewriting everything."
 },
 "err": [
  "Asking to “redo everything” and losing the good parts of the previous version",
  "Not looking at past versions and not noticing that a section disappeared after an edit",
  "Publishing an artifact without checking it for internal data and client names",
  "Considering an interactive artifact finished without testing it on edge values"
 ],
 "why": "An artifact separates the result from the discussion. The model edits one object rather than writing a new copy in the feed, so targeted changes preserve the rest. Versions give a safe rollback, and a working preview immediately shows errors that are easy to miss in code text.",
 "q": [
  [
   "When is an artifact more useful than an ordinary answer?",
   [
    "For a quick yes-or-no question",
    "For talking an idea through with the model",
    "For a self-contained result you’ll keep working with: a document, code, a page",
    "Only for images and diagrams"
   ],
   2,
   "An artifact opens next to the chat as a separate object."
  ],
  [
   "How should you request a change to an artifact?",
   [
    "Describe the desired result again from scratch",
    "Start a new chat each time and paste in the latest version of the artifact in full",
    "Copy the artifact to your machine and keep editing it by hand without going back to the model",
    "Name the exact place to change and say what to leave untouched"
   ],
   3,
   "A precise edit address preserves what already works."
  ],
  [
   "An edit made the artifact worse. What should you do?",
   [
    "Switch back to the good version and continue from it",
    "Start over from scratch in a new chat with the same prompt",
    "Keep editing until it improves, adding new clarifications to every request",
    "Ask the model in words to undo the last change"
   ],
   0,
   "Every edit creates a new version you can return to."
  ],
  [
   "What should you check before publishing an artifact?",
   [
    "That it opens correctly on a phone",
    "That it contains no internal data, client names or confidential figures",
    "That all the links inside work",
    "Nothing — only you can see a published artifact, even via the link"
   ],
   1,
   "Anyone with the link may be able to open it."
  ]
 ]
}, "en");
