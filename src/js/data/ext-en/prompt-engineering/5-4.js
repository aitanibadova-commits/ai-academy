/* English lesson continuation (+5 min): prompt-engineering-5-4 (translation of data/ext/prompt-engineering/5-4.js). */
Content.ext("prompt-engineering-5-4", {
 "s": [
  [
   "Prompt statuses",
   "A user needs to see at once how far a prompt can be trusted. Statuses help. Draft — proposed but not yet tested on a set. Tested — passed tests; usable with careful checking of the result. Working — tested and used in the team’s process. Archived — no longer maintained. The status goes at the top of the card, so a newcomer won’t take a raw draft for a finished tool."
  ],
  [
   "The prompt and the model",
   "A prompt tuned on one model may behave differently on another: holding format, length or tone differently. So the “tested on” line with the model name and test date matters in the card. If the team moves to another model, or the model is updated, working prompts need rerunning on their test sets. Don’t promise in the card that a prompt works everywhere — write only what you tested."
  ],
  [
   "Data in the examples",
   "The input and output example in a card is read by everyone with library access. So examples must not contain customers’ real personal data, commercial terms or internal information not everyone should see. Anonymize names, numbers and amounts, or replace them with plausible fictional ones. Decide separately who may read the library and who may edit working versions."
  ],
  [
   "Links between prompts",
   "Prompts in chains depend on each other. If a request-classification prompt outputs JSON that a reply-drafting prompt reads, a format change in the first will break the second. Note in the card whose output this prompt uses and who uses its output. Then when editing, the owner sees which other prompts need retesting and doesn’t learn about the breakage from users."
  ],
  [
   "Signs of going stale",
   "Calendar reviews are good insurance, but some signals need attention right away. Users have started editing the result more often and more heavily. Data arrives in a new format. The process, company rules or the product the prompt writes about has changed. The model was updated. Nobody has run the prompt for a long time. Each such signal is a reason to run the set and decide whether a new version is needed or the prompt should be archived."
  ],
  [
   "Getting people to use the library",
   "A library loses to personal notes if finding a prompt in it takes longer than writing your own. Make a short start page with the most popular prompts. Link to cards right where people work: in process descriptions, in onboarding guides. When someone in a chat asks how to do a task, reply with a link to the card, not a copy of the text. That way the habit forms on its own."
  ]
 ],
 "walk": {
  "title": "Walkthrough: from a prompt in a chat to a library card",
  "task": "A sales manager wrote a prompt that turns notes after a client meeting into a follow-up email. Colleagues ask for it, and he forwards the text from his chat to each of them. The prompt needs to become a library card that any manager can use without the author.",
  "steps": [
   [
    "Identify the variables",
    "We read the prompt and mark everything that changes from meeting to meeting: the client’s name, the notes, the agreements, the next step, the date of the next contact. We replace them with clear labels in curly braces. Along the way we find traces of the specific case in the text, such as the name of the product discussed that time, and remove them from the fixed part."
   ],
   [
    "Test on a set",
    "We collect eight sets of notes from different managers: detailed, short, with an unclear next step, with a conflict. We run the template and rate it with a simple rubric: all agreements present, no promises not in the notes, the email reads in a minute. We find that on short notes the model fills in details, and add a rule not to embellish."
   ],
   [
    "Fill in the card",
    "We write a name describing the result: “Follow-up email to a client after a meeting.” We state who should use it and when, list the variables with sample values, describe a good result, the model and test date, and the limitations: not suitable for emails with commercial terms. We attach one anonymized example of notes and the finished email."
   ],
   [
    "Version, status and tags",
    "We set version two, since version one is the author’s original text, and log what changed: variables extracted, a ban on embellishing added. Status — tested. Tags — sales, client email, notes as input. The author becomes the owner, since he knows the task best, and we agree with him that edits to the working version go only through him."
   ],
   [
    "Publish and collect feedback",
    "We put the card in the library and tell colleagues that the working version now lives here, while copies from chats count as drafts. The card has space for remarks: on what input the result fell short. A couple of weeks later the owner reviews the remarks, adds failed cases to the test set and decides whether a third version is needed."
   ]
  ]
 },
 "faq": [
  [
   "Can personal prompts be kept in the library?",
   "It is better to keep them apart. Everyone can keep personal notes with experiments wherever they like, but the shared library should contain only prompts that have been tested and have an owner. If a personal prompt turns out to be useful to others, that is a reason to write it up as a card and take it through the usual path, not to drop it into the library as is."
  ],
  [
   "What if there are two prompts for the same task?",
   "That is a good situation for the A/B test from the evaluation lesson. Run both on the same set against a shared rubric and keep the winner as the working version. Good ideas from the loser can be carried over to the winner as separate edits, each tested. The second prompt goes to the archive with a note on why it wasn’t chosen."
  ],
  [
   "How big should the library be?",
   "Size isn’t the goal. A small library of prompts that are actually used and maintained is better than a large one where half are outdated. Focus on the team’s recurring tasks. If the number of prompts with no runs and no owners keeps growing, that is a signal to review the library and move the excess to the archive."
  ]
 ]
}, "en");
