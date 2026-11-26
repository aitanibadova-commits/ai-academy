/* English lesson continuation (+5 min): prompt-engineering-4-1 (translation of data/ext/prompt-engineering/4-1.js). */
Content.ext("prompt-engineering-4-1", {
 "s": [
  [
   "Summarizing a correspondence",
   "A long email thread is a special case: opinions change, decisions are made and reversed. If you simply ask for a summary, the model may mix the original proposal with the final decision. Ask for a structure: what was discussed, what options there were, what was finally decided, who does what, what remains open. And add a rule: if a decision changed later, give only the latest one, noting that it was different before."
  ],
  [
   "A summary that doesn’t lie through tone",
   "Distortion happens not only in facts but in tone. A cautious “it may be worth considering” in the original becomes “recommended” in the summary. The author’s doubt is lost, and the reader takes a hypothesis for a conclusion. Ask for the original’s degree of certainty to be preserved: if the author suggests, the summary should also say “the author suggests”. This is especially important in analytics and legal texts."
  ],
  [
   "Extracting lists",
   "Sometimes you need to extract not one value but a list: every product mentioned, every deadline, every participant. Here it is easy to miss items. An explicit instruction helps: “Find every mention, including repeated ones, and number them.” And to check, you can ask in a separate request: “Are there any other mentions in the text that aren’t on this list?” The second pass often finds what was missed."
  ],
  [
   "Normalizing values",
   "People write the same thing in different ways: “by the end of the month”, “by the thirtieth”, “within two weeks”. Decide how to store the value and tell the model: dates in year-month-day format if they can be calculated, otherwise the original phrase in a separate field. Don’t make the model guess an exact date from “next week” if you didn’t give it the email’s date. It is better to keep the original phrase."
  ],
  [
   "Summarizing many documents",
   "When twenty reports must be combined into one overview, first extract the same fields from each — main conclusions, figures, risks — and then summarize the table. A summary built on a table is more reliable than one built on twenty texts at once: the model compares uniform data, and you can check each row. Besides, the table is useful in its own right."
  ],
  [
   "Keep the link to the source",
   "When extracting from many documents, add a source identifier to each record: file name, email number, date. Without it you get a table where you can’t tell where a value came from or where to check it. This simple field saves hours when someone asks “where did this number come from?” — and it turns out it needs correcting."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a weekly request summary for a manager",
  "task": "The head of customer support wants a short summary of last week’s requests every Monday: main topics, spikes, examples and what needs a decision. There are several hundred requests in an export from the support system.",
  "steps": [
   [
    "A schema for each request",
    "First we extract fields from each request: topic from a fixed list, the gist in one sentence, sentiment, mention of money or loss of access, request ID. We process one at a time or in small batches, with the empty-value rule. The result is a table you can count from, not text you can only read."
   ],
   [
    "Counting in code",
    "The number of requests by topic, the comparison with last week and the share of urgent ones are calculated with formulas or code, not by asking the model to “look and tell us”. A model understands text well but counts hundreds of rows poorly in its head. The figures calculated in code are then passed to the model as ready data for the summary."
   ],
   [
    "A summary from the table",
    "Now we ask for the summary: the reader is the head of support, the purpose is to understand what changed and what to decide. We give the table with counts and three example requests for each main topic. Format: one line with the main conclusion, then topics with changes, then questions for decision. Length — no more than half a page."
   ],
   [
    "Check the key figures",
    "Before sending, we compare the figures in the summary with the counts. This can be automated: ask the model to output each figure with a reference to the row of the count, then have a program check they match. If a figure in the summary doesn’t match the table, the summary isn’t sent until it is fixed. This protects against the nastiest error — a wrong number in a document for management."
   ],
   [
    "Feedback from the reader",
    "After a couple of weeks we ask the manager what is useful in the summary and what they skip. Maybe they don’t need sentiment but do need repeat requests from the same customer. We change the extraction schema and summary format accordingly. A good regular summary always adapts to how it is actually used."
   ]
  ]
 },
 "faq": [
  [
   "How do I shorten a text without losing what matters?",
   "Tell the model what counts as important for your reader and ask it to start with the main conclusion. After receiving the summary, check: pick three or four key facts from the original and find them in the summary. If something is missing, add an explicit requirement to include such facts. The model learns what matters to you only from the prompt."
  ],
  [
   "Why does the model skip some data during extraction?",
   "Most often because there is too much data in one request, or the schema allows different readings. Process smaller portions, give an example of a filled-in record and ask it to list the items found before filling in the fields. On a second pass, ask whether anything was missed. Completeness rises noticeably."
  ],
  [
   "How is extraction by a model better than keyword search?",
   "Keyword search finds exact matches but doesn’t understand meaning: it won’t realize that “the parcel never arrived” is a delivery problem. A model copes with free wording, typos and different ways of saying the same thing. On the other hand, keyword search doesn’t invent. Good practice is to combine them: check simple fields like order numbers with a pattern, and semantic ones with the model."
  ],
  [
   "Can I trust a summary if I haven’t read the original?",
   "For decisions with significant consequences — no, at least not without spot-checking. A summary saves time but can lose a proviso or distort the tone. A good compromise: read the summary and open the original at the points the decision rests on. Quotes and section references in the summary make such checking quick."
  ]
 ]
}, "en");
