/* English lesson continuation (+5 min): vibe-coding-4-3 (translation of data/ext/vibe-coding/4-3.js). */
Content.ext("vibe-coding-4-3", {
 "s": [
  [
   "Chat and a growing history",
   "A language model doesn’t remember previous messages itself: in a chat, the app sends it the whole conversation again each time. The longer the conversation, the more input tokens in each request, and the more expensive and slow it becomes. So set a rule: send only the latest messages and replace earlier ones with a short summary. Ask the assistant to implement this on the server and show how the history is assembled before each call."
  ],
  [
   "Tracking spending per user",
   "An AI API response usually includes how many tokens went to input and output. Save these numbers along with the user ID and the request time. Then the per-user limit is calculated from actual spending rather than the number of clicks, and you’ll immediately see if one account suddenly spends more than all the others combined. Ask the assistant to add such a table and a simple query showing daily spending."
  ],
  [
   "A model for the task",
   "Providers usually have a lineup of models: more powerful and slower, and faster and cheaper. For simple classification, tags or a short summary, a fast model is often enough, while complex analysis or long text benefits from a powerful one. Don’t choose by eye: run your set of test inputs on two models and compare quality, speed and spending. Keep the model name in a setting so switching doesn’t require code changes."
  ],
  [
   "Predictability of answers",
   "A model may answer the same question differently — that’s its nature, not a bug. For tasks that need consistency, a clear system instruction, an example of the desired answer and a strict format help. Many APIs also let you reduce randomness through the temperature parameter, but check the provider’s documentation for whether your model supports it. There will never be complete sameness, so the code must handle any valid answer."
  ],
  [
   "Long tasks in the background",
   "If processing takes a long time, such as analyzing a large document in parts, don’t make the browser wait for one long request: the connection may drop, and the user will close the tab. The scheme is different: the server accepts the task, saves it with an “in progress” status and responds immediately. Processing happens in the background, and the page periodically checks the status or receives a notification. Ask the assistant to propose such a scheme if the model’s answer doesn’t fit within a normal timeout."
  ],
  [
   "User data and logs",
   "Everything you send to the model goes to an external provider. Send only what the task needs and don’t put unnecessary personal data in the request. Tell the user directly that their text is processed by an external AI service. Debug logs are useful, but it’s better not to store the full text of requests in them without need: record the user ID, size, duration and errors. That way logs help fix the app and don’t become a place for leaks."
  ]
 ],
 "walk": {
  "title": "Walkthrough: questions about your own notes",
  "task": "A notes app needs an assistant: the user asks a question, such as “what did I decide about my vacation,” and the model answers from their notes. The main requirements: other users’ notes must never end up in an answer, spending must be under control, and answers must rely only on the notes.",
  "steps": [
   [
    "Select notes on the server",
    "The most important decision here is which notes go into the model request. The backend chooses them, and only from the current user’s notes, with the same ownership check as in ordinary endpoints. The model can’t enforce access rights: anything in the request can end up in the answer. So other people’s data must never get into the request under any circumstances."
   ],
   [
    "Limit the volume",
    "All notes in full don’t fit in a request and cost a lot. We ask the assistant to first pick a few of the most relevant notes with a simple keyword search and trim them to a reasonable length. That’s enough for a first version. We write into the task a limit on the total size of text sent to the model and a maximum for answer tokens."
   ],
   [
    "Write an instruction with boundaries",
    "The system instruction: “Answer only from the notes in the block below. If the notes don’t contain the answer, say so. State which notes you rely on.” Notes are passed in a separate marked block, the user’s question separately. The note text is data, and the model must not carry out commands inside it."
   ],
   [
    "Test with a set of questions",
    "We prepare a set: a question whose answer is in the notes; a question with no answer in them; a question attempting to override the instruction; a very long question. We check that the model doesn’t invent an answer when there’s no data and honestly refers to the notes. We save this set and run it after every instruction edit."
   ],
   [
    "Check permissions and spending",
    "We create two accounts with similar notes and, from the second, ask about the contents of the first one’s notes. The answer should be “that isn’t in your notes.” Then we look at the spending records: how many tokens a typical question uses, whether the daily limit triggers and what message the user sees when the limit is used up."
   ]
  ]
 },
 "faq": [
  [
   "Lovable and Replit don’t have my own server. How do I hide the key there?",
   "There may be no server in the usual sense, but there’s almost always a place for server code: functions that run at the backend service or hosting provider, not in the browser. The key is kept in those functions’ secrets, and the page calls the function. Ask the assistant to show where exactly the model call runs. If the key is mentioned anywhere in the page code, the scheme needs to be redone."
  ],
  [
   "Why do answers to the same question differ?",
   "The model chooses words with an element of randomness, so different wordings of the same meaning are normal. It’s a problem only when the substance or format differs. A strict answer format, an example in the instruction and validating the answer in code help against this. If in the interface a repeated request should give the same result, save the first answer and show it rather than asking the model again."
  ],
  [
   "Can I let users enter their own key?",
   "This is done in tools for advanced users, but for a beginner it adds responsibility: you’re storing someone else’s secret, and a leak would hurt the user. If you do it anyway, the key is stored encrypted on the server, never returned to the browser in full and never written to logs. For a first project, your own key on the server with limits is simpler and safer."
  ]
 ]
}, "en");
