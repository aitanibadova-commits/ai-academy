/* English lesson continuation (+5 min): vibe-coding-6-3 (translation of data/ext/vibe-coding/6-3.js). */
Content.ext("vibe-coding-6-3", {
 "s": [
  [
   "A success criterion in advance",
   "Before an iteration, decide how you’ll know it succeeded. Not “it will be more convenient” but an observable sign: users stopped writing about lost drafts, more people reach saving the result, in the test-input set the model stopped missing due dates. Write this sign next to the task. A few days after the release, come back and check. Without such a criterion, it’s hard to tell an improvement from change for change’s sake."
  ],
  [
   "Iterations for tidy code",
   "Every quick edit from AI complicates the code a little: a copied function here, an extra condition there. If you only add features, the project gradually becomes fragile, and the assistant starts getting lost in it. From time to time, do an iteration without new features: ask the assistant to find duplication, unused code and overly long functions and simplify them in small steps. Tests at this point are the main insurance that behavior hasn’t changed."
  ],
  [
   "Remove what isn’t used",
   "A feature nobody uses isn’t free: it has to be maintained, tested and accounted for in every edit. If app events and reviews show nobody opens the export button or a settings section, consider removing them. Removal is an iteration too: make it a separate release, check that related places didn’t break, and tell users if the feature was prominent."
  ],
  [
   "How to reply to users",
   "Replying to a review is part of the product. Thank people specifically, not with a template. If it’s a bug, say it’s confirmed and let them know when it’s fixed. If a request is postponed, honestly explain that you’re focused on the main scenario for now. Don’t promise deadlines you’re not sure of. When a change is released, write to the person who asked for it: such a person often becomes the most valuable source of future feedback."
  ],
  [
   "A decision log",
   "Keep a short decisions file in the project: what was decided, why, and what was rejected. For example: “Dark theme postponed — one person asked, the main scenario matters more.” A month later, such a file spares you repeated arguments with yourself and explains to the assistant in a new session why the code lacks something that seems obvious. Together with the spec and the plan, it gives the assistant the full picture of the project."
  ],
  [
   "When to say no",
   "Not every reasonable request is worth doing. Decline if a feature leads away from the main scenario, is needed by one person but would have to be maintained for everyone, or adds risks you’re not ready for, such as storing payment data. A refusal can be phrased gently, with a workaround that already exists. Focus on one task done well is what makes a small product useful."
  ]
 ],
 "walk": {
  "title": "Walkthrough: the review “the app loses due dates”",
  "task": "Several users of the meeting assistant write that the task list often lacks due dates, even though they’re clearly stated in the notes. We need to find out where the problem is — the model, the instruction or the code — fix it in one small iteration and make sure it got better.",
  "steps": [
   [
    "Gather examples",
    "With users’ consent, we ask for examples of notes where the due date disappeared and remove personal data from them. We add our own variants: “by Friday,” “by the end of the month,” a numeric date, a due date in the middle of a long sentence. We write down the success criterion: on this set, the due date is extracted in every case where it’s unambiguous."
   ],
   [
    "Find where the due date is lost",
    "We run the examples and look at each step. The raw model answer: is the due date there? If it is but doesn’t appear on screen, the problem is in the code that parses the answer or saves the date. It turns out the model returns “by Friday” as text, while the code expects a date in a strict format and silently drops the field. So the fix isn’t only in the instruction."
   ],
   [
    "Give the assistant the task",
    "We phrase it: the model returns the due date in two fields — the original phrase and a date in YYYY-MM-DD format if it can be calculated from the meeting date. The code saves both fields and, if the date can’t be parsed, shows the original phrase instead of losing it. Add tests for parsing the answer. Don’t change the rest of the logic or the interface."
   ],
   [
    "Check on the set",
    "We run the whole set of examples, including old ones where everything worked. We compare with the answers before the edit: due dates appeared, and task titles and owners weren’t spoiled. Separately we check ambiguous cases, such as “next week”: the app shows the phrase as is and doesn’t invent an exact date."
   ],
   [
    "Release and close the loop",
    "We release the change as a separate small version and run the production check. We write to the users who reported the problem that the fix is out and ask them to let us know if due dates still get lost. A few days later we check against the success criterion, and the new examples stay in the set as a permanent check."
   ]
  ]
 },
 "faq": [
  [
   "How many reviews do I need before changing something?",
   "For a bug, one is enough if you managed to reproduce it, especially when it concerns data or access. For usability problems and new features, it’s more useful to wait for repeats from different people or back a review with observation of how the app is used. One loud review doesn’t always reflect the needs of most people. Record all reviews, but make decisions based on the accumulated picture."
  ],
  [
   "Users ask for opposite things. What do I do?",
   "This happens often: some want more settings, others a simpler interface. Go back to the main scenario and to whom you’re building the app for. Ask both groups what task they’re solving: opposite requests often hide one problem that has a third solution. If not, decide in favor of the core audience and explain the decision to the rest."
  ],
  [
   "When is it easier to rewrite a project from scratch?",
   "Less often than it seems. Rewriting throws away not only tangled code but also fixed bugs and handled edge cases. It’s usually better to simplify in parts: isolate a section, cover its behavior with tests and ask the assistant to rewrite just that. If after several such attempts the assistant still gets lost in the project and the spec has changed a lot since, a fresh start from a new spec may be justified."
  ],
  [
   "How do I keep learning after the course?",
   "The best teacher is your own project with real users. Ask the assistant “why” questions about the code it writes, read every diff and try to predict an error before the tests show it. Gradually try writing small edits yourself and ask AI to check them. Read the official documentation of the tools you use: it has the most accurate and current information."
  ]
 ]
}, "en");
