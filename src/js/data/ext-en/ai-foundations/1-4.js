/* English lesson continuation (+5 min): ai-foundations-1-4 (translation of data/ext/ai-foundations/1-4.js). */
Content.ext("ai-foundations-1-4", {
 "s": [
  [
   "Count the tokens yourself",
   "Rules of thumb like “roughly this many tokens per page” are fine for a ballpark, but budget decisions need measurement. Many providers offer token counters, and an API response always includes a field with actual input and output usage. Take ten to twenty real documents from your task, run them and record the usage. You will see the spread: an email with a long chain of quotes can weigh several times more than a short one. Make decisions about the model and limits from these numbers, not from an average page on the internet."
  ],
  [
   "Why the model stumbles over letters",
   "The model sees tokens — chunks of words — rather than letters. So tasks that seem trivial to a person are awkward for it: counting the letters in a word, writing a word backwards, finding a rhyme by sound, checking whether every line starts with the same letter. It can manage, but it errs noticeably more often than on meaning-based tasks. For such operations it is better to ask the model to write a short piece of code or a spreadsheet formula: they count characters, not tokens."
  ],
  [
   "Long numbers and identifiers",
   "The tokenizer cuts contract numbers, phone numbers, SKUs and long amounts into pieces, and when rewriting them the model may swap or drop a digit. In the text it looks perfectly plausible, so such an error is hard to spot by eye. If identifiers matter, ask for them to be copied unchanged and check automatically: compare the numbers in the answer with those in the input using search or a formula. In automation it is safer not to ask the model to rewrite an identifier at all and to pass it into the result programmatically."
  ],
  [
   "Speed: first token and streaming",
   "Response time has two parts. First the model processes the entire input — the time to first token: the longer the context, the longer the pause. Then the text is generated token by token, and a long answer takes longer. Chat services stream text as it is generated, so the answer feels faster even though the total time is the same. For interfaces with a live user, streaming and a short opening paragraph with the main point make the wait acceptable. For background tasks, overall throughput matters more."
  ],
  [
   "Shrinking the input without losing meaning",
   "Much of the input often carries no meaning for the task. In emails it is signatures, legal footers and the whole chain of earlier quotes. In web exports it is HTML markup, menus and ad blocks. In spreadsheets it is empty columns and repeated headers. Cleaning the input before sending with a simple script or formula cuts tokens and also removes noise that distracts the model. Just check that nothing important went out with the junk: the date of an email or a signature with a job title is sometimes needed for the answer."
  ],
  [
   "Default answer length",
   "Models tend to answer at length: an introduction, a restatement of the question, a closing paragraph. In chat that is merely tiring; in the API it turns into paid output tokens and extra waiting. Set the length for the task explicitly: “a one-line answer”, “table only”, “no introduction or conclusion”. In automation also set a technical limit on output length, but leave a margin, or the answer will be cut off mid-sentence. A short answer in exactly the needed form is almost always both cheaper and more useful."
  ]
 ],
 "walk": {
  "title": "Walkthrough: estimating the cost of processing incoming emails",
  "task": "The purchasing team wants a model, via the API, to read incoming supplier emails and return a short card: supplier, gist, deadline, whether action is needed. There are many emails every day. You need to estimate costs before launch and avoid an unexpected bill a month later.",
  "steps": [
   [
    "Take a real sample",
    "We export twenty to thirty emails from a typical week, including long threads and emails with embedded tables. The average estimate “an email is half a page” is dangerous here: in purchasing, long threads with quotes are the norm. The sample must reflect the real flow, or the estimate will be optimistic."
   ],
   [
    "Measure input and output",
    "We run the sample through the API with a draft prompt and record actual usage from the usage field: how many tokens went on instructions, how many on the email and how many on the answer. It is immediately clear that most of the input is the email itself, while the instructions are the same for every request and can be cached. The output card is short if the format is strictly defined."
   ],
   [
    "Shrink the input",
    "We add pre-cleaning: remove quotes of earlier emails, signatures and footers. We run the same sample again and compare two things: token usage and card quality. If after cleaning the model stopped seeing a deadline that was only in a quoted email, we soften the cleaning and keep the last quoted message."
   ],
   [
    "Calculate the month with a formula",
    "We plug the measured averages into the formula from the lesson: input tokens times the input price, plus output tokens times the output price, all multiplied by the number of emails per month. Prices come from the provider’s current price list on the date of the calculation. Separately we calculate the worst case: the longest emails in the sample multiplied by peak-month volume."
   ],
   [
    "Check on a pilot",
    "We run a pilot on a limited flow and log usage for every request. After a week we compare actual figures with the estimate. If costs are higher, we look for the cause in the logs: retries after format errors, unexpectedly long emails, caching broken by a changing part at the start of the prompt. Only after reconciling do we widen the flow."
   ]
  ]
 },
 "faq": [
  [
   "How many tokens are in a page of text?",
   "It depends on the specific model’s tokenizer and on the text itself: tables, numbers, rare terms and code split into more tokens than ordinary prose, and many languages use more tokens than English. So general guidelines are only good for a ballpark. For decisions, measure: run a few of your typical documents through the provider’s token counter or the API and look at actual usage."
  ],
  [
   "Is it cheaper to write prompts in English?",
   "In tokens, English is usually more compact, but the saving is often smaller than it seems. If the data and the answer are in another language, they account for most of the tokens, not the instruction. Translating the instruction adds risk: terms may lose nuance and the answer may pick up calques. A sensible approach is to write the instruction in whichever language lets you state the task most precisely, and check quality on your own examples."
  ],
  [
   "Why does an answer sometimes stop mid-word?",
   "Most likely the model hit the output length limit: in the API that is your setting, in chat a service restriction. The model doesn’t know in advance that it will be stopped, so the text breaks off in the middle. In chat you can ask it to continue from where it stopped. In automation, raise the limit or split the task into parts, and check the stop-reason field the API returns with the answer."
  ]
 ]
}, "en");
