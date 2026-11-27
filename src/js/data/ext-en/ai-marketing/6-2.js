/* English lesson continuation (+5 min): ai-marketing-6-2 (translation of data/ext/ai-marketing/6-2.js). */
Content.ext("ai-marketing-6-2", {
 "s": [
  [
   "A work plan with dependencies",
   "The chain of campaign steps is also a calendar. Give the model the channel plan, the launch date and the list of participants and ask it to draw up a work plan: task, owner, deadline, which task it depends on. Dependencies are especially important: you can’t shoot a video before the big idea is approved or set up a campaign before the landing page is ready. Ask the model to find the longest chain of dependent tasks: a delay there shifts the whole launch, so it needs watching first."
  ],
  [
   "A premortem: imagine failure",
   "Before launch, a premortem is a useful exercise. Imagine two months have passed and the campaign failed, and ask why. Ask the model to play this role: “A campaign based on this document failed. Name the ten most likely reasons, from strategic to technical.” Go through the list with the team and for each real reason decide what to do now. A view from an imagined future reveals risks no one talks about in regular meetings."
  ],
  [
   "A technical launch checklist",
   "Many campaigns fail not because of the idea but because of small things: a broken link, a form that doesn’t submit from a phone, an analytics goal that wasn’t set up, wrong tracking tags in links. Ask the model to draw up a technical checklist for your channel plan: for each channel, what to check and how. Then go through it by hand, sending a test lead from each device and making sure it reached analytics and the sales team."
  ],
  [
   "A decision log",
   "The campaign document describes what we’re doing; the decision log describes why. Record every key decision: what was chosen, from which options, on what basis, who made it. A month later, when someone asks why another idea wasn’t taken, the answer will be in the log rather than in someone’s memory. It’s convenient to ask the model to turn meeting notes into entries in a consistent format. The log also helps when reviewing results: it separates decisions from luck."
  ],
  [
   "The first days after launch",
   "Right after launch you’ll want to check the ad account every hour and change things. Agree in advance what you check in the first days: technical failures, ad delivery, moderation rejections, spending against plan, the first leads in the CRM. Strategic conclusions about creatives and channels wait until data accumulates. Ask the model to make such a monitoring plan with thresholds: what counts as an emergency requiring immediate action, and what is normal variation."
  ],
  [
   "A campaign for a team of one",
   "If you’re running a campaign alone, the chain gets shorter but doesn’t disappear. The checkpoints where a person decides remain; you just have to check yourself. A pause helps: approve the brief or the idea and come back to it the next day with fresh eyes. The model can stand in for a second participant in the meeting: ask it to push back on your decision as a skeptical colleague before moving on."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a launch campaign for a new online course",
  "task": "An online school is launching a data analytics course for marketers. Enrollment needs to open in six weeks. The team is a marketer, a designer and a part-time video editor. You need to build the campaign from brief to launch so that materials fit together and it’s clear what to measure.",
  "steps": [
   [
    "Brief and campaign document",
    "The marketer goes through the brief interview with Claude, noting uncertain answers: for example, it’s unclear whether the main audience is beginner or experienced marketers. That’s the first hypothesis. The brief, the audience persona from past research and the school’s tone of voice are assembled into the campaign document and uploaded to the project that all subsequent chats rely on."
   ],
   [
    "Research and the big idea",
    "In Perplexity we check how competitors describe similar courses and open every link. We see that everyone talks about tools, and almost no one about the decisions a student will be able to make after the course. We ask the model for five big ideas built on this gap. The team chooses the one that unfolds into both a video and ads, and records the choice in the decision log."
   ],
   [
    "Channel and work plan",
    "The model compiles the channel table: short videos for awareness, search for people already looking for a course, retargeting with answers to objections, a newsletter to the list. Then we build a work plan with dependencies and find the longest chain: idea, script, shoot, video edit. We start it first and do copy and visuals in parallel."
   ],
   [
    "Premortem and measurement",
    "We run a premortem with the model. Among the reasons for failure, three stand out as real: the video won’t be edited in time, the landing page promises something different from the ads, the sales team isn’t ready for leads. We assign an action to each. We write down the measurement plan: the main metric is course enrollments, with supporting metrics by stage, and the audience hypothesis we test through different ad angles."
   ],
   [
    "Audit and launch",
    "Two days before launch we gather all materials in one chat with the campaign document and run a consistency audit. Then we go through the technical checklist: test leads from a phone and a computer, link tracking tags, analytics goals. On launch day the monitoring plan with thresholds is in effect, and strategic conclusions wait for data to accumulate."
   ]
  ]
 },
 "faq": [
  [
   "Isn’t this too many documents for a small campaign?",
   "The volume scales to the task. For a small campaign, the campaign document can fit on one page, the decision log in a few lines and the work plan in a simple list. What matters isn’t the amount of paperwork but that the model and the team share one source of truth. If you skip the document entirely, you’ll spend more time explaining things in every chat than you would creating it."
  ],
  [
   "Which model should I choose for each step?",
   "Go by the task, not the name. For finding facts with sources, Perplexity is handy; for copy, analysis and working with long documents, ChatGPT or Claude; for visuals, Midjourney. Services’ capabilities change quickly, so it’s more useful to try a couple of models on your own task than to follow other people’s rankings. The main thing is that they all get the same campaign document."
  ],
  [
   "What if the brief changes during the campaign?",
   "First update the campaign document and record the change in the decision log: what changed and why. Then ask the model to go through the finished materials and find those that contradict the new version. That way you fix only what’s affected rather than redoing everything. If the change affects the big idea, that’s a reason to stop and go through the checkpoint with the manager again."
  ],
  [
   "Can the whole campaign be handed to the model?",
   "The model can draft every step, but it can’t be responsible for decisions: it doesn’t know your business the way you do and bears no responsibility for the result. A mistake in understanding the audience or in the product promise, missed at a checkpoint, gets replicated across all materials. So the chain stays hybrid: the model speeds up production, and a person approves the key forks."
  ]
 ]
}, "en");
