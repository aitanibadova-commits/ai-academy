/* English lesson continuation (+5 min): vibe-coding-5-1 (translation of data/ext/vibe-coding/5-1.js). */
Content.ext("vibe-coding-5-1", {
 "s": [
  [
   "Find the commit where it broke",
   "If everything worked yesterday and not today, the most reliable evidence is the git history. Switch to an older commit, check whether the bug is there and move toward the newer one, halving the remaining range each time. Git has a bisect command for this that walks you through the steps, and the assistant can guide you through it. The commit found is usually small, and the cause of the bug hides in a few lines rather than the whole project."
  ],
  [
   "Works for me, not for them",
   "When a bug exists only on the hosting or only for one user, look for a difference in environments. Different environment variables, a different database with different data, a different browser, an old version of the page in the cache, a different time zone. Make a list of differences with the assistant and check them one by one. Opening the app in incognito mode often helps: if everything works there, the cache, extensions or saved browser data are to blame."
  ],
  [
   "The build fails, or the page does",
   "Errors come in two kinds. A build error appears before running: the project won’t build, and there’s long output in the terminal. Read it from the first error, not the last — the rest are often just consequences. A runtime error happens when the app is already running and shows in the console or server logs. Tell the assistant which kind it is and give the first error in full: then it won’t fix consequences instead of the cause."
  ],
  [
   "Bugs that come and go",
   "If an error doesn’t always appear, suspect timing and order. Two requests came back in the wrong order, a button was clicked twice, data hasn’t loaded yet but the code already tries to show it. Such bugs are called race conditions. Logs with timestamps help, as does trying to reproduce on a slow network — it can be enabled in the browser’s developer tools. Ask the assistant: where in this code does the result depend on the order of asynchronous operations?"
  ],
  [
   "Halving the code",
   "When it’s unclear which part of a page or function is to blame, temporarily disable half of it. Commented out a block — the bug disappeared? Then it’s in that block; halve it again. In a few steps you narrow the search from hundreds of lines to a handful. You can ask the assistant to suggest split points, but it’s better to do the work and observe yourself: then you know exactly what changed. After the search, restore the code through git so you don’t leave fragments behind."
  ],
  [
   "The data is to blame, not the code",
   "Sometimes the code is correct, but a specific record broke: an empty field that never occurred before, overly long text, unusual characters, a record from an old app version without a new field. If the bug is only for one user, look at their data. Ask the assistant which values of this field the code doesn’t expect. The fix is then twofold: the code learns to handle such data, and old records are cleaned up with a migration if needed."
  ]
 ],
 "walk": {
  "title": "Walkthrough: the list is empty on the phone",
  "task": "A user writes: on the laptop, all tasks are visible after signing in, but on the phone sign-in succeeds and the list is empty, with no errors on screen. The app is published, and the frontend and the API run at different addresses. We need to find the cause rather than rewriting sign-in at random.",
  "steps": [
   [
    "Reproduce",
    "First we try to reproduce it ourselves. We open the app in a mobile browser or in phone emulation mode in the developer tools and sign in the same way. We also try another browser on the laptop and incognito mode. It turns out that in incognito on the laptop the list is empty too. So it’s not about the phone but about something already saved on the main laptop."
   ],
   [
    "Look at the network tab",
    "In incognito we open the network tab and reload the page. The task-list request goes out but returns 401 — the server thinks the user isn’t signed in. Meanwhile the frontend silently shows an empty list instead of a message. That’s already two findings: the problem is at the boundary between the browser and the API, and the page’s error handling hides it from the user."
   ],
   [
    "Ask for hypotheses, not a fix",
    "We give the assistant the steps, observations and server response: “The /api/tasks request in a clean browser returns 401 after a successful sign-in. The frontend and API are at different addresses. Give hypotheses and how to check each; don’t change code.” Among the hypotheses: the cookie with the pass isn’t sent to the API address because of cookie settings or a missing permission to send credentials."
   ],
   [
    "Check the hypothesis",
    "In the network tab we look at the response to the sign-in request: which attributes the cookie has and for which address it’s set. Then we check whether that cookie is in the list request. It isn’t — the hypothesis is confirmed. On the laptop everything worked because an old session was saved there from a time when the settings were different."
   ],
   [
    "Fix and lock it in",
    "We ask the assistant to fix the cookie and request settings for the different addresses without touching the rest of the sign-in code, and to explain the changes. We check in incognito and on the phone. We file the second finding as a separate task: on a 401 response the page should offer to sign in again rather than show an empty list."
   ]
  ]
 },
 "faq": [
  [
   "Can I just paste the whole log to the assistant?",
   "You can, but choosing the relevant part is more useful. A long log with hundreds of repeated lines dilutes the model’s attention and may push your bug description out of context. Give the first error in full with the stack, a few lines before it and your steps. Before sending, check that the log contains no tokens, passwords or users’ personal data: they must be replaced with placeholders."
  ],
  [
   "The assistant is sure of the cause, but the fix doesn’t help. What do I do?",
   "The model’s confident tone doesn’t mean the cause has been found. Ask for a way to check the hypothesis before the fix: which log to add or which request to send to confirm or refute it. If the check refuted the hypothesis, say so directly and ask for the next one. After two failed fixes, roll back and start a new chat with the evidence you’ve gathered, as discussed in the lesson."
  ],
  [
   "What if there are no errors at all?",
   "The absence of an error is evidence too: the code runs but does the wrong thing. The main tool here is logging values along the data’s path and the network tab. It’s also worth checking whether the code has an empty error handler that catches an exception and stays silent: AI adds such places often. Ask the assistant to find all places where an error is caught and not reported."
  ],
  [
   "Is it worth learning a debugger with breakpoints?",
   "Yes, once you’re comfortable with logs. A debugger in the browser or editor stops the program at the right line and shows all variable values at that moment, and then you can step through. It’s faster than adding and removing logs. Ask the assistant to show how to set a breakpoint in your editor for your project, and practice on a bug whose cause you already know."
  ]
 ]
}, "en");
