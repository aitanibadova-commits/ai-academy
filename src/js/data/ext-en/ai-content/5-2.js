/* English lesson continuation (+5 min): ai-content-5-2 (translation of data/ext/ai-content/5-2.js). */
Content.ext("ai-content-5-2", {
 "s": [
  [
   "A test run of the chain",
   "Before trusting automation with a week of posts, run the chain on one piece. Ideally on a test account or in private mode, if the platform supports it. Check everything the viewer will see: the full caption, line breaks, links, hashtags, the cover, the video’s first frames, the AI label. It often turns out the service truncated the caption, lost the cover or turned paragraphs into a solid block. Better to learn this in a test than from the comments."
  ],
  [
   "Automation breaks silently",
   "Chains stop working without warning: account access expires, a platform changes its rules, someone renames a column in the spreadsheet. A piece simply doesn’t go out, and you find out a few days later. Set up error notifications to go where you’ll definitely see them. And once a week, compare the publishing log with the content plan: did everything that was “scheduled” become “published”? Those five minutes save lost weeks."
  ],
  [
   "Time zones and dates",
   "Publishing services and spreadsheets sometimes work in different time zones. You schedule a post for nine in the morning, and it goes out at night because the service counts time in another zone. Check the time zone setting in every connected service and in the spreadsheet. If your audience lives in another region, plan by their time, not yours. And separately check the queue on days when clocks change, if they do in your region or your audience’s."
  ],
  [
   "The first hour after publication",
   "Auto-publishing removes the routine of posting but doesn’t replace being present. In the first period after a piece goes out, the first comments and questions appear, and a quick reply from the author enlivens the discussion. Schedule important posts for times when you can be available. Prepare a pinned comment with a clarification or link in advance. If a piece on a sensitive topic is going out, it’s better not to trust it to automation at all — publish manually and stay close."
  ],
  [
   "Replies: an assistant, not a bot",
   "Automatically replying to comments in the author’s name is a bad idea: the model may answer off the mark, promise too much or miss that someone is writing about a serious problem. The safe scheme is different. Export new comments, ask ChatGPT to group them and suggest draft replies to frequent questions, and have a person edit and send them. If you do connect auto-replies, for example in a messenger, tell the other person plainly that a bot is replying."
  ],
  [
   "Republishing pieces",
   "A queue is useful not only for new pieces. Strong evergreen posts and videos can be brought back to the feed after a while: the new audience hasn’t seen them. But a repost is also a piece that goes through the checklist. Check whether facts and links are outdated, whether the tone matches the author’s current voice and whether a new cover is needed. Ask ChatGPT to write a new caption with a different hook. Mark it as a repost in the log so its metrics aren’t mixed with the first publication’s."
  ]
 ],
 "walk": {
  "title": "Walkthrough: auto-publishing a week on three platforms",
  "task": "The week’s materials are ready in a batch: two short videos and three posts. The videos must go out on two video platforms, and announcements of all pieces in a messenger channel. The author wants to set up posting so that nothing goes out without his approval, and the queue can be stopped from a phone.",
  "steps": [
   [
    "Preparing the spreadsheet",
    "In the content plan we add columns: status, platforms, date and time in the audience’s time zone, captions for each platform, AI labeling, a link to the video file in the needed format, a link to the post. We make the status values a dropdown so no one types “ok” instead of “approved” and breaks the chain with a typo."
   ],
   [
    "Adapting captions",
    "Using a template from the library, we ask ChatGPT to make captions for each platform and an announcement for the messenger. We check them against the checklist: the meaning hasn’t changed, the links are in place, the length fits. We export the videos in the needed aspect ratios. Only after checking do we set the status to “approved” and decide on labeling."
   ],
   [
    "Building and testing the chain",
    "We set up the workflow: an entry gets “approved” — a scheduled post is created on the right platform, and the status changes to “scheduled.” We run one piece on a test account or in private mode and check how the caption, cover and AI label look after it goes out."
   ],
   [
    "Turning on the log and notifications",
    "We add a log entry to the workflow: platform, time posted, link. We set up a phone notification if a post fails. We set a weekly reminder to compare the log with the plan. We test the notification by deliberately breaking a test entry."
   ],
   [
    "Preparing the pause button",
    "We find out the fastest way to stop the queue: disable the workflow in the automation service or remove statuses in the spreadsheet. We check that it can be done from a phone in a couple of minutes. We write the pause rule and the responsible person into the system description. After that we launch the week as normal."
   ]
  ]
 },
 "faq": [
  [
   "Will a platform penalize me for publishing through a third-party service?",
   "If the service connects through the platform’s official integration and you publish ordinary content at an ordinary pace, it’s normal practice. The risk comes from unofficial bots that log into the account with a password, imitate human actions or mass-publish the same thing. Connect only services that use official sign-in, and read the platform’s rules on automation."
  ],
  [
   "Should I publish on all platforms at once or at different times?",
   "It’s usually sensible to spread them out. Each platform has its own audience activity hours, and some followers see you in several places, so identical content everywhere in the same minute looks like spam. Start with each platform’s analytics hints, then test publishing time as a hypothesis in analytics."
  ],
  [
   "What if the scheduling service is down?",
   "That’s exactly what the log and plan check are for: you’ll immediately see what didn’t go out. Publish important pieces by hand, since the files and captions are in the spreadsheet. Don’t schedule double volume to catch up with the schedule. If the failure repeats, check access and consider a backup publishing method, such as the platform’s built-in scheduler."
  ],
  [
   "Can automation cross-post finished videos with another platform’s watermark?",
   "It’s better not to. Many platforms show videos with other platforms’ watermarks less, and viewers see carelessness. Besides, audio from one platform’s library is usually not licensed on another. Export the source video without watermarks, with music from your own library, and upload it to each platform separately."
  ]
 ]
}, "en");
