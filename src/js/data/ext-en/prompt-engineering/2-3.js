/* English lesson continuation (+5 min): prompt-engineering-2-3 (translation of data/ext/prompt-engineering/2-3.js). */
Content.ext("prompt-engineering-2-3", {
 "s": [
  [
   "The order of examples matters",
   "A model pays attention not only to the content of examples but to their order. The last example, right before the task, often has more influence than the others. If all examples of one category come together at the end, the model may pick that category more often. So mix examples of different types and don’t put the most unusual case last. When testing, try changing the order and see whether the answers change."
  ],
  [
   "Balancing categories",
   "In classification tasks, the set of examples works as a hint about which answers are common. If four of five examples are labeled “complaint”, the model may decide complaints are the norm and use that label more readily. Try to give roughly equal numbers of examples per category, at least for those the model confuses. If there are many categories, show borderline pairs rather than one example each."
  ],
  [
   "Bad examples — handle with care",
   "Sometimes you want to show how not to do it. That is risky: the model copies examples eagerly and may pick up exactly the bad phrase. If an anti-example is really needed, pair it with a corrected version and clear labels: “Weak reply”, “Why it’s weak”, “Good reply”. And keep such pairs fewer than regular examples. Most of the weight in the prompt should fall on samples of what you want."
  ],
  [
   "Examples as previous turns",
   "Besides inserting examples into the prompt text, there is another way. When working through the API, examples can be passed as previous messages in the conversation: a user turn with the input and an assistant turn with the correct answer, several times over. The model perceives them as its own past answers and continues in the same spirit. In an ordinary chat, a similar effect comes from continuing a conversation in which you have already approved several answers."
  ],
  [
   "Testing on new data",
   "Testing a few-shot prompt on the same cases that are in the examples is pointless: the model will just repeat what it knows. Set aside a separate set of real inputs that aren’t in the prompt and look at the results on them. Include both simple and hard cases. If the model fails on a new type of input, that is a signal to add an example of exactly that type rather than rewrite the whole set."
  ],
  [
   "Examples age along with the rules",
   "When the rules change — a new brand tone, different categories, another format — the examples must be updated first. Otherwise the instruction says one thing and the examples show another, and the model, as we saw in the lesson, will listen to the examples. Keep examples next to the rules they relate to, and whenever you edit the instruction, run your eye over the whole set of samples for consistency."
  ]
 ],
 "walk": {
  "title": "Walkthrough: describing product updates for customers",
  "task": "The development team writes release notes in technical language: module names, internal terms, ticket numbers. They need to be turned into short, clear descriptions for customers in the brand’s style. The style can’t be described in words, but there are several good texts the editor has already approved.",
  "steps": [
   [
    "Pick the pairs",
    "We take the approved descriptions and find the original technical notes for them, forming “input — output” pairs. We choose different cases: a new feature, a bug fix, an interface change and a note customers shouldn’t see at all. The last case is especially important: it teaches the model that sometimes the right answer is to skip an item."
   ],
   [
    "Clean and align",
    "We remove ticket numbers, developers’ names and internal system names from the examples. We check that every output follows the instruction’s rules: the same length, addressing the customer, the benefit in the first sentence. If one approved text is noticeably longer than the others, we shorten it, or the model will decide length can be anything."
   ],
   [
    "Assemble the prompt",
    "We write a short instruction: who the description is for and which rule matters most. Then an “Examples” block with the same labels “Note” and “For customers”, mixing case types. For the internal note, the output is “do not publish”. At the end, the new note in the same frame. We add a warning: the examples show style; don’t repeat their phrases."
   ],
   [
    "Test on fresh notes",
    "We take notes from the latest release that aren’t in the examples and run them. We check whether the model drags the same good phrases from the examples into every text, whether it misses the customer benefit, whether it filters out internal items correctly. Separately we try changing the order of examples: if the result changes noticeably, the set isn’t stable yet."
   ],
   [
    "Add precisely",
    "Each error suggests which example is missing. The model skipped a change customers will notice? We add an example with a similar interface change. The model repeats a phrase from an example? We rewrite that example in other words. We keep the set small: if there are more than six or seven examples, we check whether they duplicate each other."
   ]
  ]
 },
 "faq": [
  [
   "Can real customer emails be used as examples?",
   "Yes, if you first remove personal data: names, phone numbers, addresses, contract numbers and anything that could identify a person or company. Replace them with neutral placeholders. Also check your company’s rules on which data may be sent to AI services. An anonymized example teaches the model style just as well as the original."
  ],
  [
   "Examples take up too much space. What can I do?",
   "First, shorten the examples themselves: keep only what demonstrates the skill, and trim long inputs to the meaningful fragment. Second, check whether every example works: remove them one at a time and see whether the result gets worse. Third, if the prompt is used constantly, move the examples into the project instructions so you don’t paste them into every message."
  ],
  [
   "The model copies the examples too literally. How do I fix it?",
   "Make the examples more varied in vocabulary and sentence structure so that only the style is shared. Add an explicit requirement to the instruction: “use your own wording, don’t repeat phrases from the examples.” If copying continues, reduce the number of examples and add a short description of the principle: it becomes easier for the model to separate the rule from the specific words."
  ]
 ]
}, "en");
