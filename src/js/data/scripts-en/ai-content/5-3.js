/* English lesson script and theory: ai-content-5-3 (translation of data/scripts/ai-content/5-3.js; q — check questions). */
Content.script("ai-content-5-3", {
 "lead": "The content system works, and posts go out on schedule. What remains is to close the loop: understand which of your work is effective and decide what to do next month. Content analytics isn’t pretty reports but a habit of asking questions of data. Let’s look at which metrics to watch for your goal, how to tag posts and how to use ChatGPT for analysis without trusting it blindly.",
 "hook": "One video unexpectedly gets a lot of views, and you decide to make only videos like that. The next five flop. You open the analytics, see dozens of numbers for each platform and can’t tell which matter. In the end, next month’s plan is again built on feelings rather than on what actually worked.",
 "learn": [
  "Choose metrics for the content’s goal and tell useful metrics from vanity ones",
  "Keep a tagged spreadsheet of posts to compare pillars and formats",
  "Analyze an export with ChatGPT and turn conclusions into experiments"
 ],
 "s": [
  [
   "The metric depends on the goal",
   "Before looking at numbers, recall why the piece exists. If the goal is reaching a new audience, look at impressions, completion rates and shares. If it’s trust and expertise — saves, substantive comments and watch time. If it’s sales or inquiries — link clicks and target actions. The same post can be a failure in reach and a success in inquiries. Without a goal, any number looks both good and bad."
  ],
  [
   "Vanity metrics",
   "Likes and total follower counts grow pleasantly but say little about whether content is useful. Focus on actions that require effort from the viewer: saving, sharing, watching to the end, clicking through, writing a thoughtful comment. They show the piece turned out valuable. And never inflate your numbers artificially: fake engagement breaks the platform’s recommendations and makes your own analytics meaningless."
  ],
  [
   "Retention in video",
   "For short videos and podcasts, the main diagnostic is the retention graph: at what point people leave. A sharp drop in the first seconds means the hook didn’t work. A gradual decline toward the middle means a drawn-out block. A spike at a particular spot is a moment people rewatch, worth making into a separate clip. Match the drop point to the script and see what was being said and shown at that moment."
  ],
  [
   "A post spreadsheet",
   "Platform analytics show numbers but don’t know what piece is behind them. So you need your own spreadsheet: one row per post. Columns: date, platform, pillar, format, topic, hook type, live or synthesized voiceover, link and key metrics. If you kept an auto-publishing log, half the work is already done. Tagging lets you ask the main questions: which pillars and formats work better than others."
  ],
  [
   "Tags in links",
   "If content leads to a website or store, add UTM tags to links — parameters in the address that let a web analytics system see the source of a visit. For example, the platform, format and piece name. Then site analytics show that an inquiry came from a specific video, not just “social media.” Agree on a single rule for writing tags and keep it in the system’s library, or the data will diverge."
  ],
  [
   "ChatGPT as an analyst",
   "Export the post spreadsheet and ask ChatGPT to find patterns: “Compare average completion rates and saves by pillar and format. Show the calculation. Separately flag conclusions drawn from a small number of posts.” The model is good at spotting patterns and formulating hypotheses but may make calculation errors. Ask it to show the calculation or a table, check a couple of numbers by hand and don’t upload followers’ personal data."
  ],
  [
   "Careful with conclusions",
   "One viral video isn’t a pattern. Results are affected by timing, the topic of the day, the platform’s algorithm and chance. Compare pieces within one platform and format and look at series, not single peaks. Correlation isn’t causation: if videos with synthesized voiceover dipped, perhaps it’s the topics they happened to cover. A conclusion counts as working when it has repeated several times."
  ],
  [
   "Hypothesis and experiment",
   "Analytics exist for the sake of decisions. Turn an observation into a hypothesis and test it with one change. For example: “If we open a video with a question rather than an intro, completion of the first seconds will grow.” Change only the hook, and keep the topic, length and posting time similar. After several posts, compare the results. If the hypothesis is confirmed, update the prompt template in the library so the improvement becomes part of the system."
  ]
 ],
 "sx": [
  [
   "Comments as data",
   "Numbers answer “how many”; comments answer “why.” Once a month, export comments on the main pieces and ask ChatGPT to group them: questions, objections, topic requests, complaints. Frequent questions are ready topics for next month. When quoting a comment publicly, don’t reveal the author’s details without their consent."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Metrics for the content’s goal",
   "head": [
    "Goal",
    "What to look at",
    "What misleads"
   ],
   "rows": [
    [
     "Reach",
     "Impressions, completion rate, shares",
     "Likes from people already loyal"
    ],
    [
     "Trust",
     "Saves, comments, watch time",
     "Follower growth after a promotion"
    ],
    [
     "Inquiries and sales",
     "Clicks via tags, target actions",
     "Reach without clicks"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "Prompt: analyzing the post spreadsheet",
   "text": "You are a content analyst. Below is an export of a month’s posts:\ndate, platform, pillar, format, hook, voiceover, completion, saves, clicks.\nTasks:\n1. Compare average metrics by pillar and format within each platform.\n2. Show the calculation table.\n3. Flag conclusions based on a small number of posts.\n4. Suggest 3 hypotheses to test — one change in each.\n<data>...</data>"
  },
  {
   "kind": "flow",
   "title": "The content analytics cycle",
   "steps": [
    "Goal and metrics for each format",
    "A tagged post spreadsheet",
    "Finding patterns with ChatGPT and checking them",
    "A hypothesis and an experiment with one change",
    "Updating the plan and prompt templates"
   ]
  }
 ],
 "cs": {
  "title": "Example: a home workout channel",
  "before": "The author judged pieces by likes and tried to repeat a single viral video. The monthly plan was built on feelings, and the videos’ weak spots went unnoticed.",
  "after": "They set up a spreadsheet tagging pillars, formats and hooks, chose metrics for the goal, looked at retention graphs and analyzed the export with ChatGPT while checking the calculations. Then they tested a hypothesis about a question hook.",
  "result": "It became clear which pillars the audience values and where videos lose viewers, and the confirmed hook technique went into the prompt template for short videos."
 },
 "err": [
  "Judging content by likes and followers without linking to the piece’s goal",
  "Drawing conclusions from one viral or failed video",
  "Accepting ChatGPT’s calculations unchecked and uploading followers’ personal data to the chat",
  "Changing the topic, length and hook all at once in an experiment — it’s unclear what worked"
 ],
 "why": "Platform analytics show the outcome but not the cause. Tagging posts links numbers to the author’s decisions, and an experiment with one change separates a technique’s effect from chance. When confirmed conclusions flow back into the plan and prompt templates, the content system starts learning from its own results.",
 "q": [
  [
   "What should content metrics depend on?",
   [
    "The goal of the piece: reach, trust or inquiries",
    "From the number of likes, the clearest metric",
    "Competitors’ numbers in the same niche for last month",
    "From the day of the week and posting time"
   ],
   0,
   "The same post can fail in reach and succeed in inquiries."
  ],
  [
   "Which actions show a piece was valuable?",
   [
    "Passive likes",
    "Actions that require effort: saving, sharing, watching to the end, clicking",
    "Growth in followers during the week after the piece was published",
    "The number of feed impressions"
   ],
   1,
   "Effortful actions show the piece was genuinely useful."
  ],
  [
   "What does a sharp drop in the first seconds of a retention graph mean?",
   [
    "The video is too short for the algorithm",
    "The music drowns out the voice",
    "The hook didn’t work",
    "The platform barely showed the video in the first hours"
   ],
   2,
   "Match the drop point to the script to see what happened at that moment."
  ],
  [
   "How should an observation be turned into action?",
   [
    "Change everything at once: format, time, topic, delivery",
    "Copy the format of a competitor’s most successful video",
    "Wait another month of data before changing anything",
    "Formulate a hypothesis and test it with one change"
   ],
   3,
   "If confirmed, update the prompt template so the improvement becomes part of the system."
  ]
 ]
}, "en");
