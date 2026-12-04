/* English lesson script and theory: ai-design-5-2 (translation of data/scripts/ai-design/5-2.js; q — check questions). */
Content.script("ai-design-5-2", {
 "lead": "Generated clips aren’t a video yet. The video appears in editing: in the rhythm of cuts, in consistent color, in sound and titles. In this lesson we’ll look at how to assemble AI clips into a coherent story, where editing hides generation’s weak spots, and which AI tools genuinely save time on routine work: subtitles, background removal, frame extension, reframing for different platforms.",
 "hook": "All your clips from the storyboard are ready, you place them in a row — and the video looks like a set of separate neural network demos. One clip is warmer, another cooler, the movements don’t connect, and in silence it’s especially obvious that everything is artificial. Each fragment is good on its own, but together they don’t convince.",
 "learn": [
  "Assemble a video from AI clips following the animatic, choosing short clean fragments and cutting on action",
  "Match color and add sound so clips from different generations look like one film",
  "Use AI editing tools for subtitles, background, frame extension and platform versions"
 ],
 "s": [
  [
   "Editing starts with the animatic",
   "Don’t build the video from an empty timeline. Open the animatic from the previous lesson and replace storyboard frames with finished clips one by one. That way you keep the rhythm approved by the client and immediately see which shot isn’t ready yet. If a clip is longer than its shot allows, don’t stretch the video for it — trim the clip. The running time is set by the story, not by how many seconds the generator produced."
  ],
  [
   "Short cuts hide artifacts",
   "Editing is AI video’s best friend. Most clips are clean at the start and begin to drift toward the end, so put only the best seconds into the video. The viewer doesn’t have time to scrutinize a short shot, and a cut resets attention. Cutting on action works especially well: the character starts reaching for the cup in one shot and picks it up in a close-up. Motion links the frames, and small discrepancies between generations become invisible."
  ],
  [
   "Rhythm and music",
   "A video’s rhythm is set by shot durations. A calm brand means long shots and soft transitions; an energetic launch means quick cuts on the strong beats of the music. Lay down the music or voice first, then cut the picture to them: that way the edit feels tight. A simple rule for short videos: the main event — the product appearing or the key phrase — should coincide with a noticeable accent in the sound, and leave the final caption enough time to be read."
  ],
  [
   "Consistent color",
   "Clips from different generations almost always differ in tone, contrast and saturation. Color correction is what turns them into one film. First match the base: white balance, brightness, contrast, so clips connect with each other. Then apply a shared style layer — the same grade across the whole video. Even light shared grain and the same vignette noticeably glue together mixed material. Do the correction in the editing app rather than asking the generator to redraw the clip."
  ],
  [
   "Sound makes the picture real",
   "Silence gives away AI video more than any artifact. Add the place’s ambient atmosphere — a street, a café, wind — and spot sounds for actions: a button click, a cup clinking, footsteps. Sound under an action makes the brain believe the action happened. If you use generated music or voice, check the service’s terms for commercial use. Don’t put someone else’s unlicensed music into a client video, not even a short fragment."
  ],
  [
   "AI tools for routine work",
   "AI’s main savings in editing aren’t in creative decisions but in routine. Automatic speech transcription gives subtitles and lets you cut interviews by text. Background removal and object selection replace hours of manual rotoscoping. Frame extension builds out the edges if a clip needs to go into another format. Upscaling and motion smoothing help with soft clips. These functions exist in Runway and many editing apps, and their set changes quickly."
  ],
  [
   "Versions for platforms",
   "One video is usually needed in several formats: horizontal for a website, vertical for stories, square for the feed. Automatic reframing tracks the main subject and shifts the frame, but its decisions aren’t always right — the product may drift to the edge. Check each version by hand. Remember safe zones: in vertical format the platform’s interface covers the top and bottom of the screen, so keep titles and the logo closer to the center."
  ],
  [
   "The final check",
   "Before delivery, watch the video three times with different goals. First, all the way through, as a viewer: is the story clear and what sticks. Second, frame by frame for artifacts: faces, hands, drifting objects and lettering. Third, without sound, on a phone: are titles readable, is the product visible, does the video work in a feed where it’s often watched muted. What you find in the last check is almost always cheaper to fix now than after publishing."
  ]
 ],
 "sx": [
  [
   "Titles and text — only in editing",
   "Any text in the frame — a name, a tagline, a price, a legal notice — should be added in editing in the brand’s font, not generated inside the clip. Generators distort letters in motion, and text corrections then cost a new generation. In editing, text is fixed in seconds and matches the brand book from module four exactly."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The order of assembling a video",
   "steps": [
    "The animatic as the timeline’s base",
    "Replacing frames with the best clip fragments",
    "Sound: music, atmosphere, spot effects",
    "Color: matching the base and a shared style",
    "Titles, platform versions, checking"
   ]
  },
  {
   "kind": "table",
   "title": "Where AI saves time in editing",
   "head": [
    "Routine",
    "What AI does",
    "What to check by hand"
   ],
   "rows": [
    [
     "Subtitles",
     "Speech transcription with timecodes",
     "Names, terms, line breaks"
    ],
    [
     "Isolating a subject",
     "A mask of the character or object",
     "Hair edges, fast movements"
    ],
    [
     "Changing format",
     "Reframing, extending edges",
     "The product in frame, safe zones"
    ],
    [
     "A soft clip",
     "Sharpening and upscaling",
     "New artifacts on faces"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "Cutting AI clips: before and after",
   "bad": "Clips placed whole in a row, each in its own color, without sound, with a generated caption that drifts in the last frame.",
   "good": "The best seconds taken from each clip, cuts on action.\nColor matched and graded with a shared layer.\nPlace atmosphere and action sounds added.\nThe tagline added in editing in the brand font.",
   "note": "The material is the same — only the edit changes, and the video starts looking like one whole."
  }
 ],
 "cs": {
  "title": "Example: a video for a café opening",
  "before": "Six clips from different generations were placed whole in a row. Two were noticeably warmer than the rest, the barista’s hands drifted at the end of one shot, the video ran in silence, and the café’s name was part of the generated picture.",
  "after": "The video was assembled from the animatic, clips were trimmed to clean fragments and cut on action. They matched the color and applied a shared tone, added the sound of the coffee machine and the street, and overlaid the name in the brand font.",
  "result": "The video began to feel like one shoot rather than a compilation of generations. The vertical version was made by auto-reframing, with two shots fixed by hand where the cup slid off the edge."
 },
 "err": [
  "Inserting clips whole, including their drifting last seconds",
  "Leaving clips from different generations without color correction — the video falls apart",
  "Delivering a video in silence or with music not licensed for commercial use",
  "Trusting auto-reframing without checking: the product and titles slide off the frame"
 ],
 "why": "A viewer judges a video as a whole, not frame by frame. Short cuts and links through action draw attention away from small discrepancies, while shared color and sound signal to the brain that everything was shot in one place at one time. Editing adds what a single clip can’t: continuity and meaning.",
 "q": [
  [
   "What should a video edit be built on?",
   [
    "On the music: cut clips on the beats",
    "On the best clips, building the story around them",
    "The approved animatic, replacing frames with finished clips",
    "The order in which the clips were generated, from first to last with no reshuffling"
   ],
   2,
   "The running time is set by the story, not by the generator."
  ],
  [
   "Why do short cuts help AI video?",
   [
    "They make files smaller, so the video loads faster and stutters less on viewers’ phones",
    "Platforms promote fast-paced videos more",
    "They replace color correction: with frequent cuts the tone difference between clips is invisible",
    "Clips often drift toward the end, and short shots and cuts hide small discrepancies"
   ],
   3,
   "Cutting on action links frames and masks differences between generations."
  ],
  [
   "Where should titles and taglines be added?",
   [
    "In editing, in the brand’s font",
    "Generate them inside the clip via the prompt",
    "Only in the description below",
    "As a voice-over instead of on-screen text"
   ],
   0,
   "Generators distort letters in motion, while editing fixes text in seconds."
  ],
  [
   "What should you check in an auto-reframed vertical version?",
   [
    "Nothing, automation takes every platform format into account",
    "That the product stays in frame and titles are within safe zones",
    "Only the file size and bitrate",
    "That the music wasn’t cut off"
   ],
   1,
   "The platform’s interface covers the top and bottom of a vertical screen."
  ]
 ]
}, "en");
