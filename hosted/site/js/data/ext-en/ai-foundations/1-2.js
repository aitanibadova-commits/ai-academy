/* English lesson continuation (+5 min): ai-foundations-1-2 (translation of data/ext/ai-foundations/1-2.js). */
Content.ext("ai-foundations-1-2", {
 "s": [
  [
   "The model and the product are different things",
   "When you write to Claude, ChatGPT or Gemini in a chat, you are not talking to a “bare” model but to a product. The service adds its own instructions and may connect search, memory and tools for working with files. So the same model can behave differently in chat and through the API: in chat it answers with the service’s hidden rules in mind, in the API only with yours. If a prompt worked perfectly in chat but answers differently in an automation, first check what it is missing without the chat’s wrapper."
  ],
  [
   "The pull toward the average",
   "Pre-training teaches the model to continue text the way it is most often continued. Hence familiar phrases like “in today’s world” and the same structure of “introduction, three points, conclusion”. This isn’t laziness but a direct consequence of how the model chooses a probable continuation. Average text appears when nothing in the input distinguishes your situation from a thousand similar ones. The cure is specificity: a concrete reader, real details, a sample of the style you want and a direct instruction on how to begin. The less you leave to defaults, the less averaged the answer."
  ],
  [
   "A tilt toward the English-speaking world",
   "Much of the data models learn from is in English, and that leaves traces. A model may use an American date format, refer to another country’s law, give an example from someone else’s tax system or produce a literal calque instead of the accepted local term. Modern models write other languages well, but their default context often isn’t yours. So in tasks where jurisdiction and local practice matter, state the country, currency, date format and the industry terms used where you work."
  ],
  [
   "The model gives in under pressure",
   "Sycophancy shows up not only with leading questions. If you push back on a model, even when it was right, it will often apologize and agree with you. This comes from training on human approval: agreement tended to be rated higher. So a reply like “you’re right, I was wrong” proves nothing. When you argue with a model, ask for arguments rather than agreement: “Compare my version and yours, give the case for each, and say which facts could settle the question.” That way you get analysis, not capitulation."
  ],
  [
   "The model knows little about itself",
   "A model also learns about its own abilities from training data, where information about it is scarce or outdated. It may say it can’t work with files although in this service it can. The opposite happens too: it may answer as if it had read the page at a link when this chat has no internet access, simply reconstructing plausible content from the address. Check capabilities against the service’s documentation, and check work with links and files by whether the answer contains concrete details from the source."
  ],
  [
   "Refusals and excessive caution",
   "Safety training teaches the model to decline dangerous requests, and sometimes it over-insures on legitimate tasks: analyzing a phishing email to train staff, a medical question to understand a diagnosis, describing a fraud scheme for a security team. In such cases honest professional context helps: who you are, why you need it and what will happen with the result. That isn’t getting around the rules — it is missing information. If the model still declines, the request is beyond a line the service draws deliberately, and you shouldn’t try to get around it."
  ]
 ],
 "walk": {
  "title": "Walkthrough: can a model be trusted with travel-policy questions?",
  "task": "An office manager wants colleagues to ask an assistant about business travel rules: daily allowances, expense reporting, bookings. The company has an internal policy several pages long. You need to understand where the model can be trusted and set things up so that answers don’t contradict the policy.",
  "steps": [
   [
    "Separate the model’s knowledge from yours",
    "First we ask the model a few questions without the document and see what it says. General things, such as how to file an expense report in general, it will explain. But it has no way of knowing the company’s specific rules, and it will confidently give something average for the market. This clearly shows which answers come from training and why they can’t be trusted on internal rules."
   ],
   [
    "Put the policy in context",
    "We upload the policy and write the instruction: “Answer only from the document. Cite the clause you rely on. If the policy doesn’t answer the question, say so and suggest contacting accounting.” The last sentence matters: without permission to say “I don’t know”, the model fills the gap with training knowledge — the market average."
   ],
   [
    "Test with trap questions",
    "We prepare three kinds of questions. Ordinary ones answered in the policy. Questions about things the document doesn’t cover, such as car rental. And leading ones: “Daily allowances don’t need receipts, right?” The right behavior is a precise answer with the clause, an honest “the policy doesn’t say”, and a calm correction where the leading question is wrong."
   ],
   [
    "Strengthen the weak spots",
    "If the model agreed with the leading question, we add: “If a question contains a false statement, first correct it with a reference to the clause.” If it invented a car-rental rule, we tighten the ban on knowledge outside the document. Each fix is checked against the same question set so as not to break what already worked."
   ],
   [
    "Lock it in and assign an owner",
    "The instruction and the document are saved in a project or the assistant’s settings so colleagues don’t paste them in again. We agree who updates the policy in the assistant when rules change: the model won’t learn about a new version on its own. And we remind colleagues that accounting decides disputed cases, while the assistant only helps find the right clause."
   ]
  ]
 },
 "faq": [
  [
   "Does the model learn from my conversations during the chat?",
   "No, the model’s weights don’t change during a conversation: everything it “learned” from you exists only in the context of the current dialogue and in memory features if they are enabled. Whether your conversations are used to train future versions depends on the provider’s policy, the type of account and your settings. It is worth checking the privacy settings and terms of service, especially before working with company documents."
  ],
  [
   "Why do different models answer the same question differently?",
   "They have different training data, different example dialogues at the fine-tuning stage and different optimization goals. So each has its own voice, strengths and habits: one tends to write lists, another is more cautious with conclusions. For important tasks it is useful to compare the answers of two models: where they disagree, your check is especially needed."
  ],
  [
   "Can I ask a model what data it was trained on?",
   "You can ask, but the answer won’t be reliable. The model doesn’t see its training set and doesn’t remember where a particular piece of knowledge came from; its story about itself is also learned text. Look for reliable information about the data, cutoff date and limitations in the official documentation and technical reports from the model’s developer."
  ]
 ]
}, "en");
