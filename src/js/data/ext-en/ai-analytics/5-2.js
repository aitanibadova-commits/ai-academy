/* English lesson continuation (+5 min): ai-analytics-5-2 (translation of data/ext/ai-analytics/5-2.js). */
Content.ext("ai-analytics-5-2", {
 "s": [
  [
   "Color as an agreement",
   "If the online channel is blue on one chart and orange on the next, the reader has to find the legend every time. Assign colors to categories once: a “category to color” dictionary used by every chart in the report. Ask the model to put it at the top of the code. And remember that some people have trouble distinguishing red and green: don’t base meaning on that pair alone. seaborn has a colorblind palette designed for such perception."
  ],
  [
   "Labels right on the chart",
   "The main idea can be shown not only by the title. A horizontal line for the target or average immediately answers “is this a lot or a little.” A short label with an arrow at the point where an event happened, such as “promotion launch,” explains a bend in the line. matplotlib has axhline and annotate for this. Ask the model to add one or two such hints, but no more: a chart with ten labels becomes unreadable again."
  ],
  [
   "Small multiples",
   "When you need to compare trends across many categories, instead of one chart with tangled lines, build a grid of small charts, one per category. The key condition is identical axes on all panels, or the comparison loses meaning. In matplotlib that’s subplots with sharey=True; in seaborn, functions with a col parameter. Tell the model how many categories there are and in what order to show them — best of all in descending order of the main indicator."
  ],
  [
   "A histogram depends on its bins",
   "A histogram shows the shape of a distribution, but that shape depends on the bin width. Bins that are too wide hide two peaks; bins that are too narrow turn the picture into noise. Ask the model to build the same histogram with several bins values and see whether the conclusion holds. A box plot is more compact but also hides detail: it won’t show two peaks in the data. For important conclusions, it helps to look at both."
  ],
  [
   "A single report style",
   "If you build charts regularly, don’t style each one from scratch. Ask the model to write one styling function: size, fonts, gridlines, number format with thousands separators, category colors. Each new chart calls this function, and the report looks unified. In matplotlib, axis number formats use the ticker module. Keep the styling function in a separate file and include it in all your reports and notebooks."
  ],
  [
   "Checking with fresh eyes",
   "Before sending, show the chart to a colleague without explanation and ask what they see. If their answer matches your conclusion, the chart works. If not, the problem isn’t the colleague. A similar check can be done with the model: upload the image to a new chat and ask it to describe what conclusion follows from the chart and what might be misleading. The model doesn’t know your intent, so it reads the chart roughly as a new viewer would."
  ]
 ],
 "walk": {
  "title": "Walkthrough: comparing delivery times across carriers",
  "task": "A company works with several delivery carriers. The head of logistics asks which carrier delivers faster and more consistently. There’s a table of deliveries with dispatch date, receipt date and carrier. We need one chart for a presentation and an honest answer to the question.",
  "steps": [
   [
    "Calculate and look at the table",
    "First we ask the model for code that calculates delivery time in days and outputs, for each carrier, the number of deliveries, median, mean and share of deliveries longer than the agreed time. We look at the table before any chart. If one carrier has very few deliveries, comparing it with the others is unreliable, and that must be noted. Negative times and empty receipt dates are a signal to go back to cleaning."
   ],
   [
    "Formulate the conclusion",
    "From the table we write a working conclusion in one sentence. For example: carrier A has the shortest typical time but a long tail of delays, while carrier B is slightly slower but more predictable. The question was about speed and consistency, so the chart must show the distribution, not just averages. Bars with the average time would hide the main point here."
   ],
   [
    "Choose the chart type",
    "We describe the question and conclusion to the model and ask it to propose a chart type with justification. Suitable options are box plots by carrier or overlaid histograms. We ask for both as drafts and see which shows the tail of delays more clearly. For a presentation, horizontal box plots sorted by median, with a vertical line at the agreed time, usually win."
   ],
   [
    "Make it readable",
    "We ask for a conclusion title, labels in plain words with units, one color for all carriers and highlighting only the one the conclusion is about. Next to each carrier’s name, the number of deliveries, so the viewer sees how much data each box rests on. We don’t remove outliers: they are exactly the delays the manager is asking about."
   ],
   [
    "Reconcile and check",
    "We reconcile the medians on the chart with the table from step one. We show the image to the model in a new chat and ask what conclusion it draws. If the description matches ours, the chart is ready. We save it at the right resolution and put the table with the numbers in the presentation’s appendix in case of questions."
   ]
  ]
 },
 "faq": [
  [
   "The model built a chart in the chat itself. Can I use it?",
   "For quick exploration, yes — it’s convenient. For a report, it’s better to ask for that chart’s code and run it yourself on the full data. That way you see what data and aggregation stand behind the picture, can repeat the chart a month later and adjust details. A picture without code is a result that can’t be checked or reproduced."
  ],
  [
   "Should every bar be labeled with its value?",
   "If there are few bars and exact values matter to the reader — yes, and then the gridlines and even the value axis can go. If there are many bars or the shape matters more than exact numbers, labels only clutter the picture. A compromise is to label the two or three key values the conclusion is about. Ask the model for both versions and choose the one that reads faster."
  ],
  [
   "Why does my chart show squares instead of letters?",
   "It means the font the library uses doesn’t contain those characters, which often happens with non-Latin scripts. Usually a non-standard font is selected in the chart style or isn’t installed on the system. Show the model the code and any message, and ask it to explicitly set a font installed on your system that supports the needed characters. Set it in the shared styling function so the problem doesn’t recur."
  ]
 ]
}, "en");
