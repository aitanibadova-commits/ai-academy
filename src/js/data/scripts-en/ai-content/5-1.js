/* English lesson script and theory: ai-content-5-1 (translation of data/scripts/ai-content/5-1.js; q — check questions). */
Content.script("ai-content-5-1", {
 "lead": "Creating a good piece is hard, and after publication only part of the audience sees it; a week later it’s lost in the feed. Repurposing is a way to get many formats for different platforms and moments out of one strong piece. AI is especially useful here: it’s good at adapting content to a format. This lesson covers how to repurpose systematically and without losing quality.",
 "hook": "You spent two days preparing a detailed article breaking down a case. A few hundred people read it, and that was it. Yet the article held material for a dozen posts, a short video, a carousel of takeaways and a couple of newsletter emails. All of it stayed inside one text that no one will open again.",
 "learn": [
  "Choose a core piece worth repurposing and plan the derivative formats",
  "Adapt content to a platform and format with AI rather than just shortening it",
  "Spread repurposed content over time and keep an eye on quality"
 ],
 "s": [
  [
   "The core piece",
   "Repurposing starts with a strong core piece: a detailed article, a long video, a talk, a webinar, a podcast, a study. It contains many ideas, examples and data from which smaller formats can be made. Not every piece is worth repurposing: choose those that got a response or contain valuable, long-lived knowledge. A weak piece in ten formats is still weak."
  ],
  [
   "A map of derivatives",
   "Before repurposing, make a map: which ideas, examples and quotes are in the core piece and which formats they can become. A standalone tip becomes a short post. A step-by-step process becomes a carousel or checklist. A vivid story becomes a short video. Key takeaways become a newsletter email. The model is good at helping draw up such a map: give it the piece and ask it to break it into content units."
  ],
  [
   "Adaptation, not slicing",
   "Repurposing isn’t slicing text into chunks but adapting it to a platform and format. Each platform has its own expectations: length, tone, structure, what comes first. A short video needs a strong start in the first seconds, a carousel one idea per slide, an email a personal tone. Give the model a description of the format and platform, and let it rebuild the content rather than just shorten it."
  ],
  [
   "Each part stands alone",
   "A derivative piece must work on its own, without knowing the core. Someone who saw the post may not have read the article. So each format needs its own context, its own idea and its own ending. A link to the core piece is useful, but a post shouldn’t be a fragment that’s unclear without the article. Check each part through the eyes of someone seeing it for the first time."
  ],
  [
   "Voice and accuracy",
   "When repurposing, it’s easy to lose the author’s voice and distort the meaning: the model cuts caveats, strengthens wording, adds generic phrases. Give the model examples of successful pieces in your voice and ask it to keep key wording and facts. Check each derivative for accuracy: numbers, quotes and conclusions must match the core piece. An error multiplied across ten formats does more damage."
  ],
  [
   "Spreading over time",
   "Don’t publish all the derivatives on one day. Spread them over several weeks: that way the material works longer and reaches people who missed the first publication. Valuable long-lived content can be repurposed months later too: update an example, add a new conclusion, present it in a new format. Note in your content bank what has already been published and when."
  ],
  [
   "Reverse repurposing",
   "Repurposing also works in reverse: many small pieces can be assembled into a large one. A series of posts on one topic becomes an article or guide. Answers to questions in comments become an FAQ. Several podcast episodes become an e-book. The model will help assemble and structure such material, but it’s worth writing the connecting passages and the overall conclusion yourself."
  ],
  [
   "Measuring",
   "Track which derivative formats work best on each platform. Perhaps your carousels get more saves than videos, and takeaway emails get more clicks to the article. This knowledge helps plan the repurposing of future pieces: spend effort on formats that work for your audience, not on everything."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "A map of derivatives from one article",
   "head": [
    "Article element",
    "Format",
    "Platform"
   ],
   "rows": [
    [
     "A vivid customer story",
     "Short video",
     "Video platform"
    ],
    [
     "A step-by-step process",
     "Carousel",
     "Social network"
    ],
    [
     "Individual tips",
     "A series of short posts",
     "Social network"
    ],
    [
     "Key takeaways",
     "An email with a link",
     "Newsletter"
    ],
    [
     "Frequent questions",
     "Answers and a poll",
     "Community"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "Slicing and adaptation",
   "bad": "Take three paragraphs from the article and publish them as a post with the note “read the full version at the link.”",
   "good": "Take one tip from the article and write a standalone post: a specific situation, the tip, an example, a takeaway. The first line is for the feed. The link to the article is for those who want to go deeper.",
   "note": "A standalone part works even for people who will never open the core piece."
  },
  {
   "kind": "code",
   "title": "A prompt for adapting to a format",
   "text": "Here’s an article (the core piece) and examples of our posts.\nMake a social media carousel from the “Five steps” section.\nFormat: 7 slides, one idea per slide, up to 25 words.\nSlide 1 — the reader’s problem; the last — a takeaway and\nan invitation to read the article.\nKeep the steps’ wording and all numbers as in the article.\nWrite in the voice of the examples, no exclamation marks."
  }
 ],
 "cs": {
  "title": "Example: a case study on an agency’s blog",
  "before": "A detailed case study article was published once and forgotten a week later. Meanwhile the other channels were filled with random posts.",
  "after": "A map of derivatives: a video with the customer’s story, a carousel with the steps, five posts with tips, an email with takeaways. AI adapts to each format, an editor checks accuracy, and publications are spread over a month.",
  "result": "One core piece feeds all channels for a month, each part makes sense on its own, and the article gets new readers from every derivative."
 },
 "err": [
  "Repurposing a weak piece instead of a strong, long-lived one",
  "Slicing text into chunks that are unclear without the core piece",
  "Not checking derivatives for accuracy and multiplying errors and distortions",
  "Publishing all formats on one day instead of spreading them over time"
 ],
 "why": "Most people see only part of your content, and different people prefer different formats. Repurposing lets one strong idea reach more people where it suits them. Adapting to the format preserves the value in each part, and spreading over time extends the material’s life.",
 "q": [
  [
   "Which piece is worth repurposing?",
   [
    "Any recent post from the last week while the topic is still current",
    "The shortest piece, since it’s easiest to adapt",
    "A strong, long-lived piece that got a response",
    "A piece that performed poorly, to give it a second chance"
   ],
   2,
   "A weak piece in ten formats is still weak."
  ],
  [
   "How does adaptation differ from slicing?",
   [
    "It’s shorter and contains only the most striking quotes from the original piece",
    "It has more visuals and emoji",
    "Nothing, they’re two names for the same thing",
    "The content is rebuilt for the platform and format, not just cut into chunks"
   ],
   3,
   "A short video needs a strong start, a carousel one idea per slide, an email a personal tone."
  ],
  [
   "Why must each derivative work on its own?",
   [
    "The person who sees it may never have read the core piece",
    "Platforms hide posts with external links",
    "It makes each part’s reach easier to count",
    "To avoid linking to the core piece and losing traffic inside the platform"
   ],
   0,
   "Each format needs its own context, idea and ending."
  ],
  [
   "Why spread derivatives over time?",
   [
    "So the team doesn’t burn out from workload peaks",
    "The material works longer and reaches those who missed the first publication",
    "Platforms limit posts per day and hide extra publications from followers",
    "So competitors don’t copy the topic straight away"
   ],
   1,
   "Publishing everything in one day makes the repetition noticeable."
  ]
 ]
}, "en");
