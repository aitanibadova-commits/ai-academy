/* English lesson continuation (+5 min): claude-mastery-1-2 (translation of data/ext/claude-mastery/1-2.js). */
Content.ext("claude-mastery-1-2", {
 "s": [
  [
   "What wins: settings or the request",
   "Personal preferences, the style and the text of a specific message act together. If they conflict, the model usually follows the most specific instruction — what you wrote in the message. For example, preferences say “answer briefly,” but the request says “explain in detail, with examples.” You’ll get a detailed answer, and that’s right. But if contradictions pile up in the preferences, answers become unpredictable. Once a month, reread your settings and remove what no longer fits your work."
  ],
  [
   "Testing settings on a sample question",
   "Filled in preferences? Check that they work. Open a new chat and ask an ordinary work question without mentioning anything from the settings. Look: is the answer in the right language, in the right order, at the right level of detail? If a rule didn’t work, reword it more concretely. “Be brief” is vague. “An answer of up to five sentences unless I ask for more” is testable. A good rule can be checked with one glance at the answer."
  ],
  [
   "Format for the destination",
   "Claude’s answer often goes further: into an email, a messenger, a document or a spreadsheet. Say in advance where the text will go. “This is for an email to a customer, no headings or lists” — and you won’t have to clean up formatting. “Make a table I’ll paste into a spreadsheet: columns separated by tabs.” “For a messenger: short paragraphs, no bold.” If you need a format constantly, put it into a style, such as “email text.”"
  ],
  [
   "Ask for clarifying questions",
   "When a task is complex and you’re not sure you described everything, let the model ask. Add to the end of the request: “Before answering, ask me up to three questions without which the result will be inaccurate.” Claude will ask about what’s missing: audience, deadlines, constraints. Answer, and you’ll get the result on the first try. This is especially useful for plans, emails about a delicate situation and any task where you haven’t fully formulated the goal yourself."
  ],
  [
   "Order in the chat list",
   "After a month of active work, the chat list becomes a long feed. Simple habits help. If a chat’s automatic name is poor, rename it so you can find it by search: “Supply contract — risk review.” Keep successful chats you’ll return to in favorites, or move the work into a project, which we’ll cover in the next lesson. One-off chats can be deleted — this also reduces the amount of work data stored in your account."
  ],
  [
   "Claude on different devices",
   "Claude works in the browser and in desktop and mobile apps, and one account’s chats are available everywhere. It’s handy to split this by task. From your phone, quickly photograph a whiteboard after a meeting or a document and ask for a transcription, then continue working in that chat at your computer. Keep in mind that the feature set may differ slightly between apps, so complex work with files and artifacts is more convenient on a big screen."
  ]
 ],
 "walk": {
  "title": "Walkthrough: setting Claude up for yourself in fifteen minutes",
  "task": "A procurement analyst uses Claude every day: analyzes supplier offers, writes emails and prepares short briefings for his manager. Each time he repeats the same instructions, and answers have to be reformatted for email. We need to set up the app once so answers are immediately fit for work.",
  "steps": [
   [
    "Collect the repetitions",
    "First we look at what we write again and again. We scroll through the last ten chats and note the phrases that repeated: “answer in English,” “no preambles,” “I work in procurement,” “for an email, no lists.” That’s the material for settings. There’s no need to invent rules in advance: only what actually repeated and affected the answer goes into settings."
   ],
   [
    "Write the preferences",
    "Into personal preferences go the permanent things: who we are, the language, the general order of the answer. For example: “I’m a procurement analyst. Answer in English. Conclusion first, then reasoning. If something is missing from a supplier’s data, point it out directly.” Five or six lines, each testable. Anything that depends on the task type doesn’t go here — that’s what styles are for."
   ],
   [
    "Create two styles",
    "We make two styles for different results. The “email to a supplier” style: polite, formal, no lists or headings, up to one hundred fifty words. The “briefing for the manager” style: a short conclusion in the first line, then three to five points, with figures and deadlines highlighted. If there are good past emails, we create a style based on them — a sample conveys tone more precisely than a description."
   ],
   [
    "Test on real tasks",
    "We open a new chat and give a typical task without extra instructions: “Here is a supplier’s offer, prepare a briefing for the manager.” We turn on the briefing style and see whether the result matches expectations. Then the same for an email. If something didn’t work, we fix one specific line of the settings and repeat, rather than rewriting everything at once — that way it’s clear which edit changed what."
   ],
   [
    "Lock in the habits",
    "Settings solve half the problem; the other half is interface habits. We agree with ourselves: a new task means a new chat, a poor answer means editing the original message, a long chat means a summary and a move. A week later we again look at which phrases still repeat and add to the settings if needed. Good settings are the ones after which requests got shorter and edits fewer."
   ]
  ]
 },
 "faq": [
  [
   "How are personal preferences different from a style?",
   "Preferences are permanent information about you that applies in all chats: who you are, what language to answer in, how to structure the answer. A style is the manner of a specific answer that you choose for the task: brief, detailed, formal, modeled on your writing. A convenient way to think about it: preferences answer “who am I and what always matters to me,” and a style answers “how should this particular result sound.”"
  ],
  [
   "Why does Claude sometimes not follow my settings?",
   "Most often the cause is one of three. A rule is worded vaguely, and the model understands it differently than you do. A rule contradicts the text of the request or the chosen style, and the more specific instruction wins. Or the chat is very long, and the persistent settings get lost among dozens of messages. Check the wording, remove contradictions and start a new chat. If a rule is critical, repeat it right in the request."
  ],
  [
   "If I edit a message, will the old answer disappear?",
   "No. Editing a message creates a new conversation branch, and the previous version along with its answer is kept, and you can switch between branches. So editing is a safe way to try a different wording. Just keep in mind that the conversation continues in the branch that’s currently open: the model sees that branch’s history, not all the variants at once."
  ]
 ]
}, "en");
