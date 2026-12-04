/* English lesson script and theory: ai-analytics-5-2 (translation of data/scripts/ai-analytics/5-2.js; q — check questions). */
Content.script("ai-analytics-5-2", {
 "lead": "A model will write chart code in matplotlib, seaborn or plotly in seconds. But if you just ask to “build a chart,” you get the default: no thought behind it, labels taken from column names and sometimes a distorted scale. In this lesson we look at how to choose a chart type for the question, how to describe to the model what the chart should show and how to check that it doesn’t lie.",
 "hook": "You build a revenue-by-region chart and send it to the team chat. A colleague’s first question: “Why is North three times smaller?” In fact the difference is small — the axis just doesn’t start at zero. Second question: “What’s rev_sum on the vertical axis?” The chart was ready in a minute, but the explanations took half an hour.",
 "learn": [
  "Choose a chart type by the question: trend, comparison, distribution or relationship",
  "Set the model a chart task through the main conclusion, the audience and axis requirements",
  "Check a chart for distortions and reconcile it with the table it’s built from"
 ],
 "s": [
  [
   "The conclusion first",
   "Before asking for a chart, state in one sentence what it should show. Not “a sales chart” but “online revenue grew all year while offline stayed flat.” Give this sentence to the model. Everything depends on it: the chart type, what to highlight in color, what title to use. If you can’t formulate the conclusion, the analysis isn’t finished yet and it’s too early for a chart."
  ],
  [
   "The type follows the question",
   "The chart type follows from the question. Change over time — a line. Comparing categories — bars sorted by value. Distribution of values, such as order sizes — a histogram or a box plot. A relationship between two numeric indicators — a scatter plot. A pie chart fits only a few shares of one whole. Tell the model your question and ask it to justify its choice of type."
  ],
  [
   "A chart is built from a table",
   "Good practice is to separate calculation from drawing. First get a small aggregated table in pandas with exactly the values that will be on the chart, and print it. Then build the chart from it. That way you see which numbers are drawn and can reconcile them with the report. If the model aggregates data right inside the chart code, ask it to separate these steps."
  ],
  [
   "Axes and labels",
   "Column names like rev_sum or cnt are no good as labels. Ask the model for: the title as a conclusion, axis labels in plain words with units, thousands separators in numbers, dates in a readable format. For bar charts, start the value axis at zero: a bar’s length must be proportional to the value. A line chart doesn’t need zero, but a truncated axis is worth labeling."
  ],
  [
   "Less, but more visible",
   "Nobody will read ten lines of different colors on one chart. Highlight the main thing: one or two lines in color, the rest in gray. If there are many categories, keep the largest and combine the rest into “other,” or split the chart into small panels with identical axes. Ask the model to remove clutter: borders, heavy gridlines, the legend if labels can sit right at the lines."
  ],
  [
   "Checking for distortions",
   "Look at the finished chart with a skeptic’s eye. Does the axis start at zero where it should? Weren’t the scales of two axes chosen so the curves happen to coincide? Are months missing, so the line connects January straight to March? Reconcile two or three values on the chart with the table. You can ask the model in a new chat to assess the chart code for distortions and misleading techniques."
  ],
  [
   "Static or interactive",
   "matplotlib and seaborn produce static images that are easy to put into emails, presentations and reports. plotly builds interactive charts with hover tooltips — good for data exploration and HTML reports. Tell the model where the chart will live. Save images for slides at sufficient resolution, and set the size in the code right away rather than stretching it later."
  ]
 ],
 "sx": [
  [
   "Two Y axes",
   "Models often suggest a chart with two vertical axes, such as revenue and order count. Such charts are easy to misread: where the lines cross depends only on the chosen scales and means nothing. Usually two panels one above the other with a shared time axis are better, or one indicator derived from both, such as average order value."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Which chart for which question",
   "head": [
    "Question",
    "Chart type",
    "What to watch"
   ],
   "rows": [
    [
     "How did it change over time?",
     "Line",
     "Missing periods, labeling a truncated axis"
    ],
    [
     "Who’s bigger?",
     "Horizontal bars",
     "Sorting, axis from zero"
    ],
    [
     "How are values distributed?",
     "Histogram, box plot",
     "Bin width, outliers"
    ],
    [
     "Are indicators related?",
     "Scatter plot",
     "Correlation isn’t causation"
    ],
    [
     "What makes up the whole?",
     "A stacked bar, a pie up to 3–4 parts",
     "Shares add up to the whole"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "A chart task: default vs with a conclusion",
   "bad": "Build a chart from the monthly dataframe.",
   "good": "Table monthly: month, channel, revenue.\nConclusion: online grew all year, offline stayed flat.\nNeeded: a matplotlib line chart, online highlighted in color, offline in gray.\nTitle as the conclusion, axes in plain words with units, labels at line ends instead of a legend.\nSave as PNG for a slide.",
   "note": "The model draws what you formulated. Without a conclusion you get just a picture of the data."
  },
  {
   "kind": "code",
   "title": "A matplotlib line chart with honest axes",
   "text": "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(figsize=(9, 4.5))\nfor ch, color in [('Online', 'tab:blue'), ('Offline', 'grey')]:\n    part = monthly[monthly['channel'] == ch]\n    ax.plot(part['month'].astype(str), part['revenue'], color=color, marker='o', label=ch)\nax.set_title('Online grew all year, offline stayed flat')\nax.set_ylabel('Revenue, thousands')\nax.set_ylim(bottom=0)\nax.grid(axis='y', alpha=0.3)\nax.legend(frameon=False)\nfig.tight_layout()\nfig.savefig('revenue_by_channel.png', dpi=200)"
  }
 ],
 "cs": {
  "title": "Example: revenue by region for a planning meeting",
  "before": "An analyst asked to “build a chart by region” and got bars in alphabetical order, an axis starting mid-range and labels from column names. A small difference between regions looked like a chasm.",
  "after": "He formulated the conclusion, output the aggregated table separately and asked for horizontal bars in descending order, an axis from zero, value labels and a conclusion title. The code was checked by reconciling three values with the table.",
  "result": "The chart read without explanation: the order of regions was visible at once, and the difference looked as big as it really is. Questions at the meeting were about causes, not about how to read the picture."
 },
 "err": [
  "Asking to “build a chart” without the conclusion it should show",
  "Truncating a bar chart’s axis — the difference between bars looks bigger than it is",
  "Keeping labels from dataframe column names and not stating units",
  "Building a chart straight from raw data without seeing the table of drawn values"
 ],
 "why": "The eye compares lengths, slopes and positions, not numbers. So the chart type and axis scale directly determine what conclusion the viewer draws. By default the model draws the data but doesn’t know what matters. A formulated conclusion and explicit axis requirements convey the meaning to it, and reconciling with the table ensures the picture matches the numbers.",
 "q": [
  [
   "What should you formulate before asking for a chart?",
   [
    "The one-sentence conclusion the chart should show",
    "The color scheme and fonts to be used on the chart",
    "Which chart type looks most impressive",
    "How many series fit on one chart"
   ],
   0,
   "If you can’t state the conclusion, it’s too early for a chart."
  ],
  [
   "Which chart suits comparing categories?",
   [
    "A pie chart with ten slices",
    "Bars sorted by value",
    "A scatter plot of two categories",
    "A line connecting categories in alphabetical order"
   ],
   1,
   "Start the value axis at zero for bars."
  ],
  [
   "Why must a bar chart’s value axis start at zero?",
   [
    "It’s the library’s default, and the settings don’t allow changing it at all",
    "So the bars fit on a slide without cropping",
    "A bar’s length must be proportional to the value, or differences look bigger",
    "Most companies’ style guides require it"
   ],
   2,
   "A line chart doesn’t need zero, but label a truncated axis."
  ],
  [
   "Why build a chart from a separate aggregated table?",
   [
    "The chart draws faster that way and puts less load on the computer when shown",
    "Charts can’t be built from raw data: libraries accept only summary tables",
    "So the chart updates automatically when data changes",
    "You see exactly which numbers are drawn and can reconcile them"
   ],
   3,
   "Separate calculation from drawing."
  ]
 ]
}, "en");
