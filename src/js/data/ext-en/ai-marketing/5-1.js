/* English lesson continuation (+5 min): ai-marketing-5-1 (translation of data/ext/ai-marketing/5-1.js). */
Content.ext("ai-marketing-5-1", {
 "s": [
  [
   "Decomposing cost per lead",
   "It’s useful to break cost per lead into factors. Cost per click equals cost per thousand impressions divided by a thousand and by CTR. Cost per lead equals cost per click divided by site conversion. So cost per lead rose for one of three reasons: impressions got more expensive, CTR fell or site conversion fell. Ask the model to calculate in code how much each factor contributed to the change in cost per lead. Instead of arguing about causes, you get an answer about which stage to look at."
  ],
  [
   "Frequency and fatigue",
   "Frequency shows how many times on average one person saw the ad. When the audience is small and the campaign runs long, frequency grows, people start skipping familiar creatives, and CTR declines. Ask the model to plot daily frequency and CTR for each creative. If CTR falls as frequency rises for the old creatives while the new ones hold up, the fatigue hypothesis is confirmed. If all of them fall at once, look for another cause."
  ],
  [
   "Leads aren’t sales yet",
   "An ad account sees leads but doesn’t know which became customers. Cheap leads from one channel may turn out to be empty: wrong phone numbers, untargeted people. If you have access to CRM data, match each lead’s source with its later fate and ask the model to compare channels not by cost per lead but by cost per qualified lead or sale. Remove customers’ personal data first: source, date and status are enough for the analysis."
  ],
  [
   "Comparing periods correctly",
   "Comparing a Tuesday with a Saturday or December with November is often meaningless: many businesses have a strong weekly and yearly rhythm. Compare a week with a week, and seasonal periods with the same period last year, if you have such data. Ask the model to check whether your data has a pronounced day-of-week effect before interpreting spikes. Otherwise ordinary weekends are easily mistaken for a campaign problem."
  ],
  [
   "Look at the chart first",
   "A table hides the shape of changes, and the shape often suggests the cause. A sharp drop on one day indicates a failure or a settings change. A gradual decline points to fatigue or saturation. Recurring waves point to a weekly rhythm. Ask the model in data analysis mode to plot the main funnel metrics by day on one screen, and only then discuss conclusions. Look at the charts yourself: the human eye is good at noticing the shape of changes."
  ],
  [
   "A weekly review by template",
   "A one-off analysis is useful, but the real power is in regularity. Save the analysis prompt as a template: the column glossary, the order of checks along the funnel, the deviation thresholds at which a metric needs attention, and the answer format with facts and hypotheses. Each week, paste in the fresh export and the list of changes. That way the model follows the same path every time, and you compare weeks with each other rather than impressions from different answers."
  ]
 ],
 "walk": {
  "title": "Walkthrough: why leads got more expensive in week three",
  "task": "An online course campaign ran steadily for two weeks, and in the third week the cost per lead rose noticeably, although the budget and bids didn’t change. There’s a daily export by creative and device for three weeks and the team’s notes. You need to find the cause and decide what to change without touching the campaign blindly.",
  "steps": [
   [
    "Preparing the inputs",
    "We upload the export without personal data, add the column glossary and a list of everything that happened over the three weeks: in the third week a newsletter went out to the list and the image on the site’s first screen was changed. We first ask the model simply to describe the data: period, number of rows, any gaps or days with zero values. That shows whether it read the table correctly."
   ],
   [
    "Decomposing cost per lead",
    "We ask it to calculate in code, for each week, the cost per thousand impressions, CTR, cost per click and site conversion, then estimate each factor’s contribution to the rise in cost per lead. The result shows: impression cost and CTR barely changed, while site conversion dropped. So the creatives and the auction are likely not to blame; we look at the page or the traffic."
   ],
   [
    "Slicing by segment",
    "We ask it to slice site conversion by device, creative and day. The drop is on both mobile and desktop, across all creatives, and began on the same day the first screen was changed. The model proposes two hypotheses: the new first screen supports the ads’ promise less well, or the newsletter brought the same people to the site, and some leads moved from ads to another channel."
   ],
   [
    "Checking alternatives",
    "For each hypothesis the model suggests a check. For the newsletter, we look at the total number of site leads from all sources: if it didn’t fall, leads simply shifted between channels. For the first screen, we compare on-page behavior before and after the change in web analytics. The check shows that the total number of leads also fell, so the newsletter explanation doesn’t account for everything."
   ],
   [
    "Formulating the decision",
    "We record the analysis result in two blocks: facts with numbers and the hypothesis we’re testing. The decision is to restore the previous first screen or run a comparison of two page versions, and not to change the campaign for now. The test period and success criterion are fixed in advance. A week later we give the model the new data and check whether conversion recovered."
   ]
  ]
 },
 "faq": [
  [
   "Is it safe to upload ad account exports to a chat?",
   "It depends on your company’s policy and the service’s terms. Never include customers’ personal data in exports; it isn’t needed for campaign analysis. Upload commercially sensitive numbers only to services and modes approved by your company, such as enterprise versions with data terms. If in doubt, anonymize the data: replace campaign names with codes and convert amounts into indices."
  ],
  [
   "What if the file is too big for the model?",
   "Aggregate first. Analyzing a campaign rarely requires every row: daily totals by campaign, creative and device are usually enough. Make a pivot table in your spreadsheet editor and upload that. If the service supports code-based data analysis, it handles large files better than a plain chat, but even then ask it to describe the file’s structure first to make sure it was read correctly."
  ],
  [
   "How many conversions are needed for a confident conclusion?",
   "There’s no universal number: it depends on how large a difference you want to detect and how stable the data is. The fewer the events and the smaller the difference, the higher the chance of mistaking chance for a pattern. Ask the model to calculate confidence intervals or a significance test for your comparison in code, rather than relying on intuition. If the intervals overlap heavily, there isn’t enough data yet."
  ],
  [
   "Why does the model give different answers to the same export?",
   "The model generates text with an element of randomness, and explanations, especially hypotheses, will differ from run to run. The numbers, however, shouldn’t differ: if calculations diverge, the model calculated in its head rather than with code, or understood the columns differently. So fix the column glossary, require calculations in code and compare facts, not the wording of hypotheses."
  ]
 ]
}, "en");
