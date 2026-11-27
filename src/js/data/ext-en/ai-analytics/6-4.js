/* English lesson continuation (+5 min): ai-analytics-6-4 (translation of data/ext/ai-analytics/6-4.js). */
Content.ext("ai-analytics-6-4", {
 "s": [
  [
   "Significant doesn’t mean important",
   "A statistical test answers whether a difference could be random, but it doesn’t say whether it matters for the business. On a large sample, a tiny difference can be statistically significant and still not be worth a single decision. On a small one, a noticeable effect may fail the test simply for lack of data. So in the conclusion, show the effect size with an interval — “the difference is between this and that value” — and separately estimate what it means in money or customers."
  ],
  [
   "How many recommendations to give",
   "Ten recommendations are the same as none: resources get scattered, and people carry out the easiest one. Rate each by expected scale, the confidence of the conclusion it rests on, and the cost of implementation. Keep the two or three strongest in the main part and move the rest to a list of ideas. Ask AI to rank the recommendations by these three criteria in a table and justify its ratings, then check whether the model overstated confidence where you have a hypothesis."
  ],
  [
   "A one-page summary",
   "Many readers will only get through the first page. Build it like this: the research question in one sentence, the main conclusion with its confidence level, two or three recommendations with owners, the main limitation and what you need from the reader. All of this without methodology and without charts, except perhaps one. Ask the model to compress the report into such a summary, then compare every number in the summary with the number in the main part: figures are most often distorted during compression."
  ],
  [
   "A clean code run",
   "Code that works on your laptop may not run on a colleague’s. Before the defense, do a run in a clean folder: copy only what’s in the package, create a new environment and run everything per the README. Typical problems are absolute file paths, a forgotten intermediate table and unrecorded libraries. Keep the list of dependencies in a separate file. If the calculation involves randomness, such as sampling, fix its seed."
  ],
  [
   "A question map",
   "Defense questions usually come in five kinds: about the data, the methodology, the conclusion, the recommendation and “what if.” Sort the questions you expect into these groups in advance. Ask the model, based on your report, to suggest the three most awkward questions in each group and mark which ones you already have an answer for in the appendix. The empty cells of the map are your preparation plan for the last day."
  ],
  [
   "Timing out loud",
   "A talk read silently always seems shorter than it is. Say it out loud with a timer at least twice. If you run over, cut details from the evidence, but not the conclusion or the recommendations. Mark which slides can be skipped if your time is cut right at the meeting. Ask AI to compress each slide’s text to two or three sentences, and check that all the numbers survived the cut."
  ]
 ],
 "walk": {
  "title": "Walkthrough: from the log to the recommendations section",
  "task": "The average order value study is finished. The log says: the drop is mainly explained by the growing share of new customers, part of it by zero-amount gift orders in the accounting, the discount hypothesis wasn’t confirmed, and the channel contribution was checked partially. You need to write the conclusions and recommendations section for the client.",
  "steps": [
   [
    "Sorting by level",
    "We give the model the log and ask it to split the entries into facts, conclusions and possible recommendations, marking the source line in the log for each. We check the labeling: the model tends to turn a fact into a conclusion with a single word. “The share of new customers grew” is a fact; “the drop in order value is explained by customer mix, not behavior” is a conclusion."
   ],
   [
    "Assigning confidence levels",
    "The conclusion about customer mix is solid: the decomposition adds up, and the run on quiet quarters showed no shift — high confidence. Channel contribution is medium: not all channels were checked. The effect of discounts wasn’t confirmed on our data, but the sample of promotions is small — we write about this in the limitations, not as an established fact."
   ],
   [
    "Formulating recommendations",
    "First: fix the accounting by excluding gift orders from the average order value calculation in all reports; owner — the data team. Second: show average order value separately for new and returning customers so that growth in acquisition doesn’t look like a drop. Third: check which channels the new customers come from — this continues the study."
   ],
   [
    "Rating and selecting",
    "We ask AI for a table by three criteria: scale, confidence, cost. The first two recommendations are cheap and rest on high-confidence conclusions, so they go into the main part. For the third we write a plan: what data is needed and by when. We note separately that the assortment doesn’t need changing for now: there’s no data for that decision."
   ],
   [
    "Testing with a skeptic",
    "We ask the model to play a head of marketing who dislikes the conclusion about new customers and name five objections. One turns out to be strong: new customers may have come through a promotion with big discounts. We check the distribution of discounts among new customers, add the answer to the report and reconcile every number in the text with the code output."
   ]
  ]
 },
 "faq": [
  [
   "The client wants a definitive answer, but I only have medium confidence. What do I do?",
   "Don’t raise your confidence for the client’s sake. Say plainly what is known and what isn’t, and propose how to move from “probably” to “established”: which pilot or which data will give the answer and in what time frame. Usually the client doesn’t need absolute certainty but a clear next step. A decision like “let’s launch an inexpensive pilot” can be made even when the conclusion has medium confidence."
  ],
  [
   "What if a recommendation affects another team?",
   "Discuss the conclusions with that team before the general meeting. Show the numbers, ask what they see differently, and include their explanations in the report if the data supports them. Phrase the recommendation in terms of process, not people: not “the team is doing badly” but “the channel terms changed, and the repeat metric fell.” It’s best to make that team the owner of the action, if they agree."
  ],
  [
   "How do I cope with nerves at the defense?",
   "Nerves are strongest where there’s uncertainty, so the best remedy is preparation. When you’ve rehearsed the first minute many times and already have answers to awkward questions written down, there’s little left to worry about. Memorize only the opening and the main sentence: after that, the conclusion slides lead the way. And remember that a pause before answering a hard question looks like thinking, not confusion."
  ],
  [
   "Can I use AI right during the defense?",
   "Better not. A model’s answer can’t be verified in seconds, and text read off a screen sounds unsure and may contain an inaccuracy you’ll have to answer for. All work with AI happens before the defense: rehearsals, the question map, checking numbers. At the meeting itself, rely on your own materials and the appendix. If a question requires a new calculation, honestly promise to send the answer after the meeting."
  ]
 ]
}, "en");
