/* English lesson script and theory: ai-content-4-1 (translation of data/scripts/ai-content/4-1.js; q — check questions). */
Content.script("ai-content-4-1", {
 "lead": "Speech synthesis now sounds so natural that the weak spot in a voiceover is almost never the voice but the text. A script written for the eye stumbles when heard: long sentences, numbers, abbreviations, words with two possible pronunciations. In this lesson we’ll look at how to prepare text for the ear, choose a voice, voice it without artifacts and treat other people’s voices and your own honestly.",
 "hook": "You pasted a finished video script into a speech synthesis service and got an even but lifeless track. The voice read “approx. 3–5 min.” as a jumble of sounds, pronounced “record” as a noun where it should have been a verb, and delivered a three-line sentence in one breath. Rewriting everything by hand takes long, and hiring a voice actor for every video is expensive.",
 "learn": [
  "Turn a script from text for reading into text for listening, with pauses, numbers and pronunciation",
  "Choose a voice and its settings for the format and test them on a sample phrase",
  "Voice in fragments, fix errors precisely and respect rights to a voice"
 ],
 "s": [
  [
   "Text for the ear, not the eye",
   "The eye can go back to the start of a long sentence; the ear can’t. So text for voiceover is built differently: one idea per sentence, the key word near the end of the phrase, no parentheses or footnotes. Ask ChatGPT to do it for you: “Rewrite the text for a narrator. Sentences no longer than 15 words, no parentheses or lists, conversational word order. Don’t change the meaning or facts.” Then read the result aloud yourself — where you stumble, the synthesis will too."
  ],
  [
   "Numbers, abbreviations, symbols",
   "A synthesizer doesn’t always know how to read “3–5,” “i.e.,” “No.,” “%” or a date. It’s more reliable to write everything out in words the way it should sound: “three to five,” “that is,” “twenty twenty-five.” Decide abbreviations individually: some are read letter by letter, others as a word. If the service consistently mispronounces a brand name, write it the way it sounds — in a voiceover script, sound matters, not spelling."
  ],
  [
   "Pronunciation and homographs",
   "English is full of words spelled the same but pronounced differently: “read,” “lead,” “record,” “live,” “minute.” The model guesses the pronunciation from context and sometimes gets it wrong. There are three techniques. Restructure the phrase so the context becomes unambiguous. Replace the word with a synonym. Or use the service’s own tools: many accept pronunciation hints or keep a pronunciation dictionary for recurring terms."
  ],
  [
   "Pauses and intonation",
   "For synthesis, punctuation is a score. A period gives a pause and a falling tone, a comma a short stop, an ellipsis draws the phrase out, a question mark raises the intonation. A new paragraph usually gives a longer pause. If the voice rattles on, split the text into short sentences. If it sounds choppy, join pairs of short phrases with a comma or a dash. That’s faster than fiddling with settings."
  ],
  [
   "Choosing a voice for the format",
   "The voice is part of the channel’s image. An educational video needs a calm, clear timbre; a dynamic short video an energetic one; a story a warmer and more unhurried one. Don’t choose by the library description. Take two or three phrases from a real script — with a number, with a question and with emotion — and run them through three or four candidates. Listen on a phone and in headphones, since that’s how the audience will listen."
  ],
  [
   "Settings without magic",
   "Speech synthesis services such as ElevenLabs usually have parameters that balance a voice’s stability and expressiveness. More stability means smoother and more predictable, but more monotonous. More expressiveness means livelier, but with a higher risk of odd intonation. Change one parameter at a time and compare on the same test phrase. Write the values you settle on into a voice card so that all the channel’s videos sound the same."
  ],
  [
   "Voicing in fragments",
   "Don’t generate a ten-minute text in one piece. Voice it by paragraph or by content block and name the files in order. That way an error in one word costs one short re-take, not the whole track. Long generations also drift more often: the pace and timbre change toward the end. After assembly, listen to the whole thing from start to finish, since the joins between fragments are audible only in the flow."
  ],
  [
   "Mixing with video",
   "A voiceover lives in a video together with the picture and music. Even out the fragments’ volume so one isn’t quieter than another. Leave short pauses where an important shot or on-screen text appears — viewers need time to read it. If the video was assembled in Runway or Kling to a finished text, voiceover comes first and editing follows it: fitting speech to a cut is harder than cutting video to speech."
  ]
 ],
 "sx": [
  [
   "Voice cloning and consent",
   "You may clone your own voice or the voice of a person who has given explicit consent, preferably in writing, with clear boundaries: for which projects, for how long, whether the text can change. Using a celebrity’s, colleague’s or client’s voice without permission violates their rights and leads straight to deceiving the audience. Store samples and consents separately and don’t give third parties access to the clone. If a video is voiced entirely by synthesis in a real person’s name, tell viewers in the description."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From script to finished track",
   "steps": [
    "Rewrite the text for the ear",
    "Numbers, abbreviations and pronunciation — in words",
    "Choose a voice using test phrases",
    "Voice by paragraph and redo errors",
    "Listen to the whole and mix with video"
   ]
  },
  {
   "kind": "split",
   "title": "Text for reading versus text for voiceover",
   "bad": "In 2025, sales grew 1.5x (see report), i.e. the strategy we described earlier worked — incl. thanks to new channels.",
   "good": "In twenty twenty-five, sales grew one and a half times.\nSo the strategy worked.\nAnd largely thanks to new channels.",
   "note": "Numbers in words, no parentheses or abbreviations, one idea per sentence. The figures here are illustrative."
  },
  {
   "kind": "code",
   "title": "Prompt: adapting a script for voiceover",
   "text": "You are a voiceover script editor.\nRewrite the script below for speech synthesis.\nRules:\n- one idea per sentence, up to 15 words;\n- numbers, dates, units and abbreviations — in words, as spoken;\n- no parentheses, lists or symbols;\n- list words with ambiguous pronunciation separately.\nDon’t change facts or meaning.\n<script>\n...\n</script>"
  }
 ],
 "cs": {
  "title": "Example: voicing an educational video",
  "before": "The author pasted an article’s script into synthesis whole. The voice mispronounced terms, read abbreviations letter by letter and sped up noticeably toward the end. Corrections took longer than the recording itself.",
  "after": "The script went through the adaptation prompt, terms went into a pronunciation dictionary, the voice was chosen from three test phrases, and it was voiced by paragraph, listening to each block.",
  "result": "The track sounds even from start to finish, errors are fixed by redoing one phrase, and the voice settings are recorded and reused in later videos."
 },
 "err": [
  "Voicing text written for reading: long sentences, parentheses, numbers and abbreviations",
  "Choosing a voice by its library description rather than phrases from your own script",
  "Generating the whole video in one piece and not listening to the full track after assembly",
  "Cloning someone else’s voice without their explicit consent and usage boundaries"
 ],
 "why": "Speech synthesis predicts sound from the written text and the context around a word. When the text is unambiguous — numbers in words, short phrases, clear punctuation — the model has nothing to guess and produces natural intonation. Voicing in fragments limits the cost of an error, and a fixed voice and settings make the channel’s sound recognizable.",
 "q": [
  [
   "What is usually the weak spot of a synthesized voiceover?",
   [
    "The voice itself: synthesis sounds flat and emotionless",
    "A text written for the eye rather than the ear",
    "The quality of the microphone used for the sample",
    "The output file format and its bitrate"
   ],
   1,
   "Long sentences, numbers and abbreviations trip up the ear and the synthesis."
  ],
  [
   "How should numbers and abbreviations be written for voiceover?",
   [
    "As digits and symbols, as usual in text",
    "As digits, with an explanation in brackets",
    "In words, the way they should sound",
    "In capitals so the voice stresses them with intonation"
   ],
   2,
   "A synthesizer doesn’t always know how to read dates, ranges and symbols."
  ],
  [
   "Why voice a long text in fragments?",
   [
    "It’s cheaper: services charge less for short fragments",
    "Speech services don’t accept long texts",
    "Short fragments sound louder and cleaner",
    "An error costs one short re-take, and long generations tend to drift"
   ],
   3,
   "Toward the end of a long generation, pace and timbre often change."
  ],
  [
   "Whose voice may you clone?",
   [
    "Your own, or a person’s who has given explicit consent with clear boundaries",
    "Anyone’s whose recordings you have, if the voice is only for internal company videos",
    "Any celebrity’s",
    "A colleague’s, if it’s for internal training"
   ],
   0,
   "Using someone’s voice without permission violates their rights and deceives the audience."
  ]
 ]
}, "en");
