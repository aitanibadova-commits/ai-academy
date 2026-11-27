/* English lesson continuation (+5 min): ai-business-3-2 (translation of data/ext/ai-business/3-2.js). */
Content.ext("ai-business-3-2", {
 "s": [
  [
   "A glossary for transcripts",
   "Speech recognition services most often get product names, surnames and industry terms wrong. Compile a short glossary: your products, names of key employees, terms that often come up in conversations. Pass it to the model along with the transcript and ask it to fix obvious recognition errors using the glossary. An important condition: the model marks every correction and leaves inaudible spots as they are, flagged. That way the summary becomes more accurate without replacing what the customer actually said."
  ],
  [
   "A brief before the next call",
   "Summaries of past conversations are useful for more than reporting. Before a follow-up meeting, pass the model the summaries of all calls on the deal and ask for a brief: what the customer has already told us, which questions are still open, what promises we made and whether we kept them, who took part and who hasn’t yet appeared in the conversations. In a couple of minutes the manager recalls the context and doesn’t ask the customer questions they’ve already answered. This is especially valuable when a deal is handed to another manager."
  ],
  [
   "Deal risk signals",
   "From a transcript you can flag signs the head of sales should pay attention to. No agreement on a next step with a date. The decision-maker has never taken part in the conversations. The customer mentioned considering other options. The budget discussion was postponed. Ask the model to check for such signs and give a quote for each. This isn’t a forecast of the deal’s outcome but a list of facts that helps the head of sales decide where to step in."
  ],
  [
   "Feedback for the manager",
   "A checklist assessment is useful only if it turns into clear advice. Ask the model to prepare feedback based on the assessment: one moment that went well, with a quote, and one or two places where it could have been done differently, with a quote and an alternative phrasing. For example: when the customer mentioned the timeline, you could have asked what would happen if they missed it. Short, specific feedback on one call works better than a long review of every shortcoming."
  ],
  [
   "Store extractions, not just conclusions",
   "For team-wide analysis, store in a table the extraction results from each call: objections, themes, agreements, item scores, with a link to the call. The grouping by theme and the conclusions can be rebuilt at any time. If you change the list of themes or want to look only at large customers, you won’t have to rerun all the transcripts. And when in doubt about a conclusion, you can always open specific calls and check what was said."
  ],
  [
   "Assessment for growth, not punishment",
   "If managers learn that the model grades them and the head of sales uses the grades for penalties, they’ll start talking to a script to tick checklist boxes. Explain to the team why the review exists: to find gaps and learn. Give each manager access to the assessments of their own calls and the ability to dispute an item if the model got it wrong. Remember that the model may misread irony, interruptions or a speaker-label error, so draw important conclusions about a person only after listening to the recording."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a checklist for new managers’ calls",
  "task": "Three new managers have joined the sales team. The head of sales doesn’t have time to listen to their calls and wants to see which stages of the conversation they skip. Call recordings and transcripts exist. You need to set up a review that helps training and takes no more than an hour a week of the head of sales’ time.",
  "steps": [
   [
    "Formulating checklist items",
    "The head of sales describes what should happen in a first conversation with a customer: find out the task and how it’s currently solved, learn who else is involved in the decision, discuss the timeline, agree on a next step with a date. We phrase each item as a verifiable action by the manager rather than a quality like “was persuasive,” which the model would rate arbitrarily."
   ],
   [
    "Testing on labeled calls",
    "The head of sales personally rates several calls from experienced and new managers against the checklist. We run the same calls through the model and compare. The item about decision participants diverges: the model counts the question “will you be making the decision?”, while the head of sales counts only a question about who else is involved. We refine the item’s wording and rerun."
   ],
   [
    "Adding feedback",
    "To the assessment we add a request to prepare a short review for the manager: one good moment with a quote and one place for improvement with a quote and an alternative phrase. We set a friendly, specific tone. We check on several calls that the advice refers to real fragments of the conversation, not general sales rules."
   ],
   [
    "Assembling the weekly picture",
    "After each newcomer’s call, an n8n workflow writes the item scores to a table and sends the manager their review. Once a week the head of sales sees which item each newcomer skips most often. The spreadsheet does the counting, not the model. The head of sales comes to one-on-ones with one or two specific calls to listen to together."
   ],
   [
    "Agreeing on the rules",
    "We explain to the newcomers that the review is for training and doesn’t affect bonuses. We let them mark an assessment as wrong, and the head of sales checks such cases against the recording. After a month we look at which items have become consistent and decide whether to keep reviewing every call or switch to sampling."
   ]
  ]
 },
 "faq": [
  [
   "Can you predict from a call whether a deal will close?",
   "It’s not worth relying on a model’s forecast from a single conversation: a deal’s outcome depends on many factors outside the call, and the model tends to give confident judgments without grounds. It’s more useful to extract verifiable signs: is there a next step with a date, did the decision-maker take part, were there unaddressed objections. Over time you can look at how these signs relate to deal outcomes in your own data rather than taking it on faith."
  ],
  [
   "What if calls are full of jargon and mixed languages?",
   "Start with transcript quality: check how the chosen service handles your conversations, and add a glossary of terms. In the prompt, explain to the model that the conversation may contain professional jargon and words in another language, and ask it not to translate or normalize terms in quotes. Run a few of the hardest calls by hand and compare the summary with the recording before launching the review on the whole flow."
  ],
  [
   "How many calls do you need to draw team-wide conclusions?",
   "There’s no strict threshold, but conclusions from a few conversations are easy to mistake for a pattern. Accumulate extractions first, and run the theme grouping when there are enough calls for the same theme to appear across different managers and customers. Look not only at frequency but at examples too: if a theme rests on two similar conversations with one customer, it’s a special case, not a team problem."
  ]
 ]
}, "en");
