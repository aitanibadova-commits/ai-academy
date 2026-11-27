/* English lesson continuation (+5 min): ai-marketing-2-2 (translation of data/ext/ai-marketing/2-2.js). */
Content.ext("ai-marketing-2-2", {
 "s": [
  [
   "The voice also lives in the text’s form",
   "Tone is set not only by words but by form: sentence length, paragraph length, how the text opens, whether there are exclamation marks, emoji, lists, how the brand addresses a person and signs off. These rules are easy to describe and easy to check. Add them to the guide as a short block, for example: “Sentences are mostly short. The first line is the point. No more than one exclamation mark per text.” The model follows such explicit rules better than a general “write vividly.”"
  ],
  [
   "Examples of how we don’t write",
   "Sometimes it’s useful to show the model a bad example too. But there’s a trap: the model may adopt its manner as well. So keep the anti-example short, place it after the good references and always label what’s wrong with it: “We don’t write like this: superlatives, addressing the reader as a pal and a promise without proof.” It’s better to analyze one anti-example than to give three without explanation."
  ],
  [
   "Drift in a long dialogue",
   "In a long chat, the model gradually drifts from the guide: the first texts sound right, but after twenty messages clichés and exclamations reappear. Instructions from the start of the conversation lose weight against new messages. Simple measures help: for a new task, open a new chat in the project with the guide, and during long work occasionally ask the model to check itself: “Reread the guide and check the last text against it.”"
  ],
  [
   "Calibrating the team",
   "Even people understand a guide differently. A simple exercise: give several authors the same short brief and ask them to write a text following the guide. Then give the model all versions together with the guide and ask where the authors diverge and which rule was understood differently. The divergences show which wording in the guide needs clarifying or backing with an example. Such a check every few months keeps the brand voice unified."
  ],
  [
   "Difficult messages",
   "Apologies, outage notices, refusals and price increases are where a tone mistake costs the most. The guide needs separate rules for them: acknowledge the problem directly, don’t make excuses, don’t joke, say what happens next and what the customer should do. The model will help draft and check against these rules. But the wording of commitments and the final version of such a message are approved by the person responsible for them."
  ],
  [
   "The guide as a living document",
   "A brand voice changes along with the product and audience, so the guide needs updating. Keep a short change log: what was added or removed and why. From time to time, replace references with fresh successful texts: old examples may describe a product or tone you’ve moved away from. After each update, run two or three typical requests through the guide and make sure the model sounds as intended."
  ]
 ],
 "walk": {
  "title": "Walkthrough: review replies for an online bookstore",
  "task": "An online bookstore wants to reply to reviews on its website and marketplaces in one brand voice. Right now different employees write the replies: some are too dry, others joke even in response to complaints. You need to build a guide for this situation and a working prompt from which the model prepares draft replies.",
  "steps": [
   [
    "Selecting references",
    "We look through past replies and choose the five or six best: to a thank-you, to a complaint about a damaged book, to a delivery delay, to a question about availability. We pick replies that both the team and, judging by the reactions, customers liked. These references become the foundation: the model will take its rhythm and manner from them."
   ],
   [
    "Writing situational rules",
    "For review replies we formulate pairs and rules: “Warm, but not saccharine: we thank once and to the point.” “In a complaint, no jokes: acknowledge, apologize, say what we’ll do and where to write.” We add form: address by name if given, up to five sentences, signed by the store team."
   ],
   [
    "Assembling the prompt",
    "The prompt includes the guide, references by review type and the review itself. We add: “First determine the review type. Reply in the style of the reference for that type, but don’t copy its phrases. Don’t promise compensation or deadlines — an employee will add them.” The last rule matters: the store’s commitments should be made by a person."
   ],
   [
    "Checking against the guide",
    "We run two dozen real old reviews of different types through the prompt. Then in a new chat we ask the model to check the replies against the guide and list violations with quotes. Say one problem recurs: the model thanks twice, at the beginning and the end. We add this to the form rules."
   ],
   [
    "Launching and replenishing",
    "Employees use the drafts, edit them and send them. Once a month the best edited replies are added to the references, and poor drafts are analyzed: which guide rule didn’t work. That way the guide improves through real work, not theory."
   ]
  ]
 },
 "faq": [
  [
   "Can I ask it to write in the style of a famous author?",
   "It’s better not to. First, the model will reproduce a stereotype of the author rather than their manner. Second, a brand voice that resembles someone else’s recognizable style stops being yours. If you like someone’s style, describe its features in your own words: short sentences, unexpected comparisons, few adjectives. Such features can be fixed in the guide and checked."
  ],
  [
   "How do I keep a text from sounding generated?",
   "Three things help: your brand’s references, a list of banned clichés and specifics. Most often a text is given away not by any single word but by emptiness: general statements without details or examples. Give the model facts, product details and customers’ words. And always edit by hand: a person notices unnatural phrasing faster than any check."
  ],
  [
   "First names and casual, or formal — how to decide?",
   "Look at your audience and at how people are addressed in your category and channels. Customers’ words from the persona offer a hint: how they themselves write to you. The main thing is to choose one approach and stick to it everywhere, including support replies and newsletters. If in doubt, write one text in two versions and show it to a few customers: this decision is better made on people’s reactions than on the team’s taste."
  ]
 ]
}, "en");
