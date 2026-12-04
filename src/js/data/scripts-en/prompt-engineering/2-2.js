/* English lesson script and theory: prompt-engineering-2-2 (translation of data/scripts/prompt-engineering/2-2.js; q — check questions). */
Content.script("prompt-engineering-2-2", {
 "lead": "When a model’s answer needs to be processed rather than read — loaded into a spreadsheet, a CRM, a script or the next step of a chain — free text won’t do. You need structured data: JSON or a table with fixed columns. In this lesson we look at how to describe such a structure so it comes out the same from request to request, and how to check the result.",
 "hook": "You extract the name, company, request and deadline from customer emails to move them into a spreadsheet. The model answers differently every time: a list, then a paragraph; it calls the field “Company” one time and “Organization” the next; it writes the date in words, then in numbers. Moving data into the spreadsheet becomes the manual work you brought the model in to avoid.",
 "learn": [
  "Describe a JSON schema: fields, types, allowed values and a rule for missing data",
  "Get tables with fixed columns that paste cleanly into Excel or Google Sheets",
  "Check a structured answer and know when to use structured output mode in the API"
 ],
 "s": [
  [
   "JSON or a table: which to choose",
   "JSON is a text data format made of key–value pairs that almost any program understands. It suits nested data, such as an order with several items, or answers read by code. A table is convenient when a person looks at the result or it goes into a spreadsheet: each row is an object, each column a field. Choose the format based on who will read the result."
  ],
  [
   "A schema instead of a wish",
   "Asking to “return it as JSON” gives you JSON, but slightly different each time. Describe a schema: exact field names, the type of each — string, number, boolean, list — and what it should contain. For example: “deadline — a date in YYYY-MM-DD format.” It is easiest to show an empty sample object with these fields and a short note on each."
  ],
  [
   "Allowed values",
   "If a field is a category, list all the options: “priority — one of: high, medium, low.” Otherwise the model will invent “urgent”, “very important” and “moderate”, and grouping such data becomes impossible. The same goes for dates, currencies and units: one format, stated explicitly. Fixed values turn the model’s answer into data you can count and filter."
  ],
  [
   "What to do with missing data",
   "Real emails often lack something: a deadline, a phone number, a company name. Without a rule, the model either skips the field or invents a plausible value. Both are bad. State it explicitly: “if the data isn’t in the text, use null, don’t make it up.” Then missing information is visible at once instead of being masked by an invented date."
  ],
  [
   "Only data, no text around it",
   "A program parsing JSON is tripped up by any extra character: a preamble, an explanation, a markdown wrapper of three backticks. Add: “the answer is only a JSON object, with no text before or after.” If you need the model’s comments, give them their own field, such as notes — then they live inside the structure instead of breaking it."
  ],
  [
   "Tables for pasting",
   "For a table, set the columns in order and the cell format: “columns: Customer, Company, Request, Deadline; deadline — DD.MM.YYYY; one row per email.” A markdown table is convenient in chat, but for pasting into Excel or Google Sheets, tab- or semicolon-separated values work better. Warn the model that cells must not contain that separator or line breaks."
  ],
  [
   "Check the structure",
   "Even with a good schema the model occasionally slips: misses a comma, renames a field, mixes up a type. If the answer goes into a program, check it automatically — does the JSON parse, are all fields present, are the values allowed. On an error, you can send the model its answer along with the error text and ask it to fix it. This doesn’t replace manual spot-checks of the content."
  ],
  [
   "Structured output mode",
   "The OpenAI, Anthropic and Google APIs have modes in which the model’s answer is forced to match a given JSON schema. The exact names and settings change, so check the current documentation for your model. Such a mode guarantees the form but not the correctness of the content: the model can still extract a value wrongly. Field descriptions and the rule for missing data are still needed."
  ]
 ],
 "sx": [
  [
   "A field for reasoning",
   "If extraction requires thought, for example determining priority from the tone of an email, you can add a reasoning field to the schema before the field with the decision. The model first justifies briefly, then picks the value — the step-by-step technique covered in detail in the next module, built into the structure. Field order matters: the justification must come before the conclusion."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A JSON schema in a prompt",
   "text": "Extract data from the email. The answer is only JSON, no text around it.\n{\n  \"client_name\": \"string\",\n  \"company\": \"string\",\n  \"request\": \"string, the gist in up to 15 words\",\n  \"priority\": \"one of: high, medium, low\",\n  \"deadline\": \"date YYYY-MM-DD\"\n}\nIf the data is not in the email, use null; do not make it up."
  },
  {
   "kind": "split",
   "title": "Asking for JSON vs. a described schema",
   "bad": "Pull the main information out of the email and return it as JSON.",
   "good": "Return only JSON with fields:\nclient_name, company — strings;\npriority — one of high, medium, low;\ndeadline — YYYY-MM-DD.\nNo data — null.",
   "note": "Without a schema every answer is a new format. With one, the data is consistent."
  },
  {
   "kind": "table",
   "title": "What to specify for a structured answer",
   "head": [
    "What to specify",
    "Example"
   ],
   "rows": [
    [
     "Field or column names",
     "client_name, company, deadline"
    ],
    [
     "Value type and format",
     "Date YYYY-MM-DD, number without spaces"
    ],
    [
     "Allowed values",
     "priority: high, medium, low"
    ],
    [
     "Rule for missing data",
     "Not in the text — null"
    ],
    [
     "Answer wrapper",
     "Only JSON, no text before or after"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: website leads into a CRM",
  "before": "The prompt “Analyze the request and pick out the key points” produced readable text, but it was moved into the CRM by hand, and fields and date formats varied from request to request.",
  "after": "A JSON schema was defined with fixed field names, a list of values for request type, a date format and a null rule for missing data. An automatic structure check was added.",
  "result": "Requests load into the CRM without manual copying. Empty fields are visible at once, and the manager asks the customer exactly about those."
 },
 "err": [
  "Asking for “JSON” without a schema — field names and formats change each time",
  "Not listing allowed values for categories — the data can’t be grouped",
  "No rule for missing data — the model skips the field or invents a value",
  "Assuming structured output mode guarantees correct content"
 ],
 "why": "A schema removes from the answer all the decisions the model would otherwise make itself: what to call a field, how to write a date, what to do when data is missing. What remains is one job — finding the values in the text. And an explicit format makes the answer checkable by a program, not just by eye.",
 "q": [
  [
   "Why list the allowed values of a category field, such as priority?",
   [
    "Otherwise the model invents its own wording and the data can’t be grouped",
    "So the model’s answer is shorter",
    "JSON requires it: without a list of values the field counts as invalid and is dropped",
    "The model makes fewer JSON syntax errors"
   ],
   0,
   "Fixed values turn the answer into data you can count and filter."
  ],
  [
   "What rule should you set for data that isn’t in the text?",
   [
    "Let the model guess a plausible value",
    "Use null and don’t make anything up",
    "Skip the field entirely",
    "Write unknown in capital letters in every field"
   ],
   1,
   "A null shows missing information at once instead of hiding it behind an invented value."
  ],
  [
   "Why ask for “only JSON, no text before or after”?",
   [
    "To save tokens on polite introductions",
    "Models write better JSON that way: without surrounding text they get brackets and quotes wrong less",
    "Any extra text or wrapper can break the program that parses the answer",
    "That way the model doesn’t show its reasoning"
   ],
   2,
   "If you need comments, give them their own field inside the structure."
  ],
  [
   "What does structured output mode in the API guarantee?",
   [
    "That every value in the answer is correct and verified",
    "That the model won’t invent any value in any field",
    "That the answer is shorter",
    "That the answer matches the given schema in form"
   ],
   3,
   "The form is guaranteed, but values can still be extracted wrongly — checks are still needed."
  ]
 ]
}, "en");
