/* English lesson continuation (+5 min): prompt-engineering-3-2 (translation of data/ext/prompt-engineering/3-2.js). */
Content.ext("prompt-engineering-3-2", {
 "s": [
  [
   "Inventions in paraphrase",
   "A model can distort facts even with the document in front of it: merge two terms into one, confuse whom a deadline applies to, strengthen a wording. “May” becomes “must”, “up to ten days” becomes “ten days”. To catch such distortions, ask for key wording to be kept verbatim, especially modal words and numbers. And when checking, compare not only whether the fact is present but its exact meaning."
  ],
  [
   "Precise numbers aren’t the model’s job",
   "If the answer requires a calculation — sums, shares, differences between dates — don’t leave it to the model’s mental arithmetic. Even with correct source data it can slip and confidently write a wrong total. Ask it to list the source numbers with their source, and do the calculation with a spreadsheet formula or code. Models that can run code are best asked to calculate in code and show it."
  ],
  [
   "A list of allowed values",
   "When the answer must contain names from a limited set — the company’s products, departments, request statuses — give this list right in the prompt and require choosing only from it. Otherwise the model may invent a similar product or a non-existent department. Add an “other” or “undetermined” option for cases where no value fits, so the model doesn’t force the nearest one."
  ],
  [
   "Temperature and inventions",
   "The temperature parameter available in the API controls the diversity of answers. Low temperature makes answers more predictable, and for accuracy tasks it is usually set low. But it isn’t a cure for hallucinations: the model can consistently repeat the same invention. Temperature helps with consistent wording; protection against invention comes from data, quotes and checking."
  ],
  [
   "Signs that an answer is invented",
   "Some features deserve a closer look. Very specific details you didn’t provide: exact dates, names, numbers. References to documents or studies you have never heard of. A perfectly smooth answer to a question where the data clearly has a gap. An answer that matches suspiciously well what you wanted to hear. Check such places first."
  ],
  [
   "Talking to the model about uncertainty",
   "You can ask the model to label its level of confidence: “confirmed by a quote”, “inferred from several places”, “assumption”. This isn’t an exact probability but useful markup: assumptions are visible at once and can be checked or removed. It works especially well in analytical briefs, where the reader needs to tell facts from the document apart from interpretation."
  ]
 ],
 "walk": {
  "title": "Walkthrough: answers from a knowledge base without inventions",
  "task": "A support team wants a model to answer employees’ questions about internal rules: holidays, business travel, expenses. A trial run showed that the model sometimes answers confidently but according to rules the company doesn’t have. The prompt and checks need setting up.",
  "steps": [
   [
    "Restrict the source",
    "First, we add the retrieved knowledge-base articles to every request with a direct instruction: answer only from these articles; don’t use general knowledge about employment rules. Without this, the model readily fills out answers with what happens at other companies. Articles are marked with tags carrying their title and date so the model can cite them."
   ],
   [
    "Allow an honest refusal",
    "We add a rule: if the articles don’t contain the answer, say the knowledge base doesn’t cover it and suggest contacting HR. This matters not only for honesty: such answers show which articles the base is missing. We pass the list of unanswered questions to the base owners, and the base becomes more complete."
   ],
   [
    "Require a quote",
    "Every answer must contain a short verbatim quote from the article and its title. The employee sees what the answer is based on and can open the article if in doubt. And when checking, we can automatically confirm the quote really is in the article text. An answer whose quote can’t be found is flagged for human review."
   ],
   [
    "Build a set of hard questions",
    "We prepare a couple of dozen questions where invention is most likely: ones the base doesn’t answer, ones involving similar but different rules, ones with numbers and deadlines. We run them after every prompt change and see how many answers rely on non-existent rules. This set becomes the main tool for maintaining quality."
   ],
   [
    "Set up feedback",
    "We add a “wrong answer” button to the answer interface. Every such report is analyzed: is the error in the prompt, the article search or the knowledge base itself? Most often it turns out the model received the wrong article or the article was outdated. So checking for inventions isn’t only prompt work — it is also data upkeep."
   ]
  ]
 },
 "faq": [
  [
   "Can I just write “don’t make things up”?",
   "That sentence helps a little, but weakly: the model doesn’t always realize it is inventing, since to it a plausible answer simply is the answer. Concrete mechanisms work: data in the prompt, permission to say “no”, quotes and checks. You can keep “don’t make things up”, but rely on the mechanics, not the request."
  ],
  [
   "If the model is connected to web search, will there be no inventions?",
   "Search lowers the risk because the model gets fresh sources, but it doesn’t eliminate it. The model may misstate a page it found, rely on an unreliable site or combine facts from different sources. So the same rule applies to links from search: open the source and check important statements."
  ],
  [
   "Why does the model sometimes say “I don’t know” when the answer is in the document?",
   "This happens if you forbade inference very strictly and the answer in the document is phrased indirectly or spread across several places. Refine the instruction: allow conclusions drawn from several places in the document, but require them to be labeled as inferences with all the quotes given. That keeps honesty without losing useful answers."
  ],
  [
   "Does asking it to think step by step help?",
   "Step-by-step reasoning improves logical tasks, but it can also add inventions if the model starts reasoning about facts that aren’t in the data. Combine it with grounding in the text: quotes first, then reasoning based only on them. Then the reasoning steps can be checked too, and you will see where the model departed from the source."
  ]
 ]
}, "en");
