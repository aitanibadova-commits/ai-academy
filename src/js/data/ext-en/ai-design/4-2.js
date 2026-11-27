/* English lesson continuation (+5 min): ai-design-4-2 (translation of data/ext/ai-design/4-2.js). */
Content.ext("ai-design-4-2", {
 "s": [
  [
   "Choose the mark type first",
   "Before generating, decide what kind of logo you need. A wordmark is the name, set and refined in a special way. A lettermark is one or two letters. A symbol is a standalone graphic mark. An emblem is a mark and text inside a shared shape. A combination mark is a symbol next to the name. For a short, catchy name a wordmark is often enough, and then the generator is barely needed. For a long name or an app with an icon, a symbol will come in handy. The mark type determines what it even makes sense to generate."
  ],
  [
   "The typographic part is manual work",
   "Generators handle letters poorly, so the typographic part of a logo is done by hand. A text model can help with direction: describe the brand’s character and ask it to list suitable type features — serif or sans, wide or narrow, geometric or humanist. Then choose a licensed typeface with those features, set the name and refine it: letter spacing, individual letters, joins. It’s these adjustments that turn typesetting into a logo."
  ],
  [
   "A palette with roles and contrast",
   "An identity palette isn’t five pretty colors but roles: the main brand color, an accent for important actions, backgrounds, text color. Ask the model to suggest a palette for the brand’s character and assign roles right away. Then check color pairs for contrast with a dedicated tool: text on a background must be readable, including for people with low vision. And remember that color looks different on screen and in print: check final shades on test prints."
  ],
  [
   "Graphics from the mark’s geometry",
   "A strong identity rests not only on the logo but on recognizable graphics around it. It’s convenient to derive them from the mark itself: repeat its arc as a pattern, use its angle as a guide for compositions, turn a fragment of the mark into a photo frame. A generator is useful for finding pattern and texture ideas, but build the final elements in vector from the same geometry as the mark. Then the whole system speaks one language."
  ],
  [
   "A logo in several versions",
   "One version of a mark doesn’t fit every place. Usually you need a full version with the name, a compact one for tight spaces, and a standalone symbol or letter for the app icon and avatar. All versions must be clearly related, not different logos. Check each at its minimum size: the compact version in a site header on a phone, the symbol at browser tab icon size. If a version doesn’t read, it’s simplified, not shrunk further."
  ],
  [
   "The file kit for the client",
   "An identity isn’t finished until the client has files they can use without you. Vector formats for print and scaling, raster versions for social media and documents, color, one-color and inverted versions of each mark variant, color codes for screen and print. Clear file names and a short note on which file is for what. The model will help draft a checklist of the kit for your project, but assembling and checking it is your job."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an identity for a bike repair shop",
  "task": "A small bike repair shop in a residential area. The owner wants the brand to look reliable and neighborly, without an aggressive sporty style. A mark, a palette and graphics are needed for the sign, stickers on repaired bikes and a social media account. The name is short and already chosen.",
  "steps": [
   [
    "Metaphor and mark type",
    "We ask a text model to suggest metaphors from the brief: a wheel and spoke, a wrench, a route around the neighborhood, a patch, circular motion. We pick two: the spoke and the patch. We decide a combination mark is needed: a symbol for stickers and the avatar and a wordmark with the short name for the sign. We plan to do the typographic part by hand from the start."
   ],
   [
    "Sketches in the generator",
    "For each metaphor we generate flat one-color symbol sketches on a white background, without text, shadows or gradients, with rounded friendly geometry. We ask for different compositions of the mark, not one picture. We pick a few sketches and immediately run the lesson’s test: icon size, one color, inversion. Most are eliminated, leaving two strong directions."
   ],
   [
    "Redrawing and type",
    "The best sketch — a circle of spokes, one of which is replaced by a wrench — is redrawn in vector: we align the angles and reduce the number of spokes so the mark doesn’t shimmer at small sizes. We choose a licensed typeface with sturdy rounded shapes, set the name and refine the spacing. We check the mark with reverse image search and in the trademark registry."
   ],
   [
    "The system around the mark",
    "Palette: deep blue as the main color, warm orange as the accent for stickers and important labels, a light background. We check the contrast of color pairs. From the mark’s spokes we build a pattern for post backgrounds and packaging, and from the circle a frame for photos of repaired bikes. The generator helps find a texture resembling metal and rubber, but we use it sparingly."
   ],
   [
    "Kit and testing on applications",
    "We assemble mark versions: full for the sign, the symbol for stickers and the avatar. We insert our vector file into mockups of the sign, a round sticker and the avatar rather than asking the generator to redraw them. We prepare a file kit with a note. We show the owner the system on applications, and he immediately sees how the brand will look on the street and on customers’ bikes."
   ]
  ]
 },
 "faq": [
  [
   "How many logo concepts should I show a client?",
   "Usually a few strong directions are better than many random options. Each direction should have a clear idea and be shown on applications, not on a blank sheet. A generator lets you make dozens of sketches, but the client doesn’t need to see them: selection is part of your job. A big choice without explanations turns the discussion into a vote on taste."
  ],
  [
   "Can a mark be registered if a generator gave the idea?",
   "The rules depend on the country and keep changing. The general principle: the more substantial human creative contribution a mark contains, the stronger the position. Manual redrawing, refinement and your own typographic part create that contribution. Keep sketches and intermediate versions as a record of the work, and consult a trademark lawyer before filing an application."
  ],
  [
   "Can I just auto-vectorize a generated sketch?",
   "For a draft and discussion — yes. For the final logo — no. Auto-tracing repeats all the raster’s irregularities and creates extra nodes and curves without precise geometry. On a large sign or in vinyl cutting it shows immediately. The final mark is built by hand from the sketch: that gives even shapes, clean curves and optical balance that hold up at any scale."
  ]
 ]
}, "en");
