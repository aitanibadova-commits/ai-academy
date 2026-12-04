/* English lesson script and theory: ai-marketing-6-1 (translation of data/scripts/ai-marketing/6-1.js; q — check questions). */
Content.script("ai-marketing-6-1", {
 "lead": "Acquiring a new customer usually costs more than keeping an existing one, and regular customers buy and recommend more often. Retention is the last and often most underrated stage of the funnel. This lesson covers how to measure retention, understand why customers leave and build a program that brings them back without being pushy.",
 "hook": "A healthy meal delivery service spends almost its entire budget on acquisition. There are many new customers, but most order once or twice and disappear. The marketing team reports growth in new orders, but revenue is flat: customers leave as fast as they arrive. No one knows why they leave.",
 "learn": [
  "Measure retention by cohort and find the moment when customers leave",
  "Find out why customers leave from data, reviews and conversations with customers",
  "Build a retention program: onboarding, value, loyalty and win-back"
 ],
 "s": [
  [
   "How to measure retention",
   "The clearest method is cohorts: groups of customers who made their first purchase in the same month. For each cohort, look at what share came back after one month, two, three. This shows whether retention is improving for new cohorts compared with old ones and at what point customers most often leave. Ask AI to write formulas or code for a cohort table from an orders export, but draw the conclusions yourself."
  ],
  [
   "The moment of leaving",
   "A cohort table usually shows a point after which churn rises sharply: after the first order, after the trial period, after three months. That’s where effort should be directed. If most leave after the first purchase, the problem is the first experience. If after several months, perhaps the product stops being needed or an alternative appears."
  ],
  [
   "Why they leave",
   "Numbers show when people leave, but not why. For reasons you need reviews, support requests, answers to a cancellation survey and conversations with customers who left. AI helps analyze hundreds of such texts: group reasons, find recurring complaints, pick out quotes. Check the grouping against a sample of the source texts, and remember that dissatisfied customers write more often than satisfied ones."
  ],
  [
   "The first experience decides",
   "Many customers leave because they didn’t get value the first time: they didn’t figure it out, expected something else, ran into a problem. Onboarding is a series of steps that help a new customer get value quickly: a welcome email with tips, in-product hints, a call or message after the first purchase. The goal is to bring the person to the moment when they understand why they need you."
  ],
  [
   "Value, not discounts",
   "Discounts bring customers back briefly and train them to wait for discounts. Retention is built on value: the product solves the problem better, the service is more convenient, the customer gets useful tips, they’re remembered and appreciated. A discount is appropriate as a gesture or part of a loyalty program, but not as the main tool. If customers come back only for discounts, the problem is in the product or how it’s understood."
  ],
  [
   "A loyalty program",
   "A loyalty program rewards repeat purchases: accumulated points, tiers, exclusive offers for regular customers. It works if it’s simple and clear and the rewards are valuable to the customer. A complicated program with unclear rules irritates. Start simple: what a regular customer gets and how they’ll find out. Check whether the program leads to repeat purchases or just gives points to people who would have come back anyway."
  ],
  [
   "Risk signals",
   "Behavior often shows that a customer is about to leave: they log in less often, stopped opening emails, filed a complaint, didn’t renew a subscription. Define such signals for your business and react in advance: a useful email, a question about whether everything is okay, help with a problem. Simple behavior-based rules often work no worse than complex churn prediction models and are clearer to the team."
  ],
  [
   "Winning back those who left",
   "Customers who left can sometimes be won back, especially if you’ve fixed the reason they left. Tell them what has changed, invite them to try again, ask what might bring them back. Don’t flood them with emails: one or two honest messages are better than a long sequence. AI will help write personal messages by reason for leaving, if it’s known, but take the reason from data, not from the model’s guesses."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "A cohort table: share of returning customers",
   "head": [
    "Cohort",
    "After 1 month",
    "After 2 months",
    "After 3 months"
   ],
   "rows": [
    [
     "January",
     "Share from data",
     "…",
     "…"
    ],
    [
     "February",
     "Share from data",
     "…",
     "…"
    ],
    [
     "March",
     "Share from data",
     "…",
     "—"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "A retention program",
   "steps": [
    "Cohorts: find the moment of leaving",
    "Reasons: reviews, surveys, conversations",
    "Onboarding: value the first time",
    "Loyalty and risk signals",
    "Winning back those who left"
   ]
  },
  {
   "kind": "split",
   "title": "Retention through discounts and retention through value",
   "bad": "A customer who hasn’t ordered for a month gets a “Discount on your next order!” email every week until they come back or unsubscribe.",
   "good": "After the first order — tips on storing and reheating meals. A week later — a question about whether they liked everything. On a complaint — quick help. For regulars — early access to the new menu.",
   "note": "Value addresses the reason for leaving, while a discount only postpones it."
  }
 ],
 "cs": {
  "title": "Example: healthy meal delivery",
  "before": "Almost the whole budget goes to acquisition, most customers leave after one or two orders, the reasons are unknown, and discounts are sent out in response to churn.",
  "after": "Cohorts showed customers leaving after the first order, and review analysis revealed problems with reheating and monotony. Onboarding with tips, a survey after the first order, menu rotation for regulars.",
  "result": "The team understands when and why customers leave, effort is directed at the first experience, and part of the acquisition budget was moved to retention with a measurable effect by cohort."
 },
 "err": [
  "Measuring only acquisition and not looking at repeat purchases by cohort",
  "Retaining customers mainly with discounts without addressing the reasons they leave",
  "Building a loyalty program with complicated rules and rewards of little value",
  "Accepting the model’s guesses about why customers leave without checking real reviews"
 ],
 "why": "A customer stays when they regularly get the value they came for. Cohorts show when that value stops being felt, and reviews and conversations explain why. Onboarding and service address the causes rather than masking them, so the effect lasts longer than after a discount.",
 "q": [
  [
   "What is a cohort in retention analysis?",
   [
    "Customers in one income segment",
    "Customers with the largest orders over the whole time",
    "A group of customers who made their first purchase in the same month",
    "Customers who came from one channel"
   ],
   2,
   "For each cohort you look at what share came back after one, two or three months."
  ],
  [
   "Why do many customers leave after the first purchase?",
   [
    "Prices turned out higher than competitors’",
    "They get too many emails from the company and unsubscribe from everything, purchases included",
    "Competitors always offer new customers better terms, so people leave for them after the first purchase",
    "They didn’t get value the first time: didn’t figure it out or ran into a problem"
   ],
   3,
   "Onboarding helps a new customer get value quickly."
  ],
  [
   "Why shouldn’t discounts be the main retention tool?",
   [
    "They bring customers back briefly and train them to wait for discounts",
    "Customers see a discount as a sign of a poor product",
    "Customers dislike discounts and see them as a sign of a poor product",
    "Discounts are hard to personalise"
   ],
   0,
   "Retention is built on value, and a discount only postpones the reason for leaving."
  ],
  [
   "Where should the reasons customers leave come from?",
   [
    "From the model’s guesses based on purchase data",
    "Reviews, support requests, cancellation surveys and conversations with customers",
    "Competitors’ reports and industry studies on customer churn in your niche",
    "From the sales team’s opinion"
   ],
   1,
   "Numbers show when people leave, but not why."
  ]
 ]
}, "en");
