/* English lesson continuation (+5 min): ai-foundations-4-1 (translation of data/ext/ai-foundations/4-1.js). */
Content.ext("ai-foundations-4-1", {
 "s": [
  [
   "Hard requirements before the benchmark",
   "Before comparing quality, filter out options that don’t fit in principle. Where data is processed and whether it is used for training. Whether there is a contract with the company and whether security accepts it. Whether the service is available in your country and through the channels you need. Whether there is integration with systems the work can’t do without. These requirements aren’t a matter of “slightly better or worse”: a model either passes them or doesn’t. Run a benchmark only among those that passed the filter, or you will spend time comparing the unavailable."
  ],
  [
   "Test on your formats",
   "Models differ noticeably not only in reasoning but in handling specific kinds of input. One confidently reads scans and tables inside PDFs, another loses columns. One holds a long contract whole, another starts skipping details from the middle. One writes your language naturally, another with calques from English. So include not only tasks but formats in the benchmark: real scans, long documents, spreadsheets, emails with attachments. The model that is best on tidy text may lose on a real folder of files."
  ],
  [
   "The model’s default character",
   "Every model has a manner that shows without special instructions. One is wordy and loves caveats, another answers dryly. One readily asks clarifying questions, another acts immediately. One sometimes refuses harmless tasks, treating them as risky. This is also a selection criterion, because your prompt will either fight this manner or build on it. In the benchmark, note not only correctness but how many edits it took to make the answer usable and whether there were unnecessary refusals."
  ],
  [
   "A personal model map",
   "Even without sophisticated routing, it helps to keep a simple map for yourself: which model or mode for which type of task. Fast mode for correspondence, quick edits and translation. A strong model with reasoning for contract analysis, complex calculations, project plans. An assistant with web search for recent facts, but with link checking. The map frees you from the habit of doing everything in one window and from the opposite extreme of choosing anew every time. Revisit it when your work changes or notably new models come out."
  ],
  [
   "Silent updates and retirement",
   "Providers regularly update models and eventually stop supporting old ones. In a chat service this can happen unnoticed: the name is similar, but the answers are a little different. For API-based workflows, specify a concrete model version where possible rather than a general alias that switches to the new one automatically. Watch for deprecation announcements and keep the benchmark ready to rerun. Then moving to a new model is a planned one-day check rather than an urgent fix after complaints."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a model for meeting minutes",
  "task": "The head of a project office wants minutes to be prepared automatically from each meeting’s transcript: decisions made, owners, deadlines, open questions. The transcripts are long, with interruptions and noise. A model must be chosen from two or three available in the company.",
  "steps": [
   [
    "Filter by requirements",
    "Meetings contain internal information, so first we check with security which services may be used for such data. Separately we check whether the service accepts long transcripts whole. In our example two models remain, and only between them does a comparison make sense."
   ],
   [
    "Build the set and criteria",
    "We take twelve transcripts of real meetings of different types: a short stand-up, a long discussion with a conflict, a meeting with no decisions. For each, a participant writes a benchmark: which decisions were made, who owns what, which deadlines were named. Criteria are checkable: decision found or not, owner correct or not, no invented deadlines."
   ],
   [
    "Prepare a fair prompt",
    "We write one prompt describing the minutes format, with a rule: if a deadline or owner wasn’t mentioned, write “not assigned” rather than inventing one. We try it on both models with two transcripts outside the set and adjust slightly for each if needed. The comparison should be between the best “model plus prompt” pairings, not a prompt that happens to suit one of them."
   ],
   [
    "Evaluate blind",
    "Minutes from both models are shuffled and the names removed. A meeting participant checks each against the criteria and separately notes how long it took to edit into usable shape. An invented deadline or wrong owner counts as a critical error: such minutes are worse than none, because people will trust them."
   ],
   [
    "Decide with conditions",
    "We choose the model with fewer critical errors, even if its minutes are slightly less polished. We record what the decision is based on and the conditions for revisiting it: the provider changing the model, new meeting types, rising complaints. The set of twelve transcripts with benchmarks is kept: it becomes the basis for checking at every update."
   ]
  ]
 },
 "faq": [
  [
   "Can I just ask a model which model is best for my task?",
   "As a source of ideas, yes; as grounds for a decision, no. A model knows about other models only what was in its training data, which ends on a certain date, so its information about new versions is almost always out of date. Besides, it hasn’t seen your tasks. Use it to draw up criteria and a test set, and do the comparison yourself on real examples."
  ],
  [
   "A colleague likes a model and I don’t. Who is right?",
   "Possibly both. You solve different tasks, write different prompts and judge results differently. To make the debate concrete, take three or four tasks you share, identical inputs and identical prompts, run them on both models and compare blind against criteria agreed in advance. It often turns out each is right in their own area, which argues for a model map rather than a single shared model."
  ],
  [
   "How do I know it’s time to switch models?",
   "There are several signals. The share of answers that need rewriting is growing. New types of tasks have appeared on which the current model systematically fails. The provider has announced the end of support for the version. A new model has come out that is clearly better on your benchmark in terms of critical errors. If there is a signal, run the set on the candidates, and switch the team only after checking, not on announcement day."
  ]
 ]
}, "en");
