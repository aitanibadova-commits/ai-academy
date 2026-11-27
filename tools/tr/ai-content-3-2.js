S({
 lead: "Video generators like Kling and Runway create short clips from text or an image. They’re not a replacement for filming a whole video but a way to get individual shots: cutaways, transitions, scenes that are hard or expensive to film. In this lesson we’ll learn to think in shots, write video prompts and assemble clips into a coherent video.",
 hook: "You type into a video generator “a video about how our service saves time” and get a few seconds of a strange office scene where people’s faces change and objects float. A generator doesn’t film an ad from a description of an idea — it creates one shot from a description of what’s visible in it.",
 learn: [
  "Break a script into individual shots suitable for generation",
  "Write a video prompt: subject, action, camera, setting, style and light",
  "Use image-to-video generation for a consistent style and assemble clips in editing"
 ],
 s: [
  ["Thinking in shots", "A video generator works with short fragments, so start with the two-column script from the previous module. The right column already marks the shots that will be generated. Each such shot is one scene, one action, one camera viewpoint. “A person opens a laptop and smiles” is a shot. “A customer success story” isn’t."],
  ["Video prompt structure", "Describe the shot as you would to a camera operator. Subject: who or what is in the frame. Action: what’s happening, slowly or quickly. Camera: shot size, angle, movement — push-in, pan, static shot. Setting: place, time of day, weather. Style and light: realistic footage, soft window light, warm palette. One simple action comes out more reliably than a chain of events."],
  ["From text or from an image", "Text-to-video generation gives freedom, but each clip looks slightly different. Image-to-video is more reliable for a series: you first create or take your own reference frame, then ask for it to be animated — add camera movement, wind, light. That way the character, objects and palette stay the same from shot to shot."],
  ["Camera movement", "Camera movement strongly affects the feel of a shot. A slow push-in adds significance, a pan shows space, a static shot with movement inside it calms. Name the movement explicitly, one per shot. If you ask for an orbit, a push-in and an angle change at once, the generator more often breaks the scene’s geometry."],
  ["Options and selection", "Video generation always takes several attempts. Make several versions of one shot and choose the best. Look at hands, faces, text on objects and the physics of movement: that’s where artifacts most often appear. If an error repeats, simplify the shot: remove people in the background, shorten the action, change the angle to one where the problem detail isn’t visible."],
  ["Assembly in editing", "Generated clips are raw material for editing. Trim them to the best fragment, alternate them with live footage, screen recordings and graphics, add captions and sound. Short cutaways between blocks keep the rhythm, while the voice and on-screen text carry the main meaning. Color grading in one key helps clips from different sources look like a single video."],
  ["Honesty and rights", "Don’t generate real people, recognizable characters, other companies’ logos or specific brands’ products. Don’t create scenes viewers might mistake for documentary footage of a real event. Follow platform rules on labeling generated video: they differ and change, so check the current version before publishing."]
 ],
 sx: [
  ["A video style card", "For a series of videos, create a style card: palette, light, type of footage, typical camera movements, bans. Paste it into every video prompt and use it for reference images. It’s the same principle as a style guide for text: the fixed part of the prompt is responsible for recognizability, the variable part for the shot’s content."]
 ],
 viz: [
  {kind: "flow", title: "From script to a video with cutaways", steps: ["Mark shots for generation in the script", "Create a reference image for the series", "Video prompt: subject, action, camera, light", "Several options and selection without artifacts", "Editing: clips, footage, captions and sound"]},
  {kind: "code", title: "A video prompt for one shot", text: "Subject: a ceramic cup of coffee on a wooden table by a window.\nAction: steam slowly rises above the cup.\nCamera: slow push-in, close-up, side angle.\nSetting: morning, blurred greenery outside the window.\nStyle and light: realistic footage, soft window light,\nwarm palette, shallow depth of field.\nNo people, no text or logos."},
  {kind: "split", title: "A video idea and a shot description", bad: "A video about how our service saves employees time.", good: "Close-up: a hand flips an hourglass on a table, sand starts to fall. Static camera, soft side light, neutral background, no text.", note: "The generator creates a shot, not a story. Editing assembles the story."}
 ],
 cs: {
  title: "Example: a video for an online gardening course",
  before: "The author tried to generate the whole video with one prompt about “seasonal garden work.” The result was disjointed clips with shifting styles and unnatural hands.",
  after: "They marked up the script: the talking head is filmed live, and the cutaways are close-ups of plants and tools without people. They made reference frames, animated them and chose smooth camera movements.",
  result: "The cutaways look like one series, keep the video’s rhythm and don’t distract with artifacts, while the main explanation stays with the author."
 },
 err: [
  "Describing an idea or story in the prompt instead of one specific shot",
  "Asking for several camera movements and events in one short clip",
  "Generating each shot from scratch from text — the video’s style falls apart",
  "Generating real people and brands or passing off generated footage as documentary"
 ],
 why: "A video model creates a short fragment consistent with a description of one scene. The simpler and more specific the scene, the less the model has to make up, and the less often artifacts appear. A reference image sets the look in advance, so the series stays coherent, while you control the video’s meaning and rhythm in editing.",
 q: [
  ["What does a video generator create from a prompt?", ["A finished ad from an idea", "One short shot from a description of what’s visible in it", "A full film", "A script"], 1, "The generator creates a shot, and editing assembles the story."],
  ["Why is image-to-video more reliable for a series?", ["It’s faster", "The reference frame keeps the character, objects and palette the same", "It’s free", "It requires no prompt"], 1, "Text-to-video gives freedom, but each clip looks slightly different."],
  ["How many camera movements should one shot have?", ["As many as possible", "One, named explicitly", "None", "Exactly three"], 1, "Several movements at once more often break the scene’s geometry."],
  ["What to do if an artifact keeps repeating in a shot?", ["Generate a hundred more times", "Simplify the shot: remove background people, shorten the action, change the angle", "Publish it anyway", "Switch to text"], 1, "A simpler scene leaves the model less to make up."]
 ]
});
X({
 s: [
  ["The frame format from the start", "If the video is vertical, generate cutaways in vertical format from the start. A horizontal clip will have to be cropped, losing its edges and with them part of the movement and composition. In the video prompt, describe the composition for the required format: “subject centered, free space at the top,” because in a vertical video the bottom and edges are often taken up by subtitles and the platform’s interface. Prepare the reference image in the same aspect ratio as the final video."],
  ["The first and last frame", "Some video generators let you set not only a starting image but also an ending one, and the model fills in the movement between them. This is handy for transitions and transformations: a closed box becomes open, an empty table becomes set. Prepare both images in the same style and from the same camera viewpoint, changing only what needs to change. The more the frames differ, the higher the risk of strange intermediate phases."],
  ["Describe what is there", "Video models understand a description of what should be in the frame better than a list of what shouldn’t. Instead of “no people in the background,” it’s more reliable to write “an empty street, only trees and facades in the background.” If the service has a separate field for exclusions, list the unwanted things there and keep the main prompt as a description of the scene. This reduces the chance that a mentioned object appears in the frame anyway."],
  ["A margin for editing", "The beginning and end of a generated clip are often weaker than the middle: the movement is just getting going or starts to drift toward the end. So plan to take the best fragment in editing rather than the whole clip. If the service lets you choose a duration, take extra compared with how long the shot will be on screen. And think right away about how the shot joins its neighbors: the direction of movement and the light level should continue each other."],
  ["Cutting on movement", "Clips from different sources cut together better when the edit relies on movement. If the camera moves right in one shot, a following shot with movement in the same direction feels natural. If a hand reaches for an object, the next shot can show the object already in hand. Note the direction of movement in the script’s right column and write it into the video prompts — then the cut is planned in advance, not hunted for in editing."],
  ["Sound for cutaways", "Generated clips may be silent or have sound that doesn’t suit the video. Silence in a cutaway jars more than it seems, so decide in advance what will be heard: the narrator’s voice over it, background music, sounds like footsteps, wind or a clinking cup. Sounds must match the action in the frame. We’ll go into how to prepare voiceover and choose background music in the module on voice and music."]
 ],
 walk: {
  title: "Walkthrough: a vertical teaser for a webinar about plants",
  task: "The author of an online houseplant care course is announcing a free webinar. She needs a short vertical video: the author speaks live on camera, with generated cutaways between phrases. The cutaways’ style must match, there must be no people in them, and the video will be published with a generation label.",
  steps: [
   ["A shot list from the script", "We take the two-column script and write out the shots to generate: water drops on a leaf, a sprout in a pot on a windowsill, a watering can over soil, a room with plants in morning light. For each shot we note one action, the camera movement and the direction of movement. The shots with the author are filmed live and don’t need generating."],
   ["Reference images", "We create reference images in vertical format with a shared style card: soft morning window light, a warm green palette, shallow depth of field, central composition with margins top and bottom for captions. For the sprout shot we prepare two images: a small sprout and the same pot with an unfurled leaf, to set the first and last frame."],
   ["Video prompts", "For each shot we write a prompt as for a camera operator and describe what’s there rather than what isn’t: “an empty windowsill, blurred trees outside the window.” One camera movement per shot. For the watering can — a static camera and a stream of water; for the room — a slow pan right, so the next shot with the author picks up the movement. We generate several versions of each shot."],
   ["Selection and editing", "We watch the options at full speed and frame by frame: the water pours naturally, the leaves don’t change shape, no extra objects appeared in the frame. We take the best fragments from the clips, usually the middle. We edit: a hook with a close-up of the drops, the author on camera, cutaways between phrases, a caption with the webinar date. Color grading brings the cutaways and live footage to one key."],
   ["Sound and publication", "Under the cutaways we lay quiet water and room sounds and shared background music, lowered under the author’s speech. We check the video without sound: the captions should explain what the webinar is and when. When publishing, we add a label that some shots were created by a neural network, according to the platform’s rules. The video prompts and style card are saved for future announcements."]
  ]
 },
 faq: [
  ["Why does a character or object change from shot to shot?", "Each clip is generated separately, and the model re-invents details that aren’t firmly set. So a text description gives slightly different faces, clothes and objects. Reference images in one style, identical appearance wording in every prompt and simple scenes help. If the character still drifts, film them so the face isn’t the focus: from behind, close-ups of hands, a silhouette."],
  ["Can I animate a photo of a real person?", "Only your own, or a photo of a person who has given explicit consent to exactly that use. Animating other people’s photos without consent, especially famous people, isn’t allowed: it violates a person’s rights to their image, can mislead viewers and is prohibited by many services’ rules. Even with consent, don’t create scenes where a person does or says something that didn’t happen if viewers might take it for real footage."],
  ["Which should I choose: Kling or Runway?", "Both services can create clips from text and from an image, and their capabilities are updated regularly, so a comparison from someone else’s review quickly goes stale. It’s more practical to test it yourself: take one shot from your script with the same reference image and prompt, generate it in both and compare on your own tasks — movement, details, style stability, convenience. Choose the tool for the type of shot, not once and for all."]
 ]
});
Q([
 ["Что создаёт видеогенератор по промпту?", ["Готовую рекламу по идее", "Один короткий кадр по описанию того, что в нём видно", "Полнометражный фильм", "Сценарий"], 1, "Генератор создаёт кадр, а историю собирает монтаж."],
 ["Почему генерация из изображения надёжнее для серии?", ["Она быстрее", "Опорный кадр сохраняет персонажа, предметы и палитру одинаковыми", "Она бесплатная", "Ей не нужен промпт"], 1, "Генерация из текста даёт свободу, но каждый клип выглядит немного иначе."],
 ["Сколько движений камеры должно быть в одном кадре?", ["Как можно больше", "Одно, названное явно", "Ни одного", "Ровно три"], 1, "Несколько движений сразу чаще ломают геометрию сцены."],
 ["Что делать, если артефакт в кадре повторяется?", ["Генерировать ещё сто раз", "Упростить кадр: убрать людей на фоне, сократить действие, сменить ракурс", "Всё равно опубликовать", "Перейти на текст"], 1, "Чем проще сцена, тем меньше модели приходится додумывать."]
]);
