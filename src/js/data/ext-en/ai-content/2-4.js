/* English lesson continuation (+5 min): ai-content-2-4 (translation of data/ext/ai-content/2-4.js). */
Content.ext("ai-content-2-4", {
 "s": [
  [
   "Editing in a clean conversation",
   "Editing a text in the same conversation where it was written is inconvenient: the model keeps its own decisions in context and is more inclined to justify them. For editing, open a new conversation, paste the style guide, the thesis and the draft, and set the pass’s task. The model sees the text with fresh eyes, like an editor who wasn’t involved in writing. The same technique helps when you wrote the draft yourself: the model doesn’t adapt to the course of a previous conversation."
  ],
  [
   "Cutting by meaning",
   "The request “cut by a third” usually gives the same text, just compressed: examples and living details are lost, while the filler remains. Cut by meaning. Ask the model to rank paragraphs by importance to the thesis and mark which can be removed entirely without losing the main idea. Then, within the remaining paragraphs, look for repetitions and unnecessary qualifiers. Removing one weak paragraph is almost always better than squeezing each a little."
  ],
  [
   "Subheadings and the skim test",
   "A reader of a long text first skims it and only then decides whether to read. Run a skim test: ask the model to write out only the title, subheadings and first sentences of paragraphs and retell the article’s meaning from them. If the retelling works, the text skims well. If not, the subheadings are too generic, like “Introduction” and “Main part,” and should be rewritten as statements that carry an idea on their own."
  ],
  [
   "A personal error checklist",
   "Every author has recurring errors: some overuse filler words, some hide the main point at the end of a paragraph, some write identical endings. Collect them from past edits into a short personal checklist. Every few weeks you can give the model before-and-after pairs from your edits and ask it to formulate patterns. Paste the checklist into the prompt for a separate pass — it catches precisely your weak spots."
  ],
  [
   "Someone else’s text and data",
   "If you’re editing a colleague’s or guest author’s text, keep two things in mind. The first is voice: your job is to make the text clearer, not rewrite it in your style, so edits as a list are especially appropriate here, and the final decision belongs to the author. The second is data: before pasting someone else’s unpublished text, internal documents or personal data into a neural network, make sure your organization’s rules and the author allow it."
  ],
  [
   "When to stop",
   "The model will always find something else to fix — that’s what it’s asked to do. So define readiness criteria in advance: the thesis is clear on first reading, facts are checked, there are no errors, the text sounds like you and fits the platform’s format. When all points are met, the text is ready. Further polishing usually swaps words for synonyms without making the text more useful, while time for the next piece slips away."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an engineer’s guest column for a manufacturer’s blog",
  "task": "A furniture manufacturer’s blog publishes a column by the chief technologist on why cabinet furniture lasts differently. The text is long and useful but overloaded with terms, and the main idea is buried in the middle. The technologist asks for help with editing but doesn’t want the column to sound like an ad. The text needs to be prepared for publication.",
  "steps": [
   [
    "Agreeing on the boundaries",
    "Before working with the neural network, we discuss with the author what can be changed: structure and clarity — yes; terms and technical claims — only with his consent. We check whether the text can be uploaded to the service: the column contains no internal production data, and the author doesn’t mind. We write down the column’s thesis in his words to check each pass against it."
   ],
   [
    "Structure and the skim test",
    "In a new conversation we ask the model to retell the column and name the main idea. The retelling shows the thesis sits in the middle of the text. We ask it to suggest a section order with the conclusion first and explanations after, and run a skim test on the subheadings. We send the new order and statement-style subheadings to the author for approval."
   ],
   [
    "Clarity for a non-specialist",
    "We give the model a reader role: a furniture buyer without technical training. We ask it to mark the terms and phrases they won’t understand and suggest a one-sentence explanation for each. The author agrees to replace some terms with plain words; for others we keep the term with an explanation next to it. Edits come as a list; the model doesn’t rewrite the whole text."
   ],
   [
    "Facts as questions to the author",
    "We ask the model to list all verifiable claims: material properties, comparisons, service life. Only the technologist himself can check them against primary sources, so the list goes to him as questions: is this correct, does it need a caveat. The author softens two claims because they aren’t true in every case. We don’t assign this check to the model."
   ],
   [
    "The finish and readiness criteria",
    "The last pass is proofreading and consistency of terms and quotation marks, with edits as a list. We check against the readiness criteria: the thesis is clear from the first paragraph, terms are explained, facts are confirmed by the author, the text sounds like him and not like marketing. We send the final version to the author for sign-off and publish only after his approval."
   ]
  ]
 },
 "faq": [
  [
   "Why does the model find new errors each time I check?",
   "Answer generation differs slightly every time, and the model doesn’t go through the text systematically like a spell-checking program. So one pass misses something and the next finds it. That’s no reason to run the text endlessly. A narrow pass task and your own reading give more than the tenth repetition of the same request. For spelling, it’s also useful to run the regular spell check in your editor."
  ],
  [
   "Can a neural network check facts itself if it has search?",
   "Search helps find a possible source faster but doesn’t remove the author’s responsibility. The model may inaccurately summarize a page it found or rely on an unreliable site. Use it as a helper: let it find links, while you open the primary source and read the relevant passage yourself. For regulatory, medical and financial claims, rely only on official sources and a specialist’s opinion."
  ],
  [
   "How do I tell a neural-network cliché from a normal expression?",
   "The same expression can be apt or empty depending on where it is. Ask: what changes if the phrase is removed? If the meaning doesn’t suffer and the text gets shorter, it was an empty connector. Another sign is that the phrase would fit any text on any topic. Look for such places in a separate pass and add the phrases you find to your style guide’s bans so you don’t have to fix them again."
  ]
 ]
}, "en");
