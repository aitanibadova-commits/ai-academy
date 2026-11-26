/* English lesson continuation (+5 min): prompt-engineering-1-2 (translation of data/ext/prompt-engineering/1-2.js). */
Content.ext("prompt-engineering-1-2", {
 "s": [
  [
   "Length in convenient units",
   "Models are poor at counting words and characters exactly: text is split into pieces that don’t coincide with words. So a limit of “exactly 300 characters” is often missed by a dozen or two either way. It is more reliable to set length in units the model controls easily: sentences, bullet points, paragraphs. If a hard limit matters, for example for a CRM field or an ad headline, ask for some margin and check the length yourself or with a spreadsheet formula."
  ],
  [
   "Hard and soft requirements",
   "Not all constraints are equally important, and it helps the model to know this. Split them into two blocks: “must” and “nice to have”. The first holds what makes an answer unacceptable if broken: facts only from the source, length, no promises. The second holds wishes like “if appropriate, add an example from practice”. This split works better than highlighting important points in capital letters: the model sees an explicit status rather than volume."
  ],
  [
   "Fewer rules, but sharper",
   "When a prompt grows to twenty constraints, they start overlapping and the model loses some of them. Run a simple test: remove one constraint and see whether the answer changes. If it doesn’t, the rule isn’t working or the model follows it anyway. Keep the constraints that fix a real error you have seen. Every rule in a prompt should have a reason for being there."
  ],
  [
   "Careful with lists of prohibitions",
   "A long list of forbidden words sometimes backfires: you yourself suggest words the model might not have thought of. If you want to get rid of clichés, it is better to describe the desired style and show what to replace them with: “instead of evaluative words, name a concrete property of the product.” A short list of the three to five most frequent violations is acceptable, but always follow it with a direction, not just a stop sign."
  ],
  [
   "Separating facts from guesses",
   "Sometimes you can’t forbid assumptions entirely: you are asking for a risk assessment or a plan where assumptions are unavoidable. Then, instead of a ban, introduce a labeling rule: “start statements not found in the source materials with the word presumably.” The model reasons freely, and you immediately see which places need checking. This constraint doesn’t narrow the answer — it makes it transparent."
  ],
  [
   "Criteria from the reader’s action",
   "If quality criteria are hard to formulate, start with the question: what should the reader do after reading? Sign, reply, choose an option, pass it to a colleague. The criteria almost follow from the action. To sign, you need a clear amount and date. To choose, options must be comparable. To pass it on, the text must make sense without the backstory. Such criteria are more precise than abstract “clear” and “persuasive”."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a polite payment reminder",
  "task": "A customer is two weeks late paying an invoice. A reminder letter is needed: firm but without threats, to keep the relationship. It must contain the invoice number, the amount and a new date, and the model must not invent penalties or terms that aren’t in the contract.",
  "steps": [
   [
    "Collect the boundaries",
    "First we write down what must not be in the letter: threats, reproaches, terms not from the contract, promises of discounts. Each prohibition gets a direction straight away: “instead of reproaches, simply state the facts and offer help if there are difficulties with payment.” The model understands not only what is forbidden but what to put in its place."
   ],
   [
    "Specify the source of facts",
    "We paste the invoice details and the contract’s payment clause as a separate block and write: “take the number, amount, dates and consequences of late payment only from this block; if something isn’t there, don’t mention it.” This is the key constraint of the task: an invented penalty in a letter to a customer can damage the relationship more than the delay itself."
   ],
   [
    "Set length and tone",
    "Length is given in sentences, not words: “no more than six sentences.” Tone is described through the situation: “as written by a manager who has worked with the customer for a long time and wants to resolve the matter calmly.” We note separately that the address is polite and free of bureaucratic phrasing, because reminders often sound like an official notice."
   ],
   [
    "Write the definition of done",
    "We derive criteria from the reader’s action: the customer should pay or reply. So a good answer means: the invoice number, amount and deadline are clear within the first two sentences; there is a simple next step; there is an offer to get in touch if there are difficulties; there are no phrases that could read as a threat. These four points go at the end of the prompt."
   ],
   [
    "Check against the criteria",
    "We read the result and check it against each point rather than overall impression. If the model softened the text so much that the payment date got lost in pleasantries, we add a priority: “clarity of the deadline matters more than softness of tone.” If a sentence about consequences appeared that isn’t in the contract, we check whether the source of facts is stated explicitly enough."
   ]
  ]
 },
 "faq": [
  [
   "Why does the model still exceed the length?",
   "Most often because of conflicting requirements: you ask for five sentences while covering eight points. The model chooses completeness. Name the priority explicitly or shorten the list of essentials. The second reason is that length is given in words or characters, which the model counts imprecisely. Switch to sentences or bullet points and leave a small margin."
  ],
  [
   "Won’t answers become dry because of the ban on inventing?",
   "The ban applies to facts, not style. The model can write vividly and figuratively while staying within the data. If the text became dry, add a separate style constraint: “write vividly, use comparisons and everyday examples, but take facts about the product only from the description.” That separates freedom of form from strictness of content."
  ],
  [
   "Can I ask the model itself to suggest criteria?",
   "Yes, and it is a good start if the task is new. Describe the situation and the reader and ask: “list five signs of a good answer for this task.” Then edit the list: remove generic points, add what only you know, such as your manager’s requirements or past mistakes. Put the finished criteria into the working prompt and save them for similar tasks."
  ]
 ]
}, "en");
