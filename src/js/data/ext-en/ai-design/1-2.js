/* English lesson continuation (+5 min): ai-design-1-2 (translation of data/ext/ai-design/1-2.js). */
Content.ext("ai-design-1-2", {
 "s": [
  [
   "The research question and the interview question",
   "These are different things, and they’re often confused. The research question is what the team wants to know: “why users abandon setup at step two.” Asking it of a respondent directly is pointless: they don’t know the answer and will invent a plausible reason. Interview questions are what you ask a person about their experience. Ask the model to first formulate two or three research questions, then for each suggest questions about past behavior that will help answer it."
  ],
  [
   "A screener for recruiting respondents",
   "A screener is a short questionnaire used to select people for interviews. The model will help draft it, but check the main thing: questions shouldn’t reveal whom you’re looking for. If you ask “Do you often order groceries online?”, many will say “yes” to get into the study. It’s better to ask “How did you buy groceries in the past month?” and offer options. Ask the model to find questions in the screener that are easy to answer the desired way."
  ],
  [
   "A pilot interview",
   "Before going to respondents, run a trial interview with a colleague who resembles your audience. Give the transcript to the model and ask it to find where answers came out short and empty, which questions duplicate each other and where you unintentionally suggested an answer. It takes an hour and saves several spoiled interviews. Run the updated guide through the leading-question check again."
  ],
  [
   "Words, behavior and predictions",
   "A transcript mixes three kinds of statements. Accounts of what a person actually did are the most reliable data. Opinions and assessments are useful but subjective. Predictions about the future like “I’d definitely use it” are the least reliable: people are poor at predicting their own behavior. Ask the model to mark the type of each statement when labeling. Then the conclusions immediately show what’s backed by real experience and what’s merely a wish."
  ],
  [
   "Look for disagreement, not just the majority",
   "The model tends to smooth things over and produce a common denominator. But sometimes the most important person is the one who stands out from the overall picture: a respondent with an unusual workaround or an opposite opinion. Ask the model to list separately the contradictions between respondents and statements that didn’t fit any group. That’s often where a new user segment or an error in your initial assumptions is hiding."
  ],
  [
   "Open survey answers",
   "When there are hundreds of open survey answers, it’s convenient to analyze them with the model, but not the same way as interviews. First read some answers yourself and sketch a codebook — a list of categories with definitions and examples. Then ask the model to assign each answer to categories strictly from this list, with an “other” category for anything unclear. Without a predefined codebook, the model will invent categories itself, and they’ll differ across parts of the survey."
  ]
 ],
 "walk": {
  "title": "Walkthrough: why users cancel a subscription",
  "task": "A meal-kit recipe service has a short cancellation survey with the open question “Why did you decide to cancel?” Over a quarter, several hundred answers have accumulated. The team wants to understand the main reasons and decide what to explore next in interviews.",
  "steps": [
   [
    "Reading a sample ourselves",
    "First we anonymize the answers and randomly select a few dozen. We read them without the model and write down the reasons that appear: too expensive, no time to cook, repetitive recipes, delivery problems, moving. This is a draft codebook. Reading by hand is needed to understand users’ language and later notice if the model starts classifying oddly."
   ],
   [
    "Refining the codebook with the model",
    "We give the model the draft list and the same sample. We ask it to refine each category’s definition, give two sample answers for each and point out ambiguous cases where an answer fits two categories. We agree on rules: one answer can have up to two reasons, and anything unclear goes into “other.” We fix the final codebook and don’t change it during labeling."
   ],
   [
    "Labeling in batches",
    "We give the answers in small batches along with the codebook. For each answer the model returns categories and a short verbatim quote on which the choice is based. We ask it not to generalize or draw conclusions. Batches keep the model from losing focus on a long list and make errors easy to find and redo in one chunk rather than across the whole set."
   ],
   [
    "Checking by hand",
    "We randomly take some labeled answers and check the classification ourselves. Separately we read everything that landed in “other”: if there are many similar answers there, the codebook is missing a category. We check for systematic errors, for example the model assigning complaints about couriers to price. If an error is found, we refine the definition and relabel the affected batches."
   ],
   [
    "Packaging with caveats",
    "We count how many answers fall into each category and show the team together with quotes. We honestly state the limitations: only those who wanted to filled in the survey, and a one-line answer doesn’t explain the underlying reason. So the most frequent and most unexpected categories become not conclusions but topics for the next wave of interviews with former subscribers."
   ]
  ]
 },
 "faq": [
  [
   "Can AI be trusted to conduct interviews?",
   "Transcribing the recording and initial labeling — yes, with the respondent’s consent and in a company-approved service. But the conversation itself is better led by a person. A live interviewer notices pauses, slips and unexpected topics and asks a follow-up at the right moment. Automated questionnaires with follow-ups can be useful for broad surveys, but they don’t replace the depth of a real interview."
  ],
  [
   "How many interviews are enough?",
   "There’s no universal number. A practical guideline is saturation: when new interviews stop bringing new themes and only repeat what you’ve already heard, you can stop. If there are several segments, saturation is needed for each. The model helps track this: after each new interview, ask it to mark which findings are new and which have already appeared."
  ],
  [
   "How do I avoid fitting conclusions to my hypothesis?",
   "Write down the hypothesis before analysis starts so you can see it explicitly. Then in a separate request ask the model to find everything in the labeled data that contradicts or doesn’t support it, with quotes. The model readily agrees with however you phrase the question, so don’t ask “is the hypothesis confirmed”; ask for arguments for and against separately."
  ]
 ]
}, "en");
