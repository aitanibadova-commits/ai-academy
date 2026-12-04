/* English lesson script and theory: claude-mastery-1-2 (translation of data/scripts/claude-mastery/1-2.js; q — check questions). */
Content.script("claude-mastery-1-2", {
 "lead": "The Claude app looks like an ordinary chat, but it has tools that greatly change the quality of work: editing messages and conversation branches, file uploads, web search, response styles and personal preferences. In this lesson we set Claude up for ourselves once, so we don’t repeat the same things in every chat.",
 "hook": "You start every new chat with the same phrase: “Answer briefly, in English, no preambles, I’m a B2B marketer.” And if an answer goes off track, you write “no, not like that” and argue with the model for five messages in a row until the conversation turns into a mess. All of this is solved with settings and a couple of interface techniques.",
 "learn": [
  "Edit the original request and switch branches instead of long arguments with the model in one chat",
  "Set up personal preferences and a response style so you don’t repeat them in every chat",
  "Understand when to start a new chat and how to carry the essentials over from the old one"
 ],
 "s": [
  [
   "One chat, one task",
   "Claude sees the entire conversation of the current chat, and everything in it affects the answer. If in one chat you first wrote a post, then calculated a budget, then discussed a vacation, the model drags scraps of old topics into new answers. The rule is simple: a new task means a new chat. It’s free, fast and immediately removes extra noise from the context."
  ],
  [
   "Edit the request, don’t argue",
   "If an answer went off track, the problem is usually in the original request. Instead of “no, redo it,” edit your message: add the missing context or constraint and send it again. Claude will create a new branch, the old one is kept, and you can switch between them. That way failed attempts don’t pile up in the conversation and get in the way of the model understanding what you want."
  ],
  [
   "Retrying and comparing options",
   "For creative tasks it’s useful to get several answers to the same request. The retry button generates the answer again, and the previous one stays available too. It’s even more convenient to ask right away: “Give three headline options in different tones: businesslike, friendly, provocative.” That way you see the range and choose, rather than refining blindly."
  ],
  [
   "Files and images",
   "You can upload documents, spreadsheets, screenshots and photos into the chat. Claude will read a PDF, analyze a table, describe the interface in a screenshot or transcribe text from a photo of a whiteboard after a meeting. It’s important to say what the file is and what to do with it: “This is a month’s order export. Find customers who ordered more than three times.” Without a task, the model will just retell the contents."
  ],
  [
   "Web search and tools",
   "The interface has tool toggles: web search, thinking mode and, depending on your account, connections to external services. Web search is needed when fresh data matters: Claude will find sources and give links. Check key claims against those links. If you don’t need fresh data, it’s better not to turn search on: the answer will be faster and without unnecessary digressions."
  ],
  [
   "Personal preferences",
   "In your profile settings you can tell Claude about yourself once: what you do, what language to answer in, what level of detail you need. These instructions are taken into account in all chats. Write them like instructions to a colleague: “I’m a product manager in fintech. Answer in English, conclusion first, then details. Don’t explain terms unless I ask.” A couple of lines will save dozens of repetitions."
  ],
  [
   "Response styles",
   "A style sets the manner of the answer: brief and to the point, detailed with explanations, formal. Besides the ready-made styles, you can create your own, for example based on a sample of your writing. It’s convenient to keep several styles for different tasks: “work correspondence,” “explaining to a beginner,” “article draft.” Then the manner switches with one selection rather than a paragraph of instructions in every message."
  ],
  [
   "When to start over",
   "A long chat works worse over time: early agreements get lost among dozens of messages, and answers get slower. If you feel the model is getting confused, ask: “Make a short summary of our work: goal, decisions made, open questions.” Copy it into a new chat and continue. That’s better than reminding it for the twentieth time what you agreed on at the start."
  ]
 ],
 "sx": [
  [
   "Memory and privacy",
   "Depending on the settings, Claude can draw on past conversations so it doesn’t start from scratch. Look at the settings and decide what suits you, and use separate chats for one-off topics. Before uploading work documents, check your company’s rules on AI services and your account’s privacy settings: upload personal data and trade secrets only where it is allowed."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "Arguing in chat vs editing the request",
   "bad": "Write a post.\n— No, shorter.\n— No, not so formal.\n— I said it’s for B2B.\n— Remove the emojis.",
   "good": "Edit of the first message:\nWrite a LinkedIn post for a B2B audience, up to 80 words, businesslike tone without jargon, no emojis. Topic: launch of a new plan for sales teams.",
   "note": "One edit of the original request replaces five clarifications and doesn’t clutter the context."
  },
  {
   "kind": "code",
   "title": "A personal preferences template",
   "text": "About me: head of sales in B2B, I work with key accounts.\nLanguage: English; leave technical terms as they are.\nFormat: a short conclusion first, then details as a list.\nTone: businesslike, no preambles or compliments.\nIf you’re not sure about a fact or data, say so directly.\nIf the task is unclear, ask one clarifying question."
  },
  {
   "kind": "table",
   "title": "Which interface tool when",
   "head": [
    "Situation",
    "What to use"
   ],
   "rows": [
    [
     "The answer went off track",
     "Edit your message and get a new branch"
    ],
    [
     "Fresh data is needed",
     "Web search with source links"
    ],
    [
     "I repeat the same instructions",
     "Personal preferences or a style"
    ],
    [
     "The chat got long and confused",
     "A summary and a new chat"
    ],
    [
     "Several options are needed",
     "Retry or ask for options"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a marketer’s daily work",
  "before": "A marketer kept all tasks in one endless chat and repeated in every request that he writes for B2B, in English and without emojis. The model mixed up products from different tasks.",
  "after": "He filled in personal preferences, created a “work posts” style from samples of his best writing, started opening a new chat for each task and editing the request instead of arguing.",
  "result": "Requests became shorter, and answers closer to what’s needed on the first try. The confusion between products disappeared because each chat now has only one topic."
 },
 "err": [
  "Keeping all tasks in one chat — the model carries details from old topics into new ones",
  "Writing “no, not like that” five times in a row instead of editing the original request",
  "Uploading a file without a task and getting a retelling instead of the needed analysis",
  "Repeating the same instructions about yourself every time instead of setting preferences"
 ],
 "why": "Claude’s answer depends on the whole context of the chat. Extra topics and failed attempts in the history are noise the model weighs alongside the useful material. Editing requests, new chats and persistent settings keep the context clean and complete, so the model has less to guess.",
 "q": [
  [
   "An answer went off track. What’s the better move?",
   [
    "Write “no, redo it” several times in a row until the answer is the one you want",
    "Edit your original message, adding the missing context",
    "Start a new chat with the same message",
    "Turn on web search so the model finds what’s missing"
   ],
   1,
   "Editing creates a new branch and keeps failed attempts out of the context."
  ],
  [
   "Why start a new chat for a new task?",
   [
    "Long chats hit the message limit faster",
    "New chats run a fresher and more accurate version of the model than old ones",
    "Everything in the chat affects the answer, and old topics add noise",
    "It’s required by the settings: one chat can’t hold two different tasks"
   ],
   2,
   "It’s free, fast and removes extra noise from the context."
  ],
  [
   "Where should a permanent instruction like “answer in English, conclusion first” go?",
   [
    "Into the start of every single message",
    "In the first message of every new chat",
    "Nowhere: Claude will remember from past chats",
    "Into personal preferences"
   ],
   3,
   "Preferences apply in all chats."
  ],
  [
   "A long chat is getting confused. What helps?",
   [
    "Asking for a summary of goals and decisions and continuing in a new chat",
    "Repeat the original instructions again at the start of every next message, in capital letters",
    "Turn on extended thinking",
    "Upload the source files again"
   ],
   0,
   "Early agreements get lost among dozens of messages."
  ]
 ]
}, "en");
