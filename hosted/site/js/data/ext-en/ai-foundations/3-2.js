/* English lesson continuation (+5 min): ai-foundations-3-2 (translation of data/ext/ai-foundations/3-2.js). */
Content.ext("ai-foundations-3-2", {
 "s": [
  [
   "A supporting quote for every field",
   "A strong technique that dramatically speeds up checking is to ask for a short verbatim quote from the document next to each value, showing where it came from. For example, an “amount” field and next to it an “amount_source” field with the line “Total due: 84,000.00”. The reviewer doesn’t need to scroll through the whole invoice: they see the value and its basis. Most importantly, the quote can be found in the document text with an ordinary string search. If it isn’t found, the model paraphrased or invented, and the record automatically goes for review."
  ],
  [
   "Raw and normalized values",
   "When a model both reads a value and converts it to a format at the same time, two kinds of errors mix and it is unclear where the failure is. Separate the steps right in the schema. First a field with the original spelling as in the document: “fifth of September”, “1,250,000.00 USD”. Then a field with the normalized value: a date in year-month-day format, an amount as a number. Normalization of simple formats can then be rechecked with code by comparing the two fields. If they differ, you can see that the model read correctly but slipped when converting, which one rule fixes."
  ],
  [
   "Three kinds of empty value",
   "An empty field can mean different things, and for the process that matters. The value isn’t in the document: for example, a sole trader has no company registration number. The value is there but unreadable: a blurry scan, a cut-off edge. The value is there but ambiguous: two different amounts in different places. If all of these become one null, you lose the hint about what to do next. Add a reason for emptiness from a short list: “absent”, “unreadable”, “ambiguous”. The first is normal, the second means requesting the original, the third goes to a person."
  ],
  [
   "Document type first, then fields",
   "A real folder rarely contains only invoices. There are also delivery notes, contracts, cover letters and random files. If you run the invoice schema on everything, the model will dutifully find an “amount” and “date” even in a letter, and you will get plausible garbage. So as the first step ask only to determine the document type from a list with an “other” option. Then each type goes to its own schema, and “other” goes to a separate folder for review. Classification is a short, cheap task, and it removes whole classes of extraction errors."
  ],
  [
   "Hard cases as examples in the prompt",
   "Examples in an extraction prompt should be chosen for difficulty, not beauty. One example where a field is honestly empty with the reason “absent”. One where the document has two dates and the right one is chosen by rule. One where the amount in words differs from the amount in figures and confidence is set to low. Simple cases the model handles correctly anyway, while on hard ones without a model to follow it improvises every time. Take examples from anonymized documents and change them when quality control reveals a new type of error."
  ],
  [
   "Schema versions and reruns",
   "A schema evolves: a new field appears, a source rule gets refined. To keep this from breaking the process, give the schema a version number and record it in every record along with the file identifier. After any change, rerun the same control sample on which you measured accuracy and compare field by field. Sometimes refining one field throws off a neighboring one: the model starts confusing the invoice date with the contract date. Don’t redo old records blindly; decide explicitly whether to rerun them or keep them marked with the old version."
  ]
 ],
 "walk": {
  "title": "Walkthrough: return requests from emails into a table",
  "task": "An online store receives return requests by email in free form. Every day they need to become a table for the warehouse: order number, item, reason for return, the customer’s preferred resolution and contact. Emails are written any which way, sometimes without an order number, sometimes covering several items at once.",
  "steps": [
   [
    "Describe the schema",
    "We start with fields and rules. Order number — a string as written in the email; a reason for emptiness is mandatory. Return reason — a list: defect, wrong size, not as described, changed mind, other. Preferred resolution — also a list: refund, exchange, not stated. One record is one item, so an email with three items gives three rows with a shared email identifier."
   ],
   [
    "Write the prompt with samples",
    "The prompt contains the schema, selection rules and three samples: an ordinary email, an email without an order number and one where the customer first asks for an exchange but writes “better just refund me” at the end. For the last case the rule is: take the last clearly stated wish and quote it. For each value we ask for a quote from the email, and at the end a confidence rating per record: high or low."
   ],
   [
    "Run on a control sample",
    "We take twenty real emails from last month, label them by hand and run the extraction. We compare field by field, not overall. A typical finding at this step: “not as described” and “defect” get confused when the customer writes “I got the wrong thing”. So we need a rule with an example: not as described — the item works but is the wrong one; defect — the right item, but damaged."
   ],
   [
    "Add code checks",
    "After the model we run simple checks. The order number matches the store’s format and exists in the order system. The quote for each field is found in the email text. The customer contact matches the sender’s address or is stated explicitly. Records failing any check, and records with low confidence, go to a separate tab for an operator; the rest go straight to the warehouse."
   ],
   [
    "Set up daily control",
    "In production an operator reviews the disputed tab and a few random records from the main one every day. Every error found is tagged by type: wrong reason, lost item, wrong number. Once a week we see which type is most frequent and fix the rule or sample for exactly that one. After the fix we rerun the control sample and bump the schema version."
   ]
  ]
 },
 "faq": [
  [
   "Can data be extracted from phone photos of documents?",
   "Yes: modern models read text in images. But photo quality becomes part of the schema. Add a readability field and a rule: for an unreadable fragment, don’t guess — set the reason “unreadable”. For critical fields such as amounts and bank details, check the photo against the original or ask for a retake. And watch for overexposed and cropped edges: that is where the total line most often hides."
  ],
  [
   "One big prompt for all fields or several passes?",
   "For a schema of a dozen clear fields, one pass is usually enough. It is worth splitting when fields need different attention: an invoice header is easy to extract, a forty-line item table is hard and slow. Then the first pass takes the header details, the second the line items, and code checks that the items add up to the total. Another reason to split is several documents inside one file: cut first, then extract."
  ],
  [
   "What if the model keeps inventing missing values?",
   "Check three things. Does the schema have an allowed way to say “no value” — if a field is mandatory with no empty option, the model will fill it. Is there a sample with an honestly empty field. And is a quote required: a value without a quote from the document is immediately visible as invented. Usually after these three fixes invention turns from a systemic problem into a rare case that the checks catch."
  ]
 ]
}, "en");
