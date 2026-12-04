/* English lesson script and theory: ai-marketing-6-2 (translation of data/scripts/ai-marketing/6-2.js; q — check questions). */
Content.script("ai-marketing-6-2", {
 "lead": "In this module you’ll bring everything you’ve learned into one project: a campaign from brief to launch. The key skill here isn’t a single prompt but a process: in what order the steps go, which documents pass from one step to the next and where a person makes the decision. Let’s look at how to build such a chain with ChatGPT, Claude, Midjourney and Perplexity.",
 "hook": "You have excellent prompts for each task: audience persona, USP, ads, visuals. But when you need to launch a whole campaign, the results don’t fit together: the visual says one thing, the copy another, the audience in the ads isn’t the one from the research, and a week later no one remembers which hypothesis was being tested.",
 "learn": [
  "Build a campaign as a chain of steps where one step’s output is the next step’s input",
  "Keep a single campaign document that all prompts and all participants rely on",
  "Set checkpoints where decisions are made by a person, not the model"
 ],
 "s": [
  [
   "The brief is the starting point",
   "A campaign starts with a one-page brief: business goal, product, audience, key message, budget and timeline, channels, success metric. Ask the model to interview you about the brief: “Ask questions one at a time until you can fill in the brief without assumptions. Note where my answers are uncertain.” Uncertain answers are the first hypotheses the campaign should test."
  ],
  [
   "A single campaign document",
   "For results to fit together, everything key lives in one document: the brief, the audience persona, positioning, tone of voice, the big idea, the channel plan, hypotheses. Upload it to a project or the chat instructions so every new task relies on it. When something changes — for example, the audience was refined — edit the document rather than re-explaining to the model in every chat."
  ],
  [
   "Research with sources",
   "The first working step is to check the brief’s assumptions. For facts about the market, competitors and trends, Perplexity is handy: it searches the web and shows sources. Be specific: “Find how the competitors on the list phrase their offer on their websites; give links.” Open every important fact via its link and check it. The result of the research is a short block in the campaign document: what was confirmed and what wasn’t."
  ],
  [
   "The big idea",
   "The big idea is one thought that ties together all of the campaign’s materials: visuals, copy, videos, the landing page. Ask Claude or ChatGPT to propose five to seven ideas based on the campaign document, each in one phrase, with an example of how it looks in an ad and in a visual. Choose not the flashiest one but the one that can be expanded into dozens of materials and honestly rests on the product."
  ],
  [
   "The channel and materials plan",
   "From the idea we move to a plan: which channels, what role each plays in the funnel, which materials are needed. Ask the model to put this in a table: channel, funnel stage, format, message, hypothesis, metric. The table immediately shows gaps: for example, there’s a reach video but nothing for people who visited the site and left. It also yields the list of production tasks for the materials."
  ],
  [
   "Producing materials",
   "Ad copy, visuals and video scripts are made with the techniques from the visuals and video lesson, but each prompt now starts with a reference to the campaign document: “Based on the campaign document, the big idea and the third row of the channel plan, write…” That’s the main difference between a project and one-off tasks. The model doesn’t reinvent the message for each piece but unfolds one idea into different formats."
  ],
  [
   "A measurement plan before launch",
   "Before launch, decide how you’ll know the campaign worked. Write into the document the main metric and its target, supporting metrics by funnel stage, where and how they’re calculated, which hypotheses are being tested and what result will count as confirmation. Ask the model to find gaps in the plan: “What questions won’t we be able to answer after the campaign with this measurement plan?”"
  ],
  [
   "Where a person decides",
   "AI speeds up every step, but the chain has points where a person must make the decision: approve the brief, choose the big idea, agree the channel plan and budget, check materials before launch. Mark these points in the document and don’t move on without them. Otherwise a mistake at the first step, such as a misunderstood audience, will quietly multiply across all materials."
  ]
 ],
 "sx": [
  [
   "Consistency check",
   "Before launch, gather all materials in one chat together with the campaign document and ask for an audit: “Check that all materials convey one big idea, address one audience and match the tone of voice. Find contradictions in promises, terms, dates and wording.” Such a check catches what’s easy to miss when materials were made by different people on different days."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "The turnkey campaign chain",
   "steps": [
    "Brief and interview with the model",
    "Research with sources in Perplexity",
    "The big idea and channel plan",
    "Materials: copy, visuals, videos",
    "Measurement plan and consistency check"
   ]
  },
  {
   "kind": "table",
   "title": "A fragment of the channel plan",
   "head": [
    "Channel",
    "Funnel stage",
    "Format",
    "Metric"
   ],
   "rows": [
    [
     "Short social videos",
     "Awareness",
     "Vertical video",
     "Completion rate, reach"
    ],
    [
     "Search ads",
     "Choice",
     "Text ads",
     "CPA"
    ],
    [
     "Retargeting",
     "Return",
     "Static visual with an offer",
     "Conversion"
    ],
    [
     "Email newsletter",
     "Repeat purchase",
     "Email with a case study",
     "Repeat orders"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "The opening of every prompt in the project",
   "text": "Rely on the campaign document (uploaded to the project):\nbrief, audience, positioning, tone of voice, big idea.\nTask: row 3 of the channel plan — retargeting, static visual.\nProduce: 5 headline options and a visual description for Midjourney.\nRules: only facts from the document; vocabulary and bans from the tone of voice.\nIf the task contradicts the document — point that out first."
  }
 ],
 "cs": {
  "title": "Example: launching a delivery service’s new plan",
  "before": "Copy, visuals and a video were made in different chats by different people. The ads promised speed, the visuals talked about savings, and after launch no one could say which message had worked.",
  "after": "They assembled a campaign document with the brief, audience, big idea and channel plan, started every prompt with a reference to it, ran a consistency audit before launch and wrote down a measurement plan.",
  "result": "The campaign’s materials said the same thing, there were fewer edits during approval, and after launch the measurement plan made it clear which hypotheses were confirmed."
 },
 "err": [
  "Making materials in separate chats without a shared campaign document",
  "Choosing the big idea for its flashiness rather than whether it will unfold into materials",
  "Taking market facts from the model’s answer without checking sources",
  "Planning measurement after launch, when the needed data was never collected"
 ],
 "why": "In every new chat the model starts from a blank slate and fills gaps in its own way, so scattered tasks give scattered results. A single campaign document turns a set of prompts into a system: every step gets the same context, and checkpoints keep a mistake at one step from passing on unnoticed.",
 "q": [
  [
   "Why do materials made in separate chats often not fit together?",
   [
    "Different chats run different models, and each writes in its own style that can’t be changed at all",
    "One chat’s context is too small for a whole campaign",
    "The model deliberately picks a new style in each chat for variety",
    "In each new chat the model starts from scratch and fills gaps in its own way"
   ],
   3,
   "A single campaign document gives every step the same context."
  ],
  [
   "What is the big idea of a campaign?",
   [
    "One thought that ties together all of the campaign’s materials",
    "The main slogan, repeated word for word in every channel",
    "The creative that takes most of the budget",
    "The lead channel the campaign is built around"
   ],
   0,
   "Choose the idea that unfolds into dozens of materials and honestly rests on the product."
  ],
  [
   "When should the measurement plan be written?",
   [
    "After launch, once the first data comes in",
    "Before launch",
    "At the end of the campaign, before the report",
    "It isn’t needed if goals are set up in the ad dashboard"
   ],
   1,
   "Otherwise the data needed to answer key questions may never be collected."
  ],
  [
   "Which decisions in the campaign chain does a person make?",
   [
    "Only approving the final budget",
    "Only choosing channels; the model does the rest",
    "Approving the brief, choosing the big idea, agreeing the plan and budget, checking materials",
    "Only proofreading the texts before launch"
   ],
   2,
   "A mistake at the first step would otherwise quietly multiply across all materials."
  ]
 ]
}, "en");
