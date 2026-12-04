/* English lesson script and theory: ai-content-2-3 (translation of data/scripts/ai-content/2-3.js; q — check questions). */
Content.script("ai-content-2-3", {
 "lead": "A script is a video plan in which the text and the picture are conceived together. A post can be reread, but a viewer watches a video once and doesn’t control its pace. So a script has its own rules: a strong opening, one idea, short blocks and an understanding of what’s on screen at every moment.",
 "hook": "You take a successful post, ask the neural network to “turn it into a video script” and get the same post split into paragraphs. You record it — and the video feels drawn out, viewers leave in the first seconds, and the screen shows the same face the whole time. Text for reading and a video script are different genres.",
 "learn": [
  "Build a script for short and long videos on a clear structure",
  "Write a script in two columns: what’s heard and what’s seen on screen",
  "Get hook options from ChatGPT and check the running time before shooting"
 ],
 "s": [
  [
   "One idea per video",
   "A short video can hold one idea; a long one, one topic with several steps. Before the script, formulate what the viewer should take away. If there are three ideas, that’s three videos, not one. The neural network readily crams everything it knows about the topic into a script, so limit it directly in the prompt: one idea, one example, one call to action."
  ],
  [
   "A hook at the start",
   "The first seconds decide whether the viewer stays. A hook promises value, creates a question or shows the result before the explanation. Ask ChatGPT for ten first-line options for your idea using different techniques: an unexpected fact from your practice, a common mistake, a question, a before-and-after result. Pick two and test them out loud."
  ],
  [
   "Script structure",
   "A working scheme for a short video: hook, problem, solution or steps, result, call to action. A long video adds an introduction with a promise, content blocks with interim conclusions and a wrap-up. Each block is a few sentences, no more. Ask the model to mark up the script by block so you can see where it sags."
  ],
  [
   "Two columns",
   "Write the script in two columns: on the left what’s heard, on the right what’s seen. The picture shouldn’t simply duplicate the words. If you say “three mistakes,” a counter can appear on screen; if you talk about a result, an example of the result. Ask ChatGPT to suggest visuals for each block: a shot, on-screen text, a cutaway or a generated scene."
  ],
  [
   "Changing the picture",
   "A static shot quickly gets tiring. In the right column, plan shot changes, cutaways, captions, close-ups of details. Some cutaways can be generated in Kling or Runway — we’ll get to that in the next module. Already at the script stage, mark which shots will be filmed, which generated and which assembled from screen recordings and graphics."
  ],
  [
   "Running time",
   "A video’s length depends on speaking pace, and everyone’s pace is different. The most reliable method is to read the script aloud with a timer at your normal pace. If it runs over, ask the model to shorten a specific block, not the whole text: “cut the solution block in half, keep the example.” Cut introductions and repetitions first."
  ],
  [
   "A script for voiceover",
   "If the video will be voiced with speech synthesis, the script needs extra preparation: numbers, abbreviations, stress, pauses. More on that in the voice module. At the script stage one rule is enough: each sentence should be easy to say in one breath and understandable without the visuals."
  ]
 ],
 "sx": [
  [
   "A script from a post",
   "To turn a post into a script, don’t ask it to “rework” the post. Give the model the post’s thesis and material and ask it to build a new video structure: a hook, blocks and visuals. That produces a standalone script rather than text read aloud, and one idea works both in the feed and in video."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The structure of a short video",
   "steps": [
    "Hook: a question, a mistake or a result",
    "Problem: why it matters to the viewer",
    "Solution: steps or one key technique",
    "Result: what will change",
    "Call to action: one action"
   ]
  },
  {
   "kind": "table",
   "title": "A two-column script",
   "head": [
    "Block",
    "Heard",
    "Seen on screen"
   ],
   "rows": [
    [
     "Hook",
     "“You spend an hour on something that takes a minute”",
     "Close-up: a clock, then a timer on screen"
    ],
    [
     "Problem",
     "Why routine eats the day",
     "A sped-up desktop recording"
    ],
    [
     "Solution",
     "One technique, step by step",
     "A screen recording and numbered step captions"
    ],
    [
     "Call to action",
     "Save this and try it today",
     "A final slide with the technique"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: a short video script",
   "text": "You are a writer of short educational videos.\nThe video’s idea: [one statement].\nMaterial: [my example and steps].\nViewer: [who they are and what they know].\nFirst give 10 first-line options using different techniques.\nThen the script as a table: block | narrator text | what’s on screen.\nBlocks: hook, problem, solution, result, call to action.\nShort sentences, no jargon.\nFor each shot, mark: filmed, generated or graphics."
  }
 ],
 "cs": {
  "title": "Example: a video for a home renovation channel",
  "before": "The author read a post about choosing paint into the camera. The video came out long, with a thirty-second introduction and no change of picture, and viewers left right at the start.",
  "after": "With ChatGPT they chose one idea and a hook about a common mistake, laid out the script in two columns, planned close-ups and a couple of generated cutaways, and trimmed the text against a timer.",
  "result": "The video became short and dynamic: every phrase is supported by a picture, and the idea is clear from the first seconds."
 },
 "err": [
  "Reading a post aloud instead of a script — no hook and no change of picture",
  "Cramming several ideas into one short video",
  "Writing only the narrator text and inventing visuals during editing",
  "Estimating length by eye instead of reading aloud with a timer"
 ],
 "why": "Video is perceived linearly: the viewer can’t go back to the start of a paragraph, so they need one clear idea and a reason to stay in the first seconds. Two columns force you to think about the picture at the same time as the text, and editing follows the plan instead of rescuing the video after the fact.",
 "q": [
  [
   "How many ideas can a short video hold?",
   [
    "As many as you can fit in",
    "One idea",
    "Exactly three, by the rule of three",
    "It depends only on speaking pace"
   ],
   1,
   "If there are three ideas, that’s three videos, not one."
  ],
  [
   "What is a two-column script?",
   [
    "Text in two languages: original on the left, subtitle translation on the right",
    "Two script versions for an A/B test",
    "What’s heard on the left, what’s seen on screen on the right",
    "The script on the left, editor’s notes on the right"
   ],
   2,
   "The picture shouldn’t simply duplicate the words."
  ],
  [
   "How do you check a video’s running time reliably?",
   [
    "Count the words by eye and divide by an average speaking pace",
    "Ask the model to estimate the duration",
    "Look at the voiceover file size and convert it into minutes",
    "Read the script aloud with a timer at your normal pace"
   ],
   3,
   "Speaking pace varies, so reading aloud is the most reliable method."
  ],
  [
   "What should you do if the script runs too long?",
   [
    "Ask the model to shorten a specific block, cutting introductions and repetitions first",
    "Speak faster when recording",
    "Delete the hook at the start so the video gets straight to the point and saves seconds",
    "Leave it: the platform will trim the excess"
   ],
   0,
   "Shortening a specific block keeps the important parts, such as the example."
  ]
 ]
}, "en");
