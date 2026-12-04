/* English lesson script and theory: ai-analytics-6-2 (translation of data/scripts/ai-analytics/6-2.js; q — check questions). */
Content.script("ai-analytics-6-2", {
 "lead": "A dashboard shows what’s happening. A data story explains what it means and what to do. In this lesson we build a short narrative from numbers: one main idea, a logical sequence of slides, conclusion titles and charts where the eye immediately sees what matters. AI helps with wording and structure, while you make sure the story doesn’t go beyond the data.",
 "hook": "You show leadership twelve neat charts in a row and describe what’s on each. Ten minutes in, someone asks: “So what do we do about this?” The analysis was good, but the conclusion stayed in your head, and the meeting ended without a decision.",
 "learn": [
  "State the main idea of an analysis in one sentence: what happened, why it matters, what’s proposed",
  "Structure slides as “situation — complication — resolution” with conclusion titles",
  "Shape a chart around one conclusion and check with AI that every claim rests on numbers"
 ],
 "s": [
  [
   "The main idea in one sentence",
   "Before making slides, complete the sentence: “We found that…, so we propose…” For example: churn grew only among customers who came through the partner channel, so we propose revisiting that channel’s terms. If the sentence won’t come together, the story isn’t ready, and the issue isn’t design but analysis. Ask AI to compress your notes into three versions of such a sentence and choose the honest one."
  ],
  [
   "Situation, complication, resolution",
   "A convenient frame for a business story: the situation — what everyone agrees on; the complication — what changed or went wrong; the resolution — what you propose. The situation takes one slide, the complication two or three slides with evidence, the resolution one slide with concrete steps. This order leads the listener from the familiar to the new and keeps them from drowning in detail."
  ],
  [
   "The title is the conclusion",
   "The title “Churn by channel for the quarter” describes the chart. The title “Churn grew only in the partner channel” states a conclusion, and the chart becomes its evidence. If you read only the slide titles in sequence, the whole story should emerge. It’s a good check that’s easy to give to the model: hand it the list of titles and ask it to summarize what follows from them."
  ],
  [
   "One chart, one idea",
   "Choose the form to fit the conclusion. A line shows a trend, horizontal bars sorted by value compare categories, stacked bars show composition — with few segments. Remove everything that doesn’t help the conclusion: extra gridlines, the legend if series can be labeled directly on the chart, a third dimension. The less noise, the faster the viewer sees the main point."
  ],
  [
   "Highlight what matters with color",
   "Make all series gray, and the one the title talks about a contrasting color. Add a label right at the point where something important happens: “new price launch,” “partner terms changed.” The eye goes to color first, then to the label. Ask AI to add a gray palette, highlighting and an annotation to the matplotlib code or chart settings — a routine edit the model does well."
  ],
  [
   "Context for numbers",
   "A number without a comparison doesn’t tell a story. Next to each number, show what to compare it with: the plan, the previous period, another segment, the company average. Translate absolute numbers into understandable scales: not “minus four hundred customers” but “one in five partner-channel customers over the quarter.” Ask the model to suggest two or three ways to present one number and choose the clearest for the reader."
  ],
  [
   "AI writes, you check",
   "The model writes coherent text well, and that’s exactly why it may add causes to the story that aren’t in the data. The sentence “customers left because of price increases” sounds convincing, but if you didn’t test the link to prices, it’s a guess. Give AI tables with numbers rather than asking it to “explain the drop.” After a draft, ask it to mark every claim: supported by data, hypothesis or speculation."
  ],
  [
   "Adapting to the audience",
   "The same story is told differently. To leadership — the conclusion and resolution in the first minute, details in an appendix. To the team that will execute — the mechanics of the problem and concrete steps. To fellow analysts — the methodology and limitations. Ask AI to rewrite the same set of titles for each audience, keeping the numbers unchanged, and compare what changed."
  ]
 ],
 "sx": [
  [
   "An honest chart",
   "A bar axis starts at zero, or a small difference looks huge. Scales on neighboring charts are the same if you’re comparing them. A selectively shown period where the trend is convenient is also a distortion. Before presenting, ask the model to find techniques in your charts that could mislead the viewer."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A descriptive title vs a conclusion title",
   "bad": "Customer churn by acquisition channel, Q1–Q3.",
   "good": "Churn grew only in the partner channel — other channels are stable.\nOn the chart the partner channel is highlighted in color, the others gray, with the label “partner terms changed” at the point of growth.",
   "note": "The title says what to see; the chart proves it in a few seconds."
  },
  {
   "kind": "code",
   "title": "Highlighting one series and labeling an event in matplotlib",
   "text": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(figsize=(8, 4))\nfor channel, g in df.groupby('channel'):\n    focus = channel == 'partners'\n    ax.plot(g['month'], g['churn_rate'], color='tab:red' if focus else 'lightgray',\n            linewidth=2.5 if focus else 1, label=channel if focus else None)\nax.annotate('partner terms changed', xy=(event_month, event_value),\n            xytext=(10, 20), textcoords='offset points', arrowprops={'arrowstyle': '->'})\nax.set_title('Churn grew only in the partner channel', loc='left')\nax.spines[['top', 'right']].set_visible(False)\nax.legend(frameon=False)\nplt.tight_layout()"
  },
  {
   "kind": "code",
   "title": "A prompt: a story draft without speculation",
   "text": "Role: an analyst preparing 5 slides for the head of sales.\nData: the table below — churn by channel and month.\nTask: 1) the main idea in one sentence; 2) five conclusion titles\nfollowing situation — complication — resolution; 3) which chart for each.\nRules: only conclusions that follow directly from the table.\nMark each claim: [data], [hypothesis] or [needs checking].\n<data>\n...\n</data>"
  }
 ],
 "cs": {
  "title": "Example: a quarterly customer churn report",
  "before": "An analyst showed twelve charts with titles like “Churn by month” and narrated each one. Listeners lost the thread, and the question “what do we do” came at the end and went unanswered.",
  "after": "The conclusion was stated in one sentence, the slides were restructured as situation — complication — resolution, and the titles became conclusions. AI suggested wording options and marked claims as data or hypothesis.",
  "result": "Six slides remained, the main idea comes in the first minute, and hypotheses are honestly marked as hypotheses with a plan to test them. The discussion at the meeting went straight to the decision."
 },
 "err": [
  "Narrating charts instead of stating conclusions in the titles",
  "Showing every fact found in a row without choosing one main idea",
  "Taking causes invented by the model as supported by data",
  "Truncating a bar axis or picking a convenient period, exaggerating the effect"
 ],
 "why": "A listener holds only a few ideas in mind at once. The main sentence sets what to remember, the “situation — complication — resolution” frame leads from the known to the new, conclusion titles make the story understandable even at a glance, and color highlighting directs attention to the right part of the chart. AI speeds up work with text, while marking claims keeps the story tied to the data.",
 "q": [
  [
   "What should a slide title be?",
   [
    "A description of what’s on the chart",
    "The conclusion the chart proves",
    "The metric name and period",
    "The question the slide answers"
   ],
   1,
   "Reading only the titles should give the whole story."
  ],
  [
   "What is the “situation — complication — resolution” frame?",
   [
    "A chart type for comparing three metrics: the starting, intermediate and final values",
    "A data-cleaning method: find the missing-value situation, duplicate complication and fix",
    "A story order: what everyone agrees on, what changed, what you propose",
    "A slide template with three columns"
   ],
   2,
   "It leads the listener from the familiar to the new."
  ],
  [
   "How do you direct attention to one series on a chart?",
   [
    "Make every line a different bright color so that each series is clearly visible",
    "Make the key line thicker and keep the other colours",
    "Move the key series onto a separate right-hand axis",
    "Make all series gray and the key one a contrasting color with a label"
   ],
   3,
   "The eye goes to color first, then to the label."
  ],
  [
   "Why ask AI to mark each claim as data, hypothesis or speculation?",
   [
    "The model can add plausible causes that aren’t in the data",
    "To make the text longer and look more thorough",
    "The slide template requires it and won’t accept text without labels",
    "So the manager can skip the hypotheses"
   ],
   0,
   "Give AI tables with numbers rather than asking it to explain."
  ]
 ]
}, "en");
