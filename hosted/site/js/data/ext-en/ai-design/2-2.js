/* English lesson continuation (+5 min): ai-design-2-2 (translation of data/ext/ai-design/2-2.js). */
Content.ext("ai-design-2-2", {
 "s": [
  [
   "Labels, hints and placeholders",
   "Forms confuse three things. A label above a field says what to enter and doesn’t disappear. A hint below a field explains the format or why it’s needed. Placeholder text inside a field disappears on input, so nothing important can be kept in it: the person will forget what was asked. Ask the model to write a label for each form field and, if needed, a hint, leaving the placeholder empty or with a sample value. This immediately makes the form clearer."
  ],
  [
   "Better to prevent an error",
   "The best error message is one that wasn’t needed. If a password must contain a digit, say so in a hint before input, not after a failed attempt. If a file must be in a certain format, write that next to the upload button. Ask the model to go through all of a form’s errors and suggest for each a hint that prevents it. The error message remains, but it triggers less often."
  ],
  [
   "Plurals, numbers and grammar",
   "Copy with numbers is a frequent source of sloppiness: “1 files,” “3 result found,” “file(s).” A noun after a number changes form depending on the count, and some languages have several plural forms. Ask the model to write out all the needed forms for each such string and pass them to developers as separate strings. The same goes for gendered or awkward constructions: rephrase to avoid them. The model finds such places well if you ask it to look for them explicitly."
  ],
  [
   "Success and confirmation copy",
   "After an action, the user should understand that everything worked and what comes next. “Done!” is too little. “Order placed. The courier will deliver it tomorrow between 10 and 2, and we’ll send a reminder” is enough. Don’t overdo the joy: celebrating every settings save gets tiring. Ask the model to answer two questions for each successful action: what just happened, and what the user needs or can do next."
  ],
  [
   "Copy you can’t see",
   "Some interface copy the user doesn’t read with their eyes, but it’s very important. Labels for icon buttons that a screen reader announces. Alternative text for images. Link names: “more” and “here” say nothing out of context. Ask the model to find all unlabeled icons and all links with generic words in the mockup and suggest precise wording. This copy follows the same voice rules as visible copy."
  ],
  [
   "A table of all strings",
   "When there’s a lot of copy, keep it not in the mockup but in a table: ID, screen, state, text, length limit, comment. The model will help assemble such a table from a flow description and find gaps: an error with no copy, a state with no title. The table becomes a single source of truth for the designer, developer and translator. And changes to the voice or glossary are made in one place rather than by searching through every mockup."
  ]
 ],
 "walk": {
  "title": "Walkthrough: sign-up form copy for a booking service",
  "task": "An online booking service for nail technicians and hairdressers. The sign-up form: name, phone, SMS code, consent to the terms. Right now the form has placeholders like “Enter details” and one generic error, “Invalid input.” The task is to write all the flow’s copy in a calm, friendly voice with polite address.",
  "steps": [
   [
    "Building the string table",
    "We describe the flow to the model: the form screen, the code entry screen, the success screen, possible errors. We ask it to draw up a table of all needed strings with an ID, screen, state and length limit. The model finds what we forgot: resending the code, an expired code, too many attempts. The table becomes the work plan, and no string gets lost."
   ],
   [
    "Labels and hints",
    "For each field we ask for a label and a hint, passing along the voice and glossary. We get: “Name” with the hint “This is how your stylist will address you,” and “Phone” with “We’ll send a code and appointment reminders.” The hints explain why we’re asking for data, which reduces anxiety. The phone field’s placeholder becomes an example of the number format, not an instruction."
   ],
   [
    "Errors for each field",
    "Instead of the generic “Invalid input,” we write a separate error for each case using the lesson’s formula. Number too short: “The number is missing digits. Please check it.” Wrong code: “That code didn’t work. Check it or request a new one.” Code expired: “This code has expired. We’ll send a new one” with a “Resend code” button. For each error we check that there’s a next step."
   ],
   [
    "The success screen and numbers",
    "The success screen answers what comes next: “You’re signed up. Choose a stylist and a convenient time.” The button says “Choose a stylist,” not “Continue.” The resend copy has a timer: we ask the model for all the word forms for seconds and minutes so there’s no “in 1 minutes.” We pass the forms to developers as separate rows in the table."
   ],
   [
    "Checking in the mockup and against the glossary",
    "We put the copy into the mockup on the narrowest screen and see whether buttons and errors break. Then we give the model the whole table along with the voice and glossary and ask it to find discrepancies: “sign up” and “create an account” mixed together, exclamation marks, overly casual address. We fix what was found and lock the table as the source for development."
   ]
  ]
 },
 "faq": [
  [
   "How do I choose between formal and casual address?",
   "It’s a decision about the product’s voice, not the taste of an individual piece of copy. Look at the audience and the situations in which they use the product. In services about money, health and documents, a more formal tone is usually appropriate. In youth-oriented and playful products, a casual tone can sound natural. The main thing is to choose one and keep it everywhere, including emails, notifications and error copy."
  ],
  [
   "Is it OK to joke in an interface at all?",
   "Yes, but in the right places and carefully. A joke fits where the user has no problem: an empty state, a screen after a completed action, small hints. In errors, payment, deletion and security questions, jokes irritate and get in the way of understanding what happened. And remember that a joke is seen many times: what’s funny the first time starts to grate by the tenth."
  ],
  [
   "Who should write UX copy: the designer or a copywriter?",
   "It depends on the team. If there’s a dedicated UX writer, they own the voice, glossary and complex copy, while the designer makes sure copy is in the mockup from the first draft rather than placeholders. If there’s no such person, the designer writes the copy, and the model becomes a good helper given a voice, a glossary and the screen’s context. Either way, copy is designed together with the screen, not after it."
  ]
 ]
}, "en");
