/* English lesson continuation (+5 min): ai-content-5-3 (translation of data/ext/ai-content/5-3.js). */
Content.ext("ai-content-5-3", {
 "s": [
  [
   "Compare with yourself",
   "The most useful benchmark isn’t other channels but your own typical level. For each platform and format, calculate the median of the key metric for last month: the value that splits posts in half. The median is more robust than the mean: one viral video won’t distort it. Now each new piece is judged simply — above or below your typical level. Ask ChatGPT to calculate the medians from the spreadsheet and show the calculation, and check one or two by hand."
  ],
  [
   "The same measurement window",
   "Comparing a post from yesterday with one from a month ago is unfair: the second had more time to gather views. Agree on a fixed window, for example recording metrics seven days after publication, and enter them into the spreadsheet at exactly that point. If the platform only shows cumulative numbers, note the date recorded. Without a single window, fresh pieces will always look worse, and conclusions about pillars will be false."
  ],
  [
   "Rhythm: week and month",
   "Real-time analytics cause more anxiety than help: the first hours after publication say little about the result. Two rhythms work better. Once a week — a quick ten-minute look: did everything go out, are there sharp drops, which comments need replies. Once a month — a full review with the spreadsheet, medians, retention graphs and decisions. Make decisions about formats and pillars only at the monthly review."
  ],
  [
   "Signals outside analytics",
   "Not everything valuable shows up in platform numbers. Direct messages, questions after a piece goes out, mentions by other creators, a customer saying “I came after your video.” Add a column in the spreadsheet for such signals and record them against the specific post. Sometimes it’s useful to ask the audience directly with a short poll: which topics they need more, which format is more convenient. This is qualitative data; it explains what numbers only show."
  ],
  [
   "A stopping rule",
   "Experiments are easy to start and hard to end: a format isn’t working, but it’s a shame to abandon the investment. Decide in advance at what result you close it. For example: “If after eight episodes the pillar doesn’t reach the typical level in saves, we close it and free up the time.” Write such a rule down together with the hypothesis at launch, while you’re not yet attached to the format. A closed format isn’t a failure but time freed for what works."
  ],
  [
   "ChatGPT as a skeptic",
   "After the model has found patterns, ask it to challenge them: “Act as a skeptic. For each conclusion, give another explanation: topic, posting time, platform, chance. What data is needed to tell one from the other?” This disciplines both you and the model. A conclusion that survives such a test can be turned into an experiment. A conclusion with a convincing alternative explanation remains an observation until next month."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a monthly content report",
  "task": "Over a month, about thirty posts went out on two platforms: short videos, posts and two podcast episodes. There’s a publishing log and analytics exports, but the data is scattered. The task is to understand in a couple of hours what worked and make decisions for next month.",
  "steps": [
   [
    "Cleaning the data",
    "We merge the publishing log and exports into one spreadsheet. We remove duplicates and check that every row has a pillar, format and hook type. We flag reposts and pieces whose measurement window hasn’t passed yet: we don’t compare them with the rest. We remove everything related to followers’ personal data from the export."
   ],
   [
    "Calculating the typical level",
    "For each platform and format we calculate the median of the key metric for the piece’s goal. We ask ChatGPT to do this from the spreadsheet and show the calculation, and recalculate two medians by hand. Now every post has a mark: above or below the typical level. This is the basis of the whole review."
   ],
   [
    "Finding patterns",
    "We ask the model to compare pillars, formats and hook types within each platform and to flag conclusions based on few posts. Then we run the skeptic role and get alternative explanations for each conclusion. For videos noticeably above or below the typical level, we look at the retention graphs and match them to the script."
   ],
   [
    "Adding the audience’s voice",
    "We export comments on the main pieces and ask ChatGPT to group them into questions, objections and requests. We add signals from the outside-analytics column. Frequent questions are recorded as candidate topics for next month. Quotes, if they appear in a public report, are given without the authors’ details."
   ],
   [
    "Making decisions",
    "We choose one or two hypotheses for experiments, each with one change and a stopping rule. We update the content plan: strengthen pillars above the typical level and take topics from the audience’s questions. Successful techniques go into the prompt templates, with the version noted. We write the result on one page: what we saw, what we decided, what we’re testing."
   ]
  ]
 },
 "faq": [
  [
   "How many posts are needed to draw conclusions?",
   "There’s no exact threshold: the more similar posts and the bigger the difference, the more reliable the conclusion. A practical rule: don’t trust a conclusion that rests on one or two posts, and treat as a pattern what has repeated across several series in a row. If there’s little data, honestly call the conclusion a hypothesis and test it with an experiment."
  ],
  [
   "Platform analytics and site analytics show different numbers. Which to believe?",
   "Both, but separately. Systems count views, clicks and visitors differently and lose part of the data due to browser settings and blockers. So don’t compare absolute numbers between systems. Look at trends within each source: if tagged clicks grow in site analytics and reach grows on the platform, the picture is consistent."
  ],
  [
   "Can I upload channel analytics to ChatGPT?",
   "Aggregated post metrics — views, saves, completion by piece — are usually fine, unless your company’s or client’s policy forbids it. Followers’ personal data, names, contacts and messages shouldn’t be uploaded. If you work with a client’s data, clarify their rules in advance and use a work account with suitable privacy settings."
  ],
  [
   "Should I compare my channel with competitors?",
   "For ideas, yes; for evaluation, carefully. Another channel has a different audience, history, budget and possibly promotion you can’t see. Watch which topics and formats spark discussion for them and test those ideas on your own channel as hypotheses. But judge success relative to your own typical level and your own goals."
  ]
 ]
}, "en");
