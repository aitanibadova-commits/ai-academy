/* English lesson continuation (+5 min): prompt-engineering-2-2 (translation of data/ext/prompt-engineering/2-2.js). */
Content.ext("prompt-engineering-2-2", {
 "s": [
  [
   "Several objects in one text",
   "In one email a customer may mention three orders, and a meeting minute may hold ten tasks. If the schema describes a single object, the model either takes the first or glues everything into one field. Say explicitly: “return a list of objects, one per order.” And add a rule for the edge case: “if there are no orders in the text, return an empty list.” Then the program always gets a list, even of one element or none, and doesn’t break on an unexpected shape."
  ],
  [
   "Numbers and units separately",
   "A field with the value “twelve thousand dollars” or “$12,000” can’t be added to others. Separate the number from the unit: amount — a number with no spaces or symbols, currency — a currency code in a separate field. In JSON itself numbers are written as digits with a dot as the decimal separator and no thousands separators. State this in the schema, especially if source texts use a comma for decimals. The same applies to units of weight, volume and time."
  ],
  [
   "Stable field names",
   "Field names are a contract between the prompt and the program that reads the answer. Write them in Latin letters in one style, such as lower case with underscores, and don’t change them without need. If you rename a field in the prompt while a script or spreadsheet expects the old name, loading will break silently. When the structure does change, change the prompt and the program at the same time and note it in the prompt’s description."
  ],
  [
   "A quote instead of self-assessment",
   "It is tempting to add a confidence field where the model rates its own certainty. But such self-assessment reflects real accuracy poorly. A source_quote field is more useful: a verbatim fragment of the source text from which the value was taken. It can be checked mechanically — does that string exist in the email — and by eye if the value looks odd. An empty or inexact quote immediately shows the field should be rechecked."
  ],
  [
   "Quotes and line breaks inside data",
   "Text fields often contain quotation marks, line breaks and separators — everything that breaks structure. In JSON, quotes and line breaks inside a string must be escaped, and models usually get this right but occasionally slip. In semicolon-separated tables, a value containing that character is put in quotes by the format’s rules. The simplest approach is a rule: “inside fields, replace line breaks with spaces” — and check the result with a program."
  ],
  [
   "Batches instead of one huge answer",
   "If you need to process two hundred emails, don’t ask for one giant JSON. A long answer may be cut off in the middle, and then an unclosed bracket makes the whole result unusable. Process data in batches of a few records, or one record per request in an automation. Check each answer separately and rerun failed batches. Then merge the results with a program or in the spreadsheet."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a task register from meeting minutes",
  "task": "A project manager wants to keep a single task register in a spreadsheet. The source is weekly meeting minutes written by different people in free form. Each week, tasks with owners and deadlines must be extracted from the new minutes and added to the spreadsheet without retyping.",
  "steps": [
   [
    "Describe the register’s columns",
    "We start with the spreadsheet, not the prompt: which columns does the manager need? Task, owner, deadline, status, meeting date. The schema follows: task — a phrase with a verb, up to twelve words; owner — the name as in the minutes; deadline — a date YYYY-MM-DD; status — one of new, in_progress, done; meeting_date. The spreadsheet’s column names are made identical."
   ],
   [
    "Set rules for the unclear",
    "Minutes are messy, so we spell out the hard cases. A deadline “by the next meeting” is calculated from the meeting date, which we pass separately. No deadline named — null. Two owners — list the first and add the second in a notes field. A task mentioned as completed — status done. We add a source_quote field with the phrase from the minutes the record is based on."
   ],
   [
    "Ask for a list and only data",
    "We write: “return a JSON list of objects, one per task; if there are no tasks, return an empty list; the answer is only JSON, no text around it.” The minutes go in a separate block and the meeting date on a separate line. We run it on three old sets of minutes in different styles and compare with what we would have extracted ourselves."
   ],
   [
    "Check and transfer",
    "The answer is checked against a checklist: the JSON parses, every object has all fields, status is from the allowed list, dates are in the right format, the quote really appears in the minutes. In manual mode you can ask the model to convert this JSON into tab-separated rows for pasting into the spreadsheet. In automatic mode a script does it."
   ],
   [
    "Analyze discrepancies",
    "A few weeks later we look at where the register diverges from reality. For example, the model records discussions without decisions as tasks: “think about the budget.” We add a rule: “a task is only something with an action and an owner; don’t include ideas and discussions.” Each such rule is tested on old minutes so as not to break what already worked."
   ]
  ]
 },
 "faq": [
  [
   "For a spreadsheet, JSON or delimited text?",
   "If the result is pasted into a spreadsheet by hand, delimited rows are more convenient: tab or semicolon. If there is a program between the model and the spreadsheet, or you want fields checked automatically, JSON is better: it is easier to parse and validate. You can combine them: the model returns JSON, and a program or a second short step turns it into spreadsheet rows."
  ],
  [
   "The model wraps the JSON in a code block. Is that an error?",
   "For a chat it is the usual formatting and doesn’t bother a person. For a program, extra characters before and after the JSON can break parsing. There are two solutions. Ask explicitly: “no code block and no text before or after.” And, just in case, have the program cut everything before the first opening brace and after the last closing one before parsing. The second is more reliable, and the two don’t conflict."
  ],
  [
   "What about long texts inside fields?",
   "Long text in a JSON field makes checking harder and raises the risk of escaping errors. Consider whether it is needed in full. Often a summary of up to twenty words plus a number or link to the source document is enough. If the full text is needed, keep it in a separate field at the end of the object and ask for line breaks to be replaced with spaces, or handle such fields in a separate step."
  ]
 ]
}, "en");
