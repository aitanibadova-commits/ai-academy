/* English lesson continuation (+5 min): ai-analytics-1-1 (translation of data/ext/ai-analytics/1-1.js). */
Content.ext("ai-analytics-1-1", {
 "s": [
  [
   "The “compared with what” question",
   "Almost any conclusion in analytics is a comparison. Revenue grew — compared with what? Last month, the same month last year, the plan, similar stores? Different comparisons give different answers: growth over last month may be ordinary seasonality. Decide in advance which comparison honestly answers the question, and write it into the brief. The model is useful for listing comparison options and their traps."
  ],
  [
   "The unit of analysis",
   "Another question worth asking before calculations: what counts as one unit — an order, a customer, a day, a store? Average order value is calculated by orders, retention by customers. Mix them up and conclusions are distorted: one large customer with a hundred orders can outweigh everyone else. Define the unit of analysis in the brief, and then formulas and queries will count what’s needed."
  ],
  [
   "What counts as success",
   "Agree with the requester which result will mean “yes” and which “no.” “We extend the promotion if the additional profit for the month is positive after the discount.” Such a threshold, set in advance, protects against arguments after the analysis and against the temptation to read the result the way you’d like. If the threshold is hard to name, that’s a sign the decision depends on something else, and it’s worth discussing."
  ],
  [
   "When there’s no data",
   "Sometimes the data needed for the right question simply doesn’t exist: nobody recorded where a customer came from, or there’s no history for last year. Better to find this out at the first step than after a week of work. Options: narrow the question to what the data covers; find an indirect indicator; start collecting data now and return to the question later. Honestly saying “we won’t answer this question” is a result too."
  ],
  [
   "The model as a skeptic",
   "A useful technique at the question stage is to ask the model to play the skeptic: “Here’s the question and hypotheses. Which explanations am I missing? What data could mislead me? What would someone who disagrees with my plan say?” The model is good at finding typical traps: seasonality, selection effects, confusing cause and effect. You decide which comments matter."
  ],
  [
   "Scale the analysis to the decision’s cost",
   "The depth of analysis should match the cost of the decision. Choosing a button color in an email needs only a quick comparison. Deciding to close a branch needs a thorough check from different angles. Ask the requester how much an error costs in each direction and when the answer is needed. Sometimes an approximate answer today is more useful than a precise one in a month, and that too is part of the right question."
  ]
 ],
 "walk": {
  "title": "Walkthrough: “Why did sales fall in the region?”",
  "task": "A sales director writes to an analyst: “Sales in the Northern region fell — find out why.” There’s no other input. The analyst wants to prepare a brief within an hour before opening the data, and uses the model as an assistant.",
  "steps": [
   [
    "Understand the decision",
    "First the analyst asks the director: what do you plan to do once you know the cause? It turns out that replacing the regional manager or adding an advertising budget is under discussion. This changes the question: we need to understand whether the drop is tied to the regional team’s work or to external factors common to all regions."
   ],
   [
    "Formulate the question",
    "The analyst phrases it: did sales in the Northern region fall more than in other regions over the same period, and why — the number of customers, purchase frequency or average order value? This is a question with a comparison and a breakdown that the data can answer. He also clarifies the period: the last three months versus the same months last year, to remove seasonality."
   ],
   [
    "Gather hypotheses with the model",
    "The analyst describes the situation to the model and asks for alternative explanations. He gets a list: seasonality, a large customer left, prices changed, supply problems in the region, a competitor opened nearby, a data error after switching accounting systems. The last item the analyst wouldn’t have remembered right away, and a system switch did happen. The hypotheses go into the brief with the data to test each."
   ],
   [
    "Check data availability",
    "For each hypothesis, the analyst notes whether data exists: sales by customer — yes; supplies — yes, in another system; competitor data — no. He marks the competitor hypothesis as untestable with data and proposes asking the regional manager. That’s honest and saves time searching for what doesn’t exist."
   ],
   [
    "Agree the brief",
    "A half-page brief goes to the director: decision, question, period, hypotheses, data, deadline — three days, with the first results of the data check tomorrow. The director adds that large customers should be looked at separately. Now the analysis has a frame, and in three days the answer will be to the question that’s actually needed."
   ]
  ]
 },
 "faq": [
  [
   "What if the requester doesn’t know what decision they’ll make?",
   "This happens when a request is driven by anxiety: “something’s wrong, look into it.” Then help formulate possible actions: if the cause is one thing, we’ll do this; if another, that. Even a rough list of possible decisions suggests which question to ask. If there are no possible actions at all, perhaps a short descriptive overview is needed rather than a deep analysis."
  ],
  [
   "Can I just give the model the data and ask it to find something interesting?",
   "You can, for exploration, but not instead of a question. The model will find dozens of patterns, most of them random or obvious, and you’ll spend time checking them. Exploration is useful when you don’t yet know the data: it suggests which questions can be asked. But the final analysis is worth building around a question tied to a decision."
  ],
  [
   "How many hypotheses should I write down?",
   "Usually three to six: enough not to fixate on one idea, and not so many that the analysis sprawls. Be sure to include at least one inconvenient hypothesis that contradicts the requester’s expectations, and one about data quality. If there are more, prioritize by likelihood and importance for the decision."
  ],
  [
   "How does AI help at the other steps of the cycle?",
   "In preparation — assessing data quality and finding gaps. In processing — writing formulas and cleaning code. In analysis — writing queries, calculating, building charts. In sharing — helping with structure and wording. The next lessons of the course cover this. But at every step you check the result: AI speeds up the work, while responsibility for the conclusions stays with the analyst."
  ]
 ]
}, "en");
