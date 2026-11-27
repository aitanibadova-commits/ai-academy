/* English lesson continuation (+5 min): ai-design-5-1 (translation of data/ext/ai-design/5-1.js). */
Content.ext("ai-design-5-1", {
 "s": [
  [
   "Push-in is safer than pull-out",
   "Camera moves cost the generator differently. In a push-in the camera approaches what’s already in the picture, and the model has almost nothing to invent. In a pull-out or wide pan, space enters the frame that isn’t in the source, and the model has to make it up — that’s where strange objects and drifting walls most often appear. If the concept needs a pull-out, prepare a wider source: extend the frame in the image generator in advance, approve the edges and only then animate."
  ],
  [
   "Depth in the source",
   "A frame with clear planes — foreground, midground and background — comes alive much more convincingly than a flat one. When the camera moves, near objects shift faster than far ones, creating a sense of volume. So when building the source, think in layers: a branch or the edge of a table in the foreground, the character in the middle, a blurred city behind. In a flat picture, like a frontal portrait on a plain background, camera movement barely reads and the clip looks like a photo being zoomed."
  ],
  [
   "The product must stay itself",
   "In advertising the product is the most valuable and most vulnerable thing in the frame. A generator easily changes a bottle’s shape, the number of buttons or the pattern on the packaging. The reliable scheme: the product is still while everything around it moves. A highlight slowly slides across the glass, steam rises, fabric in the background sways, the camera pushes in barely noticeably. In the prompt, write directly: “the bottle is still, its shape doesn’t change.” And compare the clip’s last frame with the source side by side: the client will notice a changed cap faster than you."
  ],
  [
   "Running time is checked by voice",
   "The most common trouble with short videos is more text than time. On paper thirty seconds seem long, but very little voice-over actually fits. The check is simple: read the text aloud at a calm pace with a stopwatch before drawing frames. You can give a text model the script and ask: “mark the phrases that can go without losing the meaning and suggest a shortened version.” But do the final measurement by voice anyway — the model doesn’t feel speech pace."
  ],
  [
   "Adjacent shots should differ",
   "Two similar shots in a row produce a jump effect: it feels like the video jerked or a piece was cut out. So in the shot list, make sure adjacent frames differ noticeably in size or angle. After a wide shot of the kitchen — a close-up of hands, not a slightly closer wide shot. This rule helps with AI too: if two adjacent frames are similar, small discrepancies between generations will stand out, while with a change of shot size they’re almost invisible."
  ],
  [
   "The first frame decides",
   "In a feed, the viewer decides whether to keep watching almost instantly. So the first shot isn’t a warm-up or a logo on white but the most interesting thing: the product in action, an unexpected detail, a clear problem. Look at the storyboard and ask yourself: if the video stopped after the first frame, would the viewer understand what it’s about? If not, try swapping shots. At the storyboard stage such a swap costs a minute."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a vertical story from an exhibition poster",
  "task": "There’s an approved horizontal poster for a ceramics exhibition: a vase on a wooden table, soft light from a window, the title and dates at the top. A five-second vertical clip for stories is needed in the same style, without losing recognizability. Let’s follow the path from poster to a clip ready for editing.",
  "steps": [
   [
    "Assessing the source",
    "We look at the poster through the generator’s eyes. The text at the top will drift with any motion — we remove it from the source. A horizontal frame doesn’t suit stories, and recropping a finished video to vertical means losing half the frame. The vase stands in the center with enough air around it — that’s good. So the work is with the format and text, not the scene."
   ],
   [
    "Preparing a vertical frame",
    "In the image generator we extend the frame up and down to vertical: a wall and a window with light above, the table edge below. We remove the lettering. We check that the vase kept the same shape and glaze pattern. We show the client this technical frame as a single picture: that way they approve in advance what they’ll see in the clip, and you don’t waste generations on an unapproved base."
   ],
   [
    "Writing the prompt in layers",
    "Subject: “the vase is still, its shape and pattern don’t change.” Camera: “a very slow, smooth push-in.” Environment: “a sun highlight slowly slides across the glaze, dust swirls in the beam of light, the shadow of the window frame shifts barely noticeably.” Pace: “calm, no sudden movements.” We write nothing about the vase, table or style — the model already sees that."
   ],
   [
    "Generating a series of takes",
    "We make several takes with one prompt and review them frame by frame. In one, the vase changes silhouette toward the end; in another, the dust turns into flickering spots; in a third, everything is clean for the first seconds. If the vase changes in every take, we don’t keep retrying but change one thing: we remove the shadow movement from the prompt so the model has less to hold."
   ],
   [
    "Preparing for editing",
    "We choose the cleanest fragment and compare the last frame with the source: the silhouette and pattern match. The exhibition title and dates will be added in editing in the poster’s brand font, in the central part of the frame, away from the top and bottom edges. We save the source, the prompt and the chosen take number next to the clip so we don’t start from scratch when revisions come."
   ]
  ]
 },
 "faq": [
  [
   "How many takes should I make before changing approach?",
   "There’s no fixed number, but there is a signal. If several takes in a row break the same way — the same face drifts, the same hand merges with the cup — it’s not chance but the task. More takes won’t help here. Simplify the motion, remove the problem detail from the source or split the action into two clips. Different failures in different takes, on the contrary, suggest it’s worth a few more attempts."
  ],
  [
   "Can I make a clip longer than the generator outputs?",
   "Some services can extend a clip, continuing from its last frame. But with each extension the risk grows that the character and objects will gradually change. It’s more reliable to think in shots: a long scene is assembled in editing from several short clips with different shot sizes. If you really need one long, calm shot, choose minimal motion: a slow push-in and a living environment are the easiest to hold over time."
  ],
  [
   "Do I need to be able to draw to make storyboards?",
   "No. A storyboard tests the story, not drawing skill. Frames can be generated from a template, and where the generator fails, a schematic sketch with stick figures and arrows is enough. It’s more important to understand the language of the frame: shot size, angle, direction of movement, continuity. This is learned by watching: rewatch favorite videos with pauses and write down which shots they’re built from."
  ],
  [
   "The client doesn’t understand a sketch and wants to see something pretty. What do I do?",
   "Show one or two polished key frames next to the storyboard: the client will see the future style and accept the sketch as a plan more calmly. Explain why the storyboard is rough: we’re discussing order and meaning, and rendering comes after approval. And always send an animatic with voice, not just a sheet: in motion and with sound, even simple sketches read as the future video."
  ]
 ]
}, "en");
