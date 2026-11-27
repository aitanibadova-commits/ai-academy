/* English lesson continuation (+5 min): ai-marketing-1-2 (translation of data/ext/ai-marketing/1-2.js). */
Content.ext("ai-marketing-1-2", {
 "s": [
  [
   "When there’s enough data",
   "A common question: how many fragments of correspondence and reviews are needed for a persona. There’s no exact number, but there is a working sign — saturation. Label the first batch, then add the next and ask the model: “Which situations, barriers and wordings in the new batch didn’t appear in the previous ones?” As long as something new appears, keep collecting. When new fragments only repeat what’s already been found, the persona for that segment can be considered complete."
  ],
  [
   "Don’t hint the answer to the model",
   "If you write “find the segment of busy moms in the data” in the prompt, the model will find it, even if there are only a handful of such customers. It tries to fulfill the request rather than argue with it. So do the first pass without your own guesses: “Identify the segments you see in the data and for each state how many fragments support it.” Test your hypothesis with a separate question: “Find fragments that contradict the idea that our main customer is such-and-such.”"
  ],
  [
   "A persona of those who didn’t buy",
   "Correspondence and reviews tell you about those who made it to a purchase. But it’s just as useful to understand who stopped. Look for traces in abandoned inquiries, in questions after which a person disappeared, in reasons for refusal recorded by sales, in subscription cancellations. Give the model these fragments as a separate block and ask it to compare them with buyers: “How do these people’s situation and doubts differ from those who bought?” The difference often points to the main barrier."
  ],
  [
   "Whom the product doesn’t suit",
   "A strong persona describes not only your customers but also those who don’t need the product. These are people who come, spend a long time asking about details and leave disappointed, or buy and immediately ask for a refund. Ask the model to find such stories in the data and describe the signs by which these people can be spotted in advance. Such an anti-persona saves ad budget: you stop inviting those you won’t retain anyway."
  ],
  [
   "Checking segment stability",
   "A segmentation the model did once may turn out to be random. A simple test: open a new chat, give the same data and the same prompt, and compare the result. If the segments broadly match, even if they’re named differently, you can rely on them. If you get a new picture every time, there’s too little data or it’s too heterogeneous. Then split the sources, for example correspondence and surveys, and segment each separately."
  ],
  [
   "A persona on one page",
   "The detailed table is for you; the team needs a short version. Ask the model to compress each segment to one page: the situation in two sentences, the main job, three barriers, three customer quotes and notes on what hasn’t been verified yet. Such a sheet is convenient to put in a shared project or in the model’s instructions, so that all the course’s next tasks — the USP, content, creatives — rest on the same persona."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a persona for an adult drawing school",
  "task": "An adult drawing school has a few dozen website inquiries with a “why did you decide to study” field, the administrator’s messenger correspondence and a short survey after the trial lesson. You need to build segment personas and understand what stops those who came to the trial lesson but didn’t buy the course.",
  "steps": [
   [
    "Preparing and splitting the data",
    "We put everything into one document, remove names and phone numbers, and keep a note on each fragment of its source and outcome: bought the course or not. This note will be needed later to compare the two groups. Correspondence with obviously unrelated people, such as suppliers, is removed right away so it doesn’t distort the picture."
   ],
   [
    "A first pass without guesses",
    "We ask the model: “Identify segments by the situation in which people came to study. For each, state the number of supporting fragments and give two verbatim quotes.” We don’t mention our own expectations yet. We get, say, the segments “always wanted to, finally decided,” “looking for something to unwind from work” and “need it for a hobby or side income.”"
   ],
   [
    "Filling in the skeleton and marks",
    "For each segment we ask it to fill in the skeleton from the lesson: job, past attempts, barriers, selection criteria, doubts, customer’s words. Everything not backed by fragments, the model marks as a hypothesis. At this step it’s important to read the quotes yourself: does each one fit the point it was placed under?"
   ],
   [
    "Comparing buyers and leavers",
    "In a separate request we give only the fragments from those who attended the trial lesson and didn’t buy, and ask it to compare them with buyers. For example, it may turn out that leavers more often write about the fear “I have no talent at all,” while buyers talked about other students’ results. This observation is still a hypothesis, but it already suggests what to show after the trial lesson."
   ],
   [
    "Preparing interview questions",
    "We turn the hypotheses into a conversation plan with five or six people who didn’t buy. We ask the model to write questions about past experience: “Tell me what you did after the trial lesson” instead of “Why didn’t you buy?” The result of this step is a one-page persona and a short list of what we’ll check in the interviews."
   ]
  ]
 },
 "faq": [
  [
   "How many segments should there be?",
   "As many as you’ll actually serve with different messages. Usually that’s two to four segments. If the model produced seven, ask it to merge those close in situation and job and explain how the remaining ones differ. If a segment can’t be described with a separate promise or channel, marketing doesn’t need it yet, even if it’s visible in the data."
  ],
  [
   "What if the product is new and there are no customers yet?",
   "Then the persona is built entirely on hypotheses, and that must be stated honestly. Take raw material from open sources: discussions of the problem on forums, reviews of substitute products, questions in topical communities. In this case the persona is a plan for interviews, not a basis for advertising. After the first conversations and first sales, rebuild it on real data."
  ],
  [
   "Can I upload customer correspondence to ChatGPT or Claude?",
   "First check your company’s rules: which services and settings are allowed for working with customer data. Even if they’re allowed, anonymize the material: remove names, contacts, order numbers and anything that could identify a person. This data isn’t needed for analyzing situations and wording, but it does create a risk of leakage."
  ]
 ]
}, "en");
