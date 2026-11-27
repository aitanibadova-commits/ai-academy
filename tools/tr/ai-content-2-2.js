S({
 lead: "A good post with a neural network isn’t written with one button but in several steps: thesis, material, outline, draft, polishing. Each step is short, but skipping any of them makes the text empty. In this lesson we’ll walk through a process where you’re responsible for meaning and facts, and ChatGPT for structure and speed.",
 hook: "You type “write a post about burnout” into ChatGPT and get a neat text with five tips the reader has seen a hundred times. You add “make it more interesting” — exclamation marks and metaphors appear, but no more substance. The model isn’t to blame: it was given neither an idea nor material.",
 learn: [
  "Formulate a post’s thesis and gather material before generating text",
  "Get an outline and several headline and opening options from ChatGPT",
  "Write articles in parts and adapt one idea to different platforms"
 ],
 s: [
  ["Thesis before text", "Start with one sentence: what the reader should understand or do after the post. Not “a post about burnout” but “burnout often starts not with overwork but with losing control over tasks.” The thesis is the key idea from the content plan, refined into a statement. If you can’t formulate it, it’s too early to write."],
  ["You provide the material", "The model knows the general; a post’s value is in the particular. Before generating, write down as bullet points what only you have: a case from practice, an observation, a mistake, a number from your experience, an answer to a client. Five to seven points are enough. This material is what will set your text apart from a thousand similar ones, and it’s exactly what you mustn’t let the neural network invent."],
  ["Outline first", "Don’t ask for a finished text right away. Ask for an outline: what parts the post consists of, what idea each part carries and which point of your material goes there. An outline can be fixed in a minute, while rewriting a finished text takes a long time. When you’re happy with the structure, the draft based on it comes out with almost no edits."],
  ["The opening decides", "The first lines determine whether the post gets read to the end. Ask the model for five versions of the first paragraph using different techniques: a question, an unexpected statement, a scene from life, a reader’s mistake, the conclusion up front. Choose one or combine two into your own. The same technique works for article headlines: generate options and choose, rather than accepting the first."],
  ["A draft with style", "For the draft, assemble the prompt from ready-made blocks: the style guide from the author’s voice lesson, the pillar card, the thesis, the material and the approved outline. Specify the length and platform. In such a prompt there’s almost nothing to guess, so the text immediately sounds closer to you. Ask the model not to add facts that aren’t in the material."],
  ["Articles in parts", "Don’t generate a long article in one request. First an outline with subheadings, then each section separately, with a reminder of the article’s thesis and what’s already been written. That way sections come out even in depth, and you check each one along the way. At the end, ask the model to read the whole article and find repetitions and gaps in logic."],
  ["One idea, different platforms", "A finished post is easy to adapt: a short version for a messenger, a five-slide carousel, a newsletter text. Ask for an adaptation that accounts for the format: “keep the thesis and the example, cut to three paragraphs, the first line must work without context.” Adaptation isn’t trimming but rebuilding for how people read on a particular platform."]
 ],
 sx: [
  ["The call to action", "Every post ends with a next step for the reader: answer a question, save it, try an exercise, sign up. The step should follow from the pillar: value leads to saving, engagement to a comment, sales to an inquiry. Ask the model for three gentle options and drop any that sound like pressure."]
 ],
 viz: [
  {kind: "flow", title: "A post with a neural network in five steps", steps: ["Thesis: one statement for the reader", "Material: 5–7 points from your experience", "Outline: the post’s parts and each part’s idea", "Opening: 5 options, choose the best", "A draft from the outline with the style guide"]},
  {kind: "code", title: "Prompt: a post draft from an outline", text: "[Author’s style guide]\nPillar: [pillar card]\nThesis: burnout often starts with losing control over tasks.\nMaterial (use only this; don’t add facts):\n- [a case from practice]\n- [an observation]\n- [advice that worked]\nOutline: [approved outline]\nWrite a post for [platform], up to 1,500 characters.\nFirst paragraph — option 3 of those suggested.\nEnd with one question to the reader."},
  {kind: "split", title: "A request without an idea and with one", bad: "Write a post about burnout. Make it interesting.", good: "Thesis: burnout starts with losing control.\nMaterial: three of my points from practice.\nFirst suggest a 4-part outline; don’t write the text yet.", note: "You don’t ask for interest — you build it in with the thesis and material."}
 ],
 cs: {
  title: "Example: an HR consultant’s post",
  before: "The request “write a post about interviews” produced a list of generic tips. The author edited every phrase and still published the text unsure whether her readers needed it.",
  after: "She formulated a thesis, wrote down three cases from her practice, approved a four-part outline and chose an opening from five options. The draft was written with her style guide.",
  result: "The post rests on her experience and sounds like her. Edits came down to a couple of phrases, and a carousel came out of the same material right away."
 },
 err: [
  "Asking for a finished text without a thesis — the model picks the most generic idea",
  "Not providing your own material, so the model fills the post with platitudes or inventions",
  "Generating a long article in one request — by the end the text loses depth",
  "Accepting the first headline and opening instead of choosing from options"
 ],
 why: "The quality of a text is determined by what goes into it. The thesis sets the direction, your material provides unique content, and the outline fixes the logic before the words appear. The model is left with what it does well: presenting what it’s given coherently and quickly. Generating opening options adds choice where the first version is rarely the best.",
 q: [
  ["What should come before generating a post?", ["Choosing a color scheme", "A thesis — one statement of what the reader should understand or do", "Hashtags", "A finished headline"], 1, "If you can’t formulate the thesis, it’s too early to write."],
  ["Why provide your own material in the prompt?", ["To make the prompt longer", "It sets the text apart, and the model mustn’t invent it", "The model requires it", "To save time"], 1, "Cases, observations and numbers from your experience are the post’s value."],
  ["Why ask for an outline before the text?", ["Outlines are prettier", "An outline can be fixed in a minute, while rewriting a text takes long", "The model can’t write without one", "Platforms require it"], 1, "When the structure is right, the draft comes out with almost no edits."],
  ["How should a long article be generated?", ["In one request", "Outline first, then each section separately with a reminder of the thesis", "Only the conclusion", "Backward from the end"], 1, "Sections come out even in depth, and each can be checked along the way."]
 ]
});
X({
 s: [
  ["Ready-made post frameworks", "Many posts are built on a few proven schemes. Mistake, cause, how to fix it. Myth and what’s really true. Story, twist, takeaway. A reader’s question, a short answer, a breakdown. A principle and three examples of applying it. When you ask for an outline, name the framework explicitly: “Build the outline on the scheme mistake — cause — fix.” That way the outline is predictable, and variety comes from switching frameworks from post to post, not from the model’s random decisions."],
  ["Material through an interview", "Sometimes you have a thesis but the material won’t come: it feels like there’s nothing to say. Then flip the roles. Ask ChatGPT to ask you five questions about the thesis, one at a time, and to probe if an answer is generic: “Give a case,” “What happened next,” “How did it end.” Answer by voice or briefly in text. In ten minutes you’ll have material points that aren’t in anyone else’s post, because they come from your practice."],
  ["Where an example is needed", "General statements make a text empty, even if they’re true. After the draft, ask the model to mark all the phrases that sound like advice from any blog and, for each, ask you which example from your material supports it. Don’t ask the model to invent an example itself: it will compose a plausible but made-up story. If there’s no suitable example, it’s better to remove the phrase than to leave it unsupported."],
  ["An article headline for search", "A post lives in the feed for a few days, while an article on a website can draw search traffic for years. So its headline is worth phrasing the way people type their question into a search bar, not as a witty pun. Ask the model to suggest phrasings a reader might search for your topic with, then check them in search suggestions and query statistics services. The model guesses phrasings but doesn’t know how often they’re actually searched."],
  ["Length: paragraphs instead of characters", "Models are poor at counting characters and words: asking for a specific character count often gives a text noticeably longer or shorter. It’s more reliable to set length through structure: “four paragraphs of two or three sentences” or “no more than one example per section.” Check the exact count with your text editor’s counter. If the text is too long, ask to shorten a specific part rather than the whole post at once."],
  ["A library of your own prompts", "When a pillar post turns out well, save the prompt that led to it next to the pillar card. Mark the variable parts: thesis, material, platform, framework. In a couple of months you’ll have a set of prompts for each pillar, and a new installment starts not from a blank page but from filling in the blanks. Update a prompt when you find wording that eliminates a recurring edit."]
 ],
 walk: {
  title: "Walkthrough: an article for a drawing school’s blog",
  task: "A drawing school for adults wants a website article for people who have long dreamed of starting to draw but fear it’s too late and they have no talent. The author has no ready material, but there is a teacher with many years of experience teaching adults. The article must be useful and honest, not an ad for the course.",
  steps: [
   ["Thesis and reader", "We formulate the thesis: “What holds an adult beginner back isn’t a lack of talent but inflated expectations of their first drawings.” We describe the reader: an adult who has wanted to for a long time, fears looking silly, doesn’t know where to start. We decide that after the article they should do one simple exercise at home. We write this at the top of the prompt as the frame for all subsequent steps."],
   ["Material through an interview", "We give ChatGPT the thesis and ask it to interview the teacher: one question at a time, with follow-ups. The teacher answers by voice, and we transcribe. Living details appear in the answers: what adults usually say at the first class, which exercise removes the fear, which mistake comes up most often. This is the core of the article; it can’t be replaced with generic tips."],
   ["Headline and outline", "We ask for headline options in the form of questions a reader might search with, and check them in search suggestions. Then we ask for an outline with subheadings on the framework “the fear, where it comes from, what’s really true, a first exercise.” We tie points from the interview to each section. We revise the outline until each part rests on a specific answer from the teacher."],
   ["Sections one at a time", "We generate each section separately, each time reminding the model of the thesis, the reader and what’s already written. Length is set in paragraphs, not characters. After each section we ask it to mark phrases not supported by the material, and either find an example from the interview or delete the phrase. The teacher checks the exercise description: it mustn’t contain errors, or the reader will be disappointed on the very first evening."],
   ["Assembly and adaptation", "We assemble the whole article and ask the model to find repetitions and logic gaps between sections. We end with a gentle next step: try the exercise and, if they like, come to a trial class. From the same article we make a short social post with one takeaway and a link to the full text. Before publication, the article goes through the editing we’ll discuss in the editing lesson."]
  ]
 },
 faq: [
  ["Can I give the model other people’s articles as a sample?", "Someone else’s text can be used for analysis: ask the model to describe how the structure works, which framework is used, what holds attention. Then apply the technique to your own material. Copying or closely paraphrasing someone else’s article isn’t allowed: it violates the author’s rights and makes your piece derivative. Let your own texts remain the style sample, and others’ texts a source of techniques."],
  ["How many headline and opening options should I ask for?", "Five to ten options using different techniques are usually enough. Fewer and there’s nothing to choose from; more and the options start repeating while you get tired of comparing. It’s more useful to ask for different techniques than simply more items. If none fit, don’t ask for ten more of the same; clarify the task: whom the headline is for, what emotion it should evoke, which word must be in it."],
  ["How do I know a post is ready for editing?", "Check three things. The thesis can be retold in one sentence after reading. Every claim rests on your material, not on general words. The first line works without context, meaning it’s clear to someone who saw the post in the feed by chance. If all three hold, the draft is ready for editing. If not, go back to the outline: polishing the style won’t fix a problem of substance."]
 ]
});
Q([
 ["Что должно появиться до генерации поста?", ["Выбор цветовой гаммы", "Тезис — одно утверждение о том, что читатель поймёт или сделает", "Хештеги", "Готовый заголовок"], 1, "Если тезис не формулируется, писать пока рано."],
 ["Зачем давать в промпте свой материал?", ["Чтобы промпт был длиннее", "Он отличает текст от похожих, и его нельзя доверять придумывать модели", "Этого требует модель", "Чтобы сэкономить время"], 1, "Случаи, наблюдения и цифры из вашего опыта — ценность поста."],
 ["Зачем просить план до текста?", ["Планы красивее", "План легко поправить за минуту, а переписывать текст долго", "Модель без плана не пишет", "Так требуют площадки"], 1, "Когда структура устраивает, черновик получается почти без правок."],
 ["Как генерировать длинную статью?", ["Одним запросом", "Сначала план, затем каждый раздел отдельно с напоминанием тезиса", "Только заключение", "С конца к началу"], 1, "Разделы получаются ровными по глубине, а каждый можно проверить по ходу."]
]);
