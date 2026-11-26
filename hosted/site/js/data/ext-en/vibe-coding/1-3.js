/* English lesson continuation (+5 min): vibe-coding-1-3 (translation of data/ext/vibe-coding/1-3.js). */
Content.ext("vibe-coding-1-3", {
 "s": [
  [
   "Follow the path of the data",
   "Unfamiliar code is easier to read not top to bottom but along the path of the data. Pick one user action, such as clicking Save, and follow it: which handler fires, which function it calls, where the data is sent and what comes back. Ask the assistant to name this chain with files and functions, then open each link yourself. That way even a large project breaks down into understandable routes."
  ],
  [
   "Unfamiliar syntax isn’t a dead end",
   "AI code often contains constructs you’re seeing for the first time. That’s no reason to take them on faith. Select the line and ask: “what’s happening here, and how could the same thing be written more simply?” The assistant often proposes a clearer version that does the same thing. For important functions, check against the library’s official documentation: it’s more reliable than the model’s retelling, especially for recent versions."
  ],
  [
   "Checking a new dependency",
   "When the assistant adds a package, check it before accepting. Find the package page in the registry, such as npm for JavaScript: does the name match letter for letter, is there a repository link, how recently was it updated, do many people use it. Attackers publish packages with names similar to popular ones, counting on a typo. And the model may name a package that doesn’t exist, and someone could register that name."
  ],
  [
   "Dangerous commands",
   "Agents propose not just code but terminal commands. Some need special attention: deleting files and folders, commands with administrator rights, downloading a script from the internet and running it immediately, forcibly rewriting git history. Before allowing such a command, ask why it’s needed and what happens if something goes wrong. If the answer isn’t convincing, it’s better to do the step by hand or find a safer path."
  ],
  [
   "Accept in parts",
   "Changes don’t have to be accepted wholesale. In Cursor and other editors you can accept some fragments of a diff and reject others. In your own project, git lets you revert a single file to the last commit. If an edit is good overall but touched extra things, keep the useful part, reject the rest and tell the assistant what you reverted and why. Then it will take that into account in the next steps of the same conversation."
  ],
  [
   "A last look before committing",
   "Before every commit, look at exactly what goes into it. The git status command shows the list of files, and git diff with the staged flag shows the prepared changes. Look for the .env file, keys and passwords, temporary files, large dependency folders. Large code hosts have automatic scanning for leaked keys, but that’s insurance, not a substitute for your own check. A key that got into the history must be revoked, even if the commit was deleted right away."
  ]
 ],
 "walk": {
  "title": "Walkthrough: reviewing a “contact search” edit",
  "task": "A contacts app was asked to get search by name and phone number. The agent reported the task done and showed changes in four files. Search works on screen. We need to decide whether the changes can be accepted and committed.",
  "steps": [
   [
    "Look at the list of files",
    "First only the file names, no code. The contact list component and a new search field — expected. A stylesheet — probably the field’s styling. But a changed dependencies file raises a question: searching a list doesn’t usually need a new library. We note this question and move on to the code, starting with the task’s main file."
   ],
   [
    "Read the main diff",
    "In the list component we look at how search works. A good sign: the filtered list is computed from the original, and the original list itself doesn’t change. A warning sign: the filter overwrites the original data — then after clearing the search some contacts disappear. We check whether text is converted to one case and how spaces in phone numbers are handled."
   ],
   [
    "Ask about the red flags",
    "We ask about the new dependency: “why was this package added, and can we do without it?” Suppose the assistant replies that it used a fuzzy-search library, but ordinary string comparison is enough for the task. We ask it to remove the package and rewrite without it. We also ask it to list inputs on which search might work incorrectly."
   ],
   [
    "Try to break it",
    "We run the app and go through the scenarios. Search by part of a name, by a name with a capital letter, by a number with and without spaces, by a nonexistent name — a clear message should appear, not an empty screen. We clear the search field and make sure all contacts are back. We open the browser console and check for errors."
   ],
   [
    "Check before committing",
    "We look at the prepared changes: the dependencies file is back to its original state, there are no extra files, no keys and no temporary files. We commit with a clear description, such as “search by name and phone.” If something breaks a week later, such a description makes it easy to find which edit might be the cause."
   ]
  ]
 },
 "faq": [
  [
   "I don’t understand half the code. How do I check it?",
   "Start with what can be checked without deep understanding: the list of changed files, running it, scenarios, edge cases, no keys in the code. That already catches most problems. Ask for unclear parts to be explained one function at a time. With each project there will be less you don’t understand. The main thing is not to accept changes in places dealing with data, access and money until you understand them."
  ],
  [
   "How much time should I spend checking each edit?",
   "Checking time depends on risk, not on the amount of code. A button color change just needs to be seen on screen. An edit to login, payment or saving data is worth reading carefully, going through scenarios and edge cases. A good guideline: if an error in this place could harm a user or lose data, the check should be thorough enough that you can explain why the code works."
  ],
  [
   "Can I ask AI to check its own code?",
   "You can, and it’s useful, especially in a new conversation where the model isn’t defending its solution. Ask it to find errors, security problems and discrepancies with the task. But treat such a review as a hint, not a verdict: the model may miss a problem or find one that doesn’t exist. The final check is running it, the scenarios and your own look at the diff."
  ]
 ]
}, "en");
