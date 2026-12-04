/* English lesson script and theory: prompt-engineering-3-2 (translation of data/scripts/prompt-engineering/3-2.js; q — check questions). */
Content.script("prompt-engineering-3-2", {
 "lead": "A model can write confidently even when it doesn’t know the answer: it invents figures, quotes, links and document titles. Such inventions are called hallucinations. A prompt can’t eliminate them completely, but it can greatly reduce their number and make the remaining ones easy to catch. This lesson gives a set of techniques that work together.",
 "hook": "You asked a model to prepare a brief on a supplier contract. The brief is neat, with references to clauses. The lawyer opens the contract and can’t find the penalty clause that half the conclusions rely on. The model wasn’t lying on purpose: it wrote what such contracts usually contain.",
 "learn": [
  "Explain why models make things up and in which tasks the risk is highest",
  "Apply techniques against invention: grounding in data, the right to say “I don’t know”, quotes",
  "Set up answer checks so that an invention can be found quickly"
 ],
 "s": [
  [
   "Why models make things up",
   "A model predicts a plausible continuation of text. If the needed fact isn’t in its knowledge or in the prompt, the most plausible continuation is often a typical fact: a usual number, a similar name, a familiar wording. It doesn’t distinguish “I know” from “this is how it’s usually written” as confidently as a person does. So inventions are especially common where precise details are needed: dates, amounts, names, clause numbers and links."
  ],
  [
   "Give it the data",
   "The strongest technique is not to make the model remember. If the answer must rest on a contract, report or knowledge base, put the relevant text in the prompt and say directly: “Answer only on the basis of this document.” Models err far less when working with text in front of them than when reconstructing facts from memory. This is the basis of the approach called RAG: first find the relevant materials, then answer from them."
  ],
  [
   "Allow “I don’t know”",
   "A model strives to complete the task, and if you ask for an answer, it will give one. Explicitly allow another outcome: “If the document doesn’t contain the answer, write: this isn’t in the document.” It is a simple sentence, but it changes behavior: the model gains an acceptable option other than inventing. You can go further and ask it to flag what it is unsure about with a separate note."
  ],
  [
   "Quotes first, then the conclusion",
   "For long documents a good order is: first write out verbatim quotes relevant to the question, then answer relying only on them. Quotes are easy to check by searching the document, and a conclusion built on them strays far less often. If there are no suitable quotes, that signals the answer isn’t in the document, and the model should say so."
  ],
  [
   "References to the source",
   "Ask for the source of every fact: clause number, section, file name. That makes the answer checkable: you open the indicated place and compare. But remember that a model can invent a reference too. So a reference is useful together with a quote: the quote either can or can’t be found at the reference, which immediately shows whether the fact was really there."
  ],
  [
   "Narrow the task",
   "The broader the request, the more room for invention. “Tell me everything about the risks of this contract” tempts the model to supplement the document with typical risks from other contracts. “Find the terms on delivery times and liability for delays in the contract” keeps it inside the text. Break a big task into narrow questions, each of which is either answered by the data or not."
  ],
  [
   "A second-pass check",
   "It helps to ask the model, in a separate request, to check its own answer: for each statement, find support in the document and flag those that aren’t supported. A fresh look at the finished text catches some of the inventions made while writing. It isn’t a guarantee, but it is a good filter before a person sees the answer."
  ],
  [
   "Where checking is mandatory",
   "There are tasks where a person checks every answer from the model: legal and medical questions, financial figures, quotes for publication, references to laws and studies. Here the model prepares a draft and saves time on searching, but the final word belongs to whoever checked against the source. Build this check into the process in advance instead of hoping the prompt solved everything."
  ]
 ],
 "viz": [
  {
   "kind": "split",
   "title": "A prompt that invites inventions vs. one that restrains them",
   "bad": "What penalties does the supplier contract provide for? Answer in detail.",
   "good": "Answer only from the contract text in the <contract> tags.\nFirst write out verbatim quotes about penalties and late fees.\nThen briefly list the penalties with a clause reference.\nIf there are no such terms, write: this isn’t in the contract.",
   "note": "Grounding in the text, quotes and a permitted “no” leave the model less room for typical but false facts."
  },
  {
   "kind": "flow",
   "title": "An answer you can check",
   "steps": [
    "The relevant document in the prompt",
    "Verbatim quotes on the question",
    "An answer based only on the quotes",
    "A location reference for every fact",
    "Human verification for important tasks"
   ]
  },
  {
   "kind": "table",
   "title": "Where the risk of invention is highest",
   "head": [
    "In the answer",
    "Why it’s dangerous",
    "What to do"
   ],
   "rows": [
    [
     "Figures and dates",
     "Plausible but wrong",
     "Take from data, calculate in code"
    ],
    [
     "Quotes and links",
     "Can be invented whole",
     "Check by searching the source"
    ],
    [
     "Names and titles",
     "Similar ones get mixed up",
     "Provide a list of allowed values"
    ],
    [
     "Laws and studies",
     "References to things that don’t exist",
     "Only with human checking"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a brief on a supply contract",
  "before": "The request “Make a brief on the contract’s risks” without the contract text. The brief referred to penalty clauses that weren’t in the document and to typical risks from other contracts.",
  "after": "The contract in tags, narrow questions about deadlines and liability, quotes first, then a conclusion with a clause reference, and permission to answer “this isn’t in the contract”.",
  "result": "Every conclusion comes with a quote the lawyer finds in seconds, and a missing term is honestly flagged instead of an invented clause."
 },
 "err": [
  "Asking for precise facts without giving the model a source, and trusting the answer unchecked",
  "Not giving the model the right to say “I don’t know” or “this isn’t in the document”",
  "Treating a clause reference as proof without checking it against the text",
  "Asking a broad question that the model fills out with typical information"
 ],
 "why": "An invention appears where the model has nothing to fill a gap with except a plausible pattern. Data in the prompt removes the gap, permission to say “no” gives an honest way out, and quotes and references turn the answer into a set of checkable statements. Together these techniques don’t make the model infallible, but they make its errors visible.",
 "q": [
  [
   "Why do models invent precise details such as clause numbers?",
   [
    "The model deliberately fills gaps to please the user",
    "When the fact is missing, the most plausible continuation is often a typical but false detail",
    "They copy details from the internet in real time without checking which document they belong to",
    "Only small, fast models do this"
   ],
   1,
   "A model predicts plausible text and doesn’t reliably distinguish “I know” from “this is how it’s usually written”."
  ],
  [
   "What is the strongest single technique against invention?",
   [
    "Writing “don’t make things up” in capitals several times at the start and end of the prompt",
    "Lower the temperature to zero",
    "Putting the relevant source text in the prompt and asking to answer only from it",
    "Asking for a longer answer with more details, figures and clause numbers"
   ],
   2,
   "Working with text in front of it, the model errs far less than when reconstructing facts from memory."
  ],
  [
   "Why ask for verbatim quotes before the conclusion?",
   [
    "Quotes make the answer look more scholarly and solid to readers",
    "Quotes make the answer shorter",
    "Models can’t paraphrase in their own words, and without quotes they confuse the source’s meaning",
    "Quotes are easy to verify by search, and the conclusion stays grounded in them"
   ],
   3,
   "If no suitable quotes exist, that signals the answer isn’t in the document."
  ],
  [
   "Why isn’t a clause reference alone proof of a fact?",
   [
    "The model can invent a reference too; it needs a quote that can be found at that place",
    "The model always picks references at random",
    "Clause numbers in documents change daily, with every update of the company knowledge base",
    "A clause number doesn’t show when the document was updated"
   ],
   0,
   "A reference plus a quote shows immediately whether the fact was really there."
  ]
 ]
}, "en");
