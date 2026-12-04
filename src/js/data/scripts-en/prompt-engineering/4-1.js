/* English lesson script and theory: prompt-engineering-4-1 (translation of data/scripts/prompt-engineering/4-1.js; q — check questions). */
Content.script("prompt-engineering-4-1", {
 "lead": "Shortening a long text and pulling out what you need are the two most common work tasks for a model. They seem simple, but “summarize this” gives a retelling for nobody, and “find what’s important” gives a random set of facts. This lesson shows how to set up summarization for a reader and turn extraction into a reliable, schema-based process.",
 "hook": "You asked a model to shorten a thirty-page report. The result is a neat page that mentions a bit of everything but lacks the main conclusion people read the report for. And when you asked it to pull order numbers and the gist of the problem from a hundred customer emails, some emails disappeared and a few order numbers turned out to be invented.",
 "learn": [
  "Set up a summary for a specific reader, purpose and length",
  "Extract data from text into a defined schema, marking missing values",
  "Check summaries and extracted data for omissions and distortions"
 ],
 "s": [
  [
   "A summary for whom",
   "A good summary starts with the question of who will read it and what they will do next. A manager needs conclusions and decisions, a team member needs tasks and deadlines, a newcomer needs context and terms. Tell the model: “Shorten the report for a director deciding whether to continue the project.” This wording immediately cuts details that don’t affect the decision and brings forward what matters to the reader."
  ],
  [
   "Length and form",
   "Set the length concretely: a number of words, bullet points or paragraphs. Everyone understands “short” differently. Set the form too: running text for an email, bullet points for quick reading, a table for comparison. A useful technique is to ask it to start with a one-sentence main conclusion and then give details. Even if the reader stops at the first line, they take away the essentials."
  ],
  [
   "A focused summary",
   "Sometimes you need not a general retelling but a summary for a specific question. For example, from meeting minutes — only decisions and owners; from reviews — only complaints about delivery. Say what to focus on and what to skip. Focus makes a summary shorter and more useful, but warn the model not to fill in facts if the text says nothing on your question."
  ],
  [
   "Extraction is a schema",
   "Extraction differs from summarization in that you know in advance which fields are needed. Describe them as a schema: field name, type, allowed values, example. Order number — a string of digits. Topic — one of five categories. Amount — a number or empty. The more precise the schema, the less the model has to guess, and the easier it is to load the result into a spreadsheet or system."
  ],
  [
   "Empty beats invented",
   "The main rule of extraction: if a value isn’t in the text, the field stays empty or is marked “no data”. Say so directly, or the model will insert a plausible value. An order number that looks real but doesn’t appear in the email is worse than a gap: nobody notices it until the customer calls again. Empty fields honestly show where manual work is needed."
  ],
  [
   "A quote for an important field",
   "For fields where an error is costly, ask for a short quote from the source next to the value. The amount and the line where it is mentioned. The deadline and the phrase from the contract. A quote lets you check the value in a second, and automatically: a program can confirm the quote really is in the text. If it isn’t, the value is suspect."
  ],
  [
   "Long texts in parts",
   "When the text is very long or there are many documents, process them in parts. First each part separately — summary or extraction — then merge the results with a second request. The model doesn’t lose details in the middle of an enormous text, and you can check each part. For extracting from many emails, one email per request works well — it is more reliable than a hundred at once."
  ],
  [
   "Checking the result",
   "Check a summary for two errors: losing something important and distorting meaning. Take a couple of key facts from the original and find them in the summary. Check extraction by sampling: compare ten random records with the source, and look separately at empty fields and unusual values. If errors repeat, refine the schema or examples rather than just rerunning."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A summary for nobody vs. a summary for a decision",
   "bad": "Summarize this report.",
   "good": "Shorten the report for a director deciding whether to continue the project.\nFirst line — the main conclusion.\nThen up to five points: results, risks, what needs deciding.\nOnly facts from the report, no opinions of your own.",
   "note": "Reader, purpose and form turn a retelling into a document that supports a decision."
  },
  {
   "kind": "code",
   "title": "An extraction schema for a customer email",
   "text": "Extract these fields from the email in the <email> tag as JSON:\n- order_id: order number, digits only, or null\n- topic: one of [delivery, payment, quality,\n  return, other]\n- problem: the gist of the problem, up to 20 words\n- amount: amount as a number, or null\n- quote_amount: the verbatim phrase with the amount, or null\nIf a value isn’t in the email, use null. Don’t guess."
  },
  {
   "kind": "table",
   "title": "Summary vs. extraction: the difference",
   "head": [
    "",
    "Summary",
    "Extraction"
   ],
   "rows": [
    [
     "Result",
     "Connected text or bullet points",
     "Fields by schema"
    ],
    [
     "What to specify",
     "Reader, purpose, length",
     "Fields, types, values"
    ],
    [
     "Main risk",
     "Losing the main point",
     "Invented values"
    ],
    [
     "How to check",
     "Key facts of the original",
     "Sampling and empty fields"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a week of customer emails",
  "before": "A hundred emails in one request asking to “pull out order numbers and problems”. Some emails were skipped, several numbers invented, topics named any which way.",
  "after": "Each email is processed separately against a schema with five topics, empty values instead of guesses and a quote for the amount. Then a separate request summarizes all the records.",
  "result": "The table is complete and checkable: empty fields show where manual work is needed, and the manager’s summary rests on counted data."
 },
 "err": [
  "Asking for a “summary” without saying who will read it and why",
  "Setting length with words like “short” or “detailed” instead of a number of words or points",
  "Not allowing empty values in extraction — and getting plausible inventions",
  "Sending a hundred documents in one request instead of processing them in parts"
 ],
 "why": "A summary is always a selection, and without a reader and purpose the model selects at random. An extraction schema turns free text into a set of narrow questions, each of which is either answered or not. Permission to leave a field empty, plus quotes, removes the incentive to fill gaps with plausible guesses.",
 "q": [
  [
   "What most improves a summary request?",
   [
    "Asking it to be shorter",
    "Saying who will read it and what decision they will make",
    "Asking for a formal tone and a business style of writing",
    "Ask it to bold the key points"
   ],
   1,
   "Reader and purpose determine what the summary keeps and what it cuts."
  ],
  [
   "The value isn’t in the email. What should the extraction return?",
   [
    "The most likely value",
    "A value from a similar email",
    "An empty field or “no data”",
    "The template’s default value"
   ],
   2,
   "An invented value that looks real is worse than an honest gap."
  ],
  [
   "Why ask for a quote next to an important field such as the amount?",
   [
    "Quotes make the table look prettier and fuller for a manager",
    "It forces the model to write more and fill in all the other fields more carefully",
    "Without a quote the model will leave the field empty",
    "The value can be checked in seconds, even automatically"
   ],
   3,
   "If the quote can’t be found in the text, the value is suspect."
  ],
  [
   "How should you process a hundred customer emails?",
   [
    "One email per request (or small batches), then merge",
    "All hundred in one request to save time and get the big picture at once",
    "A sample of ten emails, the rest by analogy",
    "Ask the model to skim them all and pick out the gist of each"
   ],
   0,
   "Processing in parts prevents lost details and makes each result checkable."
  ]
 ]
}, "en");
