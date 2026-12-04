/* English lesson script and theory: ai-analytics-6-1 (translation of data/scripts/ai-analytics/6-1.js; q — check questions). */
Content.script("ai-analytics-6-1", {
 "lead": "A working dashboard can be built in an hour if you don’t start by choosing colors and widgets. First the question and the reader, then a layout on paper, then one prepared data table, and only at the end the build in a tool. In this chain AI writes the SQL for the data mart, the code or formulas for widgets, and checks that the numbers match the source.",
 "hook": "A manager asks for “some kind of sales dashboard for tomorrow’s meeting.” You open the BI tool, drag fields around, get fifteen charts, and a week later it turns out nobody uses it: the manager never found the answer to his main question there.",
 "learn": [
  "Plan a dashboard from the question and the reader: which decision it helps make",
  "Prepare one data mart with AI’s help and build the dashboard on it in your chosen tool",
  "Check a dashboard before showing it: reconciliation with the source, filters, empty and extreme values"
 ],
 "s": [
  [
   "The first ten minutes: the question",
   "Ask the requester not “which charts do you need” but “what decision will you make looking at this screen, and how often?” The answer determines everything else: a weekly sales meeting needs different metrics and detail than daily warehouse monitoring. Write the question in one sentence along with three to five KPIs from the metric passports we drew up in the lesson on metrics and KPIs."
  ],
  [
   "A layout before the tool",
   "Sketch a layout on paper or ask the model to describe one in text. The classic scheme reads top to bottom: the first row has KPI cards with a comparison to the previous period, below that the trend of the key metric, below that a breakdown by segment, and at the very bottom a detail table. Each block should answer its own question: what’s happening, how it changed, where exactly, which specific records."
  ],
  [
   "A prompt for the layout",
   "Give AI the requester’s question, the list of KPIs with passports and the structure of the available tables. Ask it to propose a layout of four to six blocks and to specify for each the question, metric, chart type, filters and breakdown. Add a constraint: no more than six blocks on the screen. The model will quickly propose a sensible structure, and you’ll cross out blocks nobody will look at."
  ],
  [
   "One data mart",
   "The most common cause of slow and contradictory dashboards is calculations inside each widget. Make one data mart: a table or view where, for each day and segment, the metrics’ numerators and denominators are already calculated. Ask AI to write such SQL from the metric passports. Store sums, not finished shares: then for any grouping you’ll correctly recalculate conversion rather than averaging percentages."
  ],
  [
   "Choosing a tool",
   "For a dashboard in an hour, use what your company already has: a pivot table with charts in Excel or Google Sheets, a BI service like Looker Studio, Metabase or Power BI, or a small Python web app with Streamlit. The principle doesn’t change: the data mart separately, the visualization separately. AI will help with formulas, BI tool measures or code if you describe the mart’s structure to it."
  ],
  [
   "KPI cards with context",
   "A number without a comparison says nothing. Next to each KPI, show the change from the previous period or from the plan, and choose a comparable period: a week against the same week, not an incomplete current month against a full previous one. Label the period explicitly. If the metric is seasonal, compare with the same period last year — and ask AI to add this comparison to the formula or query."
  ],
  [
   "Filters and drill-down",
   "Provide two or three filters the reader really needs: period, region, channel. Each extra filter is a chance to get an empty screen and conclude the dashboard is broken. Check that filters apply to all blocks the same way. Limit the detail table at the bottom to useful columns, sorted by importance, so a problem record can be found right away."
  ],
  [
   "The last ten minutes: checking",
   "Before showing it, reconcile the final numbers with the source for at least one day and one segment: the sum across segments must match the grand total. Turn on extreme filters and look at empty values and division by zero. Ask AI to draft a checklist for your layout and go through it. Five minutes of reconciliation is cheaper than lost trust after the first error in a meeting."
  ]
 ],
 "sx": [
  [
   "Refreshes and an owner",
   "A dashboard nobody refreshes is worse than none: it shows outdated numbers with a confident look. Display the date of the last data refresh, set up a refresh schedule for the data mart and name an owner to go to with questions. Put a link to the metric passports right on the dashboard."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A one-hour dashboard plan",
   "steps": [
    "10 minutes: decision, reader, 3–5 KPIs",
    "10 minutes: a layout of 4–6 blocks with AI’s help",
    "15 minutes: data mart SQL with daily sums",
    "15 minutes: build in Excel, BI or Streamlit",
    "10 minutes: reconciliation with the source and extreme filters"
   ]
  },
  {
   "kind": "code",
   "title": "A minimal Streamlit dashboard on a ready data mart",
   "text": "import pandas as pd\nimport streamlit as st\n\ndf = pd.read_csv('daily_sales.csv', parse_dates=['day']).sort_values('day')\nst.title('Sales: daily summary')\nst.caption(f'Data through {df.day.max():%Y-%m-%d}')\nlast, week_ago = df.iloc[-1], df.iloc[-8]\nc1, c2 = st.columns(2)\nc1.metric('Revenue for the day', f'{last.revenue:,.0f}',\n          f'{last.revenue / week_ago.revenue - 1:+.1%} vs same day last week')\nc2.metric('Conversion', f'{last.orders / last.visits:.2%}')\nst.line_chart(df, x='day', y='revenue')"
  },
  {
   "kind": "split",
   "title": "A dashboard “about everything” vs one built for a decision",
   "bad": "Fifteen charts: every available field, percentages calculated separately in each widget, no refresh date and no comparison with the previous period.",
   "good": "Question: where are sales dipping this week?\nA KPI row with change from last week, the revenue trend, a breakdown by channel, a table of problem orders.\nOne data mart with sums, the refresh date on screen.",
   "note": "Fewer blocks mean a faster answer to the question the dashboard is opened for."
  }
 ],
 "cs": {
  "title": "Example: a weekly dashboard for a sales manager",
  "before": "There was a report with fifteen charts built from every CRM field. Each widget calculated conversion its own way, numbers in different blocks didn’t match, and the dashboard was rarely opened.",
  "after": "The analyst formulated the requester’s question, asked the model to propose a five-block layout, got data mart SQL from AI with numerators and denominators by day and channel, and built the screen in the BI tool.",
  "result": "Five blocks remained on screen, consistent with the source and with each other. The manager started opening the dashboard before the planning meeting because it shows the answer to his question."
 },
 "err": [
  "Starting with the tool and widgets instead of the question and the reader",
  "Storing finished percentages in the data mart and then averaging them when grouping",
  "Showing KPIs without a comparison to the previous period or the plan",
  "Not reconciling the total with the source and not showing the data refresh date"
 ],
 "why": "A dashboard is a tool for a decision, so how fast it’s built depends on the clarity of the question, not on BI skill. The layout sets the top-to-bottom reading order, one data mart keeps numbers consistent across blocks, and reconciliation with the source protects trust. AI cuts the routine — SQL, formulas, code — but leaves the question and the checking to the analyst.",
 "q": [
  [
   "What should you ask the requester first?",
   [
    "Which decision they’ll make looking at the screen, and how often",
    "Which charts, colors and fonts they want on the main screen",
    "Which BI tool they’re used to",
    "How many filters and tabs they need"
   ],
   0,
   "The answer determines metrics and detail."
  ],
  [
   "Why store numerators and denominators in the data mart instead of finished shares?",
   [
    "Shares take up more storage space and slow down the nightly refresh of the data mart",
    "So shares are recalculated correctly for any grouping instead of averaging percentages",
    "BI tools round ready-made percentages badly",
    "It makes the data mart easier to eyeball"
   ],
   1,
   "Conversion = sum of payments / sum of leads."
  ],
  [
   "What makes a KPI card meaningful?",
   [
    "A large font and a number clearly visible from anywhere in the meeting room",
    "Colour coding: green is good, red is bad",
    "A comparison with a comparable previous period or the plan",
    "A bright color that draws attention to the figure on the screen"
   ],
   2,
   "Label the comparison period explicitly."
  ],
  [
   "What should be checked before showing a dashboard?",
   [
    "Only the colors, fonts and labels on the charts",
    "How fast the dashboard loads",
    "The BI tool’s version and the dashboard’s compatibility with the client’s mobile app",
    "Reconciliation with the source, extreme filters, empty values and division by zero"
   ],
   3,
   "The sum across segments must match the grand total."
  ]
 ]
}, "en");
