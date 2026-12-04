/* English lesson script and theory: claude-mastery-2-1 (translation of data/scripts/claude-mastery/2-1.js; q — check questions). */
Content.script("claude-mastery-2-1", {
 "lead": "Claude can hold very long texts in context: contracts, reports, meeting transcripts, entire books. But “upload and ask” works worse than it could. In this lesson we look at techniques that make work with a large document precise: the order of the parts of a request, quotes as an anchor, a document map and checking the answer against the text.",
 "hook": "You upload a hundred-page report and ask: “What risks does it name?” Claude confidently lists five risks. Three of them are really in the report, one is worded differently, and the fifth sounds logical but isn’t in the text. Telling one from the other without rereading the whole report is impossible — and that’s exactly what you wanted to avoid.",
 "learn": [
  "Structure a request to a long document: the text first, then the task and answer format",
  "Require verbatim quotes as the basis of the answer and check them quickly against the document",
  "Work with a document in parts when it’s too large or the task requires precision"
 ],
 "s": [
  [
   "What a context window is",
   "The context window is the amount of text the model sees at once: your request, uploaded files and the whole conversation in the chat. Claude’s window is large and fits hundreds of pages. But a large window doesn’t mean perfect attention to every line. The longer the document, the more important it is to direct the model: what exactly to look for, what to rely on and in what form to return the result."
  ],
  [
   "Document on top, question at the bottom",
   "With long texts this order works better: the document first, then the instructions, and the question at the end. That way the task is closer to the moment of answering and doesn’t get lost after a hundred pages. If you paste text manually rather than as a file, wrap it in tags, for example <report> and </report>, and refer to them in the question: “Based on the report in the report tags, answer…”"
  ],
  [
   "Quotes first, then the conclusion",
   "The most useful technique for accuracy is to ask the model to first write out verbatim quotes relevant to the question and only then draw a conclusion from them. For example: “Find all passages in the contract about the parties’ liability and give them verbatim with clause numbers. Then briefly explain what they mean for us.” A conclusion built on quotes drifts into speculation far less often."
  ],
  [
   "Allow it to say “not found”",
   "The model tries to be helpful and may “stretch” an answer even if the document lacks the needed information. Give it an explicit way out: “If the document doesn’t answer the question, write: not stated in the document.” This simple rule sharply reduces plausible fabrications. An empty answer honestly marked as empty is worth more than a nice-looking but invented one."
  ],
  [
   "A document map",
   "Before serious work, ask for a map: “Make a table of contents for the document: sections, their pages or clause numbers, one line on the content of each.” A map takes a minute, but after that you ask precise questions: “Analyze section 4 on deadlines.” You also see whether everything was read: if the map has no appendices, the model didn’t see them or the file wasn’t fully recognized."
  ],
  [
   "Scans and tables",
   "Not all PDFs are the same. If a document is scanned, its text is recognized from an image, and numbers or small print may contain errors. Tables may lose their structure. The check is simple: ask it to output a specific table or paragraph as is and compare with the original. If you see distortions, upload the important pages separately or move the table into CSV format."
  ],
  [
   "In parts, when needed",
   "If a document doesn’t fit whole or you need maximum precision, work in parts. Split the text by section, get a summary of each using one template, and then in a new message ask to combine the summaries into an overall conclusion. This approach is slower, but each section gets the model’s full attention, and the result is easy to check against the intermediate summaries."
  ],
  [
   "Checking the answer against the text",
   "Even a good answer is worth spot-checking. Take two or three quotes from the answer and find them in the document with text search. If a quote is found verbatim and the meaning matches, you can trust the answer more. If a quote isn’t there, ask again: “Show the exact place in the document this follows from.” It takes a couple of minutes and protects against an error in an important decision."
  ]
 ],
 "sx": [
  [
   "Several long documents",
   "When you upload several large files at once, help the model tell them apart. Wrap each in a tag with a clear name and add the source and date if needed, for example <document name='Q2 report'>. Then you can require a reference to a specific document in the answer, and there will be no confusion about which file a figure came from. We’ll cover comparison in detail in the lesson on research and comparing sources."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A request to a long document",
   "text": "<contract>\n[contract text]\n</contract>\n\nYou are a lawyer on the customer’s side.\nStep 1. Write out verbatim all contract clauses on liability\nand penalties, with clause numbers.\nStep 2. Based only on these quotes, list the risks for the customer.\nIf some information isn’t in the contract, write: not stated.\nFormat: a “clause — quote — risk” table."
  },
  {
   "kind": "split",
   "title": "A blunt question vs a question anchored in quotes",
   "bad": "What risks are in this report?",
   "good": "Find all passages in the report that talk about risks and give them verbatim with page numbers.\nThen, based only on these quotes, make a list of risks.\nIf a risk isn’t explicitly named in the text, don’t add it.",
   "note": "Quotes turn the answer from a retelling into a checkable conclusion."
  },
  {
   "kind": "flow",
   "title": "A working cycle with a long document",
   "steps": [
    "Upload the document and ask for a section map",
    "Ask a question about a specific section",
    "Require verbatim quotes before the conclusion",
    "Allow the answer “not stated in the document”",
    "Check two or three quotes against the original"
   ]
  }
 ],
 "cs": {
  "title": "Example: analyzing a quarter’s meeting minutes",
  "before": "A manager uploaded meeting transcripts and asked what decisions were made. The answer included decisions, ideas that were discussed and one decision that never happened.",
  "after": "He rewrote the request: first a map of meetings by date, then verbatim quotes with the wording of decisions, a conclusion based only on the quotes, and separately a list of what was discussed without a decision.",
  "result": "The list of decisions became short and checkable: every item has a quote and a meeting date. The manager checked the disputed items with text search in a couple of minutes."
 },
 "err": [
  "Asking the question before the document — with a long text the task gets lost after a hundred pages",
  "Accepting a conclusion without quotes and then not knowing what it rests on",
  "Not allowing the answer “not stated” and getting plausible fabrications instead of a gap",
  "Trusting recognized scans and tables without spot-checking the numbers"
 ],
 "why": "The model forms its answer relying on what is closest to it in meaning and position. A question at the end keeps the task in focus, and quotes force it to find support in the text first and only then draw a conclusion. Permission to say “not stated” removes the pressure to give some answer no matter what.",
 "q": [
  [
   "In what order should a request to a long document be built?",
   [
    "Question first, then the document, so the model reads the text with the goal in mind",
    "The document first, then instructions and the question at the end",
    "The question in the middle of the document, next to the section it concerns",
    "The order doesn’t matter"
   ],
   1,
   "The task stays closer to the moment of answering."
  ],
  [
   "What makes conclusions from a long document more accurate?",
   [
    "Asking for a short answer to the point, without quotes or page references",
    "Uploading the document twice, at the start and end of the request, so nothing important is missed",
    "Asking for verbatim quotes first, then a conclusion based on them",
    "Turning on web search"
   ],
   2,
   "A conclusion built on quotes drifts into speculation far less often."
  ],
  [
   "Why allow the answer “not stated in the document”?",
   [
    "To keep answers short and free of caveats",
    "Without it the model refuses to answer from the document",
    "So the model can skip hard questions and not waste time and tokens on them",
    "It reduces plausible fabrications when the information is missing"
   ],
   3,
   "An honest gap is worth more than an invented answer."
  ],
  [
   "How can you quickly check a document map’s usefulness?",
   [
    "See whether all sections, including appendices, are present",
    "Count how many items it has",
    "Ask the model whether it’s sure the document map is complete",
    "Compare it with the map another model made"
   ],
   0,
   "Missing appendices mean the model didn’t see them or the file wasn’t fully recognized."
  ]
 ]
}, "en");
