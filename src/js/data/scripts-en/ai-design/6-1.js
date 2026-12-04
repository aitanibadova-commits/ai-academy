/* English lesson script and theory: ai-design-6-1 (translation of data/scripts/ai-design/6-1.js; q — check questions). */
Content.script("ai-design-6-1", {
 "lead": "In the final module you’ll build your own project: a brand identity, that is, a brand’s visual system, from brief to a set of applications. This lesson is about linking everything you’ve learned into one process: research, naming, logo, images, rules and motion. What matters here isn’t individual techniques but the order of work and the decisions made by the designer, not the generator.",
 "hook": "You can generate beautiful logos, patterns and photo styles, but when you sit down to make a complete identity, you end up with a folder of disconnected pictures. Each is good, but together they don’t look like one brand, and there’s no answer to “why exactly this way.” You can’t sell such a folder to a client, and in a portfolio it looks like a compilation of generations.",
 "learn": [
  "Structure an identity project in stages: brief, platform, concepts, system, applications",
  "Derive every visual decision from the brand strategy and record its rationale",
  "Divide work between AI and manual refinement: where to generate options, where to do it yourself"
 ],
 "s": [
  [
   "Choose a project with constraints",
   "For a learning project, take a real or plausible task with clear boundaries: a small business, a specific audience, a clear competitive landscape. For example, a city bike repair shop that wants to attract not only athletes but also commuters. Constraints are useful: they force you to make decisions. If the project is fictional, mark that honestly now and later in your portfolio. Don’t take someone else’s active brand for a “redesign” without the owner’s request — make your own."
  ],
  [
   "Brief and platform",
   "Before any picture, define the brand platform on one page: whom it’s for, what problem it solves, how it differs from competitors, its character in three or four words. The UX fundamentals module comes in handy here: a text model will help compress interviews and reviews into an audience portrait and check whether your positioning sounds like everyone else’s. Write the character as contrasts: “friendly but not childish,” “technical but not snobbish” — that makes it easier to translate into a visual language."
  ],
  [
   "From words to visual hypotheses",
   "Each character word needs to be translated into decisions about shape, color, type and images. “Technical” might mean precise geometric shapes and a monospaced accent font. “Friendly” — rounded corners and a warm accent color. Formulate two or three different concepts, each its own interpretation of the character. For each, make a mood board: generate images in Midjourney or Flux with prompts built on these decisions, not on other brands’ names or artists’ names."
  ],
  [
   "Naming and the mark",
   "If the brand doesn’t have a name yet, follow the path from module four: a long list of options with AI, filtering by meaning and sound, checking name and domain availability. Then the mark. AI is great at giving directions: which metaphors and shapes are possible at all. But draw the final logo by hand in vector: refined geometry, optical compensation, legibility at small sizes. A generated raster picture won’t do as a logo, and rights to purely generated images are limited in a number of countries — that matters for trademark registration."
  ],
  [
   "The system matters more than the mark",
   "An identity isn’t a logo but a set of rules by which any new application is recognized as yours. Define a palette with color roles: primary, accent, backgrounds. Choose a font pairing licensed for commercial use. Add a graphic element that works without the logo: a pattern, a label shape, a distinctive line. For a bike shop it could be a chain or spoke motif, simplified to geometry. The system test: cover the logo — is the brand still recognizable?"
  ],
  [
   "Image style as a prompt",
   "A brand’s generated images should look like one photo shoot. Describe the image style once and turn it into a style block for prompts: type of shot, light, palette, shot size, mood, what never appears in the frame. Use the consistency techniques from the image generation module: style references, a fixed set of words. This block becomes part of the brand book, and anyone on the client’s team can generate images without breaking the visual language."
  ],
  [
   "Applications and motion",
   "A system is tested on real applications. Pick five to seven that matter for this particular business: a sign, a business card, a social post, packaging or a sticker, a website page, a uniform. Mockups can be assembled with scene generation, but make the layout on the application with the real logo files and fonts. Add motion from the video module: a short logo animation or an intro clip. Motion identity is often expected by clients today and looks good in a case study."
  ],
  [
   "A decision log",
   "Throughout the project, keep a log: what decision was made, why, which options were rejected and on what basis. Save key prompts and intermediate results. This isn’t bureaucracy: the log becomes the basis of the client presentation and the portfolio case study in the next lesson. When the client asks why the color is exactly this, you’ll answer with a link to the strategy, not “it looks nicer.”"
  ]
 ],
 "sx": [
  [
   "Where AI, where hands",
   "A handy rule for dividing the work. AI goes where breadth is needed: name options, mark directions, mood boards, mockup scenes, draft copy. Hands and head go where precision and responsibility are needed: choosing the concept, the vector mark, typography, checking rights and name availability, final layouts. That way you get AI’s speed without losing the quality and legal cleanliness of the result."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Stages of an identity project",
   "steps": [
    "Brief and platform: audience, difference, character",
    "Two or three concepts with mood boards",
    "Name and mark: options with AI, final in vector",
    "System: color, type, graphics, image style",
    "Applications, motion, decision log"
   ]
  },
  {
   "kind": "table",
   "title": "Translating brand character into visual decisions",
   "head": [
    "Character trait",
    "Shape and graphics",
    "Color and type"
   ],
   "rows": [
    [
     "Technical but not snobbish",
     "Precise geometry, a spoke motif",
     "Monospaced accent, graphite"
    ],
    [
     "Friendly but not childish",
     "Rounded label corners",
     "Warm orange as the accent"
    ],
    [
     "Urban, everyday",
     "Photos in real settings, not a studio",
     "A muted city palette"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "Brand image style block",
   "text": "[IMAGE STYLE — BIKE REPAIR SHOP]\ndocumentary photography, natural daylight,\nurban setting, real people in everyday clothes,\nmedium shot, hands at work, bicycle details,\nmuted palette with one warm orange accent,\nlight film grain\nnever: sporty bravado, studio background, neon, lycra"
  }
 ],
 "cs": {
  "title": "Example: an identity for a city bike repair shop",
  "before": "The first version of the project was a folder of forty generations: logos in different styles, random bike photos, three palettes. Asked why an option was chosen, the answer was “I liked it.”",
  "after": "They defined the platform and character as contrasts, made two concepts with mood boards, drew the mark in vector based on a spoke motif, and described the image style as a style block.",
  "result": "The result was a system recognizable without the logo and a log where every decision is tied to the strategy. A presentation and a portfolio case study were easily assembled from it."
 },
 "err": [
  "Starting by generating logos without a brand platform and character",
  "Using a generated raster mark as the final logo",
  "Building prompts on living artists’ names or other brands’ styles",
  "Not recording decisions and prompts — then there’s nothing to show the client or in a case study"
 ],
 "why": "An identity works through repetition: the same rules on all applications create recognition. When every visual decision is derived from the brand’s character, the system becomes coherent by itself. AI speeds up the search for options, but coherence comes from a clear strategy and the rules the designer sets.",
 "q": [
  [
   "What should come before generating any logo?",
   [
    "Choosing a generator and its subscription plan",
    "A colour palette and font pairing",
    "A brand platform: audience, problem, difference and character",
    "Mockups of the applications"
   ],
   2,
   "Every visual decision should be derived from the brand’s character."
  ],
  [
   "Why write brand character as contrasts like “friendly but not childish”?",
   [
    "It sounds more professional and solid in a presentation",
    "Generators understand paired descriptions better",
    "Contrasts make the brief shorter",
    "It’s easier to translate into concrete visual decisions"
   ],
   3,
   "Contrasts show the boundaries of the character, not just its direction."
  ],
  [
   "How do you test whether an identity works as a system?",
   [
    "Cover the logo and check whether the brand is still recognizable",
    "Check the logo at its largest size",
    "Generate more variations of each item and pick the best one",
    "Ask the model to rate how coherent the identity is"
   ],
   0,
   "An identity is a set of rules, not just a logo."
  ],
  [
   "Why keep a decision log?",
   [
    "For bureaucratic reporting to the studio’s management",
    "It becomes the basis of the client presentation and portfolio case study",
    "So the generator remembers past decisions",
    "To count billable hours more precisely"
   ],
   1,
   "You can answer “why this color” with a link to the strategy."
  ]
 ]
}, "en");
