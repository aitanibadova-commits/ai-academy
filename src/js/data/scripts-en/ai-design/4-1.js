/* English lesson script and theory: ai-design-4-1 (translation of data/scripts/ai-design/4-1.js; q — check questions). */
Content.script("ai-design-4-1", {
 "lead": "We’re starting the branding module, and the first step of any brand is its name. A language model can produce a hundred options in a minute, and that’s both its strength and its danger. A hundred random words don’t get you closer to a decision. In this lesson we’ll go through the process: a brief, naming strategies, broad generation, selection by criteria and the checks AI can’t do for you.",
 "hook": "A friend is opening a ceramics studio and asks you to come up with a name. You ask the model to “come up with a name for a ceramics studio” and get a familiar set: “Clay & Soul,” “The Pottery Workshop,” “Handmade Ceramics,” “Terra.” Half sound like everyone else’s, and the other half already have namesakes in neighboring towns. The model tried, but it knew nothing except the word “ceramics.”",
 "learn": [
  "Write a naming brief: audience, positioning, tone, constraints",
  "Generate names using different strategies and select them by clear criteria",
  "Run basic name checks and understand which of them require a lawyer"
 ],
 "s": [
  [
   "A name starts with a brief",
   "A model invents names from what it knows about the brand. If it knows only the category, you’ll get that category’s most common words. A naming brief answers the questions: who the audience is, how the brand differs from its neighbors, what its character is, in which languages and countries it will be used, which words and associations are undesirable. Even five lines of brief radically change the output."
  ],
  [
   "Naming strategies",
   "Names come in different types. Descriptive names say directly what the company does — clear, but hard to protect and stand out with. Associative and metaphorical names evoke an image tied to the brand’s values. Invented words are unique but require investment to be remembered. There are also compound names, names from places and plays on sound. Ask the model to generate separately for each strategy rather than mixing everything together."
  ],
  [
   "Broad generation",
   "At the first stage you need quantity and variety. Ask for twenty or thirty options per strategy with a short explanation for each: where the name comes from and what association it carries. The explanations help you understand the logic and suggest new directions. If options repeat, explicitly forbid the model from using roots already suggested and ask it to move into other semantic fields: materials, movements, sounds, nature."
  ],
  [
   "Selection criteria",
   "Agree on criteria before selecting, or the choice will turn into an argument about taste. A typical set: easy to pronounce and spell by ear, different from competitors, matches the brand’s character, has no undesirable meanings, allows for growth if the business expands. You can ask the model to rate the shortlist against these criteria with explanations, but the final decision stays with people."
  ],
  [
   "Sound and spelling",
   "Say each name aloud and ask another person to write it down by ear. If they get it wrong, customers will too — in search, in the website address, in recommendations. The model can suggest likely misspellings and unfortunate abbreviations. Check especially carefully names that will live in two languages or scripts: the same letters are often read differently."
  ],
  [
   "Linguistic check",
   "A word that sounds beautiful in one language may mean something inappropriate in another. Ask the model about the name’s meanings and sound-alikes in your markets’ languages, including slang. It’s a good first filter but not a final one: models get rare meanings and fresh slang wrong. For key markets, it’s worth checking the name with native speakers."
  ],
  [
   "Checks AI won’t do",
   "The model doesn’t reliably know whether a name is available: its knowledge is out of date and incomplete, and it may confidently answer incorrectly. Check domain and social media handle availability directly in the relevant services. Check for similar trademarks in the official registries of your countries, and for a serious project with a trademark attorney. Don’t fall in love with a name before these checks."
  ],
  [
   "Presenting names",
   "Show the client not a list of words but three to five names in context: with an explanation of the idea, an example of use in a sentence, a sketched sign or avatar. A name is judged by how it lives, not how it looks in a table. The model will help write a short story for each name and a sample tagline, and you’ll do the visual presentation."
  ]
 ],
 "sx": [
  [
   "What to avoid in names",
   "Don’t build a name on other well-known brands, their sound-alikes or recognizable elements — that’s the road to trademark disputes. Be careful with trendy prefixes and suffixes: they date quickly and make a name look like dozens of others. And don’t use real people’s names without their consent, even if it sounds like a tribute."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The naming process with AI",
   "steps": [
    "Brief: audience, difference, character, markets",
    "Generation by strategy with explanations",
    "A shortlist by agreed criteria",
    "Checks: sound, languages, domain, registries",
    "Presenting 3–5 names in context"
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for generating names",
   "text": "You are a naming specialist. Brief:\nBusiness: a small ceramics studio, tableware and workshops.\nAudience: city dwellers looking for a slow hobby.\nDifference: a focus on process and the imperfection of handmade work.\nCharacter: calm, warm, a little ironic.\nLanguages: English, the name should work internationally.\nAvoid: the words “clay,” “ceramics,” “workshop,” “terra.”\nTask: 15 names each in the strategies associative, invented\nword, and sound play. For each — one line of explanation."
  },
  {
   "kind": "table",
   "title": "Name selection criteria",
   "head": [
    "Criterion",
    "How to check"
   ],
   "rows": [
    [
     "Easy to pronounce and spell",
     "Dictate it to three people and compare spellings"
    ],
    [
     "Different from competitors",
     "Compare with a list of names in the category"
    ],
    [
     "No undesirable meanings",
     "The model as a first filter, then native speakers"
    ],
    [
     "Available to register",
     "Official registries, domains, social media directly"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a name for a plant delivery service",
  "before": "The first generation without a brief gave dozens of options with the words “green,” “flora” and “garden.” The client called it all boring, and the two names they liked turned out to be taken by similar projects.",
  "after": "They wrote a brief with the brand’s character and a list of banned words, generated separately for three strategies, picked a shortlist by criteria and checked sound, domains and registries directly.",
  "result": "Four names with stories and sample signage made it to the presentation. The client chose one, and a lawyer confirmed they saw no obstacles to registration."
 },
 "err": [
  "Asking for a name without a brief — and getting the category’s most common words",
  "Generating everything mixed together without separating naming strategies",
  "Trusting the model that a name or domain is available instead of checking registries",
  "Showing the client a long list of words without an idea and context of use"
 ],
 "why": "A model generates what’s statistically associated with the description. One category word drags along its most common associations, hence names that sound like everyone else’s. A brief, strategies and a ban on obvious roots shift generation into less worn semantic fields, while criteria and external checks filter out what the model can’t know.",
 "q": [
  [
   "Why do names generated without a brief sound like everyone else’s?",
   [
    "Knowing only the category, the model reaches for its most common words",
    "The model is lazy and gives the first options it finds without trying the others",
    "The category simply has few good words",
    "The prompt is too long and the model loses details"
   ],
   0,
   "Even five lines of brief radically change the output."
  ],
  [
   "Why generate separately for each naming strategy?",
   [
    "To get fewer options and avoid overwhelming the client",
    "Descriptive, associative and invented names work differently and are easier to compare separately",
    "The model can’t produce different name types in one request",
    "It’s quicker to get the required number of options"
   ],
   1,
   "Mixing everything together makes it harder to see each strategy’s logic."
  ],
  [
   "What should you check yourself rather than trust the model on?",
   [
    "The number of syllables and how it sounds aloud",
    "The name’s length and how easy it is to pronounce in other languages",
    "Domain, social handle and trademark availability",
    "That the model finds no similar competitor names"
   ],
   2,
   "The model may confidently give wrong answers about availability."
  ],
  [
   "How should names be presented to a client?",
   [
    "As a long list of fifty options, sorted by the model’s score from best to worst",
    "One best name, so attention isn’t scattered",
    "As a list without explanations, so as not to impose a view",
    "Three to five names in context: idea, usage example, sketched sign"
   ],
   3,
   "A name is judged by how it lives, not how it looks in a table."
  ]
 ]
}, "en");
