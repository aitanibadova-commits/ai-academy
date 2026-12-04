/* English lesson script and theory: ai-content-5-4 (translation of data/scripts/ai-content/5-4.js; q — check questions). */
Content.script("ai-content-5-4", {
 "lead": "During the course you learned to make individual things: pillars, posts, scripts, covers, short videos, voiceover and music. The project module assembles them into a system that works without heroics: content goes out every week, and you don’t start from a blank page. In this lesson we’ll design a month-long content system — a pipeline, a resource library and a working rhythm.",
 "hook": "In the first week you publish every day, in the second every other day, in the third a crunch hits, and the channel goes quiet. Prompts are scattered across chats, you don’t remember the right voice, and you search for music from scratch again. The problem isn’t a lack of tools — you already have more than you need. What’s missing is a system that ties them into a predictable process.",
 "learn": [
  "Build a pipeline where one core topic becomes several formats",
  "Assemble a library of prompts, voices, music and templates together with a rights register",
  "Plan the month in batches and build in quality control before publication"
 ],
 "s": [
  [
   "One topic, many formats",
   "The heart of the system is the core piece: one deeply worked-out topic a week, usually an article or a long script. Derivative formats grow from it: several posts, two or three short videos, a podcast episode, a carousel. Ask ChatGPT: “Here’s an article. Suggest five derivative pieces for different formats, each with its own main idea and hook.” That way the research is done once but works many times."
  ],
  [
   "The month’s plan from the pillars",
   "The month is built from the pillars and content plan you made in the first module. Distribute four core topics across the weeks so pillars alternate, and mark dates important to the audience right away. Don’t fill every day: leave a free slot in each week for a timely topic or a reaction to news. A plan without slack breaks at the first unexpected event."
  ],
  [
   "Batch production",
   "Switching between tasks eats the most time. So production is best done in batches: one block of time for the texts of all the week’s pieces, another for voiceover, a third for visuals and editing. Within a batch you keep one voice, one cover style and one set of settings, and the result is consistent. For a beginner, a convenient rhythm is preparation at the start of the week and scheduled publication during it."
  ],
  [
   "The prompt library",
   "Save every prompt that gave a good result to a shared library with a name, purpose, variables and a sample answer. For example, “Post from an article,” “Short video script,” “Adapting text for voiceover,” “Podcast dialogue.” Mark variables explicitly, say, in curly braces: topic, audience, length. Then a new piece starts not with the question “how did I do this” but with filling in a template."
  ],
  [
   "The brand resource bank",
   "Next to the prompts, keep everything that makes the channel recognizable. An “author’s voice” file with tone rules and examples. Voice cards for voiceover with the settings you found. A music library with licenses. Cover templates and style prompts for images and video in Kling or Runway. When resources are in one place, any piece is assembled from ready parts and sounds like one channel."
  ],
  [
   "A rights and consent register",
   "A separate spreadsheet is the rights register. For each resource: where it comes from, on what terms it’s used, whether attribution is required, whether there’s consent from people whose voice or appearance is used. Add the labeling rule here too: which pieces are marked as AI-created and where. It’s an hour of boring work that saves weeks of disputes if a platform or a person raises a claim."
  ],
  [
   "Quality control",
   "Before publication, every piece goes through a short checklist. Facts, numbers and names are checked against sources. The tone matches the author’s voice. The voice, music and images are in the rights register. AI content is labeled where required or appropriate. A person makes the final decision to publish. The checklist takes a couple of minutes, but it’s what separates a system from a stream of unchecked content."
  ],
  [
   "Human and AI roles",
   "Divide the work explicitly. AI handles drafts, variants, repurposing, voiceover and routine editing well. The person keeps topic choice, position and personal experience, fact-checking, final editing and replies to the audience. Write this division into the system description. When the boundary blurs, the first thing to disappear is exactly what people follow you for — your perspective."
  ]
 ],
 "sx": [
  [
   "A retro at the end of the month",
   "The system should improve. At the end of the month, set aside an hour for a review: which prompts worked and go into the library, where the pipeline stalled, which formats took more time than they returned. Write decisions straight into the system description. We discussed how to base this review on numbers rather than feelings in the content analytics lesson."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "One week’s pipeline",
   "steps": [
    "A core topic from the month’s plan",
    "An article or long script",
    "Derivatives: posts, videos, podcast",
    "Quality and rights checklist",
    "Scheduled publication"
   ]
  },
  {
   "kind": "table",
   "title": "What the system library holds",
   "head": [
    "Section",
    "What to store"
   ],
   "rows": [
    [
     "Prompts",
     "Template, variables, a sample good answer"
    ],
    [
     "Author’s voice",
     "Tone rules, good and bad examples"
    ],
    [
     "Voices and music",
     "Settings, licenses, date, prompt"
    ],
    [
     "Visual style",
     "Cover templates, style prompts"
    ],
    [
     "Rights register",
     "Source, terms, consents, labeling"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A prompt template from the library",
   "text": "Name: Short video from an article\nPurpose: a script for a video up to 60 seconds\nVariables: {article}, {pillar}, {main idea}\n---\nYou are the channel’s author. Tone — per the “author’s voice” file.\nMake a short video script from the article {article}.\nPillar: {pillar}. One idea: {main idea}.\nStructure: a hook under 3 seconds, 3 shots, a takeaway, a call to action.\nVoiceover text — numbers in words, short phrases."
  }
 ],
 "cs": {
  "title": "Example: a solo expert with three platforms",
  "before": "The author made every piece from scratch: new prompts, searching for a voice and music, covers in different styles. Posts came in bursts, and by the end of the month the channel went quiet.",
  "after": "They built a system: a core topic per week, batch production, a library of prompts and resources, a rights register and a pre-publication checklist. A free slot in each week is reserved for timely topics.",
  "result": "Posts go out steadily, pieces sound and look like one channel, and a new video is assembled from ready parts instead of searching from scratch."
 },
 "err": [
  "Scheduling every day of the month with no slack — the first unexpected event breaks the plan",
  "Keeping successful prompts in chat history rather than in a library with variables",
  "Not keeping a rights and consent register for voices, music and appearance",
  "Handing topic choice and the author’s position to AI — the channel loses its perspective"
 ],
 "why": "A system reduces the number of decisions you have to make every day. The core topic removes the question “what to write about,” the library the question “how to do it,” batches the cost of switching, and the checklist the risk of error. The freed-up attention goes where it’s really needed — into ideas and quality.",
 "q": [
  [
   "What is the heart of a content system?",
   [
    "Daily posts on whatever topics come up",
    "A core piece — one deeply worked topic a week that derivatives grow from",
    "A regular promotion budget",
    "A new tool every week to keep up with the market, and constant experiments"
   ],
   1,
   "The research is done once but works many times."
  ],
  [
   "Why leave a free slot in each week’s plan?",
   [
    "So the team has time to rest",
    "Platforms require it: without breaks the algorithm cuts the reach of posts",
    "A plan without slack breaks at the first unexpected event",
    "To post less and avoid overloading followers with content during the week"
   ],
   2,
   "The slot is for a timely topic or a reaction to news."
  ],
  [
   "Why produce content in batches?",
   [
    "It makes approval with the manager easier",
    "Batches are cheaper to publish: scheduling services discount bulk uploads of material",
    "Platforms promote post series better",
    "Switching between tasks eats the most time, and batches keep the result consistent"
   ],
   3,
   "Within a batch you keep one voice, one cover style and one set of settings."
  ],
  [
   "What does a rights register record?",
   [
    "Each resource’s source, terms, attribution, consents and labeling rule",
    "Account and service logins",
    "Licences for the software you use",
    "Publishing times and the reach of each piece by platform for the whole year"
   ],
   0,
   "An hour of boring work saves weeks of disputes in case of a claim."
  ]
 ]
}, "en");
