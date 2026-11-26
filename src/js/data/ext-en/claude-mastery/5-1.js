/* English lesson continuation (+5 min): claude-mastery-5-1 (translation of data/ext/claude-mastery/5-1.js). */
Content.ext("claude-mastery-5-1", {
 "s": [
  [
   "The first week of rollout",
   "Don’t try to launch all scenarios at once. Take two for the first week: one frequent and simple, such as email reply drafts, and one where you expect the biggest benefit. Work with them every day and write down what gets in the way: not enough context, the template didn’t fit, checking took a long time. After a week you’ll have not theory but a list of concrete fixes. Add the other scenarios one at a time once the first become habit."
  ],
  [
   "A trigger for every scenario",
   "A scenario you have to remember gets forgotten. So each needs a clear launch moment. An email arrived from a key client — I open that client’s project. It’s Monday — I run the report template. I received a contract for approval — I upload it to the “Contracts” project with a ready question. Write the trigger right into the scenario card. When the launch moment is defined, the decision “should I ask Claude” has already been made for you."
  ],
  [
   "How to maintain a prompt library",
   "A library quickly turns into a dump if you don’t keep it in order. Each template should have a name based on the task, not the date, a last-edited date and a short note on what changed and why. Don’t delete old versions right away; mark them as outdated: sometimes a new wording turns out worse on rare cases. Once a month go through the library and remove templates you’ve never used."
  ],
  [
   "Project knowledge goes stale too",
   "Documents in project knowledge are a snapshot at the time of upload. The policy was updated, prices changed, the client changed their contact person — and the project keeps relying on the old version. The model will answer confidently anyway, because for it the old document is the truth. Make a rule: when a source document changes, update it in the project too and delete the old version. In the scenario card, note which documents it uses."
  ],
  [
   "A process you can share",
   "If you work in a team, some scenarios are useful to colleagues too. A one-page scenario card is a convenient format to hand over: task, tool, template, check, data boundaries. A colleague doesn’t need to repeat your trial-and-error path; they start from a working version. But hand over the scenario together with the verification method. A template without a check quickly becomes a source of unnoticed errors in someone else’s hands."
  ],
  [
   "When a scenario should be closed",
   "Not every scenario takes root, and that’s normal. Signs it’s time to remove or restructure it: you regularly rewrite the result almost entirely, checking takes longer than the savings, or you catch yourself bypassing the scenario and doing the task the old way. Don’t throw a closed scenario away without a trace: write in the process document why it didn’t work. That will save time when you feel like trying it again."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a scenario card for meeting summaries",
  "task": "After every work meeting, a short summary needs to go to participants: decisions, tasks with owners and deadlines, open questions. Currently this takes time, and summaries often aren’t sent at all. We need to set this up as a scenario in the personal process.",
  "steps": [
   [
    "Define the input and trigger",
    "The input is your notes from the meeting or a transcript of the recording, if one is made with participants’ consent. The trigger is the end of the meeting: within half an hour after it you open the scenario. We write this into the card. We immediately note a limitation: transcripts of meetings with external participants are processed only if company rules allow it."
   ],
   [
    "Choose the tool",
    "Meetings are regular and the summary format is always the same, so a “Meetings” project fits. In the project instructions — the role and rules: a summary no longer than one screen, three blocks in a fixed order, tasks only with an explicitly named owner, no speculation. In knowledge we put an example of a good summary you once wrote yourself."
   ],
   [
    "Write the request template",
    "A template of a line or two: “Make a summary of the meeting following the project rules. If an owner or deadline isn’t named, write ‘not set.’ Notes below.” The important part is the ban on filling in gaps: the model tends to infer missing owners from context, and in a summary that’s more dangerous than an omission. We save the template to the library with a date."
   ],
   [
    "Define the check",
    "The check is short but mandatory: we compare the list of tasks and owners with the notes and make sure no decisions appeared that weren’t made. Deadlines are checked separately, because dates and days of the week are a common source of errors. If the check regularly finds invented items, we strengthen the rule in the project instructions rather than fixing it by hand every time."
   ],
   [
    "Note the outlook",
    "At the end of the card we note whether the scenario can be automated. If transcripts appear in one folder after every meeting, the summary can be prepared by a script, leaving the person to check and send it. For now it’s just a note: the scenario must first work stably by hand for a couple of weeks, and only then is it worth moving into code."
   ]
  ]
 },
 "faq": [
  [
   "How many scenarios should a process have?",
   "As many as you actually use. To start, five to seven is reasonable, as we said in the lesson, but what matters isn’t the number but that each scenario runs regularly and has a check. Three working scenarios are more useful than ten written ones. If a scenario hasn’t run once in a month, remove it from the document so the process stays an honest reflection of your work."
  ],
  [
   "What if my tasks are different every week?",
   "Look not at the tasks themselves but at the types of work inside them. Even if topics differ, you most likely regularly do similar actions: making sense of a new document, preparing an email, structuring thoughts before a meeting, checking someone else’s text. Such an action can become a scenario. Then the template and verification method stay constant, and only the material changes."
  ],
  [
   "Do I need a separate tool to run the process?",
   "No — an ordinary document or note you can access quickly is enough. What matters isn’t where it’s stored but that you look at it and update it. Scenario cards can live in the same document, and the prompt library next to it. A complex tracking system for a personal process usually gets in the way more than it helps: maintaining it takes the time you wanted to save."
  ]
 ]
}, "en");
