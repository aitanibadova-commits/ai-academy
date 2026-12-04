/* English lesson script and theory: ai-marketing-3-2 (translation of data/scripts/ai-marketing/3-2.js; q — check questions). */
Content.script("ai-marketing-3-2", {
 "lead": "Ad copy is the shortest and most demanding genre in marketing: a few lines, strict platform limits and one attempt to catch attention. AI is excellent at producing many variants, but without the right setup it churns out identical “discover” and “the best solution.” Let’s look at how to get copy from ChatGPT and Claude that can go straight into a test.",
 "hook": "You ask for “10 headlines for an English course ad” and get ten variations of one phrase: “Start speaking English today!”, “English is easy!” Half exceed the platform’s limit, none says how you differ from competitors, and a test needs different approaches, not synonyms.",
 "learn": [
  "Build an ad prompt from the message, audience, ad angles and platform limits",
  "Get variants across different ad angles rather than synonyms of one phrase",
  "Edit and select copy for a test using a clear checklist"
 ],
 "s": [
  [
   "An ad starts with the message",
   "The model won’t figure out for you what to sell. Before generating, you need three things from the positioning module: the key message, the main proof and the audience’s pain. Put them into the prompt explicitly. The line “an English course for developers: confident work calls, lessons built on real work situations” is already material for a dozen different ads."
  ],
  [
   "Platform limits go into the prompt",
   "Every ad platform has its own limits on headline and text length, and they change from time to time. Check the current limits in the platform’s help pages and write them in as numbers: “headline no longer than N characters including spaces.” Models are poor at counting characters, so ask for the length after each variant, then double-check it with a spreadsheet formula. Anything that doesn’t fit isn’t cut mechanically but rewritten."
  ],
  [
   "Angles instead of synonyms",
   "To make variants differ in substance, set ad angles — different reasons a person might click. Pain: “silent on calls with your team?” Benefit: “speak at stand-ups without a cheat sheet.” Objection: “no grammar cramming.” Proof: “we teach on your real work situations.” Social proof and urgency are angles too. Ask for two or three variants per angle, labeled with the angle used."
  ],
  [
   "Formulas as a skeleton",
   "Classic copywriting formulas help the model stay focused. AIDA leads from attention through interest and desire to action. PAS goes from the problem through agitating it to the solution. The before-and-after formula shows contrast. State the formula explicitly: “Write the ad text using PAS, three sentences, the last one a call to action.” But don’t make the formula the goal: if it keeps you from fitting the limit, keep the essence and drop the extra."
  ],
  [
   "A ban on ad clichés",
   "Models have favorite advertising phrases: “discover,” “a unique opportunity,” an exclamation mark on every line. Add a short list of banned words to the prompt and a rule: every claim must be concrete and verifiable. The requirement “only facts from the brief, no promises that aren’t in the brief” works well. It also guards against invented numbers and guarantees."
  ],
  [
   "The customer’s voice in the copy",
   "The strongest phrasings have often already been said by your customers. Put a selection of real phrases from reviews and interviews into the prompt — what you collected in the first module — and ask it to use their words, not a marketer’s language. “I’m afraid I won’t understand the accent” sounds more convincing than “overcome the language barrier.” But don’t quote specific customers in ads without their consent."
  ],
  [
   "The model as a strict editor",
   "After generation, switch the model to the critic role. Ask Claude to rate each variant on three questions: is it clear within a second what the ad is about; is there a concrete benefit; does it differ from typical ads in the niche. Let it pick the five best and explain the choice. The final decision is yours, but such a pass quickly weeds out the weak and suggests what to refine."
  ],
  [
   "A set for testing",
   "What goes into a test isn’t the ten best headlines but a deliberate set. For example, three angles with two variants each, where within a pair one detail changes — the benefit wording or the call to action. Ask the model to format the result as a table: angle, headline, text, length, hypothesis. Such a table is easy to upload to the ad account and then read the results: you know exactly what you tested."
  ]
 ],
 "sx": [
  [
   "Platform and legal requirements",
   "Ad copy goes through the platform’s moderation and is subject to advertising law. The model doesn’t know your legal constraints: in some niches you can’t promise results, use superlatives without substantiation or touch on certain topics. Write such rules into the prompt as a separate block, and show questionable wording to a lawyer before launch, not after the ad is rejected."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A request for “more variants” and a request for a test",
   "bad": "Write 10 headlines for an English course ad.",
   "good": "Write 2 headlines each for the angles “pain,” “benefit,” “objection” for an English course for developers.\nRely only on facts from the brief below.\nHeadline up to N characters; give the length after each.\nNo exclamation marks and no words “unique,” “best.”",
   "note": "Angles give different hypotheses to test, and limits and bans save a round of edits."
  },
  {
   "kind": "table",
   "title": "Ad angles for one product",
   "head": [
    "Angle",
    "Example headline"
   ],
   "rows": [
    [
     "Pain",
     "“Silent on calls with your team?”"
    ],
    [
     "Benefit",
     "“Speak at stand-ups without a cheat sheet”"
    ],
    [
     "Objection",
     "“English without cramming rules”"
    ],
    [
     "Proof",
     "“We teach on your real work situations”"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for an ad set",
   "text": "Role: performance copywriter for an online school.\nProduct: <key message and proof>\nAudience: <who, what pain, customer phrases from reviews>\nTask: 2 variants each for the angles “pain,” “benefit,” “objection.”\nLimits: headline up to N characters, text up to M characters.\nBanned: “unique,” “discover,” exclamations,\nany numbers and promises that aren’t in the brief.\nFormat: table — angle | headline | text | length | hypothesis."
  }
 ],
 "cs": {
  "title": "Example: ads for an online booking service",
  "before": "A marketer asked for “20 selling headlines” and got similar phrases with exclamation marks; some didn’t fit the length, and some promised things the service couldn’t do.",
  "after": "They added the message and proof from the brief, the platform’s limits, four angles, a list of banned clichés and customer phrases from reviews to the prompt. Then Claude, acting as editor, selected the variants.",
  "result": "A set of eight ads, each with a clear hypothesis, went into the test. Edits came down to a couple of words, and after the test it was clear which angle had worked."
 },
 "err": [
  "Asking for “more variants” without angles — you get synonyms of one idea",
  "Trusting the model to count characters and not double-checking length before uploading",
  "Not banning clichés and promises — invented guarantees appear in the copy",
  "Testing a random set of headlines without a hypothesis — the result can’t be explained"
 ],
 "why": "By default, a model produces the most probable ad copy, and the most probable means the most typical. Angles force it to look for different reasons to click, facts from the brief and the customer’s voice replace generic words with specifics, and limits and bans immediately cut what would have to be rewritten anyway.",
 "q": [
  [
   "Why do “10 headlines” without angles come out alike?",
   [
    "The model produces the most probable, typical copy — synonyms of one idea",
    "The model saves tokens and doesn’t explore options",
    "Ten is too many: after five variants the model starts repeating its first wordings",
    "Headlines are always alike when the product is the same, and that’s normal for advertising"
   ],
   0,
   "Angles such as pain, benefit, objection and proof give genuinely different hypotheses."
  ],
  [
   "How should character limits be handled?",
   [
    "Trust the model’s count, since it knows a line’s exact length in characters",
    "Put the limits in the prompt, ask for the length and double-check with a formula",
    "Write without limits; the platform will truncate",
    "Cut the finished text to the limit in a spreadsheet"
   ],
   1,
   "Models are poor at counting characters, so length should be checked separately."
  ],
  [
   "What does the rule “only facts from the brief” protect against?",
   [
    "Ad texts that are too long",
    "From typos and errors in names",
    "Invented numbers, guarantees and promises",
    "Rejections by the ad platform’s moderation"
   ],
   2,
   "The model doesn’t know what your product can really do unless you tell it."
  ],
  [
   "What makes a set of ads suitable for a test?",
   [
    "The ten most beautiful headlines picked by the team, with as many images to match for every pair",
    "As many variants as possible, launched at the same time with an equal budget for each of them",
    "Options for different products in one ad group",
    "A deliberate set by angle, with one change within a pair and a stated hypothesis"
   ],
   3,
   "With a hypothesis for each variant, you know exactly what the test showed."
  ]
 ]
}, "en");
