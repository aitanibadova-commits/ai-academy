/* English lesson script and theory: ai-design-2-2 (translation of data/scripts/ai-design/2-2.js; q — check questions). */
Content.script("ai-design-2-2", {
 "lead": "UX writing, or microcopy, is the text on buttons, error messages, field hints, empty states and onboarding copy. It’s short, but it’s how the user understands what’s happening and what to do next. Language models are excellent at helping write such copy if you give them the screen’s context and the product’s voice rules. Let’s look at how to do it.",
 "hook": "You’ve finished a mockup, but placeholder copy remains: “Error,” “Submit,” “Nothing here yet.” You ask the model to “make the copy better” and get upbeat phrases with exclamation marks and jokes. The button is now called “Let’s go!”, and the payment error message sounds so cheerful that the user can’t tell whether they were charged or not.",
 "learn": [
  "Give the model the screen’s context: who the user is, in what situation and what they do next",
  "Write errors, buttons and empty states using clear formulas",
  "Keep a single product voice with a short guide and a glossary"
 ],
 "s": [
  [
   "Copy is part of the interface",
   "Users don’t read an interface; they scan it. Good UX copy answers one question in the moment: what is this, what happened or what to do next. So copy should be judged not in isolation but within the screen: next to the button, in a narrow field, on a small phone. The model also needs to know where the copy will sit, or it writes it like a paragraph for an article."
  ],
  [
   "Context for every piece of copy",
   "Before asking for an option, describe the situation: which screen, what the user just did, what state they’re in and what action is available. Add a length limit: a button is two or three words, an error title one line. “The user entered card details, the payment failed due to insufficient funds, no money was charged, they can try another card” — with this context the model will write precise copy."
  ],
  [
   "Buttons name the action",
   "A button should say what will happen when it’s pressed. “Submit,” “OK” and “Next” are universal but explain nothing. “Pay for order,” “Save draft,” “Delete project” are clearer. A good rule for the prompt: verb plus object, no exclamations. For dangerous actions, the confirmation button should repeat the action rather than say “Yes”: “Delete project” instead of “Yes” to the question “Are you sure?”"
  ],
  [
   "The error message formula",
   "A good error message answers three questions: what happened, why, if it matters, and what to do now. Without blaming the user and without technical jargon. “Error 402” becomes “Payment failed: insufficient funds on the card. You haven’t been charged. Try another card.” Ask the model to write errors strictly by this formula — and immediately check whether the copy contains a next step."
  ],
  [
   "Empty states",
   "An empty screen isn’t a dead end but an invitation. When a user has no projects, messages or orders yet, the copy should explain what will appear here and offer a first action. Instead of “Nothing here yet” — “Your projects will appear here. Create your first one to get started” with a “Create project” button. Empty states are often forgotten in mockups, so it’s useful to ask the model to find them across the whole screen flow."
  ],
  [
   "Product voice and tone",
   "Voice is the product’s constant character: for example, calm, friendly, free of jargon. Tone changes with the situation: a greeting can be warmer, a payment error more restrained and precise. Describe the voice in three or four rules with examples and add them to every prompt. Separately specify where the tone is serious: money, security, deleting data. Jokes don’t belong there."
  ],
  [
   "A glossary of terms",
   "The same action shouldn’t be called different things in different parts of the interface: “cart” and “my purchases,” “delete” and “erase.” Keep a short glossary: which terms we use, which are banned, how we address the user — formally or casually. Pass the glossary to the model along with the task. You can also check finished copy: ask the model to find all discrepancies with the glossary."
  ],
  [
   "Several options and a choice",
   "Ask not for one option but for three to five different approaches: the shortest, the most explanatory, the warmest. Choose by putting the copy right into the mockup: often the best option on paper doesn’t fit the button or breaks the line. Copy that affects key decisions, like the payment button, is worth testing with real users rather than choosing by taste."
  ]
 ],
 "sx": [
  [
   "Localization with room to spare",
   "If the product will be translated, keep in mind that phrases in other languages can be noticeably longer. Don’t write copy that fits a button exactly, and don’t stitch phrases together from fragments: word order differs in other languages. The model can help check how copy sounds in translation and whether a short button turns into a long line, but the final interface translation is best checked by a native speaker."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A payment error: placeholder versus UX copy",
   "bad": "Error! Something went wrong. Try again later.",
   "good": "Payment failed\nInsufficient funds on the card. You haven’t been charged.\nButtons: “Pay with another card” and “Back to cart”",
   "note": "What happened, why and what to do next — plus buttons that name the action."
  },
  {
   "kind": "code",
   "title": "A prompt for UX copy",
   "text": "You are a UX writer for a mobile bank. Voice: calm, precise,\nno jokes or exclamation marks, formal address.\nGlossary: “transfer” (not “transaction”), “card,” “account.”\nScreen: the user sent a transfer, but it was blocked\nby a security check. No money was charged.\nAvailable: confirm the transfer in the app or cancel.\nWrite: a title up to 5 words, body text up to 20 words, two buttons\nof 2–3 words each. Give 3 options: short, explanatory, warm."
  },
  {
   "kind": "table",
   "title": "UX copy formulas",
   "head": [
    "Element",
    "Formula",
    "Example"
   ],
   "rows": [
    [
     "Button",
     "Verb + object",
     "Save draft"
    ],
    [
     "Error",
     "What happened + what to do",
     "File is over 10 MB. Compress it"
    ],
    [
     "Empty state",
     "What will be here + a first action",
     "Your orders will appear here. Choose a product"
    ],
    [
     "Confirmation",
     "Question + a button with the same action",
     "Delete project? → Delete project"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: copy in a booking service",
  "before": "Copy was written along the way: “Book” in one place, “Reserve” in another, errors read “Invalid input,” and the empty bookings list showed only a gray icon.",
  "after": "They defined the voice in four rules, built a glossary and ran all the flow’s copy through the model with each screen’s context, the formulas and length limits. Options were chosen right in the mockup.",
  "result": "The copy became consistent: the same terms, errors with a clear next step, empty states with a first action. Review edits came down to minor points."
 },
 "err": [
  "Asking to “make the copy better” without describing the screen and the user’s situation",
  "Joking and using exclamation marks in messages about errors, money and deletion",
  "Calling one action by different words in different parts of the interface",
  "Choosing copy by taste in a document without checking how it fits in the mockup"
 ],
 "why": "UX copy is good not on its own but in a user’s specific situation. When the model knows the screen, the previous action, the available steps, the voice and the glossary, it chooses wording for the task rather than for an abstract “sounds nice.” Formulas and length limits turn a creative task into a verifiable one.",
 "q": [
  [
   "What should you give the model before asking for UX copy?",
   [
    "Only the word to rewrite",
    "The brand’s history, mission, values and examples of advertising campaigns from recent years",
    "A list of competitors and their wording",
    "The screen, what the user just did, their state, available actions and a length limit"
   ],
   3,
   "With context, the model writes precise copy rather than a paragraph for an article."
  ],
  [
   "What should a button say?",
   [
    "What will happen when it’s pressed: verb plus object",
    "A short, universal “OK” or “Next”",
    "A friendly phrase in the brand’s voice",
    "The product name with a short tagline next to it"
   ],
   0,
   "For dangerous actions, the confirmation button repeats the action instead of saying “Yes.”"
  ],
  [
   "What should a good error message contain?",
   [
    "An error code and a link to technical documentation for developers",
    "What happened and what to do now, without blaming the user",
    "An apology and a suggestion to try later",
    "Exclamation marks and large red text so the user is sure to notice the error"
   ],
   1,
   "Always check whether the copy contains a next step."
  ],
  [
   "Where is a joking tone inappropriate?",
   [
    "In the empty state of a new section",
    "After a completed action, when the user has successfully placed an order",
    "In messages about money, security and deleting data",
    "In first-run tips"
   ],
   2,
   "In serious situations, jokes irritate and get in the way of understanding."
  ]
 ]
}, "en");
