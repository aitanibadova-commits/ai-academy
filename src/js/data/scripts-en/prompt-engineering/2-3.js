/* English lesson script and theory: prompt-engineering-2-3 (translation of data/scripts/prompt-engineering/2-3.js; q — check questions). */
Content.script("prompt-engineering-2-3", {
 "lead": "Some things are easier to show than to explain: a brand tone, a labeling principle, a degree of brevity. Few-shot is the technique of giving the model several “input — correct output” examples so it carries the pattern over to new data. It is one of the most powerful prompting techniques, but it has its own traps.",
 "hook": "You are rewriting the instruction for the third time on how to reply to reviews in your company’s style: “friendly but not overfamiliar, short but not dry”. The model still writes either too formally or too breezily. Yet two or three real replies you are happy with would explain this style in a second.",
 "learn": [
  "Understand when examples give more than instructions and when a description is enough",
  "Choose a set of examples that is varied, consistent in format and honest",
  "Format examples so the model doesn’t confuse them with the task or copy them verbatim"
 ],
 "s": [
  [
   "Zero-shot and few-shot",
   "A request without examples is called zero-shot: the model relies only on the instruction. Few-shot means adding several sample solutions to the prompt. For simple tasks like “translate” or “shorten”, examples usually aren’t needed. They pay off where non-obvious rules matter: style, fine-grained classification, a special structure that is hard to describe in words."
  ],
  [
   "An example beats a description",
   "Models learn from examples very eagerly and copy everything from them: length, intonation, order of parts, even typical words. That is both the strength and the risk. If the instruction says “up to 50 words” but every example is 100, the model will more likely follow the examples. So examples must fully match your own requirements — otherwise you contradict yourself."
  ],
  [
   "Variety of examples",
   "If all three examples are reviews about delivery, the model will decide it is always about delivery and start mentioning it where it doesn’t belong. Choose examples that cover different cases: a positive and a negative review, a short one and a long one, a simple one and a borderline one. The only thing the examples should share is what you want to reinforce — the style and approach."
  ],
  [
   "How many examples you need",
   "Two to five good examples are usually enough. One example is dangerous: the model treats it as a template and copies it too closely. Dozens of examples bloat the prompt and rarely give a proportional gain. Start with three, test the result on new inputs and add an example only where the model goes wrong."
  ],
  [
   "One format for every pair",
   "Format every example the same way: “Review: …” and “Reply: …”, with the same labels the real task will have. Then the model sees a repeating pattern and knows exactly where the input ends and the output begins. At the end of the prompt, put the new input in the same frame and leave space for the reply — the model will continue the pattern."
  ],
  [
   "Separate examples from the task",
   "The model must understand that examples are illustrations, not material to process. Mark them clearly: with an “Examples” heading or with tags from the first lesson of this module. And add a sentence: “these are samples of style; don’t repeat their wording verbatim.” This reduces the risk of the same good phrase from an example turning up in every new answer."
  ],
  [
   "Borderline cases",
   "The most valuable examples aren’t typical but difficult. If the model confuses a “complaint” with an “improvement suggestion”, show exactly such a disputed review with the correct label. The model handles typical cases correctly anyway, while a borderline example immediately draws the line between categories that is hard to describe in words."
  ],
  [
   "Where to get examples",
   "The best examples are real successful results: replies you approved, emails labeled by hand, texts that passed editing. Remove personal data and unnecessary details from them. If there are no real examples, write them yourself or ask the model to generate options, then pick and edit the best — without your review, such an example can reinforce a mistake."
  ]
 ],
 "sx": [
  [
   "Examples with an explanation",
   "In complex tasks it helps to show not just the answer but a short justification: “Label: complaint. Why: the customer demands a solution rather than suggesting an idea.” The model then learns the principle, not just the outer shape of the answer. This bridges to the next lesson, on step-by-step reasoning, where the justification becomes part of the answer itself."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "The skeleton of a few-shot prompt",
   "text": "Reply to customer reviews in our style: warm, casual, up to 40 words.\nBelow are samples of style — don’t repeat their wording verbatim.\n\nExamples:\nReview: The courier was two hours late.\nReply: That’s annoying, sorry! We’ve taken it up with the courier service. ...\n\nReview: Loved everything, will order again.\nReply: Yay, thank you! See you next time. ...\n\nTask:\nReview: {new review}\nReply:"
  },
  {
   "kind": "table",
   "title": "Checklist for a set of examples",
   "head": [
    "Check",
    "Why"
   ],
   "rows": [
    [
     "Match the prompt’s requirements",
     "The model follows examples more than words"
    ],
    [
     "Cover different cases",
     "So no incidental shared trait is reinforced"
    ],
    [
     "Include a borderline case",
     "Draws a line that is hard to describe"
    ],
    [
     "Same labels and format",
     "Shows where input ends and output begins"
    ],
    [
     "At least two",
     "The model copies a single example as a template"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "Uniform examples vs. a well-designed set",
   "bad": "Three sample replies — all to delivery complaints, all 80 words long, while the requirement says “up to 40 words”.",
   "good": "Three examples: a delivery complaint, a thank-you, a disputed review with a suggestion.\nAll under 40 words, one style, the same Review and Reply labels.",
   "note": "A set of examples teaches whatever it has in common. Only the right things should be common."
  }
 ],
 "cs": {
  "title": "Example: classifying support requests",
  "before": "With only an instruction describing five categories, the model often confused “payment question” with “complaint about a charge”, and filed improvement suggestions as complaints.",
  "after": "Five examples were added in a single “Request — Category — Why” format, including two disputed cases on the boundary between categories, and labeled as samples.",
  "result": "Disputed requests began to be assigned on the same principle as in the examples. Remaining errors were analyzed and added as new borderline examples."
 },
 "err": [
  "Examples contradict the instruction on length or tone — the model obeys the examples",
  "All examples are about the same thing — the model carries over an incidental detail",
  "A single example — the model copies it almost word for word",
  "Examples aren’t separated from the task — the model confuses samples with data to process"
 ],
 "why": "A language model is excellent at continuing patterns. Several “input — output” pairs in the same frame set such a pattern more clearly than any description: the model sees what changes from example to example and what stays constant, and reproduces the constant part on the new input.",
 "q": [
  [
   "The instruction says “up to 50 words”, but all examples are about 100 words. What will the model most likely do?",
   [
    "Strictly follow the 50-word limit",
    "Follow the examples and write longer",
    "Write 50 words, but in the examples’ style",
    "Write exactly 75 words, averaging the two"
   ],
   1,
   "Models follow examples more strongly than words, so examples must match your requirements."
  ],
  [
   "Why is a single example risky?",
   [
    "Models ignore single examples and look only at the instruction",
    "It takes too many tokens and pushes the instruction out of the model’s context during generation",
    "The model treats it as a template and copies it too closely",
    "It takes up space where the instruction could be"
   ],
   2,
   "Two to five varied examples convey the pattern without inviting copying."
  ],
  [
   "Which example adds the most value to a classification prompt?",
   [
    "Another typical case the model already handles",
    "The longest, most detailed example in the set",
    "An example from a similar task, for variety",
    "A borderline case with the correct label"
   ],
   3,
   "A borderline example draws the line between categories that is hard to put into words."
  ],
  [
   "How can you stop the model from repeating a good phrase from the examples in every answer?",
   [
    "Mark them as samples of style and ask not to repeat their wording",
    "Remove all examples and describe the style in words",
    "Put the examples after the task, at the very end, so they influence the start of the answer less",
    "Use only one example so there’s less for the model to repeat across samples"
   ],
   0,
   "Clear labeling plus an explicit request reduces verbatim copying."
  ]
 ]
}, "en");
