/* English lesson continuation (+5 min): claude-mastery-2-1 (translation of data/ext/claude-mastery/2-1.js). */
Content.ext("claude-mastery-2-1", {
 "s": [
  [
   "Three types of questions to a document",
   "Questions to a long document come in three kinds, and each needs its own request. Fact-finding: “What delivery deadline does the contract state?” — here the key is a quote and a clause number. Summary: “What is this report about?” — here it’s important to define the reader and length. Interpretation: “Why is this clause dangerous for us?” — here you need a role and your position. If you mix everything into one question, the model will choose a middle option: a few facts, a bit of retelling, a bit of opinion. Separate them into different messages."
  ],
  [
   "A summary for a specific reader",
   "“Make a summary” gives a retelling in section order, but the reader usually needs something else. Describe who will read it and what they will decide: “A summary for a manager deciding whether to renew the contract. First a recommendation in one sentence, then the three main arguments with clause numbers, then what needs clarifying with the counterparty.” Such a summary is built around the decision, not the document’s structure, and can be forwarded right away."
  ],
  [
   "Extracting data into a table",
   "When you need to pull uniform information out of a document, ask not for text but for a table with predefined columns. For example, from a contract: obligation, who performs it, deadline, contract clause. From minutes: decision, owner, date, meeting. Let empty cells be filled with “not stated.” A table is easy to check row by row and move into working files. And the gaps in it immediately show where the document is incomplete or vaguely worded."
  ],
  [
   "Finding contradictions",
   "Long documents written by several people often contain inconsistencies: a deadline in one section is thirty days and in an appendix forty-five; a term is defined one way and used another. These are hard for a person to notice because the sections are far apart. Ask directly: “Find places in the document where the same deadlines, amounts or obligations are described differently. For each contradiction, give both quotes with clause numbers.”"
  ],
  [
   "A document in another language",
   "Claude works well with documents in other languages, even if you ask in English. But for accuracy a rule helps: give quotes in the original language with a translation next to them. That way you can find the quote by searching the document and won’t depend on how the model translated a legal or technical term. For key terms, ask for a separate mini-glossary: the original term, the translation, how it is defined in the document itself."
  ],
  [
   "One document, one session",
   "If you ask many questions about one document, keep them in one chat: the document is already uploaded, the map is made, the model remembers past answers. But when you move to another document, start a new chat. Otherwise two contracts in one conversation start to mix: the model may attribute a condition from the first to the second. If documents need to be compared specifically, that’s a separate task with explicit labels for each, which we’ll cover in the lesson on comparing sources."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a technical specification before estimating a project",
  "task": "A project manager received a technical specification of about eighty pages with appendices from a client. By the end of the day he needs to understand the scope of work, find risky and vague requirements and prepare a list of questions for the client, so the time and budget estimate rests on the text rather than an impression.",
  "steps": [
   [
    "Start with a map",
    "We upload the document and ask for a map: sections, clause numbers, one line of content, appendices separately. We compare the map with the file’s table of contents. If the map lacks the appendices with mockups or the integrations table, they weren’t recognized and need to be uploaded separately. Without this check we risk estimating the project without some of its requirements."
   ],
   [
    "Extract the requirements",
    "We ask for a table: clause number, the requirement in our own words, a verbatim quote, type — feature, integration, constraint, non-functional requirement. The model goes through the sections in order. If the document is large, we do this in parts by section and save the tables. This is the skeleton of the estimate: from here we work with the table rather than rereading the whole text."
   ],
   [
    "Find the vague spots",
    "In a separate request we ask it to flag requirements that can’t be estimated without clarification: “Find requirements with words like fast, convenient, if necessary and the like, as well as requirements without an acceptance criterion. For each — a quote and why it’s vague.” We add a search for contradictions between sections and appendices. These are the places that most often become disputes at handover."
   ],
   [
    "Write questions for the client",
    "Based on what we found, we ask it to compose questions: “For each vague requirement and contradiction, write one specific question to the client with a clause reference. Group the questions by section, politely, without judgmental words.” Such questions are easy to forward, and the client answers faster because they see the exact clause rather than a generic “please clarify the requirements.”"
   ],
   [
    "Spot-check",
    "Before sending, we take five random rows from the requirements table and three client questions and find the corresponding quotes in the document by search. If a quote is found and the meaning matches, we trust the table more. If even one isn’t found, we ask the model to re-check that whole section. Fifteen minutes of checking insures an estimate that deadlines and money will later rest on."
   ]
  ]
 },
 "faq": [
  [
   "Which is better: uploading a file or pasting text into a message?",
   "For most documents it’s more convenient to upload the file: the structure is preserved and you don’t risk losing part of the text when copying. Pasting text manually makes sense when the file is recognized poorly, when you only need part of the document, or when you want to wrap fragments in tags and refer to them in the question. If the file is a poor-quality scan, it’s better to first get clean text from it and check it."
  ],
  [
   "Can I trust page numbers in the answer?",
   "Not entirely. Page numbers in the file and the numbers the model sees after recognition may not match: the title page, table of contents and appendices shift the numbering. It’s more reliable to rely on clause and section numbers written in the text itself, and on verbatim quotes. You’ll find a quote by search in a second, while a page number may send you to the wrong place."
  ],
  [
   "The document is huge and won’t upload whole. What do I do?",
   "Split it into logical parts — by chapter or section — and work with each separately using one template, as discussed in the main part of the lesson. Often you don’t need the whole document: first ask for a map from the table of contents, choose the sections relevant to your question and upload only those. Appendices with large tables are easier to upload separately in a spreadsheet format."
  ]
 ]
}, "en");
