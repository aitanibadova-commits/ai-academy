S({
 lead: "An AI avatar is a digital presenter who speaks text on camera: your digital double or a fully generated character. It helps you produce educational and reference videos without filming, but it easily breeds distrust if used in the wrong place. Let’s look at where an avatar fits, how to write a script for it and what consent and honesty rules to follow.",
 hook: "You recorded ten video lessons, and a month later two screens in the product changed, so half the videos need reshooting. Lights, microphone and retakes all over again. You wish the presenter could just read the new text. An avatar can do that — if you choose the right tasks and don’t try to replace live communication with it.",
 learn: [
  "Identify tasks where an avatar fits and tasks that need the live author",
  "Write a script for an avatar: short phrases, pauses, visual support",
  "Create an avatar only with consent and honestly tell viewers it’s being used"
 ],
 s: [
  ["Where an avatar fits", "An avatar is good where information matters, not personality: instructions, product updates, answers to frequent questions, internal training, versions of a video in other languages. It works worse where viewers expect a live person: personal stories, opinions, emotional appeals, apologies. If the video is about trust in you, film yourself."],
  ["Digital double or character", "There are two paths. A digital double is created from your recording and looks like you. A generated character is a fictional presenter who doesn’t resemble real people. A double keeps the connection with the author but requires a high-quality source recording. A character suits a brand where the author’s face doesn’t matter. In both cases, commit to the choice for a long time so the presenter is recognizable."],
  ["The source recording", "For your double, the quality of the source decides almost everything. Even light on the face, a calm background, the camera at eye level, clean sound, natural expressions without sharp gestures. Follow the chosen service’s recording requirements: they vary. No generation can fix a bad source, while a good one is used across many videos."],
  ["A script for an avatar", "An avatar looks best in short segments. Write in short sentences without complex constructions, with clear pauses between thoughts. Avoid phrases that require strong emotion: laughter, shouting, irony that depends on intonation. Ask ChatGPT to rewrite the script for an avatar with these constraints and split it into blocks of a few sentences."],
  ["Don’t keep the avatar on screen", "A talking head for the whole video is tiring, and unnatural details are noticed faster in an avatar. Use it as a presenter who opens blocks, and show screen recordings, diagrams, generated cutaways and captions for most of the time. A two-column script is especially useful here: the avatar is just one kind of picture."],
  ["The avatar’s voice", "An avatar speaks with a synthesized voice: the service’s standard voice or a clone of your voice, created for example in ElevenLabs. You may clone only your own voice or that of a person who has given explicit consent. Preparing text for speech synthesis, stress and pauses are covered in detail in the voice module."],
  ["Consent and honesty", "Never create an avatar of a real person without their explicit consent: not a colleague, not a celebrity, not a client. Tell viewers the video features a digital presenter, and follow platform rules on labeling. Protect your double’s source files like personal data: access to them makes it possible to speak in your name."]
 ],
 sx: [
  ["Updates without reshooting", "An avatar’s main benefit is maintaining content. Store video scripts as text with block markup. When a product or rule changes, you edit only the relevant block, regenerate it and replace it in editing. That way the library of training videos stays current without new shoots."]
 ],
 viz: [
  {kind: "table", title: "Avatar or live author", head: ["Task", "Who’s on camera", "Why"], rows: [["Service instructions", "Avatar", "Information matters, frequent updates"], ["A video version in another language", "Avatar", "The same presenter without a new shoot"], ["Personal story, opinion", "Live author", "Trust is built on personality"], ["An apology or important statement", "Live author", "Synthetic delivery feels like evasion"]]},
  {kind: "code", title: "Prompt: a script for an avatar", text: "Rewrite the script for a digital presenter.\nRules:\n- short sentences, one idea per sentence;\n- no jokes or phrases requiring strong emotion;\n- split the text into blocks of 2–4 sentences;\n- for each block, state: avatar on screen, or\n  a screen recording, diagram or caption;\n- avatar on screen only at the start of blocks and at the end.\nScript: [paste]"},
  {kind: "flow", title: "A video with an avatar", steps: ["Check that the task suits an avatar", "A double from your recording or a fictional character", "A script in short blocks, two columns", "Assembly: avatar, screen recordings, captions", "A note for viewers about the digital presenter"]}
 ],
 cs: {
  title: "Example: training videos for a support team",
  before: "The team lead filmed instructions for the internal system himself. After every update the videos went out of date, there was no time to reshoot, and staff learned from outdated videos.",
  after: "He recorded a source for his digital double, converted the scripts into marked-up blocks and began showing the avatar only at the start of blocks, with screen recordings the rest of the time. The video descriptions state that the presenter is digital.",
  result: "An outdated block can now be replaced without a new shoot. The team lead still records personal messages to the team himself."
 },
 err: [
  "Using an avatar for personal stories and important statements where a live person is expected",
  "Keeping the avatar on screen for the whole video without screen recordings, diagrams and cutaways",
  "Creating an avatar or voice clone of a real person without their explicit consent",
  "Not telling viewers that the video features a digital presenter"
 ],
 why: "Viewers forgive synthetic delivery when they need information and don’t forgive it when they need a person. Short phrases and frequent picture changes hide the limits of an avatar’s expressions and intonation, while an honest label and consent protect the main thing an author’s content rests on — trust.",
 q: [
  ["Where is an avatar most appropriate?", ["Personal stories", "Instructions, product updates and versions in other languages", "Apologies", "Emotional appeals"], 1, "An avatar is good where information matters, not personality."],
  ["Why shouldn’t the avatar stay on screen for the whole video?", ["It’s expensive", "A talking head tires viewers, and an avatar’s unnatural details are noticed faster", "Platforms forbid it", "The avatar gets tired"], 1, "Use the avatar to open blocks and show screen recordings and diagrams the rest of the time."],
  ["Whose avatar or voice can you create?", ["Anyone’s", "Your own, or that of a person who has given explicit consent", "Only celebrities’", "Colleagues’ without asking"], 1, "Never create an avatar of a real person without their explicit consent."],
  ["What is an avatar’s main benefit for content?", ["It replaces all live videos", "Outdated blocks can be updated without reshooting", "It writes scripts", "It increases followers"], 1, "Store scripts with block markup and regenerate only what changed."]
 ]
});
X({
 s: [
  ["A fictional presenter card", "If you chose a fictional character, describe it with a card just like a pillar: appearance, approximate age, clothing style, background, demeanor, tone of voice. The card keeps the presenter the same across all videos and lets you recreate them if you have to switch services. Separately check that the character doesn’t resemble a recognizable real person: a likeness to a celebrity creates both legal and reputational risks."],
  ["Localization, not just translation", "One of the strongest uses of an avatar is versions of a video in other languages. But translating the script is only part of the work. Ask ChatGPT to translate the text in spoken language and flag places that need adapting: examples, units of measure, date formats, jokes and references only your audience understands. A native speaker or professional translator must check the finished translation. Viewers will notice an error in a video, and fixing it costs more than fixing text."],
  ["Checking the finished video", "Watch a generated avatar video carefully before publishing. Does the lip movement match the speech, especially on names and terms? Is the gaze natural, are there repetitive identical gestures that give away the synthetic delivery? Do phrases get cut off where blocks are joined? Watch at normal speed and on a large screen: small defects aren’t visible on a phone, but viewers may watch on any device. A defect you find is often fixed by rephrasing the sentence."],
  ["Who speaks in your name", "A digital double can say any text, so set rules in advance. Who on the team has access to the avatar and the voice. Which topics the double can voice without your review and which only after it. What is never said in your name by synthesis: promises, apologies, positions on controversial issues. Use strong passwords and two-factor authentication in services that store the source files and models of your face and voice."],
  ["How to tell viewers about the double", "A note about a digital presenter shouldn’t sound like an excuse. A short, clear sentence in the description or the first frame is enough: “In this video the presenter is a digital copy of the author; the text was written and checked by the author.” This wording immediately answers the viewer’s main question — who is responsible for the content. The same note in every video of the series becomes familiar and doesn’t distract. Follow platform labeling rules in any case."],
  ["Listen to feedback", "Viewers react to avatars in different ways, and it’s hard to predict in advance. Read the comments and watch for recurring remarks: the presenter seems unpleasant, the voice sounds unnatural, people want to see the live author. That’s a reason to rethink the balance: keep the avatar in reference videos and appear yourself more often in training ones, reduce the presenter’s screen time or change the format. An avatar is a tool, not an obligation."]
 ],
 walk: {
  title: "Walkthrough: videos answering a craft store’s customer questions",
  task: "A small online craft supply store wants a series of short videos answering customers’ frequent questions: delivery, returns, caring for materials. The owner doesn’t want to be on camera, and the delivery rules change several times a year. The task is to decide how to make an avatar series that’s easy to update and that people trust.",
  steps: [
   ["Selecting questions", "We export questions from customer correspondence, remove names and personal data, and ask ChatGPT to group them by topic. For the avatar we select reference questions: delivery, returns, yarn care. Questions where personal experience matters, such as the store’s story, are left for a live video by the owner or for text. Each topic gets its own short video."],
   ["Choosing the presenter", "The owner doesn’t want a digital double, so we choose a fictional character and describe it with a card: a calm manner, simple clothes, a background in the store’s colors. We check that the presenter doesn’t resemble famous people. The voice is chosen from the service’s standard voices; no one’s voice needs cloning. The card is saved together with the scripts."],
   ["Scripts in blocks", "We write each video’s script in short blocks in two columns: the presenter opens the video and sums up, and in the middle come screen recordings of the website, timeline diagrams and captions with the key terms. Delivery and return terms are taken from the store’s current rules, not from the model’s answers. Blocks with terms are marked as changeable so they can be found quickly when updating."],
   ["Assembly and checking", "We generate the presenter blocks and watch them on a large screen: we check lip sync on material names, the gaze, repeated gestures. We rephrase one sentence with a long term, after which the lip movement becomes natural. We assemble the video, check every term on screen against the store’s rules and add subtitles for viewing without sound."],
   ["Labeling and updates", "In the first frame and the description we add a short note: the presenter is digital, and the information is current as of the stated date. We set up a simple table: video, changeable blocks, date of last check. When delivery rules change, we edit the relevant block’s text, regenerate it and replace it in editing. The rest of the video stays unchanged."]
  ]
 },
 faq: [
  ["Can I make an avatar of a colleague for corporate videos?", "Only with the colleague’s explicit consent, preferably in writing. Agree in advance which videos will use their image and voice, who can create them, how long the source files are kept and what happens if the person changes their mind or leaves the company. Consent must be voluntary, without pressure. Also check the company’s internal rules and personal data legislation."],
  ["Will viewers notice the presenter isn’t real?", "Often yes, especially when watching closely or in long segments, and technology and viewer habits are changing. But counting on people not noticing is a bad strategy: if the deception comes out, trust in the whole channel suffers. An honest label removes the question, and then viewers judge the video by its usefulness rather than looking for a catch in the presenter’s expressions."],
  ["What happens to my videos if the service changes its terms or shuts down?", "Any external service carries that risk, so keep everything that can be transferred: the source recording for a double, the character card, scripts with block markup, finished videos. Then, if you switch services, you’ll spend time setting up the presenter again but won’t lose your content library. Before uploading source files, read the service’s terms on storing and deleting your data."]
 ]
});
Q([
 ["Где аватар уместнее всего?", ["Личные истории", "Инструкции, обновления продукта и версии на других языках", "Извинения", "Эмоциональные обращения"], 1, "Аватар хорош там, где важна информация, а не личность."],
 ["Почему аватар не стоит держать в кадре весь ролик?", ["Это дорого", "Говорящая голова утомляет, а у аватара быстрее заметны неестественные детали", "Площадки запрещают", "Аватар устаёт"], 1, "Используйте аватар для начала блоков, а остальное время показывайте скринкасты и схемы."],
 ["Чей аватар или голос можно создавать?", ["Любого человека", "Свой или человека, который дал явное согласие", "Только знаменитостей", "Коллег без спроса"], 1, "Никогда не создавайте аватар реального человека без его явного согласия."],
 ["В чём главная выгода аватара для контента?", ["Он заменяет все живые видео", "Устаревшие блоки можно обновлять без пересъёмки", "Он пишет сценарии", "Он увеличивает число подписчиков"], 1, "Храните сценарии с разметкой блоков и генерируйте заново только изменившееся."]
]);
