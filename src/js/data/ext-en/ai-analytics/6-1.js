/* English lesson continuation (+5 min): ai-analytics-6-1 (translation of data/ext/ai-analytics/6-1.js). */
Content.ext("ai-analytics-6-1", {
 "s": [
  [
   "The grain of the data mart",
   "Before asking AI to write the data mart SQL, decide what one row means: a day; a day and a channel; or a day, channel and region. This is called the mart’s grain. The finer the grain, the more breakdowns are available, but the more rows and empty combinations. Write the grain explicitly into the prompt and ask the model to add a uniqueness check: a query that looks for duplicates on the key fields. If it finds rows, data multiplied somewhere in a join."
  ],
  [
   "Unique customers don’t add up",
   "Sums and event counts can be added across days, but the number of unique customers can’t. A customer who visited on Monday and Tuesday is counted in each day, and the weekly sum will exceed the real number of people. So unique counts are calculated separately at each needed level: by day, by week, by month. Tell the model this directly, or it will easily write a weekly summary as the sum of daily values."
  ],
  [
   "An incomplete last period",
   "If the last point on a weekly chart drops sharply, first check whether it’s the current week, which isn’t over yet. An incomplete period looks like a slump and alarms the reader. Either exclude it from trend charts, or label it and highlight it in a different style, and in KPI cards compare equal numbers of days. Ask AI to add a period-completeness flag to the data mart so it can be filtered with one condition."
  ],
  [
   "BI measures as a ratio of sums",
   "In a BI tool, conversion can’t be stored finished in the data mart and then averaged. The right measure is the sum of payments divided by the sum of leads, recalculated with every filter. Describe the mart’s field names to the model and ask it to write such a measure in your tool’s language or a formula for Excel. Then check: set a filter on one channel and one day and compare with a manual calculation from the mart."
  ],
  [
   "Styling that doesn’t get in the way",
   "The same segment should have the same color on every chart of the dashboard, or the reader gets confused. Label units and period right in the block’s title. Round to reasonable precision: revenue to thousands, shares to tenths of a percent. Separate large numbers with thousands separators. These are small things, but they’re exactly why a dashboard feels unfinished. The model handles such edits well if you list the requirements in one list."
  ],
  [
   "A test with the reader",
   "Before calling the dashboard finished, give it to the requester for five minutes and ask them to answer aloud the very question it was built for. Don’t prompt — observe: where their eyes lingered, which filter they looked for, what they asked. Every moment of confusion is a hint for an edit: rename a block, change the order, remove clutter. Such a test takes minutes and saves weeks of work on a dashboard nobody uses."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a late-delivery dashboard",
  "task": "The head of delivery wants to see every morning how many orders were delivered late yesterday, in which cities and with which carriers. The data is in an orders table with planned and actual delivery dates, city and carrier. A working dashboard is needed by the end of the day.",
  "steps": [
   [
    "Fix the question and metric",
    "We write the question in one sentence: where did lateness grow yesterday, and which carriers should we talk to today? The main metric is the share of delivered orders that arrived after the planned date. We decide right away per the passport: cancelled orders don’t count, orders without an actual date don’t count as delivered, and lateness is counted in calendar days."
   ],
   [
    "Ask for a layout",
    "We give the model the question, the passport and the table structure, and ask for a layout of no more than five blocks. We keep cards with yesterday’s late share and order count compared with the same day last week, a daily line over the last few weeks, bars by city and carrier sorted by number of late orders, and a table of the longest delays."
   ],
   [
    "Build the data mart",
    "The grain is day, city and carrier. We ask AI to write SQL that, for each combination, counts delivered orders and late ones, with no finished shares. We add a complete-day flag. We check key uniqueness and reconcile the total order count for one day with the source table. A discrepancy here almost always means an error in a filter or join."
   ],
   [
    "Build and label",
    "In the chosen tool we create the share measure as a ratio of sums, not an average. We sort bars by the number of late orders, not by share, so a small city with two orders doesn’t end up first. On screen we show the refresh date and a link to the metric passport. We keep two filters: period and carrier."
   ],
   [
    "Check extreme cases",
    "We pick a carrier with few orders and see whether anything divides by zero. We pick a day with no deliveries, such as a holiday. We reconcile yesterday’s numbers with an export from the operational system. We ask the model to draft a list of five checks from the layout and go through it. Only then do we send the link to the manager and agree on a test with him."
   ]
  ]
 },
 "faq": [
  [
   "Which tool should I choose if the company has nothing yet?",
   "Start with what the reader already has open every day. Often it’s a spreadsheet: Excel or Google Sheets with charts on a data mart handle a first dashboard well. If data refreshes often and automation is needed, look at BI services, or Streamlit if the team writes Python. The data mart matters more than the tool: a well-built mart is easy to move to any other tool later."
  ],
  [
   "The requester asks for more charts. How do I say no?",
   "Don’t say no — go back to the question. Ask which decision the new block will help make and how often it will be looked at. If there’s an answer, perhaps it calls for a second screen or tab rather than expanding the first. If there isn’t, offer a one-off export. That way the main screen stays fast, and the requester sees their request was heard."
  ],
  [
   "Can I give AI real data from the database?",
   "Follow your company’s rules on data and tools. To write SQL and code, the model usually doesn’t need the records themselves: the table structure, field types and a few made-up rows resembling real ones are enough. Customers’ personal data, phone numbers and addresses don’t need to be shared at all. If content analysis is really needed, use an anonymized or aggregated sample."
  ],
  [
   "Is an hour really enough?",
   "For a first working version, yes — if the data mart is built from already understood tables and the question and metrics are agreed. The hour isn’t spent finding data, exploring an unfamiliar database or arguing about definitions: that’s the work of the lesson on metrics and KPIs. If you get stuck at any step, it’s better to show the requester a simple three-block version than to postpone. Edits after a test with the reader are usually more useful than an extra hour of polishing."
  ]
 ]
}, "en");
