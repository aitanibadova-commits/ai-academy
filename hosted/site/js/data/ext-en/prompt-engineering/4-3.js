/* English lesson continuation (+5 min): prompt-engineering-4-3 (translation of data/ext/prompt-engineering/4-3.js). */
Content.ext("prompt-engineering-4-3", {
 "s": [
  [
   "Localization, not just translation",
   "Sometimes a text needs not just translating but adapting to another country: examples, units, holidays, customary forms of address. This is called localization. Tell the model which elements may be adapted and which may not. An example with the local currency — yes; legal terms — not without a lawyer. And ask it to mark every adaptation so you can see where the text departs from the original."
  ],
  [
   "Long documents in parts",
   "A long document is best translated section by section, passing the same glossary and a short note about the document with every request. The model doesn’t tire in the middle and doesn’t forget terms. After all parts are translated, check consistency in a separate request: are terms translated identically, are there repetitions at the joins between sections? The glossary can be extended as you go if new terms appear."
  ],
  [
   "Tone across cultures",
   "The same degree of politeness sounds different in different languages. A direct email in one language may seem harsh in an English business context, and English formality may feel cold in another. If tone matters, describe not just “polite” but the situation: “A long-standing partner, a warm relationship, an email with unpleasant news.” The model will then choose a tone suited to the target language."
  ],
  [
   "Register for different channels",
   "The same material is often needed in several versions: a blog article, a short post, an email to customers, a message in a work chat. This is also a style transformation. Give the model the source and descriptions of the channels: length, tone, what matters to the reader. Ask it to keep the key facts in every version and check their list at the end, so no version loses an important proviso."
  ],
  [
   "Formats for programs",
   "When the result of a transformation is read by a program — JSON for a system, a table for import — the format must be flawless. Give an exact schema, a filled-in example and a rule for empty values. Check the result with a program: is the JSON valid, are all required fields present, are there no extra ones. If the model regularly gets the format wrong, use the API’s structured output features where available."
  ],
  [
   "When you need a human translator",
   "Models translate well, but for some texts the cost of an error is too high: contracts, medical instructions, texts published on the company’s behalf, marketing with wordplay. Here the model saves time on the draft, and a professional translator or native speaker checks the final version. Good practice is to give them the glossary and the list of ambiguous places along with the translation."
  ]
 ],
 "walk": {
  "title": "Walkthrough: product listings for a new market",
  "task": "An online store is entering another country’s market and wants to translate and adapt several hundred product listings: name, description, specifications. The listings are stored in a spreadsheet, and the result must go back into the spreadsheet in the same format.",
  "steps": [
   [
    "Glossary and rules",
    "First we draw up a glossary: brand names aren’t translated, key specifications are translated according to an agreed list, units are converted to local ones if those are customary there — but only by formula, not by eye. We write tone rules for descriptions: lively but without exaggerations absent from the original. This block is shared by all listings."
   ],
   [
    "A trial batch",
    "We translate twenty listings from different categories and show them to a native speaker. They flag poor terms, overly literal phrases and places where the description sounds unnatural. Their remarks become rules and additions to the glossary. A trial batch is cheaper than fixing hundreds of listings after launch."
   ],
   [
    "A strict format",
    "Each listing goes to the model as a set of fields, and we require JSON back with the same fields, translated according to the rules. The model doesn’t touch numbers and units: conversion, if needed, is done with a spreadsheet formula before translation. A program checks every answer: are all fields present, are none empty where the original had text?"
   ],
   [
    "Batch processing",
    "We process listings one at a time or in small batches, always with the same glossary and rules. We log the source and result for each listing. If the model returns an invalid format for some product, the request is retried automatically, and after two failures the listing is set aside for manual handling."
   ],
   [
    "Spot-checking",
    "After processing, a native speaker checks a random sample from each category, and we check term consistency automatically: we search for any forbidden translation variant appearing instead of the glossary one. Errors found are fixed and, if systematic, the rules are refined and the affected listings reprocessed."
   ]
  ]
 },
 "faq": [
  [
   "Why does the model translate one word differently in different places?",
   "Because it chooses a translation from context each time, and without an explicit rule the variants diverge. The solution is a glossary in every request and a consistency check after translation. For long texts, it helps to ask the model to list at the end all the term translations it used: discrepancies are then visible immediately."
  ],
  [
   "Can I translate into several languages in one request?",
   "You can, but quality is usually higher if each language is a separate request with its own glossary and notes. One big request more easily loses details and mixes up terms between languages. If there are many languages, make a prompt template where the language and glossary are variables, and run it separately for each language."
  ],
  [
   "How can I make a text simpler without losing meaning?",
   "Ask for the language to be simplified, not the content: shorter sentences, clearer words, terms with explanations. Explicitly list what must remain: terms, numbers, warnings. And ask for a reconciliation at the end: a list of the original’s key statements with where each appears in the new text. If something isn’t on the list, you will see it."
  ],
  [
   "The model adds things to the translation that weren’t in the original. Why?",
   "A model strives to make text smooth and sometimes adds connectives, explanations or marketing words. Say directly: don’t add information or judgments that aren’t in the original; if an explanation is needed for clarity, put it separately at the end. A back-translation quickly shows where extras appeared."
  ]
 ]
}, "en");
