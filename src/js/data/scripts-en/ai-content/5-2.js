/* English lesson script and theory: ai-content-5-2 (translation of data/scripts/ai-content/5-2.js; q — check questions). */
Content.script("ai-content-5-2", {
 "lead": "When a week’s materials are ready in a batch, publishing them by hand at the right time on different platforms is needless routine. Auto-publishing removes it: content goes out on schedule while you work on the next week. But only what a person has already checked can be automated. Let’s look at how to set up a publishing queue, adapt materials to platforms and stay in control.",
 "hook": "You prepared videos and posts for the week, but on Wednesday you forgot to publish, on Thursday you posted a video with a caption meant for another platform, and on Friday a scheduled joke post went out on a day when the audience was in no mood for jokes. The content was good — the publishing process let you down.",
 "learn": [
  "Set up a publishing queue with a mandatory human approval status",
  "Adapt one piece to different platforms with templates and ChatGPT",
  "Protect accounts and stop the queue when the situation calls for a pause"
 ],
 "s": [
  [
   "What to automate",
   "Automation is good for repetitive, predictable actions: posting a finished piece at the right time, duplicating an announcement to other platforms, saving a link to a spreadsheet. Decisions that require judgment automate poorly: replies to comments, reactions to news, posts on sensitive topics. The rule is simple: the machine publishes; a person decides what to publish and whether to publish it now."
  ],
  [
   "Two levels of tools",
   "The first level is platforms’ built-in schedulers and separate scheduled-posting services: you upload a piece, choose a time, and it goes out on its own. The second level is no-code automation services, where a workflow follows a “trigger — action” scheme. For example: a piece gets the status “approved” in the spreadsheet — the service creates a scheduled post. Start with the first level and move to the second when the routine becomes noticeable."
  ],
  [
   "The “approved” status is mandatory",
   "The main safeguard of auto-publishing is a status in the content plan spreadsheet. A minimal set: “draft,” “in review,” “approved,” “scheduled,” “published.” Only what has passed the quality checklist and been given “approved” by a person enters the queue. Never build a chain where the model generates text and it goes straight to publication: one error in facts or tone will become public before you see it."
  ],
  [
   "Adapting to the platform",
   "One piece looks different on different platforms: a different video aspect ratio, caption length, place for a link, customary hashtags. Posting the same thing everywhere is a common auto-posting mistake. Ask ChatGPT: “Here’s the main text. Make three captions: for a short video, for a professional network and for a messenger channel. Account for each platform’s length and manner; don’t change the meaning.” Export video in the needed formats in advance."
  ],
  [
   "Publishing time",
   "There’s no universal best time — there’s the time your audience is active. Take hints from your platforms’ analytics and start with those. Put important pieces at active hours, not wherever there happens to be a gap in the queue. Leave an interval between posts on the same platform so they don’t compete for attention. In the next lesson we’ll test these hypotheses against data."
  ],
  [
   "Labeling at publication",
   "Many platforms let you mark at upload that content was created or significantly altered with AI, and for realistic synthetic images, video and voice they often explicitly require it. Include this step in the auto-publishing checklist: every entry in the queue should have a “labeling” field with a decision on whether to apply the label. Keep in mind that not all scheduling services pass such a label through — check how the piece looks after it goes out."
  ],
  [
   "The pause button",
   "Scheduled content doesn’t know what’s happening in the world. If there’s a tragic event, a crisis in your industry or an unpleasant situation involving the brand, cheerful scheduled posts look tone-deaf and inappropriate. Decide in advance who pauses the whole queue and how, and check that it can be done in a couple of minutes. After a pause, review the queue by hand before resuming publication."
  ],
  [
   "Access security",
   "When you connect publishing services, you give them access to your accounts. Grant only the necessary permissions, enable two-factor authentication on all platforms and don’t send passwords in chats. Keep a list of connected services and revoke access for those you no longer use. Losing a channel because of a forgotten integration is more frustrating than because of a bad post, and recovering it takes much longer."
  ]
 ],
 "sx": [
  [
   "A publishing log",
   "Have the automation keep a log: what went out, where and when, with a link to the post and to the content plan entry. This isn’t for reporting. First, you immediately see if the chain broke and something didn’t go out. Second, the log becomes the basis for analytics: metrics are later attached to each link, and to each piece its pillar, format and topic."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A piece’s path to publication",
   "steps": [
    "A draft from the pipeline",
    "Checklist for quality, rights and labeling",
    "“Approved” status from a person",
    "Adapting to platforms and queuing",
    "Publication and a log entry"
   ]
  },
  {
   "kind": "table",
   "title": "Machine or person",
   "head": [
    "Action",
    "Who does it"
   ],
   "rows": [
    [
     "Publishing an approved piece on schedule",
     "Machine"
    ],
    [
     "Cross-posting an announcement and logging it",
     "Machine"
    ],
    [
     "Deciding on publication and labeling",
     "Person"
    ],
    [
     "Replying to comments and reacting to news",
     "Person"
    ],
    [
     "Pausing the queue in a crisis",
     "Person, by a predefined rule"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "A dangerous chain versus a safe one",
   "bad": "The model generates a post on a topic from the spreadsheet → the post is immediately published on all platforms with one caption.",
   "good": "The model prepares a draft → a person checks it and sets “approved” → the machine adapts captions to platforms, queues them and writes the log.",
   "note": "Automate delivering content, not deciding to publish it."
  }
 ],
 "cs": {
  "title": "Example: a small studio with three clients",
  "before": "Posts were published by hand from shared chats. Captions got mixed up between platforms, passwords were sent in a messenger, and once a scheduled post went out at an inappropriate moment.",
  "after": "They set up a spreadsheet with statuses, the queue takes only approved pieces, ChatGPT prepares platform captions from a template, access is granted through a service with two-factor authentication, and the pause rule is written down.",
  "result": "Pieces go out on time and in each platform’s format, every post has a log entry, and the responsible person can stop the whole queue in a couple of minutes."
 },
 "err": [
  "A chain where generated text is published without a person’s review and approval",
  "The same caption and video format for every platform",
  "No pause rule: the queue keeps posting cheerful content during a crisis",
  "Passwords in chats and forgotten integrations with full account access"
 ],
 "why": "Automation repeats any action many times — both successful and mistaken. That’s why it’s placed after a point of human decision: the “approved” status turns auto-publishing from a risk into reliable delivery. Adapting to platforms respects the audience’s habits, and the pause and access control close off rare but very costly failures.",
 "q": [
  [
   "What is the main safeguard of auto-publishing?",
   [
    "A fast, stable internet connection so posts aren’t lost while uploading to platforms",
    "Publishing strictly on schedule without failures",
    "One caption for every platform, so there are no differences between versions of the piece",
    "Only pieces with “approved” status from a person enter the queue"
   ],
   3,
   "Never build a chain where generated text goes straight to publication."
  ],
  [
   "What should a person decide rather than the machine?",
   [
    "What to publish and whether to publish it now",
    "The exact minute of publication on each platform",
    "The file format and size",
    "The set of hashtags for each platform"
   ],
   0,
   "The machine publishes; a person decides."
  ],
  [
   "Why adapt a piece to each platform?",
   [
    "To give the team more work and assign a separate owner to each platform",
    "Platforms differ in aspect ratio, caption length and manner",
    "To avoid links and not lead the audience away from a platform that penalises it",
    "Platforms block identical posts as spam"
   ],
   1,
   "Posting the same thing everywhere is a common auto-posting mistake."
  ],
  [
   "Why is a pause button needed?",
   [
    "To suspend payment for the scheduling service",
    "To test the publishing queue and check that the schedule fires on time on every platform",
    "Scheduled content doesn’t know what’s happening in the world and may become inappropriate",
    "So platforms don’t flag the account as a bot"
   ],
   2,
   "Decide in advance who pauses the queue and check it takes a couple of minutes."
  ]
 ]
}, "en");
