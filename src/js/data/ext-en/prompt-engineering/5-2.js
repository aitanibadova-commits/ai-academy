/* English lesson continuation (+5 min): prompt-engineering-5-2 (translation of data/ext/prompt-engineering/5-2.js). */
Content.ext("prompt-engineering-5-2", {
 "s": [
  [
   "What can be checked by rule",
   "Some criteria don’t require reading at all. Answer length, the presence of required fields, valid JSON, banned words, the presence of a source link can be checked with a simple rule, a spreadsheet formula or a short script. Split the rubric into two parts: mechanical checks and checks that need judgment. Run the mechanical ones on every run of the whole set and spend human attention on meaning, accuracy and tone. Checking a large set then stops being a chore."
  ],
  [
   "Calibrating reviewers",
   "If several people rate the answers, the rubric needs calibrating. Take five answers, have each person rate them independently, then compare the ratings. Where ratings diverged, discuss the specific answer and add guidance to the level description. For example: “If the answer to the question is there but buried in the last paragraph, that is level one, not two.” After two or three such sessions, different people’s ratings converge noticeably."
  ],
  [
   "Where hard cases come from",
   "The best hard inputs aren’t invented but collected. They are emails on which the model has already failed, answers colleagues edited heavily before sending, recipients’ complaints, unusual requests from real work. Make it a rule: every failure noticed is saved as a new test input with a note on what went wrong. After a month such a set reflects the prompt’s real weak spots better than any invented list."
  ],
  [
   "An A-versus-A test first",
   "Before comparing two versions, it helps to compare a version with itself. Run prompt A twice on the same set and rate both runs the way you will rate A and B. The difference between them shows how much noise the model itself produces. If B later beats A by no more than A beat itself, you are seeing chance, not the effect of an edit. This simple step prevents many false wins."
  ],
  [
   "Look by input group",
   "The overall total can hide important things. Version B may win on simple emails and lose on complaints, and look better in sum. Label the set’s inputs by type — typical, borderline, awkward — and look at the result for each group. If the new version lost in even one group where errors are costly, that is a reason to rework it rather than accept it immediately."
  ],
  [
   "Checking for regressions",
   "A regression is when an edit improved one thing and broke something that used to work. A new example in the prompt may make answers more concrete, but the model starts copying extra details from it. So after B wins, run it against all mandatory criteria on the full set, including old hard cases. Winning on the main criterion doesn’t replace checking that previously fixed things stay fixed."
  ]
 ],
 "walk": {
  "title": "Walkthrough: evaluating a prompt for meeting minutes",
  "task": "A team uses a prompt that turns a meeting transcript into a list of tasks with owners and deadlines. Colleagues complain that tasks sometimes get lost and deadlines appear where nobody named them. You need to find out how reliable the prompt is and what to fix.",
  "steps": [
   [
    "Write down the criteria",
    "We state what result we would accept without edits. Mandatory criteria: every task from the meeting is on the list; no task has an invented owner or deadline. Desirable: task wording is short and starts with a verb; no duplicates. Mandatory ones are checked yes-or-no, desirable ones by levels. Already at this step it is clear the complaints concern the mandatory criteria."
   ],
   [
    "Build the set",
    "We take twelve real transcripts: ordinary stand-ups, a long meeting with digressions, a meeting where no deadlines were named at all, and one where the owner changed mid-conversation. For each transcript, one person writes out a reference task list in advance. The reference makes the completeness check independent of how carefully the reviewer read."
   ],
   [
    "Run and check",
    "We run the prompt on all twelve inputs twice each. Mechanically we check the format: every line has task, owner and deadline fields. Then we compare with the reference: which tasks are missing and which deadlines aren’t supported by the transcript. For every doubtful deadline we look for the phrase in the meeting text. Not found — it is an invention, not an inaccuracy."
   ],
   [
    "Analyze errors by type",
    "We put the errors into a table. It turns out tasks are missed in long meetings where they are mentioned in passing, and invented deadlines appear because the prompt says every task must have a deadline. Two different causes and two different fixes: omissions need a separate pass through the text; deadlines need permission to write “not named”."
   ],
   [
    "Fix and recheck",
    "We add a rule to the prompt: “If a deadline or owner wasn’t mentioned, write not named; don’t assume.” For omissions we introduce a chain: first list every phrase containing an agreement, then build tasks from them. We run the whole set again and compare with the reference. We record which errors went away and which remain, so the next iteration starts with them."
   ]
  ]
 },
 "faq": [
  [
   "How many test inputs are enough?",
   "There is no exact number; aim for coverage, not quantity. You need all the typical variants of the task and at least one or two representatives of every hard case you know of. Ten to twenty inputs are often enough to start. If after edits you keep finding new types of errors in real work, it is time to extend the set with those cases."
  ],
  [
   "How do I evaluate creative tasks without a reference?",
   "In a creative task, criteria that can still be checked replace the reference: length respected, mandatory facts mentioned, no banned phrases, the text addresses the right reader. The rest is more convenient to rate pairwise: which of two versions is better on a specific criterion. Choosing between two is easier than explaining why a text deserves a particular score."
  ],
  [
   "What if the versions win roughly equally?",
   "A roughly even score usually means the edit hardly affects the result on the chosen criterion. Look at the breakdown by input group: B may be better in one group and worse in another. If there is no difference there either, keep the shorter, clearer version. Don’t keep increasing the number of runs until the winner you want appears."
  ],
  [
   "A version is better on one criterion and worse on another. What then?",
   "The order of importance you agreed before the test decides. If it lost on a mandatory criterion, the version isn’t accepted, however good it is on the rest. If both criteria are desirable, decide which matters more to the reader. Often the best way out is a third version that keeps the gain and closes the loss, as in our walkthrough."
  ]
 ]
}, "en");
