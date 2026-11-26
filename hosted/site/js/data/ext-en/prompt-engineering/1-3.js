/* English lesson continuation (+5 min): prompt-engineering-1-3 (translation of data/ext/prompt-engineering/1-3.js). */
Content.ext("prompt-engineering-1-3", {
 "s": [
  [
   "Tone from your own texts",
   "If the team already has good texts, there is no need to invent the tone. Collect five to ten emails or replies you are happy with and give the model a task: “Describe the tone of these texts as a set of observable rules: form of address, sentence length, how replies begin and end, which words recur, what the texts never contain.” You get a draft persona description. Go through it, remove coincidences and keep what genuinely distinguishes your voice."
  ],
  [
   "How the assistant admits a mistake",
   "An important and often forgotten part of a persona is how the assistant behaves when it has made a mistake itself. Without rules, the model either apologizes at length or pretends nothing happened. Set the manner: “If the user points out a mistake and is right, acknowledge it in one sentence, say exactly what was wrong and give the corrected answer.” If the user is wrong, the assistant politely and specifically explains what it relies on rather than agreeing out of politeness."
  ],
  [
   "To mirror or not",
   "Users write differently: some casually with slang, some formally. Decide in advance how far the assistant adapts. It is usually sensible to adapt length and level of detail while keeping basic politeness and vocabulary. For example: “If the user writes briefly, answer briefly. Keep a polite register even if the user is very casual.” And the assistant never mirrors rudeness: it stays calm and gets down to business."
  ],
  [
   "No overdoing it",
   "An over-eager persona irritates faster than a faceless one. A typical sign is a signature phrase in every answer, the same opening, an obligatory joke. In a long conversation this is noticeable by the third message. Add a rule of moderation: “Use a phrase of sympathy only when the person is clearly upset, and don’t repeat the same wording within a conversation.” Check this on long test conversations, not single answers."
  ],
  [
   "Tone in another language",
   "Many tone features are tied to language. Some languages choose between formal and informal “you”; English doesn’t, and formality is conveyed through word choice and sentence structure. If the assistant answers in several languages, don’t translate the tone description literally. Give each language its own features and sample phrases, and test conversations in each language separately, preferably with a native speaker."
  ],
  [
   "Checking tone with a rubric",
   "Tone can be checked like content — with a rubric, covered in the lesson on prompt evaluation. Mechanical features are checked by rule: are there exclamation marks, emoji, banned phrases, does the answer start by thanking them for the question. The rest is judged, for example “is the tone appropriate to the user’s situation”. This turns the argument “it sounds wrong” into a concrete list of violations that can be fixed one at a time."
  ]
 ],
 "walk": {
  "title": "Walkthrough: the voice of an internal IT-support assistant",
  "task": "An assistant helps employees with typical IT problems: access, printers, passwords, email settings. Right now it answers dryly and at length, like a manual, and people still write to the support chat. It needs a voice that suits both an irritated person with a broken laptop and a newcomer on their first day.",
  "steps": [
   [
    "Gather material",
    "We take a dozen answers from the support chat that colleagues consider good and ask the model to describe their tone as a set of observable rules. We get, for example: short steps with one action each, no technical terms without explanation, and the question “did that work?” at the end. We drop incidental features such as identical greetings and keep what makes the answers clear."
   ],
   [
    "Describe the features",
    "We write the persona block: polite, short sentences, steps numbered in the text, one step — one action, a term explained in brackets on first mention, no emoji. We add vocabulary: “account” rather than other terms if that is the company’s convention. We specify what not to say: “This is really easy” and “How could you not know”."
   ],
   [
    "Tone by situation",
    "We describe the shifts. The person is irritated and says nothing works: one phrase of sympathy, then the first step right away. A newcomer: more explanation of where to find the right window. An urgent problem blocking work: a quick workaround first, then the proper fix. A non-IT question: say briefly whom to contact."
   ],
   [
    "Samples and a rule of moderation",
    "We add three short samples with different content: a reply to an irritated person, a reply to a newcomer and a refusal that passes the question to a specialist. We label them as examples of manner. We add a rule: a phrase of sympathy only when irritation is clear and never repeated within a conversation; “did that work?” only after a step the user has to perform."
   ],
   [
    "Test on conversations",
    "We write eight test conversations, three of them long: the person grows more and more irritated, writes very casually, sends unnecessary details. We check against the tone rubric and look not only at the first answer but at the last ones. We find that in a long conversation the assistant started repeating one phrase of sympathy, refine the moderation rule and run the tests again."
   ]
  ]
 },
 "faq": [
  [
   "Should the assistant have a name?",
   "A name can make interaction feel more familiar, and that is fine as long as the assistant doesn’t pretend to be a person. Choose a name that doesn’t mislead and suits the company’s tone. And state in the system prompt that when asked directly, the assistant honestly says it is an AI assistant, not an employee."
  ],
  [
   "Can the assistant make jokes?",
   "It can, if humor suits the company and the situation, but the rules must be strict. A joke fits a light conversation and doesn’t fit a complaint, a money mistake or a problem report. A good rule: “Light humor is allowed only if the user is joking themselves and the topic isn’t a problem.” And test it on conversations containing complaints."
  ],
  [
   "Emoji — yes or no?",
   "It is a style decision, not a matter of correctness. Look at how the team itself writes in the same channel: if emoji are common in the work chat, an assistant without them may sound cold; if not, with them it will seem out of place. If you allow them, set the amount and context: for example, no more than one per answer and never in replies to complaints."
  ]
 ]
}, "en");
