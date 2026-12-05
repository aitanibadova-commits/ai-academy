/* English lesson continuation (+5 min): ai-foundations-2-4 (translation of data/ext/ai-foundations/2-4.js). */
Content.ext("ai-foundations-2-4", {
 "s": [
  [
   "A table for a person and for a program",
   "The format depends on where the result will go. A markdown table in chat is easy to read, but pasted into a spreadsheet it often becomes a single column. If the result must go into a spreadsheet, ask for tab-separated values: such text usually pastes straight into cells. Be careful with CSV in locales where the decimal separator is a comma: separate fields with semicolons there. For programs and automation, choose JSON with a schema."
  ],
  [
   "Show one filled-in record",
   "A schema description sets the rules, and a filled-in record shows how they look in practice. Add one object with placeholder data to the prompt and, if it matters, a second with empty values showing how null and an empty list are written. This is the few-shot technique applied to data: the model reproduces a format it sees far more accurately than one described to it. Make the data in the example obviously placeholder so it doesn’t leak into real records."
  ],
  [
   "An “other” category is a must",
   "If the list of allowed values has no option for an unforeseen case, the model will squeeze such cases into the nearest category and you won’t notice. Add a value like OTHER or UNCLEAR to every list, with a field next to it for a short explanation. Then regularly look at what lands there. If many similar records pile up in “other”, that is a signal to create a new category. If there are almost none, the list covers reality."
  ],
  [
   "Variable-length lists",
   "Many fields are lists by nature: meeting participants, items in an order, risks in a contract. Define an array for them and rules: what an empty array means versus null, whether there is an upper limit and in what order to list items. For example: “risks — an array of objects, no more than the five most significant, by descending importance; an empty array if no risks are found; null if the document has no risk section.” Without such rules the model sometimes glues items into one string and sometimes lists everything."
  ],
  [
   "Quotes and line breaks inside values",
   "JSON breaks most often not on structure but on content: straight quotes in a customer quote, a line break inside a comment, a backslash in a file path. Providers’ strict output modes solve this at the generation level. If you work without them, remind the model to escape special characters inside strings and not use line breaks in values. And in any case parse the result with a program rather than checking by eye: such an error is easy to miss visually."
  ],
  [
   "Structure for people is output too",
   "Structured output isn’t only for machines. A weekly report, a customer profile, an incident review — all benefit from a constant structure with the same headings and section order. Give a template with headings and blank spaces, and the model will fill it in rather than inventing the form anew. Readers find what they need faster when sections are always in the same places, and you can easily compare reports from different weeks."
  ]
 ],
 "walk": {
  "title": "Walkthrough: website leads into the sales team’s spreadsheet",
  "task": "Leads from the website form arrive as free text: customers write however they like, some mention a budget, some don’t. Managers want to see them in a shared spreadsheet with consistent columns to assign and track them. The model needs to be set up so its output pastes into the spreadsheet without manual fixes.",
  "steps": [
   [
    "Start with the consumer",
    "We ask the managers which columns they work with: name and contact, company, what is needed, urgency, budget, how they heard about us. The schema is built around how the data will be used, not around what can be extracted. Extra fields only increase the chance of errors and the time spent checking."
   ],
   [
    "Set types and value lists",
    "For each column we define a rule: urgency — one of HIGH, NORMAL, LOW, UNCLEAR; budget — a number without spaces, or empty if not stated; source — from the list of channels plus OTHER. For urgency we describe signs: a specific date within the next few days means HIGH. Without signs the model will judge urgency by the tone of the message."
   ],
   [
    "Add an example and rules for blanks",
    "We show one filled-in row with placeholder data and one where the customer said nothing about budget or timing. Separately we spell out: don’t guess the company from the email address, don’t turn “a couple of hundred thousand” into an exact number — leave it empty and put the original phrase in the comment column."
   ],
   [
    "Choose the paste format",
    "Since the result is pasted into a spreadsheet, we ask for one line per lead, values separated by tabs, fixed column order, no headers and no explanations. We test pasting three leads: did everything land in its cells, did columns shift because of a line break inside a comment?"
   ],
   [
    "Test on a sample",
    "We take twenty real leads, including the most chaotic ones, and check the result against the text by hand. We see where the errors are: urgency, budget, source. Errors of one type are fixed by refining the rule or adding an example. We agree that rows with UNCLEAR and a comment are reviewed by a manager before being taken on."
   ]
  ]
 },
 "faq": [
  [
   "Which to choose: JSON, XML or a table?",
   "For automation and integrations, JSON: almost every program understands it, and providers offer strict schema-based output modes. XML-like tags are handy inside a prompt for marking up input and separating parts of the answer, such as analysis and conclusion. For moving data into a spreadsheet, tab-separated values are simplest. The choice is determined not by the model but by who will use the result and how."
  ],
  [
   "What if the model adds explanations or a wrapper to the JSON?",
   "First strengthen the instruction: “The answer is only a JSON object; the first character is an opening curly brace; no explanations or code markup.” In the API use strict output mode, or, if the model supports prefill, start the answer with an opening brace. Also make the parser tolerant: let it cut out the object from the first opening brace to the last closing one. But if explanations appear regularly, fix the prompt, not just the parser."
  ],
  [
   "Can I get structured output in an ordinary chat?",
   "Yes. The same techniques work in chat: field descriptions, value lists, a filled-in example and a requirement to output only data. There are fewer guarantees than in the API with strict mode, so check the result at least by sampling when moving it into a spreadsheet or system. For regular work, save the prompt with the schema in a project or template so you don’t rebuild it each time."
  ]
 ]
}, "en");
