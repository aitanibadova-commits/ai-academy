S({
 lead: "Editing is the stage at which a draft becomes a text you’re not embarrassed to publish. A neural network can be a strong editor, but only if you give it narrow tasks and keep the final say. In this lesson we’ll look at editing in several passes: from logic to typos and fact-checking.",
 hook: "You ask ChatGPT to “improve the text” and get a new text: smooth, longer than before and no longer quite yours. Your favorite turns of phrase are gone, “key aspects” have appeared, and in one place the model confidently added a fact you never wrote. “Improve” is too broad a task for an editor.",
 learn: [
  "Edit in several passes, with a separate task for each",
  "Ask the model for a list of edits with explanations rather than a rewritten text",
  "Check facts, numbers and quotes and clean out typical neural-network clichés"
 ],
 s: [
  ["Not “improve” but a pass", "A human editor reads a text several times, looking for something different each time. Repeat this with the neural network. The first pass is structure and logic. The second is clarity: long sentences, unnecessary words, unclear spots. The third is style and voice. The fourth is facts. The fifth is grammar and spelling. A narrow task gives precise edits; a broad one gives a rewritten text."],
  ["Edits as a list", "The main technique: ask not for a new text but for a list of edits. For each, a quote from the text, what the problem is and a suggested alternative. Then you see exactly what changes and accept only what’s needed. Your voice is preserved, and you also learn to see your typical weak spots and, over time, write more cleanly yourself."],
  ["The structure pass", "Ask the model to retell the text in three to five sentences and name the main idea. If the retelling doesn’t match what you wanted to say, the problem isn’t the words but the structure. Then ask where the logic sags, which paragraph is unnecessary, where an example is missing. Fix structure before style, or you’ll polish what you later delete."],
  ["The clarity pass", "Here the model looks for long sentences, bureaucratic jargon, passive constructions, unexplained terms and places where the reader might get confused. A useful phrasing: “Mark the phrases a reader won’t understand on the first read and suggest a shorter version.” A good test is to ask the model to read the text through the eyes of a beginner in the topic and ask the questions they would have."],
  ["Neural-network clichés", "Generated texts have recognizable habits: introductions about “today’s world,” obligatory lists of three, connecting phrases without meaning, a conclusion that repeats the opening. Add them to your style guide as bans, and in a separate pass ask the model to find such places. Reading aloud catches clichés best: your tongue trips on them."],
  ["Fact-checking", "A model can confidently state a wrong fact, distort a number or attribute a quote to the wrong person. This isn’t malice but a feature of text generation. Ask it to list all verifiable claims: numbers, dates, names, quotes, links. Check each against the primary source yourself. Whatever isn’t confirmed — remove or rephrase."],
  ["The final proofread", "The last pass is spelling, punctuation and consistency: quotation marks, dashes, spelling of terms and names. Ask the model to find errors and list them without touching anything else. After that, read the text with your own eyes once more. The neural network is a helper at the proofreading stage, but the author bears responsibility for the published text."]
 ],
 sx: [
  ["An editor playing the reader", "A powerful technique is to ask the model to play your reader from the pillar card: “You’re a new entrepreneur with little time. Read the post and tell me where you got bored, what’s unclear and whether you want to do something after reading.” Such feedback doesn’t replace real readers, but it helps spot blind spots before publication."]
 ],
 viz: [
  {kind: "flow", title: "Editing in five passes", steps: ["Structure: the main idea and logic", "Clarity: long sentences and jargon", "Style: the author’s voice and clichés", "Facts: every claim checked against a source", "Proofreading: spelling and consistency"]},
  {kind: "code", title: "Prompt: edits as a list, no rewriting", text: "You are an editor. Your only task: find phrases\nthat a reader won’t understand on the first read.\nDon’t rewrite the whole text.\nOutput a table:\nquote | what the problem is | a shorter version.\nDon’t change facts, terms or the author’s turns of phrase\nfrom the style guide.\nIf there are no problems, say so.\n<text>\n[paste the draft]\n</text>"},
  {kind: "split", title: "A broad and a narrow task for the editor", bad: "Improve this text, make it better.", good: "Pass 2 of 5: clarity.\nFind long sentences and jargon.\nGive a list of edits with a quote and an alternative.\nDon’t touch style, facts or structure.", note: "A narrow task gives edits you can check; a broad one gives a new text instead of yours."}
 ],
 cs: {
  title: "Example: an article for a lawyer’s blog",
  before: "The author asked to “improve” an article and got a smooth but foreign text. Once the model added a reference to a legal provision that wasn’t in the original, and it was noticed only after publication.",
  after: "They switched to five passes with edits as a list. In the facts pass, the model lists all references to provisions and dates, and the author checks them against the official texts.",
  result: "The author’s voice is preserved, edits take less time, and unverified claims no longer make it into publications."
 },
 err: [
  "Asking to “improve” the whole text and getting someone else’s rewritten text",
  "Polishing style before the structure is fixed",
  "Trusting facts, numbers and quotes from the model’s answer without checking",
  "Accepting every edit instead of choosing those that preserve your voice"
 ],
 why: "When the task is broad, the model changes everything at once and decides for itself what counts as an improvement. A narrow pass with edits output as a list limits it to one type of problem and makes every change visible. And a separate facts pass is needed because a language model optimizes a text’s plausibility, not its truth.",
 q: [
  ["Why is “improve the text” a bad task for an editor?", ["It’s too short", "It’s too broad: the model rewrites everything and decides what an improvement is", "Models can’t edit", "It’s impolite"], 1, "A narrow task gives precise edits; a broad one gives a rewritten text."],
  ["What should you ask the model for during editing?", ["A completely new text", "A list of edits: quote, problem, suggested alternative", "Only a score", "A shorter title"], 1, "You see exactly what changes and accept only what’s needed."],
  ["Why fix structure before style?", ["Style doesn’t matter", "Otherwise you’ll polish what you later delete", "The model requires it", "Structure is easier"], 1, "If the retelling doesn’t match your intent, the problem is structure, not words."],
  ["Who checks facts, numbers and quotes?", ["The model, automatically", "You, against the primary source", "No one", "Readers, after publication"], 1, "A language model optimizes plausibility, not truth."]
 ]
});
X({
 s: [
  ["Editing in a clean conversation", "Editing a text in the same conversation where it was written is inconvenient: the model keeps its own decisions in context and is more inclined to justify them. For editing, open a new conversation, paste the style guide, the thesis and the draft, and set the pass’s task. The model sees the text with fresh eyes, like an editor who wasn’t involved in writing. The same technique helps when you wrote the draft yourself: the model doesn’t adapt to the course of a previous conversation."],
  ["Cutting by meaning", "The request “cut by a third” usually gives the same text, just compressed: examples and living details are lost, while the filler remains. Cut by meaning. Ask the model to rank paragraphs by importance to the thesis and mark which can be removed entirely without losing the main idea. Then, within the remaining paragraphs, look for repetitions and unnecessary qualifiers. Removing one weak paragraph is almost always better than squeezing each a little."],
  ["Subheadings and the skim test", "A reader of a long text first skims it and only then decides whether to read. Run a skim test: ask the model to write out only the title, subheadings and first sentences of paragraphs and retell the article’s meaning from them. If the retelling works, the text skims well. If not, the subheadings are too generic, like “Introduction” and “Main part,” and should be rewritten as statements that carry an idea on their own."],
  ["A personal error checklist", "Every author has recurring errors: some overuse filler words, some hide the main point at the end of a paragraph, some write identical endings. Collect them from past edits into a short personal checklist. Every few weeks you can give the model before-and-after pairs from your edits and ask it to formulate patterns. Paste the checklist into the prompt for a separate pass — it catches precisely your weak spots."],
  ["Someone else’s text and data", "If you’re editing a colleague’s or guest author’s text, keep two things in mind. The first is voice: your job is to make the text clearer, not rewrite it in your style, so edits as a list are especially appropriate here, and the final decision belongs to the author. The second is data: before pasting someone else’s unpublished text, internal documents or personal data into a neural network, make sure your organization’s rules and the author allow it."],
  ["When to stop", "The model will always find something else to fix — that’s what it’s asked to do. So define readiness criteria in advance: the thesis is clear on first reading, facts are checked, there are no errors, the text sounds like you and fits the platform’s format. When all points are met, the text is ready. Further polishing usually swaps words for synonyms without making the text more useful, while time for the next piece slips away."]
 ],
 walk: {
  title: "Walkthrough: an engineer’s guest column for a manufacturer’s blog",
  task: "A furniture manufacturer’s blog publishes a column by the chief technologist on why cabinet furniture lasts differently. The text is long and useful but overloaded with terms, and the main idea is buried in the middle. The technologist asks for help with editing but doesn’t want the column to sound like an ad. The text needs to be prepared for publication.",
  steps: [
   ["Agreeing on the boundaries", "Before working with the neural network, we discuss with the author what can be changed: structure and clarity — yes; terms and technical claims — only with his consent. We check whether the text can be uploaded to the service: the column contains no internal production data, and the author doesn’t mind. We write down the column’s thesis in his words to check each pass against it."],
   ["Structure and the skim test", "In a new conversation we ask the model to retell the column and name the main idea. The retelling shows the thesis sits in the middle of the text. We ask it to suggest a section order with the conclusion first and explanations after, and run a skim test on the subheadings. We send the new order and statement-style subheadings to the author for approval."],
   ["Clarity for a non-specialist", "We give the model a reader role: a furniture buyer without technical training. We ask it to mark the terms and phrases they won’t understand and suggest a one-sentence explanation for each. The author agrees to replace some terms with plain words; for others we keep the term with an explanation next to it. Edits come as a list; the model doesn’t rewrite the whole text."],
   ["Facts as questions to the author", "We ask the model to list all verifiable claims: material properties, comparisons, service life. Only the technologist himself can check them against primary sources, so the list goes to him as questions: is this correct, does it need a caveat. The author softens two claims because they aren’t true in every case. We don’t assign this check to the model."],
   ["The finish and readiness criteria", "The last pass is proofreading and consistency of terms and quotation marks, with edits as a list. We check against the readiness criteria: the thesis is clear from the first paragraph, terms are explained, facts are confirmed by the author, the text sounds like him and not like marketing. We send the final version to the author for sign-off and publish only after his approval."]
  ]
 },
 faq: [
  ["Why does the model find new errors each time I check?", "Answer generation differs slightly every time, and the model doesn’t go through the text systematically like a spell-checking program. So one pass misses something and the next finds it. That’s no reason to run the text endlessly. A narrow pass task and your own reading give more than the tenth repetition of the same request. For spelling, it’s also useful to run the regular spell check in your editor."],
  ["Can a neural network check facts itself if it has search?", "Search helps find a possible source faster but doesn’t remove the author’s responsibility. The model may inaccurately summarize a page it found or rely on an unreliable site. Use it as a helper: let it find links, while you open the primary source and read the relevant passage yourself. For regulatory, medical and financial claims, rely only on official sources and a specialist’s opinion."],
  ["How do I tell a neural-network cliché from a normal expression?", "The same expression can be apt or empty depending on where it is. Ask: what changes if the phrase is removed? If the meaning doesn’t suffer and the text gets shorter, it was an empty connector. Another sign is that the phrase would fit any text on any topic. Look for such places in a separate pass and add the phrases you find to your style guide’s bans so you don’t have to fix them again."]
 ]
});
Q([
 ["Почему «улучши текст» — плохая задача для редактора?", ["Она слишком короткая", "Она слишком широкая: модель переписывает всё и сама решает, что считать улучшением", "Модели не умеют редактировать", "Это невежливо"], 1, "Узкая задача даёт точные правки, широкая — переписанный текст."],
 ["Что просить у модели при редактуре?", ["Полностью новый текст", "Список правок: цитата, проблема, предложенный вариант", "Только оценку", "Более короткий заголовок"], 1, "Вы видите, что именно меняется, и принимаете только нужное."],
 ["Почему структуру правят раньше стиля?", ["Стиль неважен", "Иначе отполируете то, что потом удалите", "Так требует модель", "Структуру проще править"], 1, "Если пересказ не совпадает с замыслом, проблема в структуре, а не в словах."],
 ["Кто проверяет факты, цифры и цитаты?", ["Модель автоматически", "Вы — по первоисточнику", "Никто", "Читатели после публикации"], 1, "Языковая модель оптимизирует правдоподобие текста, а не его истинность."]
]);
