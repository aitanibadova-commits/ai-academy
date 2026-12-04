/* English lesson script and theory: prompt-engineering-1-3 (translation of data/scripts/prompt-engineering/1-3.js; q — check questions). */
Content.script("prompt-engineering-1-3", {
 "lead": "A persona is an assistant’s stable character: how it speaks, how formal it is, how it reacts to irritation or praise. Tone is easy to describe in one word like “friendly”, but the model will understand that word in its own way. In this lesson we learn to set tone so that it is recognizable, appropriate and doesn’t fall apart by the tenth message.",
 "hook": "You asked a support assistant to be “friendly and informal”. Now it answers an angry customer with exclamation marks and jokes, and pads a dry question about bank details with compliments. The tone seems to be what you asked for, yet it sounds out of place, because nobody explained to the assistant how tone should change with the situation.",
 "learn": [
  "Describe tone through concrete features and sample phrases rather than adjectives",
  "Specify how tone shifts across situations while keeping one consistent character",
  "Keep the persona stable in a long conversation and test it on difficult exchanges"
 ],
 "s": [
  [
   "Persona and role",
   "A role sets the point of view and expertise: who is solving the task. A persona answers a different question: how that someone sounds. The same lawyer can speak dryly and officially or calmly and humanly. The role shapes the content of the answer, the persona shapes the voice. An assistant that talks to people needs both."
  ],
  [
   "Adjectives don’t work",
   "Words like “friendly”, “professional” or “lively” mean something different to everyone, the model included. Translate them into observable features. For example: “Polite but plain. Short sentences. No exclamation marks or emoji. Don’t start by thanking them for the question. One light phrase of sympathy is fine if the person is upset.” Such a description can be checked against any answer."
  ],
  [
   "Tone scales",
   "A handy way to agree on tone is a few scales: formal or conversational, restrained or emotional, brief or detailed, serious or humorous. For each, mark the position in words: “closer to conversational, but no slang.” This helps the team agree among themselves and helps the model see where exactly the right voice lies."
  ],
  [
   "Sample phrases",
   "A few short samples convey tone better than any description. Show how the assistant greets people, how it delivers bad news, how it says no. Make them different in content so the model picks up the manner rather than copying the words — the same principle as few-shot examples, which we cover in detail in the second module. It also helps to add a couple of phrases the assistant never says."
  ],
  [
   "Tone by situation",
   "One character doesn’t mean identical answers. Describe how tone shifts: with an irritated customer — fewer extra words, acknowledge the problem at once and give a next step; with a newcomer — more explanation; on a technical question — precision matters more than warmth. The rule is: character is constant, intensity and level of detail change. Without this, the persona fits only one situation."
  ],
  [
   "Brand vocabulary",
   "If the assistant speaks for a company, the tone has a vocabulary: what to call the product, customers and services, which words not to use. For example, “customer” rather than “user”, “plan” rather than “package”, no bureaucratic phrases like “within the scope of this request”. A short list of such rules makes the assistant’s texts sound like the team’s."
  ],
  [
   "Holding it in a conversation",
   "In a long conversation a persona can gradually blur, especially if the user writes in a very different style. Two things help. Putting the tone description in the system prompt rather than the first message, so it applies throughout. And testing on long test conversations: look not only at the first answer but at the tenth, and at answers after a rude or joking message from the user."
  ],
  [
   "An honest persona",
   "A persona is a manner of speaking, not an invented personality. Don’t make the assistant claim to be human, invent a biography or promise things it can’t do. If a user asks directly whether they are talking to a bot, the answer must be honest. A warm tone and honesty go together perfectly and together inspire more trust."
  ]
 ],
 "sx": [
  [
   "Tone across different models",
   "Claude, ChatGPT and Gemini sound a little different by default: typical length, fondness for lists and degree of formality vary. If you move a persona between models, run the same test conversations and adjust the description. Concrete features and sample phrases transfer better than general adjectives."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "Tone in words vs. tone in features",
   "bad": "Be friendly and informal.",
   "good": "Polite, in short sentences.\nNo exclamation marks or emoji.\nDon’t start by thanking them for the question.\nIf the person is upset — one phrase of sympathy, then the solution.\nNever write: “Don’t worry!”, “Great question!”",
   "note": "Features can be checked in every answer; an adjective can’t."
  },
  {
   "kind": "table",
   "title": "One character — different delivery",
   "head": [
    "Situation",
    "How the tone shifts"
   ],
   "rows": [
    [
     "Customer is irritated",
     "Brief, acknowledge the problem, a step at once"
    ],
    [
     "New to the product",
     "More explanation, no jargon"
    ],
    [
     "Technical question",
     "Precision over warmth"
    ],
    [
     "Customer says thanks",
     "Reply briefly, no extra words"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A persona block in a system prompt",
   "text": "<persona>\nVoice: calm, polite, conversational without slang.\nShort sentences. No emoji or exclamation marks.\nVocabulary: “customer”, not “user”; no bureaucratic phrasing.\nIrritated customer: acknowledge the problem in one sentence, give a step.\nAsked if you are a bot: say honestly you are an assistant.\nSamples:\n— I understand, waiting a week for a parcel is frustrating. Here’s what we’ll do.\n— I can’t do that, but I can pass your question to a specialist.\n</persona>"
  }
 ],
 "cs": {
  "title": "Example: the voice of an online store’s assistant",
  "before": "The system prompt said “be friendly”. The assistant joked in replies to complaints, scattered exclamation marks and began every answer with “Great question!”.",
  "after": "Tone was described through features, with four sample phrases, a list of banned expressions and rules for irritated customers and technical questions. It was tested on long test conversations.",
  "result": "Answers became recognizable and calm, complaints stopped getting jokes, and the voice held both at the start and at the end of long conversations."
 },
 "err": [
  "Describing tone with adjectives and no concrete features or sample phrases",
  "Setting one tone for every case, including complaints and technical questions",
  "Giving sample phrases with the same content — the model copies the words",
  "Building a persona on an invented biography and hiding that it is an assistant"
 ],
 "why": "A model picks its manner from the signals in the prompt. An abstract adjective gives a weak, blurry signal, while observable features, sample phrases and situation rules set a narrow, stable style that is easier to hold and to check.",
 "q": [
  [
   "What is the difference between a role and a persona?",
   [
    "A role shapes expertise and content; a persona shapes how the assistant sounds",
    "Nothing: they’re two names for the same technique",
    "A persona is only used with images and voice; for text answers a role is always enough",
    "A role is set by the user in each message, while the model picks a persona from context"
   ],
   0,
   "The same expert can speak dryly or warmly: role is the what, persona is the how."
  ],
  [
   "Which tone description is the most useful for the model?",
   [
    "Be friendly, professional, attentive and always polite with every single customer",
    "Short sentences, no emoji, one phrase of sympathy if the person is upset",
    "Sound modern and informal",
    "Write like an experienced support agent"
   ],
   1,
   "Observable features can be checked in any answer."
  ],
  [
   "Why should sample phrases differ in content?",
   [
    "So the model sees a wider range of topics",
    "Models ignore similar examples and only take the first and last of the whole set into account",
    "So the model adopts the manner rather than copying the same words",
    "To test the model’s memory and its ability to tell similar phrases apart"
   ],
   2,
   "Varied samples convey style; identical ones invite copying."
  ],
  [
   "A user asks directly whether they are talking to a bot. What should the persona do?",
   [
    "Insist it is a human support employee",
    "Dodge the question and return to the customer’s issue",
    "Answer with a joke in the persona’s voice",
    "Answer honestly that it is an assistant"
   ],
   3,
   "A persona is a manner of speaking, not an invented personality; honesty builds trust."
  ]
 ]
}, "en");
