/* English lesson continuation (+5 min): ai-content-3-3 (translation of data/ext/ai-content/3-3.js). */
Content.ext("ai-content-3-3", {
 "s": [
  [
   "A fictional presenter card",
   "If you chose a fictional character, describe it with a card just like a pillar: appearance, approximate age, clothing style, background, demeanor, tone of voice. The card keeps the presenter the same across all videos and lets you recreate them if you have to switch services. Separately check that the character doesn’t resemble a recognizable real person: a likeness to a celebrity creates both legal and reputational risks."
  ],
  [
   "Localization, not just translation",
   "One of the strongest uses of an avatar is versions of a video in other languages. But translating the script is only part of the work. Ask ChatGPT to translate the text in spoken language and flag places that need adapting: examples, units of measure, date formats, jokes and references only your audience understands. A native speaker or professional translator must check the finished translation. Viewers will notice an error in a video, and fixing it costs more than fixing text."
  ],
  [
   "Checking the finished video",
   "Watch a generated avatar video carefully before publishing. Does the lip movement match the speech, especially on names and terms? Is the gaze natural, are there repetitive identical gestures that give away the synthetic delivery? Do phrases get cut off where blocks are joined? Watch at normal speed and on a large screen: small defects aren’t visible on a phone, but viewers may watch on any device. A defect you find is often fixed by rephrasing the sentence."
  ],
  [
   "Who speaks in your name",
   "A digital double can say any text, so set rules in advance. Who on the team has access to the avatar and the voice. Which topics the double can voice without your review and which only after it. What is never said in your name by synthesis: promises, apologies, positions on controversial issues. Use strong passwords and two-factor authentication in services that store the source files and models of your face and voice."
  ],
  [
   "How to tell viewers about the double",
   "A note about a digital presenter shouldn’t sound like an excuse. A short, clear sentence in the description or the first frame is enough: “In this video the presenter is a digital copy of the author; the text was written and checked by the author.” This wording immediately answers the viewer’s main question — who is responsible for the content. The same note in every video of the series becomes familiar and doesn’t distract. Follow platform labeling rules in any case."
  ],
  [
   "Listen to feedback",
   "Viewers react to avatars in different ways, and it’s hard to predict in advance. Read the comments and watch for recurring remarks: the presenter seems unpleasant, the voice sounds unnatural, people want to see the live author. That’s a reason to rethink the balance: keep the avatar in reference videos and appear yourself more often in training ones, reduce the presenter’s screen time or change the format. An avatar is a tool, not an obligation."
  ]
 ],
 "walk": {
  "title": "Walkthrough: videos answering a craft store’s customer questions",
  "task": "A small online craft supply store wants a series of short videos answering customers’ frequent questions: delivery, returns, caring for materials. The owner doesn’t want to be on camera, and the delivery rules change several times a year. The task is to decide how to make an avatar series that’s easy to update and that people trust.",
  "steps": [
   [
    "Selecting questions",
    "We export questions from customer correspondence, remove names and personal data, and ask ChatGPT to group them by topic. For the avatar we select reference questions: delivery, returns, yarn care. Questions where personal experience matters, such as the store’s story, are left for a live video by the owner or for text. Each topic gets its own short video."
   ],
   [
    "Choosing the presenter",
    "The owner doesn’t want a digital double, so we choose a fictional character and describe it with a card: a calm manner, simple clothes, a background in the store’s colors. We check that the presenter doesn’t resemble famous people. The voice is chosen from the service’s standard voices; no one’s voice needs cloning. The card is saved together with the scripts."
   ],
   [
    "Scripts in blocks",
    "We write each video’s script in short blocks in two columns: the presenter opens the video and sums up, and in the middle come screen recordings of the website, timeline diagrams and captions with the key terms. Delivery and return terms are taken from the store’s current rules, not from the model’s answers. Blocks with terms are marked as changeable so they can be found quickly when updating."
   ],
   [
    "Assembly and checking",
    "We generate the presenter blocks and watch them on a large screen: we check lip sync on material names, the gaze, repeated gestures. We rephrase one sentence with a long term, after which the lip movement becomes natural. We assemble the video, check every term on screen against the store’s rules and add subtitles for viewing without sound."
   ],
   [
    "Labeling and updates",
    "In the first frame and the description we add a short note: the presenter is digital, and the information is current as of the stated date. We set up a simple table: video, changeable blocks, date of last check. When delivery rules change, we edit the relevant block’s text, regenerate it and replace it in editing. The rest of the video stays unchanged."
   ]
  ]
 },
 "faq": [
  [
   "Can I make an avatar of a colleague for corporate videos?",
   "Only with the colleague’s explicit consent, preferably in writing. Agree in advance which videos will use their image and voice, who can create them, how long the source files are kept and what happens if the person changes their mind or leaves the company. Consent must be voluntary, without pressure. Also check the company’s internal rules and personal data legislation."
  ],
  [
   "Will viewers notice the presenter isn’t real?",
   "Often yes, especially when watching closely or in long segments, and technology and viewer habits are changing. But counting on people not noticing is a bad strategy: if the deception comes out, trust in the whole channel suffers. An honest label removes the question, and then viewers judge the video by its usefulness rather than looking for a catch in the presenter’s expressions."
  ],
  [
   "What happens to my videos if the service changes its terms or shuts down?",
   "Any external service carries that risk, so keep everything that can be transferred: the source recording for a double, the character card, scripts with block markup, finished videos. Then, if you switch services, you’ll spend time setting up the presenter again but won’t lose your content library. Before uploading source files, read the service’s terms on storing and deleting your data."
  ]
 ]
}, "en");
