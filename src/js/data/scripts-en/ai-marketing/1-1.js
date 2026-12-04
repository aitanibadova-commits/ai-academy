/* English lesson script and theory: ai-marketing-1-1 (translation of data/scripts/ai-marketing/1-1.js; q — check questions). */
Content.script("ai-marketing-1-1", {
 "lead": "AI can write ten posts, five ads and an email plan in a minute. But without a strategy, that’s just a lot of text. A strategy answers the questions: whom we sell to, which customer problem we solve, what stages the customer goes through from first contact to repeat purchase and what we do at each stage. The whole course starts with this lesson.",
 "hook": "A small company runs social media, launches ads and sometimes sends newsletters. Each channel lives its own life: posts about discounts, ads about the brand, newsletters about company news. More and more money goes out, and when the manager asks which channel brings in customers and why sales have stalled, no one can answer.",
 "learn": [
  "Formulate a marketing goal tied to the business, with measurable indicators",
  "Describe the customer journey through funnel stages and marketing’s task at each",
  "Use AI for strategic work without handing it decisions about positioning"
 ],
 "s": [
  [
   "The goal of marketing is the business",
   "A marketing strategy starts with a business goal: increase the number of new customers, raise repeat purchases, enter a new segment. “More followers” or “awareness” aren’t goals but possible means. Formulate the goal so it can be measured and linked to money: “increase the number of repeat orders among customers who made their first purchase in the last six months.”"
  ],
  [
   "The funnel is the customer’s journey",
   "The funnel describes how a person becomes a customer. The classic stages: they learn about you, get interested and compare, decide to buy, buy, come back and recommend. At each stage some people drop out, and marketing’s task is to help them move on. The funnel helps you see where the most people are lost and direct effort there instead of spreading it across all channels."
  ],
  [
   "A task at each stage",
   "At each stage a person has their own questions, and marketing must answer them. At the awareness stage: what is this and how is it useful to me. At the comparison stage: why are you better than the alternatives, how much does it cost, can you be trusted. At the decision stage: how do I buy, what if it doesn’t suit me. After purchase: how do I get the most value. Content and channels are chosen to fit these questions, not the other way round."
  ],
  [
   "Metrics by stage",
   "For each stage, choose one or two metrics. Awareness: reach and new visitors. Interest: time on site, subscriptions, inquiries. Decision: leads and conversion to purchase. Retention: repeat purchases and churn. Metrics by stage show where the funnel “leaks.” If there are many visitors but few leads, the problem isn’t the ads but what people see on the site."
  ],
  [
   "Where to get data for a strategy",
   "A strategy rests on facts: who your customers are, where they come from, why they buy and why they leave. Sources include site analytics, the CRM, reviews, conversations with sales and support, customer surveys. AI is excellent at helping analyze such data: grouping reviews by theme, finding recurring questions, comparing segments. But the data must be yours, not invented by the model."
  ],
  [
   "AI as a strategic assistant",
   "At the strategy stage, AI is useful as a conversation partner and analyst. Ask it to propose hypotheses about why people drop out at the comparison stage, to question your strategy, to find weak spots in the plan, to list the alternatives your customer considers. The model structures well and finds what’s been missed. Decisions about positioning and priorities remain yours."
  ],
  [
   "The priority is the bottleneck",
   "Don’t try to improve all stages at once. Find the stage where the most people are lost relative to expectations and focus on it. If people come but don’t leave inquiries, deal with the site and the offer first. If they buy once and disappear, work on retention. Marketing resources are limited, and focused work on the bottleneck gives more than a little bit everywhere."
  ],
  [
   "A one-page strategy",
   "The result is a strategy page: the business goal and metric, the target audience, the key promise to the customer, the funnel with stage tasks and metrics, the bottleneck and an action plan for the quarter. This page can be given to the model as standing context when it helps with texts, ads and newsletters. Then every piece of material serves the strategy rather than living its own life."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "The funnel: stages, customer questions and metrics",
   "head": [
    "Stage",
    "Customer question",
    "Metric"
   ],
   "rows": [
    [
     "Awareness",
     "What is this and how is it useful to me?",
     "Reach, new visitors"
    ],
    [
     "Comparison",
     "Why are you better, and can I trust you?",
     "Subscriptions, inquiries"
    ],
    [
     "Decision",
     "How do I buy, what if it doesn’t suit me?",
     "Leads, conversion"
    ],
    [
     "Retention",
     "How do I get the most value?",
     "Repeat purchases, churn"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "How to assemble a marketing strategy",
   "steps": [
    "Business goal and metric",
    "The audience and its problem",
    "The funnel with stage tasks",
    "The bottleneck, from data",
    "A plan for the quarter"
   ]
  },
  {
   "kind": "split",
   "title": "Channels without a strategy and channels built around the funnel",
   "bad": "Social media — posts about discounts. Ads — about the brand. Newsletter — company news. Metric — number of followers.",
   "good": "Goal: repeat orders from new customers.\nBottleneck: after the first purchase, customers don’t come back.\nNewsletter — usage tips and an offer for a second purchase.\nSocial media — customer stories.\nMetric — share of repeat orders.",
   "note": "When channels serve one goal and the funnel’s bottleneck, their contribution can be measured."
  }
 ],
 "cs": {
  "title": "Example: an online home goods store",
  "before": "Social media, ads and newsletters work independently, the budget keeps growing, and it’s impossible to link spending to sales. The manager doesn’t know where to invest.",
  "after": "Analyzing the data showed there were enough new customers but few repeat purchases. The goal became repeat orders, the newsletter and social media were rebuilt around retention, with metrics by stage.",
  "result": "Marketing is focused on the funnel’s bottleneck, each channel has a task and a metric, and budget discussions rest on data rather than feelings."
 },
 "err": [
  "Setting followers or awareness as the goal instead of a business result",
  "Improving all funnel stages at once instead of the bottleneck",
  "Building a strategy on the model’s guesses about customers rather than your own data",
  "Creating content for channels with no link to the customer’s questions at a funnel stage"
 ],
 "why": "The funnel turns marketing from a set of activities into a system with measurable transitions: you can see where people are lost and what to do about it. A goal tied to the business sets the criterion of success, and a focus on the bottleneck directs limited resources to where they have the greatest effect. AI speeds up analysis and content creation within this system.",
 "q": [
  [
   "Which of these is a proper marketing goal?",
   [
    "More followers",
    "Increase repeat orders among customers who first bought in the last six months",
    "Become the best-known brand in the niche",
    "Post every day on every social network and reply to each comment within an hour of it appearing"
   ],
   1,
   "A goal should be measurable and linked to money; followers and awareness are only means."
  ],
  [
   "What does the funnel show?",
   [
    "The marketing department’s org chart and who is responsible for which channel",
    "How the ad budget is split across channels",
    "The stages a person goes through to become a customer, and where people drop out",
    "The product’s path from warehouse to customer"
   ],
   2,
   "The funnel helps direct effort to where the most people are lost."
  ],
  [
   "Where should marketing focus first?",
   [
    "On all funnel stages equally, so that none of them sags and growth stays balanced overall",
    "On the cheapest channel, where a lead costs the least, and move the whole budget there",
    "On the newest platform, while competition there is low",
    "On the bottleneck — the stage with the greatest loss relative to expectations"
   ],
   3,
   "Focused work on the bottleneck gives more than a little bit everywhere."
  ],
  [
   "What should AI do at the strategy stage?",
   [
    "Analyze data, propose hypotheses and find weak spots, while decisions stay with you",
    "Choose the positioning on its own and approve it without agreeing it with the team at all",
    "Fill out customer personas with plausible details",
    "Replace interviews with a survey of synthetic customers"
   ],
   0,
   "The model structures well and finds what’s been missed, but positioning is a strategic decision."
  ]
 ]
}, "en");
