/* English lesson continuation (+5 min): ai-marketing-4-2 (translation of data/ext/ai-marketing/4-2.js). */
Content.ext("ai-marketing-4-2", {
 "s": [
  [
   "A lead magnet that attracts the right people",
   "Sign-ups are often collected through a free resource: a checklist, a guide, a mini-course. It’s important that this resource attracts your future audience specifically, not everyone. A giveaway of an expensive gadget will collect many addresses of people who don’t need your product. A useful guide to the problem your product solves will collect fewer, but more accurately. AI helps you quickly draft such a resource, but you add the expertise."
  ],
  [
   "Email frequency",
   "Emails that are too frequent annoy; emails that are too rare get forgotten. Promise a frequency at sign-up and stick to it. Watch unsubscribes and spam complaints after each send: a sharp rise signals that the email was irrelevant or the frequency too high. You can let subscribers choose a frequency or topics. Event-triggered sequences shouldn’t overlap so that a person gets three emails a day."
  ],
  [
   "Deliverability",
   "Even a good email is useless if it doesn’t reach the inbox. Deliverability depends on sender reputation, domain technical settings, spam complaints and list quality. The technical settings are done by a specialist or by following the email service’s instructions. Your part is subscriber consent, a clean list, relevant emails and an easy unsubscribe. These are the things that most affect whether you end up in spam."
  ],
  [
   "An email as a conversation",
   "The best newsletters read like a letter from a person, not an advertising brochure. A signature from a specific employee, a natural tone, the ability to reply to the email and get an answer. Ask the model to write shorter and simpler than it wants to: without extra adjectives and exclamations. Read the email aloud: if it sounds like a radio ad, it should be simplified."
  ],
  [
   "Personalization without creepiness",
   "Personalization isn’t just a name in the greeting but relevant content: recommendations based on past purchases, a reminder of what the person viewed. But excessive precision can be unsettling: an email that shows you know too much breeds distrust. Use data the person expects you to have, and explain why they’re receiving this email."
  ],
  [
   "Analyzing emails with AI",
   "Export email statistics for several months and ask the model to help find patterns: which topics and formats get more clicks, on which days, for which segments. The model groups and compares well, but check conclusions on a sufficient volume of data: a difference across a couple of emails may be random. Calculations are better done with formulas or code, with the model used for interpretation."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an abandoned cart sequence",
  "task": "An online store notices that many shoppers add products to their cart and leave. No emails are sent afterward. You need to build an automated sequence that brings back some of the shoppers without annoying them.",
  "steps": [
   [
    "Trigger conditions",
    "The sequence starts if the person is logged in or left an address, agreed to receive emails, added a product and didn’t place an order within a few hours. If they buy before the email is sent, the sequence stops. If the product is out of stock, the email isn’t sent or suggests a similar one. These conditions are set up in the email system, not in the email text."
   ],
   [
    "Understanding why people leave",
    "We collect possible reasons for cart abandonment from support questions and reviews: unexpected shipping costs, doubts about size, simply got distracted, comparing with other stores. With the model’s help we group them. Each email in the sequence will address one of the main reasons rather than just reminding about the cart."
   ],
   [
    "Three emails",
    "The first email after a few hours: a simple reminder with the product from the cart and a button to return. The second the next day: answers to doubts — shipping, returns, size guidance. The third a few days later: customer reviews of the product or similar options. We use a discount carefully, only if it’s in the store’s rules, so as not to train people to abandon carts to get a discount."
   ],
   [
    "Copy with AI",
    "For each email we give the model the goal, the reason we’re addressing, facts about shipping and returns, the brand voice and length limits. We get three variants of copy and subject lines. The marketer chooses, checks shipping and return terms against the current rules and makes sure there are no promises the store doesn’t make. Products and prices are inserted by the system, not the model."
   ],
   [
    "Launch and tests",
    "We launch the sequence and track the share who return to purchase, unsubscribes and complaints. After a month we test one change: the first email’s subject line or the send time. We look at which email brings more people back and whether the third email annoys people. If there are many unsubscribes after the third email, we cut the sequence to two emails."
   ]
  ]
 },
 "faq": [
  [
   "Isn’t email an outdated channel?",
   "No, though its role has changed. Email works well for customer retention, automated sequences and useful content for people who subscribed themselves. It doesn’t depend on platform algorithms, and the list belongs to you. What works poorly is mass mailing without segmentation and consent. If you have customers who buy repeatedly, email will almost certainly be useful."
  ],
  [
   "Can AI be trusted with an entire newsletter?",
   "The model can prepare email drafts, subject line options and help with analysis. But facts, promotion terms, segment selection and the final text must be checked by a person. A mistake in a newsletter goes to thousands of people at once and can’t be undone. Check prices, dates, links and legal terms especially carefully before every send."
  ],
  [
   "How often should emails be tested?",
   "Test when you have a hypothesis and enough subscribers for a comparison. For large lists you can test almost every regular send; for small ones less often and only important elements. The main thing is to change one thing at a time and record the results, so you accumulate knowledge about your audience rather than starting from scratch each time."
  ],
  [
   "What to do with subscribers who haven’t opened emails for a long time?",
   "First send them a short reactivation sequence: remind them who you are, offer something useful, ask whether they want to keep receiving emails. Remove those who don’t respond from regular sends. This improves deliverability for everyone else and makes the metrics more honest. Don’t keep emailing people who have been silent for months."
  ]
 ]
}, "en");
