/* English lesson script and theory: ai-content-2-2 (translation of data/scripts/ai-content/2-2.js; q — check questions). */
Content.script("ai-content-2-2", {
 "lead": "A good post with a neural network isn’t written with one button but in several steps: thesis, material, outline, draft, polishing. Each step is short, but skipping any of them makes the text empty. In this lesson we’ll walk through a process where you’re responsible for meaning and facts, and ChatGPT for structure and speed.",
 "hook": "You type “write a post about burnout” into ChatGPT and get a neat text with five tips the reader has seen a hundred times. You add “make it more interesting” — exclamation marks and metaphors appear, but no more substance. The model isn’t to blame: it was given neither an idea nor material.",
 "learn": [
  "Formulate a post’s thesis and gather material before generating text",
  "Get an outline and several headline and opening options from ChatGPT",
  "Write articles in parts and adapt one idea to different platforms"
 ],
 "s": [
  [
   "Thesis before text",
   "Start with one sentence: what the reader should understand or do after the post. Not “a post about burnout” but “burnout often starts not with overwork but with losing control over tasks.” The thesis is the key idea from the content plan, refined into a statement. If you can’t formulate it, it’s too early to write."
  ],
  [
   "You provide the material",
   "The model knows the general; a post’s value is in the particular. Before generating, write down as bullet points what only you have: a case from practice, an observation, a mistake, a number from your experience, an answer to a client. Five to seven points are enough. This material is what will set your text apart from a thousand similar ones, and it’s exactly what you mustn’t let the neural network invent."
  ],
  [
   "Outline first",
   "Don’t ask for a finished text right away. Ask for an outline: what parts the post consists of, what idea each part carries and which point of your material goes there. An outline can be fixed in a minute, while rewriting a finished text takes a long time. When you’re happy with the structure, the draft based on it comes out with almost no edits."
  ],
  [
   "The opening decides",
   "The first lines determine whether the post gets read to the end. Ask the model for five versions of the first paragraph using different techniques: a question, an unexpected statement, a scene from life, a reader’s mistake, the conclusion up front. Choose one or combine two into your own. The same technique works for article headlines: generate options and choose, rather than accepting the first."
  ],
  [
   "A draft with style",
   "For the draft, assemble the prompt from ready-made blocks: the style guide from the author’s voice lesson, the pillar card, the thesis, the material and the approved outline. Specify the length and platform. In such a prompt there’s almost nothing to guess, so the text immediately sounds closer to you. Ask the model not to add facts that aren’t in the material."
  ],
  [
   "Articles in parts",
   "Don’t generate a long article in one request. First an outline with subheadings, then each section separately, with a reminder of the article’s thesis and what’s already been written. That way sections come out even in depth, and you check each one along the way. At the end, ask the model to read the whole article and find repetitions and gaps in logic."
  ],
  [
   "One idea, different platforms",
   "A finished post is easy to adapt: a short version for a messenger, a five-slide carousel, a newsletter text. Ask for an adaptation that accounts for the format: “keep the thesis and the example, cut to three paragraphs, the first line must work without context.” Adaptation isn’t trimming but rebuilding for how people read on a particular platform."
  ]
 ],
 "sx": [
  [
   "The call to action",
   "Every post ends with a next step for the reader: answer a question, save it, try an exercise, sign up. The step should follow from the pillar: value leads to saving, engagement to a comment, sales to an inquiry. Ask the model for three gentle options and drop any that sound like pressure."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A post with a neural network in five steps",
   "steps": [
    "Thesis: one statement for the reader",
    "Material: 5–7 points from your experience",
    "Outline: the post’s parts and each part’s idea",
    "Opening: 5 options, choose the best",
    "A draft from the outline with the style guide"
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: a post draft from an outline",
   "text": "[Author’s style guide]\nPillar: [pillar card]\nThesis: burnout often starts with losing control over tasks.\nMaterial (use only this; don’t add facts):\n- [a case from practice]\n- [an observation]\n- [advice that worked]\nOutline: [approved outline]\nWrite a post for [platform], up to 1,500 characters.\nFirst paragraph — option 3 of those suggested.\nEnd with one question to the reader."
  },
  {
   "kind": "split",
   "title": "A request without an idea and with one",
   "bad": "Write a post about burnout. Make it interesting.",
   "good": "Thesis: burnout starts with losing control.\nMaterial: three of my points from practice.\nFirst suggest a 4-part outline; don’t write the text yet.",
   "note": "You don’t ask for interest — you build it in with the thesis and material."
  }
 ],
 "cs": {
  "title": "Example: an HR consultant’s post",
  "before": "The request “write a post about interviews” produced a list of generic tips. The author edited every phrase and still published the text unsure whether her readers needed it.",
  "after": "She formulated a thesis, wrote down three cases from her practice, approved a four-part outline and chose an opening from five options. The draft was written with her style guide.",
  "result": "The post rests on her experience and sounds like her. Edits came down to a couple of phrases, and a carousel came out of the same material right away."
 },
 "err": [
  "Asking for a finished text without a thesis — the model picks the most generic idea",
  "Not providing your own material, so the model fills the post with platitudes or inventions",
  "Generating a long article in one request — by the end the text loses depth",
  "Accepting the first headline and opening instead of choosing from options"
 ],
 "why": "The quality of a text is determined by what goes into it. The thesis sets the direction, your material provides unique content, and the outline fixes the logic before the words appear. The model is left with what it does well: presenting what it’s given coherently and quickly. Generating opening options adds choice where the first version is rarely the best.",
 "q": [
  [
   "What should come before generating a post?",
   [
    "A thesis — one statement of what the reader should understand or do",
    "Choosing a color scheme and illustration style",
    "A set of hashtags and keywords",
    "A finished catchy headline that the content of the post is then fitted to"
   ],
   0,
   "If you can’t formulate the thesis, it’s too early to write."
  ],
  [
   "Why provide your own material in the prompt?",
   [
    "To make the prompt longer: models obey detailed requests with lots of context better",
    "It sets the text apart, and the model mustn’t invent it",
    "Without it the model will refuse to write on a niche topic",
    "To save time"
   ],
   1,
   "Cases, observations and numbers from your experience are the post’s value."
  ],
  [
   "Why ask for an outline before the text?",
   [
    "Outlines look neater and are easier to show to a manager for approval",
    "Without a ready outline the model can’t write long texts coherently and in order",
    "An outline can be fixed in a minute, while rewriting a text takes long",
    "Platforms rank structured texts higher"
   ],
   2,
   "When the structure is right, the draft comes out with almost no edits."
  ],
  [
   "How should a long article be generated?",
   [
    "In one big request, so the model keeps the whole text in mind at once",
    "The conclusion first, then the rest",
    "Several full versions, then stitch the best parts",
    "Outline first, then each section separately with a reminder of the thesis"
   ],
   3,
   "Sections come out even in depth, and each can be checked along the way."
  ]
 ]
}, "en");
