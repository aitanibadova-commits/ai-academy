/* English lesson continuation (+5 min): ai-content-4-1 (translation of data/ext/ai-content/4-1.js). */
Content.ext("ai-content-4-1", {
 "s": [
  [
   "Emotion lives in the text",
   "A common mistake is trying to add emotion through settings when the text itself is flat. Synthesis reads what’s written and adjusts intonation to the meaning of the phrase. Compare: “The result turned out fairly well” and “And you know what? It worked.” The second phrase asks for lively intonation by itself. If the voice sounds dull, first rewrite the problem spot more conversationally, add a question or a short exclamation. Some services accept emotion hints right in the text — check your service’s documentation for how."
  ],
  [
   "Timing in advance",
   "A video often has to fit a set length, and finding out the text is too long only after voicing is frustrating. Do a simple measurement. Voice one paragraph with the chosen voice, count its words and divide by the duration in seconds. You get a personal coefficient for this voice with your settings. Now from the script’s word count you can see in advance whether it fits the running time. If it doesn’t, shorten the text rather than speeding up the voice: sped-up speech sounds rushed and is harder to understand."
  ],
  [
   "Terms and foreign words",
   "Texts about technology constantly contain foreign names, service names and acronyms. Synthesis may read them in one language, another, or a mix. Decide one rule for the channel and write it in a glossary: how each frequent term sounds. If a word is consistently mispronounced, write it in the voiceover text phonetically, the way it should sound. Give the glossary to ChatGPT in the adaptation prompt too, so the model substitutes the right spelling right away."
  ],
  [
   "Listening without the text",
   "When you check a track while looking at the script, your brain fills in missing sounds and misses errors. Listen with the text closed, like a viewer. Note the timecodes of places where you stumbled: wrong stress, an odd pause, a swallowed ending, a metallic tinge. Even better, have someone who hasn’t seen the script listen. If they ask you to repeat or don’t understand a phrase the first time, that’s a reason to rewrite it, even if the synthesis read everything technically correctly."
  ],
  [
   "Typical artifacts",
   "Synthesis has recognizable glitches. A cut-off on the last word of a fragment — add a period at the end and don’t trim the file’s tail too tightly. A sudden change of pace or timbre within a fragment — split it in two. A repeated or skipped word — regenerate the fragment rather than trying to splice pieces together. An odd breath or noise in a pause — remove it in editing. Keep source files in good quality: every extra compression before editing adds noise."
  ],
  [
   "A hybrid: your voice and synthesis",
   "You don’t have to choose between a live recording and synthesis. A convenient scheme for an author’s channel: you record the introduction, personal stories and the final call to action in your own voice, and synthesis voices the reference blocks, instructions and lists. Viewers hear the author where trust matters, and the routine part is done quickly. So the transition doesn’t jar, choose a synthetic voice close to your pace and even out the volume. Honestly state in the description that part of the video is voiced by synthesis."
  ]
 ],
 "walk": {
  "title": "Walkthrough: voicing a one-minute how-to",
  "task": "You need to voice a short how-to video of about a minute: how to set up reminders in an app. The script contains the feature’s brand name, numbers, abbreviations and a word with two possible pronunciations. The video opens a series, so the voice and pronunciation rules should also suit the following episodes.",
  "steps": [
   [
    "Adapting the text",
    "We run the script through the lesson’s adaptation prompt and add a glossary: how the feature name sounds, how to read the abbreviations. Then we read the result aloud ourselves. Long phrases are cut, and numbers are checked by eye: the model may have written out the wrong form. The ambiguous word is replaced, or the phrase is restructured so the context indicates the right pronunciation."
   ],
   [
    "Checking the timing",
    "We count the words in the adapted text and divide by the chosen voice’s coefficient. If it comes out noticeably over a minute, we shorten the introduction and repetitions but leave the how-to steps alone. We don’t speed up the voice: people listen to a how-to while repeating the actions on screen, and rushing hurts most here."
   ],
   [
    "Generating step by step",
    "We split the text into blocks by how-to step and voice each separately, naming the files in order. After each block we listen right away: did the term and numbers sound right? If a term is wrong, we fix its spelling in the text and in the glossary, not just in this fragment — so the error doesn’t repeat in the series’ next videos."
   ],
   [
    "Listening like a viewer",
    "We assemble the track and listen to the whole thing without the text in front of us, first in headphones, then through a phone speaker. We note the timecodes of glitches and redo only the necessary phrases. Then we ask a colleague who hasn’t seen the script to repeat one action from the video. If they manage it, the how-to is clear by ear."
   ],
   [
    "Recording it for the series",
    "We write the settings, the timing coefficient and the updated glossary into the voice card. We save the adaptation prompt with the glossary in the library. The series’ next video starts not with choosing but with filling in the template, and it sounds the same as the first."
   ]
  ]
 },
 "faq": [
  [
   "Can a synthesized voice be used in advertising and paid projects?",
   "That depends on the specific service’s terms and your subscription plan. Read the section on using outputs: is commercial use allowed, do you need to credit the service, are there platform restrictions. Save the terms and the generation date. Separately check the rights to the voice itself: if it’s a clone, you need its owner’s consent specifically for commercial use."
  ],
  [
   "Do I need to tell viewers the voice is synthesized?",
   "If a synthetic voice sounds like a real person or is presented as a specific person, yes, and many platforms explicitly require it. For a neutral narrator voice in an educational video, a short note in the description doesn’t hurt either: it costs nothing and protects trust. The main rule is that viewers mustn’t be misled about who is speaking."
  ],
  [
   "Why does the same phrase sound different when regenerated?",
   "Speech synthesis is probabilistic: intonation changes slightly with each generation, especially at high expressiveness. You can use this: generate a problem phrase several times and choose the best version. For consistency across the whole video, keep one voice and one set of settings, and voice neighboring fragments in one session with the same parameters."
  ],
  [
   "What if the synthesis just won’t pronounce a brand name?",
   "Stop fighting the spelling. In the voiceover text, write the name the way it sounds, by syllables or phonetically, adding a pronunciation hint if the service supports it. If the service has a pronunciation dictionary, add the word there once. In subtitles and the description, keep the correct spelling of the brand."
  ]
 ]
}, "en");
