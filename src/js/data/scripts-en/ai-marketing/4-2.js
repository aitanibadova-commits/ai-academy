/* English lesson script and theory: ai-marketing-4-2 (translation of data/scripts/ai-marketing/4-2.js; q — check questions). */
Content.script("ai-marketing-4-2", {
 "lead": "Email remains one of the most controllable channels: you decide whom to send what and when, and you don’t depend on platform algorithms. But an “everything to everyone” newsletter quickly trains people not to open emails. This lesson covers how to build a list honestly, segment it, set up automated sequences and write emails with AI so that people look forward to them.",
 "hook": "A store sends one email with discounts to its whole list once a week. At first people opened them, then less and less, and now some emails land in spam. A new subscriber gets the same thing as a customer with a dozen orders, and a person who abandoned their cart gets nothing. The list is big, but it’s less and less useful.",
 "learn": [
  "Build a subscriber list with consent and split it into behavior-based segments",
  "Set up automated email sequences for key moments in the customer journey",
  "Write emails and subject lines with AI, check them and improve them based on tests"
 ],
 "s": [
  [
   "A list with consent only",
   "Email marketing works only if people agreed to receive it themselves. Collect addresses through a sign-up with a clear promise: what you’ll send and how often. Don’t buy lists or add people without consent: it breaks the law in many countries, damages your sender reputation and sends emails to spam. An unsubscribe link must be in every email and work the first time."
  ],
  [
   "Segments by behavior",
   "One email to everyone is the weakest option. Split the list by behavior and stage: new subscribers, one-time buyers, regular customers, lapsed customers, cart abandoners. Each segment needs its own message. A newcomer gets an introduction and value, a regular customer new arrivals and perks, a lapsed customer a reason to come back. Segments are built on facts about behavior, not guesses."
  ],
  [
   "Automated sequences",
   "The most useful emails are often sent not on a calendar but triggered by an event. A welcome sequence after sign-up. An abandoned cart reminder. A post-purchase email with usage tips. An offer to return after a long break. Such sequences are set up once and work continuously. Start with two or three sequences for the most important moments in the funnel."
  ],
  [
   "One email, one goal",
   "Each email should have one main goal and one call to action: read an article, return to the cart, leave a review. An email with five links to different things scatters attention. If you want to say a lot, send several emails. Ask the model to check a draft: what’s the main goal, and does anything distract from it?"
  ],
  [
   "Subject line and first lines",
   "A person decides whether to open an email based on the subject line, the sender name and the first line the email client shows. The subject should be specific and honest: promise what’s actually in the email. Loud subject lines and deception work once and undermine trust. AI is handy for generating subject line options that are then compared in a test on part of the list."
  ],
  [
   "Emails with AI",
   "Give the model context: the segment and its situation, the email’s goal, the brand voice, facts about the product and offer, length limits. Ask for several variants and choose the best. Check everything factual: prices, dates, promotion terms, names. The model may promise a discount that doesn’t exist or mix up terms. Personalization from the subscriber profile is inserted by the email system, not invented by the model."
  ],
  [
   "Tests and metrics",
   "The main email metrics are deliverability, opens, clicks, conversion to the target action and unsubscribes. Opens are measured less and less accurately due to privacy protection in email clients, so rely more on clicks and actions. Test one change at a time: the subject line, the first paragraph, the call to action. Compare on a large enough part of the list and decide by a metric chosen in advance."
  ],
  [
   "List hygiene",
   "Clean the list regularly: addresses that bounce and subscribers who haven’t opened or clicked for a long time. First try to win them back with a reactivation sequence, and if they don’t respond, remove them from regular sends. It feels like a loss, but it improves deliverability for everyone else. A small, active list is worth more than a big one that stays silent and drags emails into spam."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Segments and their emails",
   "head": [
    "Segment",
    "Situation",
    "Email"
   ],
   "rows": [
    [
     "New subscribers",
     "Just learned about you",
     "Welcome and value"
    ],
    [
     "Abandoned cart",
     "Almost bought",
     "Reminder and answers to doubts"
    ],
    [
     "First-time buyers",
     "Trying the product",
     "Usage tips"
    ],
    [
     "Lapsed customers",
     "Drifted away",
     "A reason to come back"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "A welcome sequence",
   "steps": [
    "Immediately: thanks and the promised resource",
    "After 2 days: the main value and the brand story",
    "After 5 days: answers to frequent questions",
    "After 8 days: a gentle first-purchase offer"
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for a segment email",
   "text": "Write an email for the segment “first purchase 7 days ago.”\nGoal: help them get value from the purchase and leave a review.\nBrand voice: friendly, no exclamation marks.\nProduct facts: <facts>…</facts>\nLength: up to 120 words, one call to action — leave a review.\nGive 3 subject line options up to 50 characters, honest and specific.\nDon’t mention discounts or dates that aren’t in the facts."
  }
 ],
 "cs": {
  "title": "Example: a cosmetics store’s newsletter",
  "before": "One weekly discount email to the whole list. Fewer and fewer opens, more unsubscribes, some emails landing in spam, and abandoned carts not handled at all.",
  "after": "Behavior-based segments, three automated sequences — welcome, abandoned cart, post-purchase — AI-written emails based on product facts, subject line tests and cleaning out inactive addresses.",
  "result": "Emails reach the people they suit, sequences run without manual launches, and deliverability improved after the list was cleaned of silent addresses."
 },
 "err": [
  "Buying lists or adding people without consent to receive emails",
  "Sending one email to the whole list instead of messages for segments",
  "Letting the model invent discounts, dates and terms that aren’t in the facts",
  "Not cleaning inactive addresses from the list and losing deliverability for everyone"
 ],
 "why": "Email works when a message is relevant to a person in their current situation. Segments and event-triggered sequences ensure relevance, one goal per email ensures clarity, and honest subject lines and consent ensure trust. AI speeds up creating variants, but an email’s value is determined by accurate facts and the right moment to send.",
 "q": [
  [
   "What is the basis of a working email list?",
   [
    "A purchased list for the right industry",
    "Subscribers who agreed to receive emails themselves",
    "Addresses collected from websites and open company directories",
    "Competitors’ customers whose addresses come from public sources"
   ],
   1,
   "Without consent, emails go to spam and break the law in many countries."
  ],
  [
   "Why split the list into segments?",
   [
    "To send more emails to each subscriber without spam complaints",
    "Email services block one email sent to the whole list",
    "Each segment needs its own message for its situation",
    "To pay the service only for active segments"
   ],
   2,
   "A newcomer needs an introduction; a lapsed customer needs a reason to come back."
  ],
  [
   "What must be checked in an AI-written email?",
   [
    "The layout and design on a phone",
    "Only the subject line and preheader",
    "Nothing, if the email was built from a template",
    "Prices, dates, promotion terms and names"
   ],
   3,
   "The model may promise a discount that doesn’t exist or mix up the terms."
  ],
  [
   "Why remove long-inactive subscribers from regular sends?",
   [
    "It improves deliverability for everyone else",
    "To free up storage space in the email service",
    "Inactive addresses slow down sending",
    "The law requires it"
   ],
   0,
   "First try a reactivation sequence, then remove those who don’t respond."
  ]
 ]
}, "en");
