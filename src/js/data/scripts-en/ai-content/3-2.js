/* English lesson script and theory: ai-content-3-2 (translation of data/scripts/ai-content/3-2.js; q — check questions). */
Content.script("ai-content-3-2", {
 "lead": "Video generators like Kling and Runway create short clips from text or an image. They’re not a replacement for filming a whole video but a way to get individual shots: cutaways, transitions, scenes that are hard or expensive to film. In this lesson we’ll learn to think in shots, write video prompts and assemble clips into a coherent video.",
 "hook": "You type into a video generator “a video about how our service saves time” and get a few seconds of a strange office scene where people’s faces change and objects float. A generator doesn’t film an ad from a description of an idea — it creates one shot from a description of what’s visible in it.",
 "learn": [
  "Break a script into individual shots suitable for generation",
  "Write a video prompt: subject, action, camera, setting, style and light",
  "Use image-to-video generation for a consistent style and assemble clips in editing"
 ],
 "s": [
  [
   "Thinking in shots",
   "A video generator works with short fragments, so start with the two-column script from the previous module. The right column already marks the shots that will be generated. Each such shot is one scene, one action, one camera viewpoint. “A person opens a laptop and smiles” is a shot. “A customer success story” isn’t."
  ],
  [
   "Video prompt structure",
   "Describe the shot as you would to a camera operator. Subject: who or what is in the frame. Action: what’s happening, slowly or quickly. Camera: shot size, angle, movement — push-in, pan, static shot. Setting: place, time of day, weather. Style and light: realistic footage, soft window light, warm palette. One simple action comes out more reliably than a chain of events."
  ],
  [
   "From text or from an image",
   "Text-to-video generation gives freedom, but each clip looks slightly different. Image-to-video is more reliable for a series: you first create or take your own reference frame, then ask for it to be animated — add camera movement, wind, light. That way the character, objects and palette stay the same from shot to shot."
  ],
  [
   "Camera movement",
   "Camera movement strongly affects the feel of a shot. A slow push-in adds significance, a pan shows space, a static shot with movement inside it calms. Name the movement explicitly, one per shot. If you ask for an orbit, a push-in and an angle change at once, the generator more often breaks the scene’s geometry."
  ],
  [
   "Options and selection",
   "Video generation always takes several attempts. Make several versions of one shot and choose the best. Look at hands, faces, text on objects and the physics of movement: that’s where artifacts most often appear. If an error repeats, simplify the shot: remove people in the background, shorten the action, change the angle to one where the problem detail isn’t visible."
  ],
  [
   "Assembly in editing",
   "Generated clips are raw material for editing. Trim them to the best fragment, alternate them with live footage, screen recordings and graphics, add captions and sound. Short cutaways between blocks keep the rhythm, while the voice and on-screen text carry the main meaning. Color grading in one key helps clips from different sources look like a single video."
  ],
  [
   "Honesty and rights",
   "Don’t generate real people, recognizable characters, other companies’ logos or specific brands’ products. Don’t create scenes viewers might mistake for documentary footage of a real event. Follow platform rules on labeling generated video: they differ and change, so check the current version before publishing."
  ]
 ],
 "sx": [
  [
   "A video style card",
   "For a series of videos, create a style card: palette, light, type of footage, typical camera movements, bans. Paste it into every video prompt and use it for reference images. It’s the same principle as a style guide for text: the fixed part of the prompt is responsible for recognizability, the variable part for the shot’s content."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From script to a video with cutaways",
   "steps": [
    "Mark shots for generation in the script",
    "Create a reference image for the series",
    "Video prompt: subject, action, camera, light",
    "Several options and selection without artifacts",
    "Editing: clips, footage, captions and sound"
   ]
  },
  {
   "kind": "code",
   "title": "A video prompt for one shot",
   "text": "Subject: a ceramic cup of coffee on a wooden table by a window.\nAction: steam slowly rises above the cup.\nCamera: slow push-in, close-up, side angle.\nSetting: morning, blurred greenery outside the window.\nStyle and light: realistic footage, soft window light,\nwarm palette, shallow depth of field.\nNo people, no text or logos."
  },
  {
   "kind": "split",
   "title": "A video idea and a shot description",
   "bad": "A video about how our service saves employees time.",
   "good": "Close-up: a hand flips an hourglass on a table, sand starts to fall. Static camera, soft side light, neutral background, no text.",
   "note": "The generator creates a shot, not a story. Editing assembles the story."
  }
 ],
 "cs": {
  "title": "Example: a video for an online gardening course",
  "before": "The author tried to generate the whole video with one prompt about “seasonal garden work.” The result was disjointed clips with shifting styles and unnatural hands.",
  "after": "They marked up the script: the talking head is filmed live, and the cutaways are close-ups of plants and tools without people. They made reference frames, animated them and chose smooth camera movements.",
  "result": "The cutaways look like one series, keep the video’s rhythm and don’t distract with artifacts, while the main explanation stays with the author."
 },
 "err": [
  "Describing an idea or story in the prompt instead of one specific shot",
  "Asking for several camera movements and events in one short clip",
  "Generating each shot from scratch from text — the video’s style falls apart",
  "Generating real people and brands or passing off generated footage as documentary"
 ],
 "why": "A video model creates a short fragment consistent with a description of one scene. The simpler and more specific the scene, the less the model has to make up, and the less often artifacts appear. A reference image sets the look in advance, so the series stays coherent, while you control the video’s meaning and rhythm in editing.",
 "q": [
  [
   "What does a video generator create from a prompt?",
   [
    "A finished ad from one idea, with scenes, sound and editing",
    "One short shot from a description of what’s visible in it",
    "A full-length film with plot and dialogue from a single description",
    "A scene with several cuts following a script"
   ],
   1,
   "The generator creates a shot, and editing assembles the story."
  ],
  [
   "Why is image-to-video more reliable for a series?",
   [
    "It generates the clip faster and cheaper",
    "It produces longer clips without cuts",
    "The reference frame keeps the character, objects and palette the same",
    "It needs no prompt: the model works out motion from the picture itself"
   ],
   2,
   "Text-to-video gives freedom, but each clip looks slightly different."
  ],
  [
   "How many camera movements should one shot have?",
   [
    "Two or three, so the shot looks more dynamic",
    "None: generators don’t understand camera moves",
    "As many as the shot lasts in seconds",
    "One, named explicitly"
   ],
   3,
   "Several movements at once more often break the scene’s geometry."
  ],
  [
   "What to do if an artifact keeps repeating in a shot?",
   [
    "Simplify the shot: remove background people, shorten the action, change the angle",
    "Generate the same shot a hundred more times until the artifact disappears by chance",
    "Cover the artefact with text or a sticker in the edit",
    "Lengthen the prompt with every background detail"
   ],
   0,
   "A simpler scene leaves the model less to make up."
  ]
 ]
}, "en");
