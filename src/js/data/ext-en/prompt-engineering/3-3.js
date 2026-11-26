/* English lesson continuation (+5 min): prompt-engineering-3-3 (translation of data/ext/prompt-engineering/3-3.js). */
Content.ext("prompt-engineering-3-3", {
 "s": [
  [
   "A simple version first",
   "Don’t write a complex prompt all at once. Start with a short version of role, task and format and run it on a few inputs. The errors will show which blocks are really needed. Perhaps the model already holds the tone and the style section will be unnecessary, while the catalog rules are needed right away. That way the prompt grows from real problems rather than guesses about what might go wrong."
  ],
  [
   "Contradictions between blocks",
   "In a big prompt it is easy to write a rule that conflicts with another or with an example. “Be brief” in the tone section and “explain every choice in detail” in the format. In such cases the model chooses unpredictably. Reread the whole prompt and find pairs that may collide. Either remove one requirement or explain the priority: “In the email to the client — brief; in the analysis for the manager — detailed.”"
  ],
  [
   "Explain the reasons for rules",
   "A rule with a reason works better than a bare prohibition. “Don’t quote prices” may be broken if the price is in the request. “Don’t quote prices: they depend on the number of participants and are agreed by the manager” is clearer, and the model will apply the rule better to cases you didn’t foresee. A reason helps the model generalize rather than just follow the letter."
  ],
  [
   "Length isn’t the enemy",
   "Don’t worry if the prompt runs to a page or two. For complex tasks that is normal, and modern models handle long instructions well. The problem isn’t length but muddle: repetition, contradictions, rules scattered through the text. If a prompt is long, keep it structured, with headings or tags for blocks, so both the model and a colleague can easily find what they need."
  ],
  [
   "Keep the variable parts separate",
   "A complex prompt has a fixed part — role, rules, examples — and a variable part: the data of the specific request. Keep them separate and insert the data into the template with code or an automation tool. You won’t break the rules when changing the request, and the fixed part can be cached when working through the API, which speeds up answers and lowers cost."
  ],
  [
   "Document versions",
   "Once a prompt stabilizes, save it together with a set of test inputs and a short description: what task it solves, which blocks it has and why, and its known weak spots. At the next edit you will compare against this version. Without such a record, a month later nobody will remember why a strange rule is in the prompt, and it will be removed, bringing back the old error."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a prompt for analyzing product reviews",
  "task": "A product team receives hundreds of reviews a week and wants the model to determine, for each review, its topic, sentiment, the user’s concrete suggestion and urgency. The result must fit into a spreadsheet. We build the prompt from scratch and debug it.",
  "steps": [
   [
    "A minimal version",
    "We write the role, task and format: “You help a product team analyze reviews. For the review in the review tag, determine the topic, sentiment, the user’s suggestion and urgency. The answer is a JSON line with fields…” We run it on twenty reviews and look at the errors. Topics are named differently every time, and almost everything is marked urgent."
   ],
   [
    "Rules and a reference list",
    "We add a rules block: topics only from the list — payment, delivery, interface, speed, other; sentiment — three values; urgency is high only when money, data or access is lost. The reason sits next to each rule. A second run shows topics have become consistent, and urgency is assigned less often and more accurately."
   ],
   [
    "Examples of hard cases",
    "Errors remain on mixed reviews, where the user praises one thing and criticizes another, and on sarcasm. We add three examples of exactly such reviews with the correct analysis, each in an example tag. We check that the examples follow all rules and the format. After that, mixed reviews are handled noticeably better, and sarcasm stops reading as praise."
   ],
   [
    "A short reasoning field",
    "On ambiguous reviews the model sometimes rushes the topic. We add a short reasoning field before the JSON: one or two sentences about what matters most in the review. The code that parses the answer ignores this field or stores it for checking. Topic errors decrease, and when debugging you can see why the model chose a topic."
   ],
   [
    "The set and a fixed version",
    "From the runs we assemble a test set of fifty reviews with correct answers, including all the hard cases. We save the prompt as a version with a description of its blocks and its score on the set. From then on, every change is first checked on this set: if an improvement in one place breaks another, we see it before the prompt goes into production."
   ]
  ]
 },
 "faq": [
  [
   "Isn’t it too expensive to send a long prompt with every request?",
   "A long prompt does increase the number of input tokens. But the fixed part can be cached when working through the API, and then resending it is noticeably cheaper and faster. Besides, errors caused by a short prompt often cost more: they have to be fixed by hand. Start with quality, then optimize length by removing blocks that don’t affect the result."
  ],
  [
   "How do I know a block is unnecessary?",
   "Remove it and run the test set. If quality doesn’t change, the block can be deleted or shortened. That is the main advantage of debugging against a set: you don’t guess whether a sentence is needed — you check. It often turns out that half the rules duplicate what the model does anyway, while one short rule holds the whole result together."
  ],
  [
   "Can I ask the model to write a complex prompt itself?",
   "Yes, and it is a good way to get a first draft: describe the task, attach sample inputs and ask for a prompt built in blocks. But the draft still needs testing on a set of inputs and polishing. The model doesn’t know your special cases and the rules that are obvious to you, so its prompt is a starting point, not a finished solution."
  ],
  [
   "Where should complex prompts be stored?",
   "Where the team can see them and there is a change history: a prompt library, a repository alongside the code or a shared versioned document. The key is storing the prompt together with its test set and description. A prompt without a set can’t be changed safely, and a prompt without a description becomes a mystery even to its author within a month."
  ]
 ]
}, "en");
