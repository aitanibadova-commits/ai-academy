S({
 lead: "Content pillars are a short list of recurring topics your content is made of. They answer the question “what do I write about and why” before the first post appears. With them, a neural network stops producing random ideas and starts working for your audience and your goal.",
 hook: "You open ChatGPT and type: “Come up with post ideas about fitness.” You get twenty topics, half of which everyone already has, and the other half don’t suit your readers. A week later you’re sitting in front of a blank screen again. The problem isn’t ideas — it’s that your content has no framework.",
 learn: [
  "Build a set of four to six pillars tied to the audience’s needs and the author’s goals",
  "Describe each pillar with a card: goal, format, tone, sample headline",
  "Use ChatGPT to find audience questions and test pillars for viability"
 ],
 s: [
  ["What a pillar is", "A pillar is a recurring type of material with a clear purpose. For example, “Mistake of the week,” “A follower’s question,” “Behind the scenes.” A pillar has a fixed form, so each new installment doesn’t have to be invented from scratch. Readers quickly get used to it too: they know a practical breakdown comes on Wednesdays and look forward to it."],
  ["Start with the audience", "Pillars are born not from what the author wants to say but from what readers come with. Write down who your reader is, what their tasks, fears and frequent questions are. If there’s little data, collect it from comments, direct messages and customer questions. This raw material is far more valuable than any collection of “trending topics.”"],
  ["ChatGPT as an interviewer", "Ask the model not to invent topics but to ask you questions. For example: “You’re a content strategist. Ask me one question at a time about my audience, my product and my goals until you’ve gathered enough for a set of content pillars.” This way the model draws out knowledge of yours that isn’t on the internet. The answers then become context for the next step."],
  ["Four roles of content", "It’s convenient to check pillars by role. Value — the material solves a reader’s problem. Trust — it shows your experience, process and results. Engagement — it gives a reason to reply, argue or share. Sales — it explains how to work with you. If all pillars are about value, people read you but don’t know you. If almost all are about sales, people stop reading."],
  ["The pillar card", "Describe each pillar with a short card: name, goal for the reader, goal for the author, format, tone and two or three sample headlines. The card isn’t for show. You’ll paste it into the prompt when you ask the neural network to write the next installment, and the model will immediately understand what’s expected."],
  ["Testing for a supply of topics", "A good pillar survives a long life. Ask ChatGPT to suggest twenty topics for each pillar, taking your audience into account. If the model quickly starts repeating itself or drifts into platitudes, the pillar is too narrow or too vague. Then it’s worth broadening it, merging it with a neighbor or rephrasing its purpose."],
  ["Fewer, but regular", "Beginners want ten pillars right away. In practice, four to six well-described pillars give more than ten you don’t have time to keep up. Start small, and after a month see which pillars get a response and which are written with effort. A set of pillars is a working tool; it’s normal to revise it."]
 ],
 sx: [
  ["Pillars for different formats", "One pillar can live in several formats: a long post, a short video, a carousel. In the pillar card, note the main format and acceptable variations. This will come in handy in the course’s later modules, when you turn the same material into text, a script and a voiceover."]
 ],
 viz: [
  {kind: "flow", title: "How to build content pillars with a neural network", steps: ["Describe the audience: tasks, questions, fears", "ChatGPT asks clarifying questions", "Group topics into four to six pillars", "Describe each pillar with a card", "Test the supply of topics: 20 ideas per pillar"]},
  {kind: "code", title: "Prompt: a draft set of pillars", text: "You are a content strategist for an expert blog.\nAudience: [who the reader is, their tasks and frequent questions]\nMy goal: [trust, leads, course sales, etc.]\nSuggest five pillars. For each, state:\n1) the name;\n2) why the reader needs it;\n3) why I need it;\n4) its role: value, trust, engagement or sales;\n5) the format and three sample headlines.\nDon’t suggest generic topics that would suit any blog."},
  {kind: "table", title: "A pillar card", head: ["Field", "Example"], rows: [["Name", "Mistake of the week"], ["Goal for the reader", "Learn about a mistake and how to avoid it"], ["Goal for the author", "Show expertise"], ["Format and tone", "A post up to 1,500 characters, calm and direct"], ["Sample headlines", "“Why the client goes quiet after a proposal”"]]}
 ],
 cs: {
  title: "Example: a private psychologist’s blog",
  before: "The author asked the neural network for “post ideas” and published everything: quotes, tips, personal thoughts. Readers didn’t know what to expect from the blog, and she spent a long time looking for a topic every time.",
  after: "Through a dialogue with ChatGPT they gathered clients’ questions and identified five pillars: “Myth of the week,” “A question from practice,” “A five-minute exercise,” “How a session works,” “Bookshelf.” A card was made for each.",
  result: "Topics now come from the cards, and the prompt for each post is shorter and more precise. The blog became recognizable: readers have favorite pillars."
 },
 err: [
  "Pillars from the author’s head rather than from the audience’s questions and needs",
  "All pillars about one thing: only value or only sales",
  "Too many pillars at once — half can’t be kept up regularly",
  "A pillar without a card: it has to be explained in the prompt every time"
 ],
 why: "Without boundaries, a neural network produces the most probable — that is, the most generic — ideas. A set of pillars gives it a frame: for whom, about what and for what purpose. The pillar card works as ready-made context, so each new generation hits the right audience and tone instead of starting from zero.",
 q: [
  ["What is a content pillar?", ["A single viral post", "A recurring type of material with a clear purpose and fixed form", "A list of hashtags", "A publishing schedule"], 1, "A fixed form means each installment doesn’t need to be invented from scratch."],
  ["Where should pillars come from?", ["Trending topics", "The audience’s questions, tasks and fears", "Competitors’ blogs", "The model’s suggestions alone"], 1, "Questions from comments and customers are more valuable than any collection of trends."],
  ["What happens if almost all pillars are about sales?", ["Sales grow", "People stop reading", "Nothing changes", "Engagement doubles"], 1, "Check pillars by role: value, trust, engagement and sales."],
  ["How do you test whether a pillar is viable?", ["Ask friends", "Ask the model for twenty topics and see whether it starts repeating", "Publish one post", "Count the words"], 1, "If the model quickly repeats itself, the pillar is too narrow or too vague."]
 ]
});
X({
 s: [
  ["Grouping questions by task", "Once raw audience questions are collected, it’s easy to sort them wrongly — by words rather than meaning. “How to start running” and “why I quit workouts after a week” sound different, but behind them is one task: building a habit. Ask ChatGPT to group the list not by topic but by the task the person is trying to accomplish, and to name each group with a verb. A group with a verb is almost ready to become a pillar, while a group of one or two questions is more likely a topic for the idea bank."],
  ["A name that needs no explanation", "A pillar’s name works as a promise. “Friday thoughts” says nothing to a new reader, while “Mistake of the week” immediately explains what’s inside and why to read it. Ask the model for ten names for each pillar and immediately discard those that need explaining. The test is simple: show the name to someone from your audience and ask what they expect to find there. If the answer matches the pillar card, the name works."],
  ["Your own angle in a crowded niche", "Almost any pillar already exists somewhere in your niche. That’s normal: what makes it unique isn’t the topic but the angle — your experience, your format, your position. Describe your pillars to the model and ask: “Which of these sound like any blog in this niche could run them? For each, suggest an angle that rests on my experience from the profile above.” If no angle can be found, the pillar rests on general knowledge, and readers have no reason to choose you."],
  ["Pillars that lead to one another", "A strong set of pillars isn’t a collection of separate columns but a path for the reader. Value introduces you, trust shows how you work, engagement gives a reason to start a conversation, and sales explains the next step. Think about where a reader might go after each pillar’s installment. For example, “A follower’s question” ends by inviting readers to ask their own, and “How a session works” addresses the fears that surfaced in those questions."],
  ["When it’s time to retire a pillar", "Pillars aren’t eternal. Signals for revision: installments are written with effort, topics have started repeating, and readers’ reactions are noticeably weaker than for neighboring pillars. You don’t have to close a pillar quietly, but don’t keep it out of a sense of duty either. Before replacing it, ask yourself what didn’t work: the reader’s task itself, the format or the delivery. Sometimes changing the format is enough, for example turning a long post into a short video, and the pillar comes back to life."],
  ["The pillar set as a document", "Keep your pillars in one place next to your style guide: all the cards on one page, below them a topic bank for each pillar and short notes on what worked. Such a document is easy to paste into a prompt in full when you ask the model for a content plan or a new installment. And when an assistant or editor joins the work, there’s no need to explain your logic from scratch: everything is written on one page."]
 ],
 walk: {
  title: "Walkthrough: content pillars for an English tutor’s blog",
  task: "An English tutor for adults runs a blog and wants more lesson inquiries. Posts currently come out chaotically: a grammar rule one day, a motivational quote the next. She has correspondence with students and a list of questions from trial lessons. The task is to build a set of four or five pillars and test it before launch.",
  steps: [
   ["Collecting raw questions", "We write down everything students asked about in correspondence and trial lessons, verbatim, the way they phrased it. The result is a long, messy list: about fear of speaking, time for lessons, grammar, TV series. We don’t tidy it up: the living wording will be useful for headlines later. Separately we write down her goal: more inquiries from adults who gave up the language long ago."],
   ["Grouping by task", "We give the list to ChatGPT, asking it to group the questions by the student’s task and name the groups with verbs. We get groups like “stop being afraid to speak,” “find the time,” “figure out where to start again.” We check by eye: the model may have merged different tasks into one group or invented a group that isn’t in the list. We fix such places by hand."],
   ["Assigning roles", "For each group we decide what role it plays. Fear of speaking is value and trust: short exercises and students’ stories, with their permission. Lack of time is value. We separately add a sales pillar, “How the first lesson works,” because the questions show a lot of anxiety about the unknown. We make sure not all pillars end up being about value."],
   ["Writing cards and names", "For each pillar we ask the model to fill in the card: goal for the reader, goal for the author, format, tone, sample headlines. We choose names from the options by the rule “clear without explanation”: “Speaking without fear” instead of an abstract “Courage.” We take the tone from the author’s style guide, if there already is one, so the cards don’t sound like someone else’s voice."],
   ["Stress-testing", "For each pillar we ask for twenty topics and see where the model starts repeating itself. Then we ask about the angle: which pillars sound like any tutor could run them. We rephrase one grammar pillar through the author’s experience: “A mistake almost all my adult students make.” The set of pillars is ready for the first content plan."]
  ]
 },
 faq: [
  ["What if there’s no audience yet and nowhere to get questions?", "Start with people similar to your future readers: acquaintances, colleagues, offline clients, members of niche communities. Five to seven short conversations are enough to see recurring tasks. Public discussions in the niche also work as a source of wording, as long as you take questions from them rather than other people’s texts. You can ask the model to play a reader, but such questions are a hypothesis worth checking with real people."],
  ["Should readers see the pillar names?", "Not necessarily, but it’s often useful. A recognizable name at the start of a post or on a cover tells regular readers what to expect and helps them find past installments, for example via a shared tag. If the platform or your style doesn’t suit labels, a pillar can live only in your plan: readers will recognize it by its fixed form and tone, and for you it remains a frame for prompts."],
  ["Can one pillar run differently on different platforms?", "Yes, and that’s normal practice. The pillar’s goal and the reader’s task stay the same, while the format and length change for the platform: a full post on the blog, a short version in a messenger, a video in a video feed. Note the main format and acceptable adaptations in the pillar card. Then the model, given the card, understands what changes from platform to platform and what must stay the same."]
 ]
});
Q([
 ["Что такое рубрика?", ["Один вирусный пост", "Повторяющийся тип материала с понятной задачей и постоянной формой", "Список хештегов", "График публикаций"], 1, "Постоянная форма избавляет от необходимости придумывать каждый выпуск с нуля."],
 ["Откуда должны браться рубрики?", ["Из трендовых тем", "Из вопросов, задач и страхов аудитории", "Из блогов конкурентов", "Только из предложений модели"], 1, "Вопросы из комментариев и от клиентов ценнее любой подборки трендов."],
 ["Что будет, если почти все рубрики про продажу?", ["Продажи вырастут", "Блог перестанут читать", "Ничего не изменится", "Вовлечение удвоится"], 1, "Рубрики стоит проверять по ролям: польза, доверие, вовлечение, продажа."],
 ["Как проверить, жизнеспособна ли рубрика?", ["Спросить друзей", "Попросить у модели двадцать тем и посмотреть, не начинает ли она повторяться", "Опубликовать один пост", "Посчитать слова"], 1, "Если модель быстро повторяется, рубрика слишком узкая или размытая."]
]);
