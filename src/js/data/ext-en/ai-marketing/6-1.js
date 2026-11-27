/* English lesson continuation (+5 min): ai-marketing-6-1 (translation of data/ext/ai-marketing/6-1.js). */
Content.ext("ai-marketing-6-1", {
 "s": [
  [
   "Customer lifetime value",
   "A useful metric for retention decisions is customer lifetime value: how much a customer brings in on average over the whole relationship with you. It’s compared with the cost of acquisition. If acquisition costs more than a customer brings in, the business loses money on every new customer. Improving retention increases lifetime value and makes acquisition more profitable. Calculate it from your own data with clear assumptions."
  ],
  [
   "Conversations with customers who left",
   "A few conversations with customers who left give an understanding no table can. Call or write to a dozen customers who stopped buying and ask without selling: what went wrong, what was missing, where do you buy now. The model will help prepare questions and then analyze the conversation recordings, with their consent. Reasons the team never suspected often come to light."
  ],
  [
   "Support as part of retention",
   "Support quality strongly affects retention. A customer whose problem was solved quickly and humanely often becomes more loyal than one who never had problems. A slow or canned reply to a complaint is a common reason for leaving. Link support data with retention: do customers leave more often after contacting support, and after which kinds of contacts? This shows where the service loses people."
  ],
  [
   "A community around the product",
   "For some products, a powerful retention tool is a community: customers talk, share experience and help each other. A user chat, meetups, contests featuring customers’ work. A community gives customers extra value and a sense of belonging. But it requires constant care and moderation. If you don’t have the resources, it’s better not to start than to start and abandon it."
  ],
  [
   "Churn prediction models",
   "You can build a model that predicts each customer’s probability of leaving from their behavior. This is useful with many customers and enough data. But it’s better to start with simple rules: hasn’t logged in for so many days, cancelled a subscription, complained. Simple rules are clear to the team and easy to check and improve. A complex model is worth building when simple rules have been exhausted."
  ],
  [
   "The effect of retention must be proven",
   "To understand whether a retention program works, compare it with a control group: some customers with the same risk signals don’t receive the program’s actions. Otherwise you may credit the program with bringing back customers who would have returned anyway. The control group can be small, but it makes conclusions honest and helps decide whether to keep spending resources on the program."
  ]
 ],
 "walk": {
  "title": "Walkthrough: retention at an online workout service",
  "task": "A subscription online workout service sees that many users cancel after two or three months. The team wants to understand the reasons and build a retention program that doesn’t rely only on cancellation discounts.",
  "steps": [
   [
    "Cohorts and the moment of leaving",
    "We build a cohort table by subscription start month. A noticeable share of users leave after the first month, and the next spike comes after three months. We also look at activity: most who left stopped working out a couple of weeks before cancelling. This is an important signal: cancellation is a consequence, and the loss of interest starts earlier."
   ],
   [
    "The reasons",
    "We collect answers to the cancellation question, support requests and reviews, and hold ten conversations with users who left. With the model’s help we group the reasons: didn’t find a suitable program, lost motivation, no time, the workouts are monotonous. We check the grouping against a sample of the original answers and refine a couple of categories."
   ],
   [
    "Onboarding",
    "For the first month we build onboarding: a short survey about goals at sign-up, a program matched to the goal and level, a message after the first workout, and a reminder after several days without workouts suggesting a short fifteen-minute session. AI helps write messages for different user goals, and a trainer checks the content."
   ],
   [
    "Signals and actions",
    "We define a risk signal: a week without workouts for a previously active user. In that case — a message asking what got in the way and offering to switch program or format. For those who work out regularly — recognition of achievements and new programs. We keep the cancellation discount, but as a last resort, not the first."
   ],
   [
    "Checking the effect",
    "We launch the program for most new users and leave a small share as a control group without onboarding and risk messages. After three months we compare the groups’ retention. If the effect is confirmed, we extend it to everyone and keep improving the messages based on feedback. If not, we figure out which part of the program didn’t work."
   ]
  ]
 },
 "faq": [
  [
   "Which is more important — acquisition or retention?",
   "Both are needed, but the balance depends on the situation. If customers leave quickly, increasing acquisition is like filling a leaky bucket: money is spent, but the base doesn’t grow. In that situation, retention usually gives more. If retention is already good but there are few new customers, the focus shifts to acquisition. Look at cohort data and customer lifetime value."
  ],
  [
   "How often should I message customers without annoying them?",
   "Focus on the value of each message and customers’ reactions. A message that helps someone get value from the product rarely annoys. Messages for the sake of messages always do. Watch unsubscribes, complaints and replies. Give customers a choice of which messages to receive, and respect it. Fewer, but well-timed, is better."
  ],
  [
   "Can AI predict who will leave?",
   "Machine learning models can estimate the probability of leaving from behavior if there’s enough data. Generative models are useful differently: analyzing reasons in reviews, writing messages for different situations, helping write analysis code. To begin with, simple behavior-based rules often work well enough and are clearer to the team than a complex prediction."
  ],
  [
   "Should we try to win back every customer who left?",
   "No. Some customers left because the product really doesn’t suit them, and winning them back with discounts is pointless: they’ll leave again. Focus on those who left for a reason you’ve fixed or can fix, and on those who were valuable customers. An honest message about what has changed works better than a generic mailing to everyone who left."
  ]
 ]
}, "en");
