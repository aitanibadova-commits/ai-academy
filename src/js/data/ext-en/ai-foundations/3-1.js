/* English lesson continuation (+5 min): ai-foundations-3-1 (translation of data/ext/ai-foundations/3-1.js). */
Content.ext("ai-foundations-3-1", {
 "s": [
  [
   "Preparing the file before uploading",
   "The quality of work with a document is often decided before the first question. If you have a choice, upload the original text file, not a scan: text is extracted from a text document exactly, while a scan goes through recognition with possible errors. Check whether you can select text in the PDF with the mouse: if not, it is an image. Large tables are more reliably passed separately in a spreadsheet format than extracted from a PDF. Remove appendices and sections clearly not needed for the question: this reduces noise."
  ],
  [
   "“Is there…” is the most dangerous question",
   "The question “is there a clause in the contract about…” invites a confident “no”, even if the clause is hidden in an appendix or worded differently. Absence is harder to prove than presence. So ask differently: “Find every place that touches on this topic in any way, with quotes and clause numbers.” And ask for a list of words and phrasings that could express this topic in the document. With that list you search the source yourself before accepting a “not found”."
  ],
  [
   "A quote must be verbatim",
   "Quotes protect against invention only if they are exact. A model sometimes slightly paraphrases a quote: changes word order, simplifies a phrase, loses a “not” or an “except”. It looks like a quote but formally isn’t one. Demand verbatim quotes explicitly: “Quote without changes, including punctuation.” This is quick to check: copy a short unique piece of the quote and search for it in the source file. If search doesn’t find the phrase, the quote was altered, and any conclusion based on it needs rechecking."
  ],
  [
   "Tables inside documents",
   "Tables are the most vulnerable part of long documents: during text extraction columns shift, merged cells fall apart and values from neighboring rows mix. Before analyzing a table, ask the model to reproduce it as a table with the same headers and check a few rows against the original. If the structure matches, analyze. If not, transfer the table by hand or from the source file in spreadsheet format. Analyzing a broken table gives a smooth but meaningless result."
  ],
  [
   "A summary for a specific reader",
   "A one-size-fits-all summary of a document usually suits nobody: too detailed for an executive, too shallow for a lawyer. Before asking for a summary, decide who will read it and what decision they will make. “For the procurement director deciding whether to sign: our side’s obligations, payment amounts and dates, penalties, exit terms — each with a clause number.” Such a summary is shorter, more useful and is checked against a clear list of topics."
  ],
  [
   "Questions about the same document a week later",
   "If you come back to one document many times, don’t continue one endless chat. Save the document map from the lesson and the verified answers to key questions in a project or a separate file. In a new session, upload the document again together with the map: the model orients faster and you don’t drag the old history along. When a new edition of the document comes out, update the map and note the edition date in it so answers about different versions don’t get mixed."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a new-starter guide based on company policy",
  "task": "HR wants to make a guide for new employees based on an internal policy several dozen pages long: working hours, holidays, sick leave, approval of remote work. The guide must be short but error-free, because people will make decisions based on it.",
  "steps": [
   [
    "Check the reading",
    "We upload the policy in text format and ask for a table of contents with section and appendix numbers. We compare it with the original: are all sections there, did the appendices with application forms get lost? We ask for the shift-schedule table to be reproduced and check a few rows. Only then do we move on to content."
   ],
   [
    "Make a map for the task",
    "We ask for a map aimed at a newcomer: sections relevant to a new employee in the first months, key deadlines and actions, definitions of terms like “working day” and “remote format”. Separately, a list of exceptions and cross-references between sections, for example: “holiday in the first months — see special terms in the appendix”."
   ],
   [
    "Extract by checklist with quotes",
    "We give a list of topics: working hours, booking holiday, sick leave, remote work, whom to contact. For each topic — verbatim quotes with clause numbers or “not found”. For “not found” we ask for alternative phrasings and search the document ourselves. One topic turned up in an appendix under a different name."
   ],
   [
    "Write the guide for the reader",
    "We describe the reader: a new employee who doesn’t know internal terms and is looking for an answer to a specific question. Format: question — short answer — policy clause number. We ask for plain language without retelling legal wording but keeping all conditions and exceptions. Clause references stay so disputed cases can be checked."
   ],
   [
    "Check and test",
    "Every quote is checked by searching the source, especially words like “must”, “may” and “no later than”. Then we give the guide to two recent hires and ask them to find answers to three typical questions. Where they get confused, we rewrite. The final version is approved by an HR specialist, and the guide states the date of the policy edition."
   ]
  ]
 },
 "faq": [
  [
   "Which is better: uploading a file or pasting text into the chat?",
   "If the text is clean and short, pasting is reliable: you know exactly what the model sees. A file is more convenient for long documents and preserves structure, but the service extracts the text with its own tools, and tables and scans may lose content. For important tasks, after uploading a file always do a quick reading check: the table of contents and a couple of control passages."
  ],
  [
   "Can I upload confidential documents?",
   "That depends not on the model but on your company’s rules and the service’s terms. Find out which services and account types are approved for work data, how files are stored there and whether conversations are used for training. If a document contains personal data or trade secrets and there is no approved service, anonymize it or use only the non-confidential parts."
  ],
  [
   "The model answers confidently, but I can’t find it in the document. Who is right?",
   "The document is. Ask the model for a verbatim quote and clause number, then search for that phrase in the source. If there is no quote or it can’t be found, the answer is most likely based on the model’s general knowledge or on distorted text recognition. In that case ask it to answer only from the document and say plainly if the information isn’t there."
  ]
 ]
}, "en");
