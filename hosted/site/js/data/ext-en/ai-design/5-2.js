/* English lesson continuation (+5 min): ai-design-5-2 (translation of data/ext/ai-design/5-2.js). */
Content.ext("ai-design-5-2", {
 "s": [
  [
   "Cuts instead of effects",
   "Beginners often link clips with flashy transitions: wipes, spins, flashes. A simple cut is almost always better — it’s honest and doesn’t distract. Other transitions have meaning. A soft dissolve says time has passed. A fade to black closes an episode. A match cut — a round cup becomes a round logo — links frames through meaning. The last technique is especially good for AI: both frames can be generated in advance with the same composition."
  ],
  [
   "Speed and reverse",
   "Clip speed is an editing tool. Speeding up a clip is easy and safe: frames just go by faster. Strong slow motion requires generating in-between frames, and new artifacts appear on them, so check slowed fragments frame by frame. Reverse is useful too. If you need scattered beans to gather into a cup, it’s sometimes easier to generate them scattering and play the clip backward. Just watch the physics: smoke, water and steam give themselves away instantly in reverse."
  ],
  [
   "A second shot from one take",
   "If you’re short a shot, look into finished clips. By enlarging part of the frame, you get a new shot: from a medium shot of the barista, a close-up of hands with a cup. Likewise you can crop out the edge of a frame where the background drifts. There’s one limitation — resolution: with heavy enlargement the picture gets mushy. AI upscaling helps here, but afterward check faces and fine details again: the tool may add its own artifacts."
  ],
  [
   "Sound leads the cut",
   "A cut feels softer if sound and picture don’t change at the same moment. When the next shot’s sound starts slightly before the picture, the viewer already hears the coffee machine and only then sees it — the transition feels natural. The reverse technique: the previous shot’s sound carries over the new frame. For AI videos this is especially valuable: continuous sound glues clips from different generations more strongly than any transition. Always duck the music under the voice so the words can be heard."
  ],
  [
   "Order in the project",
   "An AI project quickly accumulates hundreds of files: sources, takes, versions, sounds. Without a system, in a week it’s impossible to find the right take. Name files by the storyboard shot number and take number, for example “shot03_take4.” Keep a text file with the source and prompt for each shot next to them. Put selected fragments in a separate folder. When the client asks to replace the third shot, you’ll find everything in a minute instead of trying to remember which prompt worked."
  ],
  [
   "Delivery and the master file",
   "First assemble one master — the main version of the video with final color, sound and titles. Make all platform versions from it rather than editing each separately, or revisions will diverge. Before sending, watch the final files on the devices where viewers will see them: a phone and a laptop. Check the voice volume relative to the music in headphones and on a phone speaker. Deliver files with clear names: platform, format, version number."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a teaser for a natural cosmetics line",
  "task": "There’s a twenty-second animatic approved by the client and about thirty generated clips for its shots: hands with cream, drops of oil, leaves, bottles on a shelf. A horizontal version for the website and a vertical one for stories need to be assembled, with voice, music and the line’s name.",
  "steps": [
   [
    "Sorting the material",
    "Order first: we sort clips into folders by shot and name them by shot and take number. We review all takes and mark clean fragments. It turns out there are no clean takes for the oil drop shot, while the hands shot has several. This is visible in advance, before editing, and we can decide what to do about the gap: generate more or make do with existing material."
   ],
   [
    "The rough cut",
    "We open the animatic and replace storyboard frames with the best fragments. We cover the oil drop shot with the enlargement technique: from the wide shot of the bottle we crop a close-up of the neck with a highlight. We cut the hands on action: in one shot a hand reaches for the jar, in the next, a close-up, it’s already scooping cream. We keep the running time from the animatic, even when we want to hold a beautiful clip longer."
   ],
   [
    "Sound before color",
    "We lay down the voice and music and cut the picture to them. We start the sound of water and rustling leaves slightly before their shots so the cuts become softer. We duck the music under the voice. We place the line’s name on a noticeable musical accent. At this stage the video first plays as a whole, and it becomes clear which shots are still off the rhythm."
   ],
   [
    "Color and titles",
    "We match the base: two clips are noticeably cooler than the rest, so we adjust the white balance. Then a shared layer — a light warm grade and the same grain across the whole video. The line’s name and tagline are added in the brand font from the brand book. A generated label on one of the bottles that drifts is hidden by reframing: it moves out of the frame."
   ],
   [
    "Versions and checking",
    "We lock the horizontal master and make the vertical from it with auto-reframing. We go through each shot: in two, the bottle slid to the edge — we move the frame by hand. We raise titles into the central zone, away from the platform’s interface. We watch both versions on a phone muted and with sound, fix what we find and deliver files named by platform and version number."
   ]
  ]
 },
 "faq": [
  [
   "Which editing app should I choose?",
   "Any with a multitrack timeline, color correction, audio and subtitle tools will do. Many modern editors already include AI features: speech transcription, subject isolation, reframing. The set of these features changes quickly, so choose an app for the convenience of basic editing, not for its list of new features. Skills in cutting, rhythm and color transfer from one editor to another without loss."
  ],
  [
   "Can I hand the whole edit to an AI tool?",
   "Automatic editing can assemble a draft: cut clips to music or pick fragments by text. As a starting point that can be useful. But decisions about what the viewer sees first, where to pause, which shot to remove for clarity — that’s storytelling, and you’re responsible for it. Use automation for routine work and rough assembly, and do rhythm, order and final selection yourself."
  ],
  [
   "What if a shot never worked out?",
   "There are several ways out, and not all require new generation. Crop a new shot by enlarging a neighboring clip. Replace the shot with a product packshot or a text card if it doesn’t break the story. Try generating it again from a different source frame, with simpler motion. And honestly check whether the shot is needed at all: sometimes without it the video just becomes shorter and clearer."
  ],
  [
   "How do I know the color is matched?",
   "Put stills of all shots side by side and look at them as a series of photos from one shoot. Compare white and neutral objects, shadows and skin especially: if a white cup is bluish in one frame and yellowish in another, the base isn’t matched. Also watch the video on another screen: on a phone, differences often look different than on the monitor where you edited."
  ]
 ]
}, "en");
