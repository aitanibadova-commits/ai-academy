/* English lesson continuation (+5 min): prompt-engineering-1-1 (translation of data/ext/prompt-engineering/1-1.js). */
Content.ext("prompt-engineering-1-1", {
 "s": [
  [
   "Where the system message ends",
   "A frequent question is what to write in the system message and what in the user message. A handy rule: the system gets what is true for any question in this conversation; the user message gets what is true only for the current step. Company tone, prohibitions and default format live in the system. The specific email, the specific table and the request about them go in the message. If you catch yourself copying the same rules into every question, it is time to move them into the system message or project settings."
  ],
  [
   "A long conversation loses focus",
   "The longer the conversation, the more old details, drafts and cancelled decisions fill the list of messages. The model sees them all and may rely on outdated ones. If you have been editing a text for a long time and it started getting worse, start a new conversation: put the final task, current context and the last good version into one message. This often works better than ten more clarifications in the old thread."
  ],
  [
   "The opening of the answer sets the form",
   "Through the API you can put an assistant message with the first words of the reply at the end of the list, and the model will continue from them. For example, start with an opening curly brace to get JSON without a preamble, or with the heading “Summary:” so the answer begins with the conclusion. But not every model supports it: newer Claude models, starting with the 4.6 generation, reject such a request with an error. There you use structured output mode for JSON and a direct requirement for the shape of the answer. In an ordinary chat you do the same: “Start straight with the summary, no introduction.” Check your model’s documentation."
  ],
  [
   "The order of parts in a long prompt",
   "When the data is large — a long contract or several documents — it is better to put it at the beginning and the task and requirements at the end, closer to where the model starts answering. Short prompts can follow the usual order: task, context, data, requirements. The main thing is not to lose clarity: if the request comes after a long document, restate it in one sentence right before the requirements."
  ],
  [
   "Requirements you can check",
   "Answer requirements are useful when they can be checked. “Make it good” can’t be checked, but “up to 120 words, three points, each starting with a verb” can, easily. Phrase requirements so you yourself could say in ten seconds whether they are met. Then the model understands what is expected, and you quickly see which requirement failed if the answer didn’t satisfy you."
  ],
  [
   "A prompt as a brief for a colleague",
   "A good test for a prompt is to imagine it reaching a capable colleague who knows nothing about your task. Would they understand what to do, for whom, from what material and in what form to deliver it? If they would have to ask questions, close those questions in the prompt in advance. In this sense a model is like a very fast newcomer: smart, but knowing only what you wrote about your situation."
  ]
 ],
 "walk": {
  "title": "Walkthrough: from a muddled request to a structured prompt",
  "task": "A manager asks the model for help with a letter to a partner: “The partner is delaying delivery for the second time, we need to make clear this isn’t OK without ruining the relationship, here’s their last email and our contract, write something.” The model’s answer came out either too harsh or too soft.",
  "steps": [
   [
    "Pick out the task",
    "First we find the main action and result in the request. Here it is “write a letter to the partner about the repeated delivery delay”. That sentence becomes the first line of the prompt. Everything else in the original request is either context, data or requirements. That alone makes the prompt clearer: from the first sentence the model knows what text to write."
   ],
   [
    "Gather the context",
    "Next we answer the questions a colleague would ask. How important is this partner? This is the second delay — what happened the first time? What do we want: an apology, a new date, compensation? We write briefly: “An important partner, we’ve worked together for three years. The first delay was a month ago; we accepted their apology. Now we want a firm date and an understanding that there mustn’t be a third time.”"
   ],
   [
    "Separate the data",
    "The partner’s email and the relevant contract clause go into separate blocks with clear labels, for example in tags. The whole contract isn’t needed: the clause on deadlines and liability is enough. This shortens the prompt and keeps the model from latching onto irrelevant details. We add: “Rely on contract terms only from this clause.”"
   ],
   [
    "Set the requirements",
    "We describe what the letter should be like: businesslike and respectful, no threats; acknowledge the value of the partnership; clearly name the repeated delay; refer to the contract clause; ask them to confirm the new date by a specific day. Length — up to 180 words. The model gets measurable boundaries instead of a wish not to “ruin the relationship”."
   ],
   [
    "Check and fix one part",
    "We read the answer. If the tone is still a bit sharp, we edit only the tone requirements, for example by adding a sample of a good phrase. If the model invented a penalty that isn’t in the contract, we strengthen the data part: “don’t mention sanctions that aren’t in the clause.” We change one part at a time and compare the results — that quickly shows what worked."
   ]
  ]
 },
 "faq": [
  [
   "My chat has no system message. What should I do?",
   "In many chat services, settings play the role of the system message: project instructions, personal instructions or the assistant’s description. That is where standing rules belong. If there are no such settings, start the conversation with a framing message: who you are, what the assistant is for, which rules apply. The model will take it into account in later answers in that conversation."
  ],
  [
   "Do I always have to write all four parts?",
   "No. For a simple task like “translate this paragraph into French”, the task and the data are enough. The parts are needed when without them the model starts guessing. A good habit is not to write everything every time, but to check against the answer: if the result didn’t satisfy you, see which of the four parts was missing and add exactly that."
  ],
  [
   "Should I write the prompt in the same language as the answer?",
   "Modern models understand many languages well, and for most work tasks writing the prompt in the language you want the answer in is normal and convenient. Clarity of structure matters more than language. If you need the answer in another language, you can write the instruction in yours and state the answer language explicitly in the requirements."
  ],
  [
   "If the model doesn’t remember past conversations, how does it know my preferences?",
   "Some services add information from memory or project settings into the conversation: it also goes into the list of messages, just invisibly to you. The model itself remembers nothing between conversations. So if a service remembers something about you, that is an app feature, and you can view and change it in the settings."
  ]
 ]
}, "en");
