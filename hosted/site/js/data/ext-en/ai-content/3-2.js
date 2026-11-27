/* English lesson continuation (+5 min): ai-content-3-2 (translation of data/ext/ai-content/3-2.js). */
Content.ext("ai-content-3-2", {
 "s": [
  [
   "The frame format from the start",
   "If the video is vertical, generate cutaways in vertical format from the start. A horizontal clip will have to be cropped, losing its edges and with them part of the movement and composition. In the video prompt, describe the composition for the required format: “subject centered, free space at the top,” because in a vertical video the bottom and edges are often taken up by subtitles and the platform’s interface. Prepare the reference image in the same aspect ratio as the final video."
  ],
  [
   "The first and last frame",
   "Some video generators let you set not only a starting image but also an ending one, and the model fills in the movement between them. This is handy for transitions and transformations: a closed box becomes open, an empty table becomes set. Prepare both images in the same style and from the same camera viewpoint, changing only what needs to change. The more the frames differ, the higher the risk of strange intermediate phases."
  ],
  [
   "Describe what is there",
   "Video models understand a description of what should be in the frame better than a list of what shouldn’t. Instead of “no people in the background,” it’s more reliable to write “an empty street, only trees and facades in the background.” If the service has a separate field for exclusions, list the unwanted things there and keep the main prompt as a description of the scene. This reduces the chance that a mentioned object appears in the frame anyway."
  ],
  [
   "A margin for editing",
   "The beginning and end of a generated clip are often weaker than the middle: the movement is just getting going or starts to drift toward the end. So plan to take the best fragment in editing rather than the whole clip. If the service lets you choose a duration, take extra compared with how long the shot will be on screen. And think right away about how the shot joins its neighbors: the direction of movement and the light level should continue each other."
  ],
  [
   "Cutting on movement",
   "Clips from different sources cut together better when the edit relies on movement. If the camera moves right in one shot, a following shot with movement in the same direction feels natural. If a hand reaches for an object, the next shot can show the object already in hand. Note the direction of movement in the script’s right column and write it into the video prompts — then the cut is planned in advance, not hunted for in editing."
  ],
  [
   "Sound for cutaways",
   "Generated clips may be silent or have sound that doesn’t suit the video. Silence in a cutaway jars more than it seems, so decide in advance what will be heard: the narrator’s voice over it, background music, sounds like footsteps, wind or a clinking cup. Sounds must match the action in the frame. We’ll go into how to prepare voiceover and choose background music in the module on voice and music."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a vertical teaser for a webinar about plants",
  "task": "The author of an online houseplant care course is announcing a free webinar. She needs a short vertical video: the author speaks live on camera, with generated cutaways between phrases. The cutaways’ style must match, there must be no people in them, and the video will be published with a generation label.",
  "steps": [
   [
    "A shot list from the script",
    "We take the two-column script and write out the shots to generate: water drops on a leaf, a sprout in a pot on a windowsill, a watering can over soil, a room with plants in morning light. For each shot we note one action, the camera movement and the direction of movement. The shots with the author are filmed live and don’t need generating."
   ],
   [
    "Reference images",
    "We create reference images in vertical format with a shared style card: soft morning window light, a warm green palette, shallow depth of field, central composition with margins top and bottom for captions. For the sprout shot we prepare two images: a small sprout and the same pot with an unfurled leaf, to set the first and last frame."
   ],
   [
    "Video prompts",
    "For each shot we write a prompt as for a camera operator and describe what’s there rather than what isn’t: “an empty windowsill, blurred trees outside the window.” One camera movement per shot. For the watering can — a static camera and a stream of water; for the room — a slow pan right, so the next shot with the author picks up the movement. We generate several versions of each shot."
   ],
   [
    "Selection and editing",
    "We watch the options at full speed and frame by frame: the water pours naturally, the leaves don’t change shape, no extra objects appeared in the frame. We take the best fragments from the clips, usually the middle. We edit: a hook with a close-up of the drops, the author on camera, cutaways between phrases, a caption with the webinar date. Color grading brings the cutaways and live footage to one key."
   ],
   [
    "Sound and publication",
    "Under the cutaways we lay quiet water and room sounds and shared background music, lowered under the author’s speech. We check the video without sound: the captions should explain what the webinar is and when. When publishing, we add a label that some shots were created by a neural network, according to the platform’s rules. The video prompts and style card are saved for future announcements."
   ]
  ]
 },
 "faq": [
  [
   "Why does a character or object change from shot to shot?",
   "Each clip is generated separately, and the model re-invents details that aren’t firmly set. So a text description gives slightly different faces, clothes and objects. Reference images in one style, identical appearance wording in every prompt and simple scenes help. If the character still drifts, film them so the face isn’t the focus: from behind, close-ups of hands, a silhouette."
  ],
  [
   "Can I animate a photo of a real person?",
   "Only your own, or a photo of a person who has given explicit consent to exactly that use. Animating other people’s photos without consent, especially famous people, isn’t allowed: it violates a person’s rights to their image, can mislead viewers and is prohibited by many services’ rules. Even with consent, don’t create scenes where a person does or says something that didn’t happen if viewers might take it for real footage."
  ],
  [
   "Which should I choose: Kling or Runway?",
   "Both services can create clips from text and from an image, and their capabilities are updated regularly, so a comparison from someone else’s review quickly goes stale. It’s more practical to test it yourself: take one shot from your script with the same reference image and prompt, generate it in both and compare on your own tasks — movement, details, style stability, convenience. Choose the tool for the type of shot, not once and for all."
  ]
 ]
}, "en");
