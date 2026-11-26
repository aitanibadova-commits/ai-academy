/* English lesson continuation (+5 min): ai-foundations-2-2 (translation of data/ext/ai-foundations/2-2.js). */
Content.ext("ai-foundations-2-2", {
 "s": [
  [
   "An example with an explanation",
   "A bare example shows what came out but doesn’t say what exactly makes it good. The model may pick up random features and miss the main thing. Add a short note to each benchmark: “Good because the first sentence answers the customer’s question immediately and the next step is named concretely, with a date.” The note turns the example into a rule the model carries over to new cases rather than a sample to copy. Keep the note separate from the example itself so it doesn’t start appearing in answers."
  ],
  [
   "Before-and-after pairs for editing",
   "When the task isn’t writing from scratch but transforming text, the best example is a pair: the original and the corrected version. That way the model sees the transformation itself: what was removed, what was rearranged, how the tone changed. For editing emails, simplifying instructions or turning bureaucratese into plain language, two or three such pairs work better than a long description of rules. Pick pairs with different types of problems: padding in one, an unclear next step in another, an inappropriate tone in the third."
  ],
  [
   "Reasoning inside the example",
   "In classification and evaluation tasks, models err on borderline cases: an email that is both a complaint and a question, a review with a mixed rating. Here it helps to show in the example not only the answer but a short justification before it: “The customer describes a problem and demands compensation, so it is a complaint, not a question.” The model learns the way to distinguish, not just the label. Put the justification before the label, so the answer rests on reasoning rather than the reasoning being fitted to a label already chosen."
  ],
  [
   "A single example is the riskiest",
   "If there is only one benchmark, the model will almost inevitably copy it too closely: the same length, structure and phrasing. When there is no second example, compensate with words: “Take the structure and level of detail from the example, but not the wording; the length depends on how complex the question is.” Name explicitly what in the example is essential and what is incidental. And test on several dissimilar inputs: if all answers look like copies of the benchmark, you need a second, noticeably different example."
  ],
  [
   "When there are no examples at all",
   "If your history has no good samples, you can create them with the model, on one condition: a person must edit them. Ask the model to sketch three versions for different situations, then bring them up to the level you yourself consider a benchmark: fix the tone, cut the excess, add details from your practice. Without such editing you will just reinforce the model’s own averaged style, and the examples will add nothing. Edited benchmarks are your quality standard, not the model’s."
  ],
  [
   "Anti-examples: showing how not to do it",
   "An example of a bad answer can be useful when it shows a typical mistake that is hard to describe in words. But it is risky: everything in context influences the answer. So always place an anti-example after the good ones, label it clearly with a tag like <bad_example>, explain what exactly is bad about it and show the corrected version next to it. Use no more than one anti-example. If phrases from the bad version start appearing in answers after you add it, remove it and describe the mistake in words."
  ]
 ],
 "walk": {
  "title": "Walkthrough: benchmarks for meeting minutes",
  "task": "A team wants the model to turn meeting transcripts into minutes of a single format: decisions, tasks with owners and deadlines, open questions. Format instructions already exist, but the minutes come out either too detailed or without deadlines. Benchmarks need to be chosen and prepared.",
  "steps": [
   [
    "Pick different meetings",
    "We take three sets of minutes the team considers good and make sure they are dissimilar: a short stand-up, a long project discussion with disagreements, a client meeting. Different meeting types teach the model that volume depends on content while the structure stays constant. Three stand-up minutes would only teach it to copy a stand-up."
   ],
   [
    "Anonymize the details",
    "We replace names, project names, amounts and dates with obviously placeholder ones: John, Project Alpha, placeholder dates. This protects against the detail leakage discussed in the lesson: otherwise real surnames and projects from the benchmarks start showing up in other minutes. We check that the examples remain plausible and clear after the replacement."
   ],
   [
    "Add notes",
    "For each benchmark we write a line or two on what makes it good: “Each task is written as an action with a verb, and every task has an owner and a deadline; if no deadline was named in the meeting, it is marked deadline not agreed.” Separately we note how to handle disagreements: only the final decision goes into the minutes, not the course of the discussion."
   ],
   [
    "Mark up and set the task",
    "Each benchmark goes in tags: <example> with nested <transcript> and <minutes>, and the note goes into <why_good>. Transcripts in the examples are cut to key fragments to save context. The real transcript goes after the examples in its own tag, and the instruction and a format reminder go at the very end."
   ],
   [
    "Test on new meetings",
    "We run five fresh transcripts of different types. We look at three things: is the structure followed, does every task have an owner and deadline or a note that they are missing, did names and projects from the examples appear in the minutes. Then we remove benchmarks one at a time and check whether results get worse: an unnecessary example is dropped to save tokens."
   ]
  ]
 },
 "faq": [
  [
   "How many examples do I need to start?",
   "Start with two or three different examples and test the result on real inputs. Add a new example only when you see a recurring error it would fix, for instance the model confusing two similar types of requests. If an example doesn’t change the result on your test set, it is superfluous. More examples mean more tokens and a higher risk that the model starts copying surface features."
  ],
  [
   "Can I give examples in another language than the answer?",
   "You can — the model will carry over the structure and approach. But along with them it often carries over calques, foreign turns of phrase and other business norms: forms of address, order of arguments, degree of formality. If the answer is needed in a specific language and tone matters, give benchmarks in that language. Examples in another language are fine for tasks where the data format matters rather than the language: classification, field extraction."
  ],
  [
   "What if the model copies the example word for word?",
   "That is a sign the examples are too similar to each other or there is only one. Add a noticeably different example, vary the length of the examples and state directly: “Use the examples as a model of structure and level, not as text to repeat.” Check the markup too: if an example isn’t separated from the task by tags, the model may take it as part of the data and paste it into the answer."
  ]
 ]
}, "en");
