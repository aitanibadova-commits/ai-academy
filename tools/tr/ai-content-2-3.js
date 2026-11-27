S({
 lead: "A script is a video plan in which the text and the picture are conceived together. A post can be reread, but a viewer watches a video once and doesn’t control its pace. So a script has its own rules: a strong opening, one idea, short blocks and an understanding of what’s on screen at every moment.",
 hook: "You take a successful post, ask the neural network to “turn it into a video script” and get the same post split into paragraphs. You record it — and the video feels drawn out, viewers leave in the first seconds, and the screen shows the same face the whole time. Text for reading and a video script are different genres.",
 learn: [
  "Build a script for short and long videos on a clear structure",
  "Write a script in two columns: what’s heard and what’s seen on screen",
  "Get hook options from ChatGPT and check the running time before shooting"
 ],
 s: [
  ["One idea per video", "A short video can hold one idea; a long one, one topic with several steps. Before the script, formulate what the viewer should take away. If there are three ideas, that’s three videos, not one. The neural network readily crams everything it knows about the topic into a script, so limit it directly in the prompt: one idea, one example, one call to action."],
  ["A hook at the start", "The first seconds decide whether the viewer stays. A hook promises value, creates a question or shows the result before the explanation. Ask ChatGPT for ten first-line options for your idea using different techniques: an unexpected fact from your practice, a common mistake, a question, a before-and-after result. Pick two and test them out loud."],
  ["Script structure", "A working scheme for a short video: hook, problem, solution or steps, result, call to action. A long video adds an introduction with a promise, content blocks with interim conclusions and a wrap-up. Each block is a few sentences, no more. Ask the model to mark up the script by block so you can see where it sags."],
  ["Two columns", "Write the script in two columns: on the left what’s heard, on the right what’s seen. The picture shouldn’t simply duplicate the words. If you say “three mistakes,” a counter can appear on screen; if you talk about a result, an example of the result. Ask ChatGPT to suggest visuals for each block: a shot, on-screen text, a cutaway or a generated scene."],
  ["Changing the picture", "A static shot quickly gets tiring. In the right column, plan shot changes, cutaways, captions, close-ups of details. Some cutaways can be generated in Kling or Runway — we’ll get to that in the next module. Already at the script stage, mark which shots will be filmed, which generated and which assembled from screen recordings and graphics."],
  ["Running time", "A video’s length depends on speaking pace, and everyone’s pace is different. The most reliable method is to read the script aloud with a timer at your normal pace. If it runs over, ask the model to shorten a specific block, not the whole text: “cut the solution block in half, keep the example.” Cut introductions and repetitions first."],
  ["A script for voiceover", "If the video will be voiced with speech synthesis, the script needs extra preparation: numbers, abbreviations, stress, pauses. More on that in the voice module. At the script stage one rule is enough: each sentence should be easy to say in one breath and understandable without the visuals."]
 ],
 sx: [
  ["A script from a post", "To turn a post into a script, don’t ask it to “rework” the post. Give the model the post’s thesis and material and ask it to build a new video structure: a hook, blocks and visuals. That produces a standalone script rather than text read aloud, and one idea works both in the feed and in video."]
 ],
 viz: [
  {kind: "flow", title: "The structure of a short video", steps: ["Hook: a question, a mistake or a result", "Problem: why it matters to the viewer", "Solution: steps or one key technique", "Result: what will change", "Call to action: one action"]},
  {kind: "table", title: "A two-column script", head: ["Block", "Heard", "Seen on screen"], rows: [["Hook", "“You spend an hour on something that takes a minute”", "Close-up: a clock, then a timer on screen"], ["Problem", "Why routine eats the day", "A sped-up desktop recording"], ["Solution", "One technique, step by step", "A screen recording and numbered step captions"], ["Call to action", "Save this and try it today", "A final slide with the technique"]]},
  {kind: "code", title: "Prompt: a short video script", text: "You are a writer of short educational videos.\nThe video’s idea: [one statement].\nMaterial: [my example and steps].\nViewer: [who they are and what they know].\nFirst give 10 first-line options using different techniques.\nThen the script as a table: block | narrator text | what’s on screen.\nBlocks: hook, problem, solution, result, call to action.\nShort sentences, no jargon.\nFor each shot, mark: filmed, generated or graphics."}
 ],
 cs: {
  title: "Example: a video for a home renovation channel",
  before: "The author read a post about choosing paint into the camera. The video came out long, with a thirty-second introduction and no change of picture, and viewers left right at the start.",
  after: "With ChatGPT they chose one idea and a hook about a common mistake, laid out the script in two columns, planned close-ups and a couple of generated cutaways, and trimmed the text against a timer.",
  result: "The video became short and dynamic: every phrase is supported by a picture, and the idea is clear from the first seconds."
 },
 err: [
  "Reading a post aloud instead of a script — no hook and no change of picture",
  "Cramming several ideas into one short video",
  "Writing only the narrator text and inventing visuals during editing",
  "Estimating length by eye instead of reading aloud with a timer"
 ],
 why: "Video is perceived linearly: the viewer can’t go back to the start of a paragraph, so they need one clear idea and a reason to stay in the first seconds. Two columns force you to think about the picture at the same time as the text, and editing follows the plan instead of rescuing the video after the fact.",
 q: [
  ["How many ideas can a short video hold?", ["As many as possible", "One idea", "Exactly three", "It doesn’t matter"], 1, "If there are three ideas, that’s three videos, not one."],
  ["What is a two-column script?", ["Text in two languages", "What’s heard on the left, what’s seen on screen on the right", "Two versions of the script", "Script and comments"], 1, "The picture shouldn’t simply duplicate the words."],
  ["How do you check a video’s running time reliably?", ["Count words by eye", "Read the script aloud with a timer at your normal pace", "Ask the model", "Look at the file size"], 1, "Speaking pace varies, so reading aloud is the most reliable method."],
  ["What should you do if the script runs too long?", ["Speak faster", "Ask the model to shorten a specific block, cutting introductions and repetitions first", "Delete the hook", "Leave it as is"], 1, "Shortening a specific block keeps the important parts, such as the example."]
 ]
});
X({
 s: [
  ["From written to spoken", "Even a good script often sounds as if it’s being read. The cause is written constructions: participial phrases, long lists, words like “aforementioned” and “utilize.” In a separate request, ask the model to turn the narrator text into speech: “Rewrite it the way a person explains this to a friend out loud. Short phrases, verbs instead of nouns, you can start with ‘look’ or ‘so here’s the thing.’ Don’t change the meaning or the order of the blocks.” Then read the result aloud and remove what isn’t you."],
  ["A promise that holds to the end", "A hook holds the first seconds, but the viewer needs a reason to watch to the end. An open loop works: at the start you promise an answer or result, and you reveal it fully closer to the end. For example: “At the end I’ll show the technique that saves me the most time.” Short bridges between blocks help: “But that’s only half the problem.” Ask the model to suggest bridges between blocks, and be sure to check that the promise is kept in the end."],
  ["On-screen text works without sound", "Videos are often watched with the sound off, on public transport or in a queue. So in the script’s right column, plan on-screen text separately. It’s not a transcript of the speech but short anchor phrases: the key idea, the step number, the wrap-up. The check is simple: read only the “seen on screen” column. If it makes clear what the video is about, the script will survive viewing without sound. Subtitles for the speech are a separate layer added during editing."],
  ["Long video: chapters", "For a long video, the script should be divided into chapters, each with its own small promise and conclusion. Viewers may skip around, so each chapter should make sense on its own. Ask the model to split the script into chapters and give each a short title — useful both for a caption and for the video description. At the start of the video, briefly say what’s coming: this promise helps the viewer decide whether to stay."],
  ["An ending without “that’s all”", "The last seconds are remembered, yet they’re often spent on goodbyes. A strong ending returns to the hook and closes it: if there was a mistake, show the result without it; if there was a question, give the answer. Then one action for the viewer, linked to the video: try the technique, save it, ask a question in the comments. Ask the model for three ending options, each no longer than two sentences, and choose the one that sounds most natural in your voice."],
  ["The script as a shot list", "When the script is ready, the right column becomes a working list. Ask the model to move all shots into a separate table with notes: film, generate or build from graphics, where to film, what the shot needs. This is the list for the shooting day and for generating cutaways. It shows what can be filmed in one go and what needs separate preparation, so editing doesn’t get stuck on a forgotten shot."]
 ],
 walk: {
  title: "Walkthrough: a short video about sorting email in the morning",
  task: "The author of a personal productivity channel wants a short vertical video based on his post about sorting work email in the morning in a few minutes. The video will feature a talking head and screen recordings. Previous videos sounded like a post being read aloud, and viewers left early. The task is a shoot-ready script.",
  steps: [
   ["The idea and the viewer", "From the post we take one idea: “Email is sorted not by reading but by triaging into three actions.” The post’s other tips are saved for other videos. We describe the viewer: an office worker whose morning starts with a full inbox. We give the model the thesis, the post’s material and the viewer, but not the whole post, so it builds a new structure rather than retelling the text."],
   ["The hook and the loop", "We ask for ten first-line options using different techniques. We read them aloud and choose a hook about a common mistake: “If you open every email one by one in the morning, you’re losing time.” We immediately add a promise: “At the end I’ll show the rule that decides what to do with an email in a second.” We fix this promise in the script so it isn’t lost during editing."],
   ["Two columns and on-screen text", "We ask for the script as a table: block, narrator text, what’s on screen, on-screen text. On the left, short conversational phrases; on the right, a screen recording of an inbox with blurred addresses and subjects, and large captions with the action number. We check the on-screen text column separately: from it alone it should be clear what the three actions are and in what order."],
   ["Spoken language and a timer", "In a separate request we turn the narrator text into speech and read it aloud with a timer at our normal pace. The video runs longer than needed. We ask the model to shorten only the problem block, keeping the example, and remove a repetition in the ending. We read it aloud again: now the phrases don’t trip the tongue and fit the time."],
   ["The ending and the shot list", "The ending returns to the promise: we show the rule in one phrase and as a caption, then one call to action — try it tomorrow morning and share in the comments how it went. As a last step we move the shots into a separate list: film the talking head, record the screen on a test inbox without real emails, prepare three captions. The script is ready to shoot."]
  ]
 },
 faq: [
  ["Should a script be written word for word or as bullet points?", "It depends on how comfortable you are on camera. If you read from a teleprompter or voice the video with speech synthesis, you need a word-for-word text written in spoken language. If you speak freely to the camera, bullet points by block are more convenient, with only the hook and the ending written out word for word: they’re the most important and must sound exact. In both cases the right column is written out in detail, or visuals will have to be invented during editing."],
  ["How long should a short video be?", "There’s no single right length: requirements and viewer habits differ between platforms and change, so check the current rules where you publish. A practical rule: the video should be exactly long enough to convey one idea without filler. If you feel like speeding up while reading aloud, that’s a signal to cut. Compare your videos’ retention in the platform’s built-in analytics."],
  ["Can I borrow the structure of other people’s popular videos?", "Structure and techniques, yes: an open loop, a mistake-based hook, an ending that returns to the start are shared tools of the genre. You can’t copy someone else’s text, recognizable signature phrases, design or the plot of a specific video. Ask the model to describe in its own words how a format you like works, and apply the described technique to your own idea and material."]
 ]
});
Q([
 ["Сколько мыслей выдерживает короткий ролик?", ["Как можно больше", "Одну мысль", "Ровно три", "Неважно"], 1, "Если мыслей три, это три ролика, а не один."],
 ["Что такое сценарий в две колонки?", ["Текст на двух языках", "Слева — что звучит, справа — что видно на экране", "Две версии сценария", "Сценарий и комментарии"], 1, "Картинка не должна просто дублировать слова."],
 ["Как надёжно проверить хронометраж ролика?", ["Посчитать слова на глаз", "Прочитать сценарий вслух с таймером своим обычным темпом", "Спросить модель", "Посмотреть размер файла"], 1, "Темп речи у всех разный, поэтому чтение вслух надёжнее всего."],
 ["Что делать, если сценарий не укладывается во время?", ["Говорить быстрее", "Попросить модель сократить конкретный блок, в первую очередь вступления и повторы", "Удалить зацепку", "Оставить как есть"], 1, "Сокращение конкретного блока сохраняет важное, например пример."]
]);
