/* English lesson script and theory: ai-design-4-3 (translation of data/scripts/ai-design/4-3.js; q — check questions). */
Content.script("ai-design-4-3", {
 "lead": "A brand book is the instructions that let anyone apply a brand: an in-house designer, a contractor, a marketer and now an image generator too. AI speeds up work on a brand book: it helps structure sections, write clear rules and show examples of use. And a modern brand book gains a new section — rules for generating visuals in the brand’s style.",
 "hook": "You delivered an identity to a client, and a month later you see their social media: the logo is stretched, the colors are eyeballed, and the posts have generated pictures in three different styles. There was a brand book — a beautiful sixty-page file — but nobody opened it. And it had no rules for generated pictures at all, because nobody thought of them.",
 "learn": [
  "Build a brand book around the tasks of the people who will apply it",
  "Write rules with AI that are short and checkable, with “do” and “don’t” examples",
  "Add a section with rules and prompt templates for generating visuals"
 ],
 "s": [
  [
   "A brand book for its users",
   "A brand book isn’t read by design aesthetes but by people with a task: make a post, a banner layout, a sign. Start with the question of who will open it and why. Ask the model to list typical tasks for each role: marketer, print contractor, social media specialist. Structure the sections around these tasks, not around the order in which the identity was created."
  ],
  [
   "Essential sections",
   "The basic framework is almost always the same: the brand’s idea and character, the logo with clear space and minimum size, the palette with codes for screen and print, typography, graphic elements, image style, voice and tone of copy, examples of use. The model will help draft a checklist of sections for your project and point out what you missed, such as rules for co-branding with partner logos."
  ],
  [
   "Rules you can check",
   "A weak rule sounds like “use the logo carefully.” A strong one: “the minimum on-screen logo width is 24 pixels; the clear space equals the height of a letter in the name.” Ask the model to rewrite your wording so every rule can be checked by eye or with a ruler. And to shorten it: brand book pages should be flipped through, not read like a contract."
  ],
  [
   "Do and don’t with examples",
   "Rules are best understood through examples. For the logo, palette and photos, show pairs: right and wrong. The wrong versions — a stretched mark, an off-brand color, the logo on a busy background — are made by hand from your vector file in minutes. A generator is useful for examples of photo and illustration style: which shots suit the brand and which don’t."
  ],
  [
   "Brand voice in the brand book",
   "The section on copy is often skipped, and then everyone writes their own way. Use what we did in the UX writing lesson: three or four voice rules, a glossary, sample phrases for different situations. The model is good at generating “we say” and “we don’t say” examples from your rules. Check that the examples sound like your brand, not like averaged marketing copy."
  ],
  [
   "A section for generating visuals",
   "If the client’s team will generate images themselves, without rules the style will drift within a week. Add a section: the brand’s style anchor as ready-made text, a prompt template with a fixed and a variable part, reference images, a list of prohibitions. This is a direct application of the techniques from the lesson on series consistency, only now they’re used by people without design experience."
  ],
  [
   "Prohibitions for generation",
   "In the generation rules, be sure to state what’s not allowed. Don’t generate the logo — only insert the finished file. Don’t use artists’ names or other brands in prompts. Don’t depict real people without their consent. Don’t publish pictures without checking for artifacts: extra fingers, distorted text, strange objects. Such prohibitions protect the brand from both mistakes and legal risks."
  ],
  [
   "A living document",
   "A brand book goes out of date: new applications, new generators, new social media formats appear. Make it easy to update: a web page or shared document is more convenient than a PDF. Assign someone responsible and periodically review the prompts section: wording that worked in one generator version may give a different result in the next."
  ]
 ],
 "sx": [
  [
   "Testing the brand book on a newcomer",
   "The best test of a brand book is to give it to someone who hasn’t seen the project and ask them to make a post or banner with it. Each of their questions is a gap in the document. You can also do a preliminary test: give the model the brand book’s text and ask it to find contradictions, unclear rules and situations it doesn’t cover. But a test on a living person is still needed."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Brand book framework",
   "head": [
    "Section",
    "What’s inside"
   ],
   "rows": [
    [
     "Idea and character",
     "The brand’s essence, values, tone in two paragraphs"
    ],
    [
     "Logo",
     "Versions, clear space, minimum size, don’ts"
    ],
    [
     "Color and type",
     "Codes for screen and print, typefaces, hierarchy"
    ],
    [
     "Images and voice",
     "Photo and illustration style, copy rules"
    ],
    [
     "Generating visuals",
     "Style anchor, prompt template, references, prohibitions"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "Brand book page: generating images",
   "text": "STYLE ANCHOR (copy without changes):\nnatural light documentary photo, warm neutral palette of\nsand, clay and off-white, matte textures, calm composition,\none subject, generous empty space, no text in image\n\nVARIABLE PART: [who] [doing what] [where, time of day]\n\nREFERENCES: images 1–4 from the brand folder as a style reference\nDON’T: generate the logo; artists’ names or other\nbrands in prompts; real people without consent;\npublishing without checking for artifacts"
  },
  {
   "kind": "split",
   "title": "A rule in the brand book",
   "bad": "Use the logo carefully and with enough margin so it looks good.",
   "good": "Logo clear space: the height of the capital letter in the name on all sides.\nMinimum width: 24 px on screen, 15 mm in print.\nOn photos: only the white version on a calm area.",
   "note": "A good rule can be checked by eye or with a ruler, without interpretation."
  }
 ],
 "cs": {
  "title": "Example: a brand book for a bakery chain",
  "before": "The chain had a PDF brand book with beautiful spreads but no minimum sizes or examples of mistakes. Store managers made posters themselves and generated pictures in random styles.",
  "after": "They restructured the brand book around managers’ tasks, rewrote rules in checkable form, added “do and don’t” pairs and a generation section with a style anchor, references and prohibitions.",
  "result": "Posters and posts from different locations started looking like one chain. There were fewer questions for the designer, and corrections came down to a link to the right brand book page."
 },
 "err": [
  "Making a brand book like a portfolio rather than instructions for people’s tasks",
  "Writing vague rules without sizes, codes and examples of mistakes",
  "Leaving out generation rules even though the client’s team uses generators",
  "Allowing the logo to be generated instead of inserting the approved file"
 ],
 "why": "A brand rests on repeatability: the same elements applied the same way by different people. Checkable rules and examples remove the need to interpret, while a style anchor and prompt template carry design decisions into generation. The less room for guesswork for both people and the model, the more coherent the brand.",
 "q": [
  [
   "Around what should a brand book be structured?",
   [
    "The order in which the identity was created",
    "The best work of the designer who created the identity",
    "The tasks of the people who will apply it",
    "The structure of well-known companies’ brand books"
   ],
   2,
   "Brand books are read by people with a task: a post, a banner, a sign."
  ],
  [
   "Which rule is checkable?",
   [
    "Use the logo carefully and always with respect for the brand’s visual identity",
    "The logo must always be easy to read",
    "Leave enough space",
    "Minimum logo width is 24 px on screen, clear space equals the letter height"
   ],
   3,
   "A good rule can be checked by eye or with a ruler."
  ],
  [
   "What belongs in a section on generating visuals?",
   [
    "A style anchor, prompt template, reference images and prohibitions",
    "A list of generators with their prices",
    "The prompt the logo was generated from",
    "Artists’ names to imitate and links to their best-known works online"
   ],
   0,
   "Without rules, a team’s generated style drifts within a week."
  ],
  [
   "Why review the prompts section periodically?",
   [
    "Prompts expire legally after a year and must be re-registered together with the trademark",
    "Wording that worked in one generator version may give a different result in the next",
    "Prompts need updating to follow new design trends",
    "Generators remember prompts and stop following them"
   ],
   1,
   "A brand book is a living document and needs a responsible owner."
  ]
 ]
}, "en");
