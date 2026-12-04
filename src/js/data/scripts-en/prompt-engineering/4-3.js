/* English lesson script and theory: prompt-engineering-4-3 (translation of data/scripts/prompt-engineering/4-3.js; q — check questions). */
Content.script("prompt-engineering-4-3", {
 "lead": "The third large group of tasks is transformation: translating a text, rewriting it in another style, turning it into another format. Models are strong here but easily lose meaning, terms and the right tone. This lesson shows how to set up a transformation so that exactly what you asked for changes and everything else is preserved.",
 "hook": "You asked for a manual to be translated for foreign partners. The translation reads smoothly, but your product name was translated literally, internal terms sound different every time, and a safety warning turned into gentle advice. And a request to “make the text simpler” removed half the terms from a contract.",
 "learn": [
  "Set up translation with a glossary, an audience and rules for what isn’t translated",
  "Rewrite a text in another style while keeping facts and mandatory elements",
  "Turn text into a table, list or JSON and check that nothing was lost"
 ],
 "s": [
  [
   "What changes, what stays",
   "Every transformation starts with two lists: what must change and what must remain. In translation the language changes, but meaning, terms, numbers, names and degree of strictness are preserved. In a style change the tone changes, but the facts are preserved. Give the model both lists explicitly. Without the second, it may “improve” the text where you didn’t ask it to."
  ],
  [
   "Translation for a reader",
   "A good translation depends on who will read it. A technical specialist, a customer with no background, a lawyer — each needs a different register. State the audience and purpose: “Translate into Spanish for distributor partners who will use this manual to train sales staff.” Then the model chooses appropriate vocabulary instead of just swapping words."
  ],
  [
   "A glossary",
   "Company terms, product names and set expressions must be translated the same way in every text. Give a glossary right in the prompt: the source term and its translation or a “do not translate” note. Without a glossary, the model chooses a translation afresh each time, and the partner reads three different words for one feature. A glossary is the main tool for consistency in translation."
  ],
  [
   "Numbers, units, formats",
   "Translation changes the formats of dates, numbers, currencies and units of measurement. Decide what to do: leave them as they are or convert to the reader’s country standard. Say so explicitly. Be especially careful with amounts and deadlines: the model must not convert currency or units unless you gave it a rate and asked. It is better to keep the original value than to get a plausible but wrong conversion."
  ],
  [
   "Changing style without losing facts",
   "A request to “make it simpler” or “make it friendlier” is dangerous for texts containing obligations. The model may drop a proviso or soften a requirement. List what must not be lost: all terms, deadlines, amounts, warnings. And after rewriting, ask for a separate check: are all the terms of the original present in the new text? This is especially important for contracts, instructions and medical texts."
  ],
  [
   "Style from a sample",
   "Style is hard to describe in words and easy to show. Give one or two short fragments in the desired style and ask for the text to be rewritten the same way. Say what to take from the sample — sentence length, how the reader is addressed, level of formality — and what not to copy: the sample’s facts and topics. The model then carries over the manner, not the content."
  ],
  [
   "Text into structure",
   "You often need to turn free text into a table, a list of steps or JSON: an instruction into a checklist, an email with terms into a table, a product description into listing fields. Specify the exact structure: columns, fields, order. Ask it not to add information that isn’t in the text and to leave cells empty where there is no data. Structure makes information convenient, but it mustn’t add to it."
  ],
  [
   "Checking by reversing",
   "A good way to check a translation or a rewrite is the reverse transformation. Translate the result back into the source language in a separate request and compare with the original: lost or distorted places show up immediately. For structure, ask for connected text to be reconstructed from the table and compare whether everything is there. This doesn’t replace a native speaker for important texts, but it catches gross errors."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A translation prompt with a glossary",
   "text": "Translate the manual in the <text> tag into Spanish.\nReader: distributors who train sales staff.\nTone: clear, instructional, no marketing.\nGlossary (strict):\n  “Smart Mode” → Modo Inteligente\n  “EasyStart” → do not translate\nDon’t convert numbers, dates or units.\nTranslate safety warnings just as strictly.\nIf a phrase is ambiguous, list it at the end."
  },
  {
   "kind": "split",
   "title": "A dangerous and a safe style change",
   "bad": "Rewrite the contract terms to be simpler and friendlier.",
   "good": "Rewrite the contract terms in plain language for the customer.\nKeep every term, deadline, amount and exception.\nDon’t soften obligations: “must” stays an obligation.\nAt the end, list the original’s terms and show where each appears in the new text.",
   "note": "A list of what mustn’t be lost and a final check protect against “simplifying” away the meaning."
  },
  {
   "kind": "flow",
   "title": "A reliable text transformation",
   "steps": [
    "Write down what changes and what stays",
    "Set the reader, glossary and formats",
    "Get the result",
    "Check by reversing or reconciling"
   ]
  }
 ],
 "cs": {
  "title": "Example: a device manual for partners abroad",
  "before": "A request to “translate into Spanish”. The product name was translated literally, terms differed in every section, and an overheating warning was softened into advice.",
  "after": "Reader and purpose, a ten-term glossary, a rule not to touch units and numbers, strict translation of warnings, a list of ambiguous phrases for checking.",
  "result": "The translation is consistent across all sections, warnings kept their force, and ambiguous places were flagged in advance for a native speaker."
 },
 "err": [
  "Not providing a glossary and getting different translations of one term in different places",
  "Asking to “simplify” a legal or technical text without a list of what must not be lost",
  "Letting the model convert currency and units without data or an explicit request",
  "Publishing an important translation without a native-speaker check or a back-translation"
 ],
 "why": "A model strives to make text smooth and natural, and the same tendency makes it smooth over terms, provisos and strict wording. An explicit list of what is preserved, a glossary and rules for numbers limit its freedom where freedom does harm. A reverse check makes losses visible.",
 "q": [
  [
   "What is the main tool for consistent terminology in translation?",
   [
    "A low temperature for translation",
    "Translating one sentence per request so the model doesn’t mix up the context of terms",
    "A request to translate formally and consistently",
    "A glossary of terms and their translations given in the prompt"
   ],
   3,
   "Without a glossary the model chooses a translation afresh each time."
  ],
  [
   "Why is “make the contract simpler and friendlier” risky?",
   [
    "The model may drop provisos or soften obligations",
    "Models can’t write simply",
    "Friendly texts come out too long for a contract and don’t fit the template",
    "The model will refuse to alter legal text"
   ],
   0,
   "List what must be kept and ask for a final check against the original’s terms."
  ],
  [
   "How should the model treat amounts in another currency during translation?",
   [
    "Convert them at a plausible rate for the document’s date and show the new amount instead",
    "Keep the original values unless you give a rate and ask for conversion",
    "Round them",
    "Write the currency out in words without figures"
   ],
   1,
   "A plausible but wrong conversion is worse than the original value."
  ],
  [
   "What is a quick way to catch gross errors in a translation?",
   [
    "Ask the model to rate its own translation",
    "Read only the first paragraph: if it’s right, the rest has been translated just as well",
    "Translate it back in a separate request and compare with the original",
    "Compare the length of the translation and the original"
   ],
   2,
   "A back-translation reveals lost or distorted places, though it doesn’t replace a native speaker for important texts."
  ]
 ]
}, "en");
