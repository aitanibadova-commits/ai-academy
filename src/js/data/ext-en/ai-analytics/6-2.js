/* English lesson continuation (+5 min): ai-analytics-6-2 (translation of data/ext/ai-analytics/6-2.js). */
Content.ext("ai-analytics-6-2", {
 "s": [
  [
   "A story without slides",
   "Often a story is told not in a meeting but in an email or message. The same frame works here, compressed. The first sentence is the conclusion and the proposal. Then two or three sentences of evidence with numbers. Then the ask: which decision is needed and by when. Charts go in an attachment or a link. Ask the model to rewrite your presentation as a five-sentence email and check that the conclusion didn’t get lost in a polite opening."
  ],
  [
   "Data that doesn’t fit",
   "Every analysis turns up a fact that spoils the neat story: a segment where the effect is reversed, or a month that breaks the trend. Hiding it is dangerous: someone in the audience knows about it and will ask, after which trust in the story drops. It’s better to show the inconvenient fact yourself and explain what it means for the conclusion: it weakens it, limits it or doesn’t affect it. Ask AI to find observations in your tables that contradict the main idea."
  ],
  [
   "Uncertainty on a chart",
   "A story sounds more confident than the data if uncertainty isn’t shown. For estimates and forecasts, draw a range, not a single line. For small segments, label the number of observations right at the bar. Mark incomplete periods with a dashed line. In the text, use words that convey the degree of certainty precisely: “approximately,” “in the range from… to…,” “not yet tested.” The model will help add a range band and labels to the chart code."
  ],
  [
   "Reveal a chart in steps",
   "A complex chart is better shown in several stages. First only the axes and one series — the overall picture everyone agrees on. Then the other series appear on the same chart. And only then the color highlight and the event label. That way the listener learns how to read the chart before you show the main point. Ask AI to generate three versions of the image from one piece of code with the same axis scale."
  ],
  [
   "When a table beats a chart",
   "A chart shows shape: a trend, a gap, an outlier. A table is needed when the reader cares about exact values or will look for their own row, such as their region. And one key number is better shown large, with a label and a comparison, with no chart at all. If you’re drawing bars just for three numbers, check whether they’d read faster in one sentence. Ask the model which form suits your conclusion and to explain the choice."
  ],
  [
   "The last slide is an ask",
   "A story ends not with “thank you” but with what you need from the listeners. Formulate the decision you’re asking them to make today: approve a pilot, allocate team time, sign off on data access. If there are several decisions, offer options with the consequences of each. Such a slide turns a presentation from a report on work done into a conversation about actions. The model can help formulate options, but the choice of what to ask for stays with you."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an email to a manager about longer delivery times",
  "task": "The analysis showed that average delivery time grew over the last month, with the growth concentrated in two regions after a carrier change. The head of operations asked for a short summary by email; there’s no time for a meeting. We need to write an email from which he can make a decision without follow-up questions.",
  "steps": [
   [
    "Formulate the main idea",
    "We ask the model to compress the analysis notes into three versions of “we found that…, so we propose…”. We choose the one that doesn’t promise more than the data shows: delivery time grew in two regions after the carrier change; we propose comparing carriers on a portion of orders. We don’t use “because of” until the cause is tested."
   ],
   [
    "Gather the evidence",
    "We select three facts the conclusion can’t stand without: in other regions delivery time didn’t change; the growth started the week of the carrier change; order volume in these regions didn’t change, so it isn’t about load. Each number is reconciled with the results table. Other observations go into the appendix, not the body of the email."
   ],
   [
    "Draft with AI",
    "We give the model the main idea, three facts with numbers and the ask for the manager. We set constraints: no more than five sentences before the attachments, the first sentence is the conclusion, no causes that aren’t in the facts. We ask it to mark claims as data or hypothesis. We remove the polite opening if the model added one anyway."
   ],
   [
    "Add the inconvenient part",
    "One of the two regions showed growth a week before the carrier change. We don’t hide it but write one sentence: in this region the growth started earlier, so the carrier’s influence there is less clear. This makes the conclusion more honest and answers in advance a question the manager might ask."
   ],
   [
    "Check through the recipient’s eyes",
    "We ask AI to read the email as a busy manager and answer three questions: what happened, what do they want from me, by when? If the model’s answers match what we meant, the email is ready. If not, we fix the sentence that confused the reader and attach one chart with the regions highlighted."
   ]
  ]
 },
 "faq": [
  [
   "Doesn’t storytelling become manipulation?",
   "The line is drawn by your attitude to the data. Choosing a main idea, highlighting a series in color and removing noise help the reader. Truncating an axis, hiding an inconvenient segment or presenting a hypothesis as fact is manipulation. A good test: if the listener saw all your tables, would they agree the story honestly conveys them? If yes, you’re telling, not persuading at any cost."
  ],
  [
   "What do I present if the analysis found nothing?",
   "That’s a story too, and a useful one. The main idea might be: the metric didn’t change beyond normal fluctuation, so we propose not spending resources on a fix. Or: the tested hypotheses weren’t confirmed, and answering requires such-and-such data. Show exactly what was tested and make a recommendation. A negative result saves the company effort and protects against decisions made on noise."
  ],
  [
   "Can I have AI build the whole presentation?",
   "A structure draft, title options and chart code — yes, that saves a lot of time. But keep the decision about the main idea, the selection of facts and the checking of every number for yourself. The model tends to smooth wording and add plausible causes. A convenient order: you write the main sentence and the list of facts, AI proposes structure and wording, and you check every figure and every data-or-hypothesis mark."
  ]
 ]
}, "en");
