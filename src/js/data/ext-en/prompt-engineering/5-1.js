/* English lesson continuation (+5 min): prompt-engineering-5-1 (translation of data/ext/prompt-engineering/5-1.js). */
Content.ext("prompt-engineering-5-1", {
 "s": [
  [
   "Design from the end",
   "A chain is easier to build from the result back to the start. First describe the final product: what document it is, who reads it, what it must contain. Then ask yourself: what data does the last step need to write it? That is the output of the second-to-last step. Repeat the question until you reach the source material. This way the chain gets no steps that produce something unnecessary and doesn’t lose what the final result can’t do without."
  ],
  [
   "End-to-end identifiers",
   "To trace a conclusion at the last step back to the source, give every item a number from the start and ask for it to be kept at every step. Review seven, problem seven-two, topic B. When numbers reach the final text, checking becomes simple: you see a doubtful plan item, follow the numbers back and find the customer’s quote. Without numbers, the link between steps exists only in your memory."
  ],
  [
   "Compressing what you pass on",
   "Intermediate results can be long, and passing them whole to every next step isn’t always necessary. Think about what the next prompt really needs. The importance-rating step needs the topics and the number of problems in each, not the full quotes. But compress deliberately: if the final step will need quotes for examples, keep them separately and pass them there directly, bypassing the intermediate steps."
  ],
  [
   "Different steps, different settings",
   "Chain steps differ in the nature of the work, and the approach to them can differ too. Extraction and classification should be strict: a clear format, no guessing, a low temperature in the API if needed. The writing step can be freer. Simple mechanical steps can go to a faster model, complex analysis to the strongest one available. A chain lets you pick the tool for each operation."
  ],
  [
   "A new chat or the same one",
   "In an ordinary chat interface a chain can run in one conversation or several. One conversation is convenient when steps are short and tightly linked. A new chat is better when the previous conversation is long, when a step needs a fresh look — such as critiquing a draft — or when you don’t want the model to see your earlier edits and reasoning. The rule is simple: if extra context could influence a step, start with a clean slate."
  ],
  [
   "Debugging one step",
   "When a chain starts making errors, don’t rerun the whole thing. Save each step’s inputs and outputs from the last run and find the first step where the result went wrong. Then edit only its prompt and run it on the saved input until the error disappears. Check all later steps afterwards. You change one variable at a time and know exactly what fixed the problem."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a blog article from an interview with an expert",
  "task": "There is a transcript of an hour-long interview with an internal company expert. A corporate blog article is needed: clear to an outside reader, with the expert’s exact quotes and no claims they didn’t make. One prompt produces smooth text in which the expert’s ideas are mixed with the model’s guesses.",
  "steps": [
   [
    "Extract theses with quotes",
    "Step one: “List all the expert’s substantive points. Each point gets a number, a one-sentence summary and a verbatim quote from the transcript.” Nothing is generalized or written up. We check this step ourselves: we skim the transcript and make sure important ideas weren’t lost and the quotes really are verbatim. From here the whole chain relies only on this list."
   ],
   [
    "Choose the structure",
    "Step two receives the list of points and a description of the blog’s reader: “Propose an article outline of four to six sections. For each section, give a heading and the numbers of the points it builds on. List points that weren’t used separately.” We edit the outline by hand: it is a cheap place for decisions, unlike finished text, where every rearrangement means rewriting."
   ],
   [
    "Write section by section",
    "Step three runs for each section separately, or for all at once if the article is short. The prompt receives the outline, the points with quotes and a rule: “write only from the indicated points, give quotes verbatim, add explanations for the reader but don’t attribute them to the expert.” We ask for point numbers to stay in brackets in the draft so they can be checked."
   ],
   [
    "Check against the source",
    "Step four, in a new chat: the model receives the draft and the list of points with quotes. The task: “find statements attributed to the expert that don’t rest on any point, and quotes that don’t match the originals verbatim.” This is the critique step from the lesson, but with a specific source to compare against. We fix what was found and only then remove the point numbers."
   ],
   [
    "Final editing",
    "The last step is style: paragraph length, headings, an introduction for the blog. The prompt explicitly forbids changing quotes and the meaning of statements: “edit only the language and word order.” The finished article goes to the expert for approval together with the list of quotes, so they can quickly check their words were conveyed correctly. The point numbers help here too."
   ]
  ]
 },
 "faq": [
  [
   "How do I run a chain without programming?",
   "It is enough to save each step’s prompt in a document in order, with notes on where to paste the previous step’s result. Then you go through them by hand in a chat: copy the result, paste it into the next prompt, check at the checkpoints. It is slower than automation, but you see every step. Once the chain settles, it can be automated through the API or automation tools."
  ],
  [
   "How many steps need manual checking?",
   "Not all of them. Check the steps after which an error becomes expensive or invisible. Usually that is the first extraction step, because an omission there can’t be recovered, and the step before the final text. Mechanical steps like reformatting can be spot-checked. If a step runs without errors for a long time, its checks can become less frequent."
  ],
  [
   "What if an intermediate result doesn’t fit into the next prompt?",
   "Split it into parts, process each with a separate prompt from the same template, then merge the results in a separate step. This is the same idea of parallel steps discussed in the lesson. The other way is to compress the data passed on to what the next step really needs, keeping item numbers so the full versions can be found later."
  ]
 ]
}, "en");
