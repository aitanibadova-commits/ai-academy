/* English lesson script and theory: ai-content-2-4 (translation of data/scripts/ai-content/2-4.js; q — check questions). */
Content.script("ai-content-2-4", {
 "lead": "Editing is the stage at which a draft becomes a text you’re not embarrassed to publish. A neural network can be a strong editor, but only if you give it narrow tasks and keep the final say. In this lesson we’ll look at editing in several passes: from logic to typos and fact-checking.",
 "hook": "You ask ChatGPT to “improve the text” and get a new text: smooth, longer than before and no longer quite yours. Your favorite turns of phrase are gone, “key aspects” have appeared, and in one place the model confidently added a fact you never wrote. “Improve” is too broad a task for an editor.",
 "learn": [
  "Edit in several passes, with a separate task for each",
  "Ask the model for a list of edits with explanations rather than a rewritten text",
  "Check facts, numbers and quotes and clean out typical neural-network clichés"
 ],
 "s": [
  [
   "Not “improve” but a pass",
   "A human editor reads a text several times, looking for something different each time. Repeat this with the neural network. The first pass is structure and logic. The second is clarity: long sentences, unnecessary words, unclear spots. The third is style and voice. The fourth is facts. The fifth is grammar and spelling. A narrow task gives precise edits; a broad one gives a rewritten text."
  ],
  [
   "Edits as a list",
   "The main technique: ask not for a new text but for a list of edits. For each, a quote from the text, what the problem is and a suggested alternative. Then you see exactly what changes and accept only what’s needed. Your voice is preserved, and you also learn to see your typical weak spots and, over time, write more cleanly yourself."
  ],
  [
   "The structure pass",
   "Ask the model to retell the text in three to five sentences and name the main idea. If the retelling doesn’t match what you wanted to say, the problem isn’t the words but the structure. Then ask where the logic sags, which paragraph is unnecessary, where an example is missing. Fix structure before style, or you’ll polish what you later delete."
  ],
  [
   "The clarity pass",
   "Here the model looks for long sentences, bureaucratic jargon, passive constructions, unexplained terms and places where the reader might get confused. A useful phrasing: “Mark the phrases a reader won’t understand on the first read and suggest a shorter version.” A good test is to ask the model to read the text through the eyes of a beginner in the topic and ask the questions they would have."
  ],
  [
   "Neural-network clichés",
   "Generated texts have recognizable habits: introductions about “today’s world,” obligatory lists of three, connecting phrases without meaning, a conclusion that repeats the opening. Add them to your style guide as bans, and in a separate pass ask the model to find such places. Reading aloud catches clichés best: your tongue trips on them."
  ],
  [
   "Fact-checking",
   "A model can confidently state a wrong fact, distort a number or attribute a quote to the wrong person. This isn’t malice but a feature of text generation. Ask it to list all verifiable claims: numbers, dates, names, quotes, links. Check each against the primary source yourself. Whatever isn’t confirmed — remove or rephrase."
  ],
  [
   "The final proofread",
   "The last pass is spelling, punctuation and consistency: quotation marks, dashes, spelling of terms and names. Ask the model to find errors and list them without touching anything else. After that, read the text with your own eyes once more. The neural network is a helper at the proofreading stage, but the author bears responsibility for the published text."
  ]
 ],
 "sx": [
  [
   "An editor playing the reader",
   "A powerful technique is to ask the model to play your reader from the pillar card: “You’re a new entrepreneur with little time. Read the post and tell me where you got bored, what’s unclear and whether you want to do something after reading.” Such feedback doesn’t replace real readers, but it helps spot blind spots before publication."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Editing in five passes",
   "steps": [
    "Structure: the main idea and logic",
    "Clarity: long sentences and jargon",
    "Style: the author’s voice and clichés",
    "Facts: every claim checked against a source",
    "Proofreading: spelling and consistency"
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: edits as a list, no rewriting",
   "text": "You are an editor. Your only task: find phrases\nthat a reader won’t understand on the first read.\nDon’t rewrite the whole text.\nOutput a table:\nquote | what the problem is | a shorter version.\nDon’t change facts, terms or the author’s turns of phrase\nfrom the style guide.\nIf there are no problems, say so.\n<text>\n[paste the draft]\n</text>"
  },
  {
   "kind": "split",
   "title": "A broad and a narrow task for the editor",
   "bad": "Improve this text, make it better.",
   "good": "Pass 2 of 5: clarity.\nFind long sentences and jargon.\nGive a list of edits with a quote and an alternative.\nDon’t touch style, facts or structure.",
   "note": "A narrow task gives edits you can check; a broad one gives a new text instead of yours."
  }
 ],
 "cs": {
  "title": "Example: an article for a lawyer’s blog",
  "before": "The author asked to “improve” an article and got a smooth but foreign text. Once the model added a reference to a legal provision that wasn’t in the original, and it was noticed only after publication.",
  "after": "They switched to five passes with edits as a list. In the facts pass, the model lists all references to provisions and dates, and the author checks them against the official texts.",
  "result": "The author’s voice is preserved, edits take less time, and unverified claims no longer make it into publications."
 },
 "err": [
  "Asking to “improve” the whole text and getting someone else’s rewritten text",
  "Polishing style before the structure is fixed",
  "Trusting facts, numbers and quotes from the model’s answer without checking",
  "Accepting every edit instead of choosing those that preserve your voice"
 ],
 "why": "When the task is broad, the model changes everything at once and decides for itself what counts as an improvement. A narrow pass with edits output as a list limits it to one type of problem and makes every change visible. And a separate facts pass is needed because a language model optimizes a text’s plausibility, not its truth.",
 "q": [
  [
   "Why is “improve the text” a bad task for an editor?",
   [
    "It’s too short, so the model doesn’t know what length of text to return",
    "The model reads it as a request to shorten the text",
    "It’s too broad: the model rewrites everything and decides what an improvement is",
    "The model will return only a grade, not edits"
   ],
   2,
   "A narrow task gives precise edits; a broad one gives a rewritten text."
  ],
  [
   "What should you ask the model for during editing?",
   [
    "A completely new text on the same topic in a better style",
    "A score for the text on a ten-point scale",
    "A shorter, catchier title for the post",
    "A list of edits: quote, problem, suggested alternative"
   ],
   3,
   "You see exactly what changes and accept only what’s needed."
  ],
  [
   "Why fix structure before style?",
   [
    "Otherwise you’ll polish what you later delete",
    "The model fixes style on its own, so you can leave it",
    "The model can’t edit style and structure in a single pass",
    "Structure is easier and quicker to fix than style"
   ],
   0,
   "If the retelling doesn’t match your intent, the problem is structure, not words."
  ],
  [
   "Who checks facts, numbers and quotes?",
   [
    "The model, if search is enabled",
    "You, against the primary source",
    "The proofreader during copy-editing",
    "Readers, after publication"
   ],
   1,
   "A language model optimizes plausibility, not truth."
  ]
 ]
}, "en");
