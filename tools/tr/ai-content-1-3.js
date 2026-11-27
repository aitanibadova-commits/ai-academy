S({
 lead: "A content plan turns your pillars into a schedule: what goes out, where and when. A neural network helps sketch a month of publications quickly, but the plan works only when it’s realistic for your time and tied to your goals. In this lesson we’ll build such a plan and learn to keep it alive.",
 hook: "You asked the neural network for a monthly content plan and got a beautiful table of thirty posts. You kept up the first week, skipped two days in the second, and by the third the table was forgotten. The plan was made for an ideal author who has no other work.",
 learn: [
  "Determine a realistic publishing rhythm and distribute pillars across the weeks",
  "Generate a content plan in ChatGPT as a table with the right columns",
  "Keep a topic bank and a reserve so the plan survives illness, vacations and urgent tasks"
 ],
 s: [
  ["Rhythm first, then topics", "Before asking the neural network for a plan, honestly count how many publications a week you can produce without strain. Account not only for writing but also for preparing visuals, video and replying to comments. Three posts a week consistently are better than daily posts that stop after ten days. This rhythm will become the main constraint in the prompt."],
  ["A pillar grid", "Distribute pillars by day of the week or by slot. For example, Monday — value, Wednesday — a story from practice, Friday — engagement. The grid removes the question “what do I publish today” and keeps the balance of roles we discussed in the previous lesson. The neural network then fills in ready-made cells rather than inventing the structure."],
  ["The plan’s columns", "A minimal set of columns: date, platform, pillar, topic, key idea, format and status. The most underrated column is the key idea. The topic “Résumé mistakes” says nothing, while the idea “A recruiter decides from the first lines, so start with results” is almost a finished post. Ask the model to fill in exactly that."],
  ["A prompt for the plan", "Give ChatGPT the pillar cards, the rhythm, the platforms and the month’s important dates. Ask for a table with the required columns and varied topics within each pillar. Add a restriction: topics must not repeat ones already published, and paste in the list of past topics. That way the plan won’t go in circles month after month."],
  ["Events and occasions", "A plan gets stronger when tied to the audience’s real life: the season, the start of the school year, a reporting period, your launch or webinar. List such occasions in the prompt yourself. Don’t ask the model to guess the dates of holidays and events in your industry — it may get them wrong. Enter verified dates by hand."],
  ["A topic bank and a reserve", "Besides the plan, keep a topic bank — a list of ideas that didn’t make the schedule. Replenish it from comments, customer questions and the neural network’s generations. Separately, prepare two or three evergreen pieces that don’t depend on a date. That’s the reserve for when something goes wrong, so the plan doesn’t collapse."],
  ["Batch work", "A plan lets you work in batches: write a week’s drafts in one sitting, make visuals in another, record video in a third. Switching between tasks takes a lot of energy, and the neural network is especially handy in batch mode: one session with one context, several pieces in a row in a consistent style."],
  ["The plan is a living document", "Once a week, look at the plan: what went out, what was postponed, what got a response. Move topics that didn’t work, add new occasions. Ask the model to help rebuild: give it the table with statuses and ask it to redistribute the remaining topics to the new rhythm. That’s faster than starting over."]
 ],
 sx: [
  ["One piece, several platforms", "If you run several platforms, add an adaptation column to the plan. The main piece goes out on the main platform, and its versions in other formats. Then one key idea feeds several channels at once, and the workload doesn’t grow in proportion to the number of platforms."]
 ],
 viz: [
  {kind: "flow", title: "From pillars to a monthly plan", steps: ["Determine a realistic publishing rhythm", "Lay out pillars across the week’s slots", "Enter occasions and important dates by hand", "ChatGPT fills the table with topics and ideas", "Check and rebuild the plan weekly"]},
  {kind: "code", title: "Prompt: a monthly content plan", text: "Here are my pillar cards: [paste]\nRhythm: 3 publications a week, Monday, Wednesday, Friday.\nPlatform: [name and format].\nThis month’s occasions: [dates and events I have verified].\nPast topics: [list], don’t repeat them.\nMake a 4-week plan as a table with the columns:\ndate | pillar | topic | key idea in one sentence | format.\nThe key idea must be a statement, not a topic."},
  {kind: "split", title: "Topic or key idea", bad: "Topic: “Résumé mistakes”", good: "Idea: “A recruiter decides from the first lines, so start your résumé with results, not duties”", note: "A key idea is half a finished post: it immediately shows what to write."}
 ],
 cs: {
  title: "Example: a small bakery’s channel",
  before: "The owner posted when she remembered, mostly photos of the display case. An attempt to follow a daily plan made by a neural network ended after a week.",
  after: "They set a rhythm of three times a week, a grid of three pillars, and entered seasonal occasions by hand. ChatGPT filled in the table with key ideas, and two evergreen posts went into the reserve.",
  result: "Posts go out on schedule even in busy weeks, because the plan is built for real time, and the reserve covers gaps."
 },
 err: [
  "A plan for an ideal author: a rhythm that can’t be sustained",
  "Only topics in the plan, no key idea — each post has to be invented again",
  "Trusting the model with event and holiday dates without checking",
  "Not passing the list of past topics — the plan repeats month after month"
 ],
 why: "A neural network is good at filling in structure but poor at judging your resources and real dates. When you set the rhythm, the grid and the occasions, and the model handles topic variety and phrasing the ideas, each does what it’s good at. The plan comes out both doable and rich.",
 q: [
  ["What should you determine before asking the model for a plan?", ["The color scheme", "A realistic publishing rhythm you can sustain", "The number of hashtags", "Competitors’ schedules"], 1, "Three posts a week consistently are better than daily posts that stop after ten days."],
  ["Why is the key idea column important?", ["It makes the table longer", "A key idea is half a finished post, unlike a bare topic", "Platforms require it", "It replaces the date"], 1, "“Résumé mistakes” says nothing; a stated idea shows what to write."],
  ["Who should enter event and holiday dates?", ["The model, by guessing", "You, by hand, after checking", "No one", "The platform"], 1, "The model may get the dates of holidays and industry events wrong."],
  ["Why keep a reserve of evergreen posts?", ["To post more often", "So the plan survives when something goes wrong", "For SEO", "To replace the plan"], 1, "Two or three date-independent pieces cover gaps without breaking the plan."]
 ]
});
X({
 s: [
  ["One goal for the month", "A plan without a goal becomes just a schedule. Before drawing up the plan, decide what you want to achieve this month: newsletter sign-ups, consultation requests, discussion in the comments, recognition for a new pillar. One main goal is enough. Put it into the prompt and ask the model to mark in the table which publications work toward that goal directly. If there are almost none, or they’re all in one week, the plan needs rebalancing."],
  ["The month’s story arc", "Publications are stronger when connected by a common line. Choose one big theme for the month and develop it through different pillars: value gives a technique, a story from practice shows it in action, engagement asks about readers’ experience, sales offers to go the path together with you. Ask ChatGPT to suggest three arc options and lay each out by week. Even if a reader sees only one post, the whole series works toward one idea."],
  ["A plan built backward from a date", "If the month has a launch, a webinar or an enrollment opening, build the plan in reverse. First put the event itself in the table, then the publications leading up to it: the problem it will address, a story, handling doubts, an announcement, a reminder. Ask the model to place these steps backward from the date and leave regular pillar installments between them. That way the build-up doesn’t turn into nonstop advertising."],
  ["Statuses and deadlines", "The status column only works when the stages are clear. A convenient chain: idea, thesis, draft, visual, ready, published. For each publication, set an internal ready-by date a few days before it goes out. This margin saves you when something goes wrong. Once a week, look at the column: if the nearest publications are still at “idea,” that’s a signal to use reserve material rather than writing the night before."],
  ["The model as a reviewer", "It’s useful to hand the finished plan to the model for review in a separate request. Ask it to find similar publications in a row, a skew of roles in some week, topics that nearly duplicate each other and complex formats placed on busy days. Say directly: “Don’t rewrite the plan; output a list of problems with references to dates.” You make the decisions about moving things, because only you know your calendar."],
  ["A table that’s easy to work with", "Ask the model to output the plan in a form that’s easy to move to wherever you keep it: a spreadsheet, a task board, notes. For a spreadsheet, delimited markup such as CSV is convenient, since it can be pasted without retyping. Keep column names the same from month to month. Then past plans are easy to compare, and the list of already published topics for the next prompt can be gathered in a minute."]
 ],
 walk: {
  title: "Walkthrough: a monthly plan with a challenge launch",
  task: "A fitness trainer runs a blog and at the end of the month opens enrollment for an online morning-exercise challenge. He can post three times a week, he has four pillars, and his last launch was remembered by followers as a stream of ads. He needs a four-week plan that leads up to the launch without pressure.",
  steps: [
   ["Fixing the framework", "We write down what the author himself sets: the month’s goal — challenge sign-ups, the rhythm — three posts a week, the enrollment date, four pillar cards and the list of past months’ topics. Separately we mark weeks when the trainer has many live sessions: only simple formats go there. We don’t trust the model with this framework; we give it to the model ready-made."],
   ["Choosing the arc", "We ask ChatGPT for three month-long arc options related to morning exercise. We choose the line “from excuses to habit”: week one is about why it’s hard to start in the morning, week two about short exercises, week three stories of people already doing it, with their consent, and week four the invitation to the challenge. The arc immediately suggests the key ideas."],
   ["Placing the launch and working backward", "We enter the enrollment date in the table and ask the model to place the lead-up publications backward from it: an answer to a common doubt, a description of the challenge format, an announcement, a last-day reminder. Regular pillar installments stay between them. We check that there are fewer selling posts than value posts and that they don’t come in a row."],
   ["Filling in the table", "Now we ask for the full plan as a table with the columns: date, pillar, topic, key idea, format, link to the goal, status. We add a ban on repeating topics from the past months’ list. We ask for key ideas to be phrased as statements. Each publication gets an internal ready-by date a few days before it goes out."],
   ["Checking and building a safety net", "In a separate request we ask the model to find problems in the plan: similar posts in a row, a skew toward advertising, complex formats in busy weeks. We accept two fixes and reject one. Finally we add two evergreen reserve pieces on exercise technique. If a week falls apart, the reserve covers the gap and the line toward the launch is preserved."]
  ]
 },
 faq: [
  ["How do I respond to news and occasions that aren’t in the plan?", "Leave flexible slots in the plan: for example, one publication a week without a fixed topic. If a strong occasion comes up, it goes there. If not, a piece from the topic bank goes out. When an occasion is so important that it displaces a planned post, move the displaced piece rather than deleting it. Ask the model to rebuild the rest of the plan to account for the move while keeping the month’s arc."],
  ["What’s the best time to publish?", "There’s no universal answer: it all depends on the platform and your particular audience’s habits. Start with a time convenient for you and stick to it so readers get used to the rhythm. Then look at the platform’s built-in analytics: it usually shows when your followers are active. Change the time deliberately and one step at a time, so you understand what affected the response."],
  ["How far ahead does it make sense to plan?", "For most authors, a detailed month plus the following month in broad strokes works well: goal, arc, important dates. A detailed six-month plan almost always goes stale, because occasions, readers’ interests and your tasks change. The exception is big events like a launch, whose preparation is best sketched out in advance and then built into the monthly plan."],
  ["How do I keep a shared plan if several people write?", "Add an owner column and agree on a single style guide and pillar cards: then texts by different authors sound consistent. Ready-by dates are especially important in this case, because a review step appears between draft and publication. The model can help distribute topics among authors if you list who is strong at what, but the final distribution is better discussed together."]
 ]
});
Q([
 ["Что нужно определить до того, как просить у модели план?", ["Цветовую гамму", "Реальный ритм публикаций, который вы выдержите", "Число хештегов", "График конкурентов"], 1, "Лучше три поста в неделю стабильно, чем ежедневные, которые оборвутся через десять дней."],
 ["Почему колонка «ключевая мысль» важна?", ["Она удлиняет таблицу", "Ключевая мысль — половина готового поста, в отличие от голой темы", "Её требуют площадки", "Она заменяет дату"], 1, "«Ошибки в резюме» ничего не говорит, а сформулированная мысль показывает, что писать."],
 ["Кто должен вносить даты событий и праздников?", ["Модель наугад", "Вы, вручную, после проверки", "Никто", "Площадка"], 1, "Модель может ошибиться в датах праздников и событий вашей отрасли."],
 ["Зачем держать резерв вечнозелёных материалов?", ["Чтобы публиковать чаще", "Чтобы план выдерживал ситуации, когда что-то пошло не так", "Для SEO", "Чтобы заменить план"], 1, "Два-три материала без привязки к дате закрывают пропуски, не ломая план."]
]);
