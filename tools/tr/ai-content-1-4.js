S({
 lead: "An author’s voice is what readers recognize you by without a byline: intonation, vocabulary, sentence length, attitude to the subject. By default, a neural network writes in an averaged, smooth language. For texts to sound like yours, the voice needs to be described in words and examples — and that description turned into a style guide for prompts.",
 hook: "You asked ChatGPT to write a post and got a text where everything is correct but nothing is yours: “in today’s world,” “let’s break it down,” three bullet points and a conclusion. Followers write that the blog feels off somehow. The model doesn’t know how you speak, so it writes the way everyone writes.",
 learn: [
  "Extract the features of your style from your own texts with ChatGPT",
  "Write a style guide: tone, vocabulary, rhythm, bans and samples",
  "Connect the guide to prompts and check whether the result sounds like you"
 ],
 s: [
  ["What a voice is made of", "A voice consists of several layers. Tone: are you on equal terms with the reader, a mentor, or a conversation partner with a sense of humor. Vocabulary: simple words or professional terms, any favorite expressions. Rhythm: short, clipped sentences or long reasoning. Stance: do you speak directly and argue, or carefully offer options. Each layer needs to be described."],
  ["Analyzing your own texts", "Gather five to ten of your texts you’re happy with: posts, emails, voice message transcripts. Paste them into ChatGPT and ask it to describe the style layer by layer: tone, vocabulary, sentence length, how texts begin and end, which techniques repeat. The model often notices what the author doesn’t see, such as a habit of opening with a question."],
  ["The style guide", "Turn the analysis into a short one-page document. It contains three to five adjectives describing the tone, rhythm rules, words and phrases you love, and a list of bans. At the end, two or three short sample excerpts from your texts. Samples work more powerfully than any description: the model sees rather than guesses."],
  ["The list of bans", "Bans are the most practical part of the guide. Write in the clichés you don’t use: bureaucratic jargon, empty openings, exclamatory calls to action, overly smooth generalizations. Every time you see a phrase in a generation that’s foreign to you, add it to the list. In a couple of weeks the guide will be precise, and there will be noticeably fewer edits."],
  ["How to connect the guide", "It’s most convenient to put the style guide into standing instructions: in project settings or at the start of a conversation. Then each request contains only the task and the material. If the service doesn’t support standing instructions, keep the guide in your notes and paste it as a block labeled “Author’s style” before the task."],
  ["The read-aloud test", "The best test of voice is to read the generated text aloud. If you stumble or catch yourself thinking “I wouldn’t say it like that,” mark that spot. Ask the model to explain which guide rule it broke and to rewrite only that fragment. This way you edit the text and refine the guide at the same time."],
  ["What not to hand to the model", "A voice is not only style but content: your stories, opinions, mistakes, lessons from practice. The neural network doesn’t know them and shouldn’t invent them. If a text needs personal experience, provide it yourself, at least as bullet points. Invented first-person stories destroy trust faster than any template style."]
 ],
 sx: [
  ["Your own style, not someone else’s", "It’s tempting to write “write like a famous blogger.” That’s bad practice: you copy someone else’s recognizable manner instead of developing your own, and you risk looking like an imitator. If you like someone’s technique, describe the technique itself in your own words, for example “open with an unexpected fact,” and check whether it suits you."]
 ],
 viz: [
  {kind: "flow", title: "How to describe an author’s voice", steps: ["Gather 5–10 of your successful texts", "ChatGPT describes the style layer by layer", "Build a guide: tone, rhythm, vocabulary, bans", "Add 2–3 sample excerpts", "Add to the bans after every edit"]},
  {kind: "code", title: "Prompt: analyzing style from your own texts", text: "Below are my texts in the <texts> block.\nDescribe my writing style point by point:\n1) tone and attitude toward the reader;\n2) sentence length and rhythm;\n3) characteristic words and phrases;\n4) how I begin and end texts;\n5) what never appears in my texts.\nGive short quotes as evidence.\nDon’t judge quality; only describe.\n<texts>\n[paste texts]\n</texts>"},
  {kind: "table", title: "A one-page style guide", head: ["Section", "Sample entry"], rows: [["Tone", "On equal terms, calm, ironic without sarcasm"], ["Rhythm", "Short sentences, paragraphs of up to three sentences"], ["Vocabulary", "I say “client,” not “user”"], ["Bans", "No “in today’s world” or “let’s break it down”"], ["Samples", "Two or three paragraphs from my best posts"]]}
 ],
 cs: {
  title: "Example: a cost estimator’s blog",
  before: "Posts written by the neural network sounded like press releases: long introductions, generic words, calls to action at the end. The author himself writes briefly, dryly and with numbers from practice.",
  after: "ChatGPT described the style from eight old posts. The author built a guide with bans and three samples, put it into standing instructions and began supplying examples from his own estimates.",
  result: "Drafts became recognizable on the first try, edits come down to clarifying facts, and the list of bans keeps growing."
 },
 err: [
  "Describing the voice with one word, such as “friendly,” without rules or samples",
  "Asking it to write like a specific famous author instead of describing your own techniques",
  "Letting the model invent personal first-person stories",
  "Writing the guide once and never adding bans after edits"
 ],
 why: "A model picks the most probable words for a task, so without guidance it produces an averaged style. Describing the layers of the voice narrows the choice, bans cut off typical clichés, and samples provide a concrete phrasing pattern the model follows more accurately than abstract adjectives.",
 q: [
  ["Why does a neural network write in a generic style by default?", ["It’s trained badly", "It picks the most probable words for the task", "It’s tired", "It always copies one author"], 1, "Describing the layers of the voice and adding samples narrows the model’s choices."],
  ["What is the most powerful part of a style guide?", ["A list of adjectives", "Sample excerpts from your own texts", "The guide’s title", "Its length"], 1, "Samples let the model see the phrasing pattern rather than guess it."],
  ["What should you do when a generation contains a phrase foreign to you?", ["Ignore it", "Add it to the list of bans", "Switch models", "Delete the whole text"], 1, "After a couple of weeks of additions, the guide becomes precise."],
  ["What must the model not invent in your voice?", ["Sentence length", "Personal stories and first-person experience", "Paragraph breaks", "Synonyms"], 1, "Invented first-person stories destroy trust faster than any template style."]
 ]
});
X({
 s: [
  ["Replacement pairs instead of bans", "A list of bans tells the model what not to do but doesn’t suggest what to do instead. So keep replacement pairs next to the bans. Not “in today’s world” — go straight to the point. Not “it’s important to note” — the idea itself without a preamble. Not “user” — “client.” Not “effective” — what exactly became faster or easier. A replacement pair works more powerfully than a ban: the model gets a ready solution and is less likely to substitute another similar cliché for the one removed."],
  ["One voice, different registers", "You sound slightly different in a post, a newsletter, a video script and a reply to a comment. These aren’t different voices but registers of one. Add a short section on registers to the guide: where you allow jokes, where you write more formally, where you use first names and casual address, and where you keep it formal. Without this, the model carries a post’s tone into a business email or, conversely, makes a reply to a follower too official."],
  ["How to choose samples", "Samples are the strongest part of the guide, so choose them deliberately. You need not your most polished texts but typical ones: those you wrote on an ordinary day and were happy with. Take excerpts of different types — an opening, an explanation, an ending. Note for each what makes it valuable: “this shows how I start with a situation,” “this shows how I explain a term without jargon.” The note helps the model adopt the technique rather than copy the phrases."],
  ["Auditing against the guide", "Besides the read-aloud test, there’s a point-by-point check. Give the model the guide and a finished draft and ask it to go through each point: is it followed, where is it broken, which quote shows this. It’s important to ask not for a score but for specific places. Such an audit quickly shows which guide rules the model understands poorly. Usually that means the rule is phrased too abstractly and needs rewriting through an example."],
  ["Voice drift", "In a long conversation, the model gradually drifts away from your style: instructions from the start of the conversation influence the answer less and less, and the averaged manner returns. If you notice drift, don’t fight it with edits one phrase at a time. Start a new conversation with the guide at the beginning, or restate the whole guide before the next task. For serial work, short sessions are more convenient: one task, one guide, one result."],
  ["The guide ages too", "An author’s voice changes along with the author: new topics, new words, a different audience appear. Every few months, review the guide. Replace some samples with fresh texts you like, remove bans that are no longer needed and add new observations. You can ask the model to compare old and new texts and describe what has changed. You decide whether to keep a change in your voice."]
 ],
 walk: {
  title: "Walkthrough: a style guide for a blog about traveling with kids",
  task: "An author writes about traveling with small children: honestly, with humor, with everyday details. Drafts from the neural network come out sounding like a travel agency brochure. The author has about ten posts she’s happy with and several voice messages to a friend about her last trip. The task is to build a working guide and test it in practice.",
  steps: [
   ["Gathering the sources", "We take eight posts of different types: a trip story, a list of tips, a reply to a follower. We add transcripts of the voice messages: in speech, a voice often sounds brighter than in edited posts. We remove the children’s names and personal details from the texts that aren’t needed for style analysis. We label each text briefly: “story,” “tips,” “reply.”"],
   ["Asking for a style description", "We paste the texts into ChatGPT and ask it to describe the style layer by layer with supporting quotes, without judgments. The model notices what the author hadn’t: almost every post starts with an everyday mishap, the humor is aimed at herself rather than the kids, and tips always come with the caveat “here’s what worked for us.” That’s the material for the guide."],
   ["Assembling the guide", "We lay out one page: the tone “honest and self-ironic,” rhythm rules, favorite phrases, replacement pairs like “instead of ‘an unforgettable vacation’ — what exactly was memorable.” We add registers: posts keep a slightly more polished register, while replies to followers can be casual if the follower wrote that way. At the end, three sample excerpts noting which technique each shows."],
   ["Trying it on a real task", "We ask for a draft post about a train trip, giving the model her bullet points and a couple of everyday details. We read it aloud and mark the places where “I wouldn’t say it like that.” Then we run an audit against the guide: the model finds that the rule about tips with a caveat was broken and that an exclamatory call to action appeared at the end. We fix only those fragments."],
   ["Updating the guide", "We turn the problems found into rules. The exclamatory call to action goes into the bans, with a replacement pair next to it: “instead of a call to action — a question to followers about their experience.” We rewrite the rule about tips through an example from a sample, because the abstract wording didn’t work. After three or four such cycles there are noticeably fewer edits, and the guide stays a living document."]
  ]
 },
 faq: [
  ["What if I have almost no texts of my own?", "Everyone who speaks has a voice, even if they write little. Record a few voice messages on your blog’s topics, as if explaining to a friend, and transcribe them. Your work emails, replies to clients and comments will also do. You can ask ChatGPT to interview you on a topic and analyze the style of your answers. After a few weeks, add your first published texts that you’re happy with to the guide."],
  ["Is it honest to publish a text written with a neural network under my name?", "Honesty here rests on content and responsibility. If the thoughts, experience and facts are yours and the model helped with the wording, the text remains yours, and you’re responsible for every word in it. It’s dishonest to present stories that never happened as personal experience or to publish unverified claims. Separately, follow platform rules and your employer’s or client’s requirements on disclosing the use of neural networks."],
  ["Won’t the guide make all my texts the same?", "The guide sets the manner, while variety comes from content: different ideas, stories, pillar formats. If texts start sounding like carbon copies, overly rigid rules like “always start with a question” are usually to blame. Rephrase them as preferences and provide several different sample openings. A living person’s voice is recognizable but not monotonous, and the guide should allow for that."]
 ]
});
Q([
 ["Почему нейросеть по умолчанию пишет шаблонно?", ["Она плохо обучена", "Она подбирает самые вероятные слова для задачи", "Она устала", "Она всегда копирует одного автора"], 1, "Описание слоёв голоса и образцы сужают выбор модели."],
 ["Что сильнее всего работает в стилевом гиде?", ["Список прилагательных", "Отрывки-образцы из ваших текстов", "Название гида", "Его объём"], 1, "Образцы позволяют модели увидеть рисунок фраз, а не догадываться."],
 ["Что делать, когда в генерации встретилась чужая для вас фраза?", ["Игнорировать", "Добавить её в список запретов", "Сменить модель", "Удалить весь текст"], 1, "Через пару недель пополнения гид становится точным."],
 ["Чего нельзя позволять модели придумывать в вашем голосе?", ["Длину предложений", "Личные истории и опыт от первого лица", "Абзацы", "Синонимы"], 1, "Выдуманные истории от первого лица разрушают доверие быстрее шаблонного стиля."]
]);
