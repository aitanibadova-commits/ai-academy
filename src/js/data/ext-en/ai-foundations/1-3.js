/* English lesson continuation (+5 min): ai-foundations-1-3 (translation of data/ext/ai-foundations/1-3.js). */
Content.ext("ai-foundations-1-3", {
 "s": [
  [
   "Everything in context has influence",
   "The model doesn’t distinguish material “for reference” from material “to imitate”: everything in the window affects the answer. If you pasted an old, weak version of a text labeled “here’s how bad it was”, the model may well borrow phrases from it. If another client was discussed earlier in the chat, their details can leak into a letter for the new one. Before an important request, ask yourself: is there anything in the context I definitely don’t want to see in the answer? If so, remove it or start a new chat."
  ],
  [
   "An error in the history drags along",
   "When the model made a mistake early in a conversation and you corrected it in a later message, the context holds both versions: the mistake and the fix. The longer the conversation, the more likely the wrong version resurfaces. Rather than arguing, it is more reliable to go back to the message after which things went wrong, edit it and get a new branch without the error. If the service doesn’t allow editing, start a new chat with a short note of what has been decided and the correct version of the facts."
  ],
  [
   "The document versus the model’s knowledge",
   "Sometimes what you put in context contradicts what the model learned in training: an internal policy differs from typical practice, a new edition of the rules from the old one. Usually the model follows the context, but not always: familiar knowledge can win, especially if the document is long and the relevant passage is in the middle. Say it directly: “Rely on the document even if it differs from common practice; if you notice a discrepancy, flag it separately.” Flagged discrepancies are also good material for checking."
  ],
  [
   "Memory and projects take up the window too",
   "Memory features, project instructions and attached files all work the same way: the service inserts them into the context before your message. That is convenient but has a flip side. A saved fact about a long-closed project or an outdated instruction keeps influencing answers, and you don’t see it in the chat. If the model keeps doing something you didn’t ask for in this chat, look at saved memory and project settings: the cause is often there. Clean them up periodically, like a desk."
  ],
  [
   "Repeat the essentials next to the question",
   "When a long document sits between the instruction and the question, it helps to repeat the key requirements at the end, briefly and in one place. For example, after the contract text: “Reminder of the task: only termination clauses, with clause numbers, as a table.” This isn’t duplication for its own sake but an acknowledgment that text closest to where generation happens works more reliably. Keep the full brief with goal and context at the start, and a compressed one- or two-sentence anchor at the end."
  ],
  [
   "Less, but more precise",
   "The temptation to upload everything is understandable: let the model sort it out. But extra materials that resemble the right ones interfere more than unrelated ones. Three similar contracts when the question is about one is a classic source of confusion. Before uploading, ask a simple question: is this file needed to answer this specific question? If it is only background, give a short three- or four-sentence summary of it instead. A clean context makes the answer more precise and easier to check."
  ]
 ],
 "walk": {
  "title": "Walkthrough: moving long work to a new chat",
  "task": "A marketer has spent two weeks in one chat working on a content strategy: they discussed the audience, rejected several ideas and approved content pillars. Now the model confuses rejected and approved decisions and repeats old suggestions. The work needs to move to a new chat without losses.",
  "steps": [
   [
    "Recognize the context problem",
    "The signs are familiar: the model proposes what has already been rejected, forgets agreements and mixes old wording with new. This isn’t the model breaking but an overloaded context in which rejected ideas sit next to accepted ones. Further corrections in the same chat only add noise, so it pays to move."
   ],
   [
    "Ask for a structured summary",
    "We ask not to “recap the conversation” but for a summary with set sections: “Project goal. Audience. Approved decisions. Rejected ideas and why. Open questions. Tone and format requirements.” The rejected-ideas section stops the model from proposing them again in the new chat. The structure makes the model go through the whole history, not just the latest messages."
   ],
   [
    "Check the summary yourself",
    "The summary is written by the same model that is already confused, so we read it carefully. We look for an approved decision that landed among the rejected ones and vice versa, lost requirements, and wording we never accepted. We fix it by hand: this is the project’s main document, and an error in it will move to the new chat and become a fact there."
   ],
   [
    "Assemble the new context",
    "In the new chat we put the corrected summary at the start, as a separate block with a clear heading. Source materials, such as the product description and audience profile, are uploaded again rather than relying on a retelling. The discussion history isn’t carried over: that is exactly where the confusion lives. If the service supports projects, we save the summary as the project instruction."
   ],
   [
    "Ask a control question",
    "Before continuing, we check how the model absorbed the new context: “Which three ideas did we reject and why? Which pillars are approved?” If the answer is accurate, we carry on. After a while we repeat the procedure: regularly refreshing the summary is cheaper than a long hunt for where a long-rejected idea came from."
   ]
  ]
 },
 "faq": [
  [
   "If the window is huge, why economize at all?",
   "Because capacity and quality are different things. A large context lets you load a lot, but the more material it contains, the more competitors the relevant passage has for the model’s attention and the higher the risk of something being missed or confused. A long context also means a slower and more expensive answer. A large window is a safety margin, not a reason to load everything."
  ],
  [
   "Does the model remember my past chats?",
   "Not by itself: every chat starts with an empty context. The exceptions are memory features and projects: the service inserts saved information or files into a new conversation. So if the model knows something from past conversations, it is stored in memory or settings, and you can view it and delete it if needed."
  ],
  [
   "Do files and images take up context too?",
   "Yes. An uploaded document becomes text or an internal representation and occupies the same window as your messages. Images also consume context, and a complex scanned PDF can take noticeably more space than its page count suggests. When the window nears its limit, the service may trim or compress the older part of the conversation, and the model starts losing details."
  ]
 ]
}, "en");
