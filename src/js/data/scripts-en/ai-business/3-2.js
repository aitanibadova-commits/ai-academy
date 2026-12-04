/* English lesson script and theory: ai-business-3-2 (translation of data/scripts/ai-business/3-2.js; q — check questions). */
Content.script("ai-business-3-2", {
 "lead": "A call is the richest source of information about a customer and one of the most poorly used: after the conversation, the CRM gets a line like “talked, interested.” In this lesson we’ll turn a call recording into a transcript, a summary with CRM fields, a checklist assessment and material for analyzing objections across the whole team.",
 "hook": "The head of sales wants to understand why deals stall after the demo. Call recordings exist, but no one has time to listen: each conversation takes as long to review as it lasted. Managers write one line in the CRM, and the head of sales learns about customers’ real objections only at meetings.",
 "learn": [
  "Get a summary, agreements and CRM fields from a call transcript",
  "Assess a call by a checklist with quotes, not by a general impression",
  "Collect objections across many calls and find recurring themes"
 ],
 "s": [
  [
   "From recording to text",
   "A language model works with text, so the first step is transcription. It’s done by a speech recognition service: many telephony and video platforms can output text labeled by speaker. Transcript quality is critical: if the manager’s and customer’s lines are mixed up, the conclusions will be wrong too. Before a mass launch, read several transcripts in full and check names, terms and speaker labels."
  ],
  [
   "Recording and consent",
   "Recording and processing conversations involves personal data. Make sure participants are notified of the recording as your company’s rules and the law require. And that sending transcripts to an external service has been approved by those responsible for data security. This decision is made before the pilot, not after the first customer complaint."
  ],
  [
   "A summary for the CRM",
   "The quickest effect comes from a summary that fills in the deal card. Ask the model to return fixed fields: the customer’s task, current situation, participants and their roles, budget and timeline if mentioned, objections, agreements, next step with a date. For each field add a rule: if it wasn’t in the conversation, write “not discussed.” This protects against summaries where the model fills in what it expects."
  ],
  [
   "Agreements — verbatim",
   "The most valuable part of a call is the agreements, and they’re exactly what gets distorted from memory most often. Ask the model to list each promise separately: who promised what and by when, with a quote from the transcript. The manager’s promises become CRM tasks; the customer’s become points for the next contact. That way nothing gets lost between the call and the follow-up email."
  ],
  [
   "Checklist assessment",
   "The question “did the call go well” gets a vague answer. Describe the checklist of your sales methodology: did the manager find out the task, learn who makes the decision, discuss the timeline, agree on a concrete step. For each item the model answers “yes,” “no” or “partly” and gives a quote. Such an assessment is for training: the head of sales sees which items a manager systematically skips."
  ],
  [
   "Objections across the team",
   "A single call interests the manager, while a hundred calls interest the head of sales. First extract the objections from each conversation in a single format: the customer’s wording, the topic, the manager’s answer, how it ended. Then pass the model an export of these records and ask it to group the objections by theme with examples. The model will find the themes, but counting how often each occurred is more reliable in a spreadsheet."
  ],
  [
   "Long conversations",
   "The transcript of an hour-long meeting can be very long. Even if it fits entirely in the model’s context, details from the middle of a long text are easier to miss. For reliability, split the task: first pull facts from each part of the conversation, then assemble the final summary from those fragments. In n8n this is done with a loop over the transcript parts and a final model call."
  ]
 ],
 "sx": [
  [
   "Summaries for different readers",
   "The same call is needed by different people in different forms. The manager needs agreements and tasks. The head of sales needs deal risks and what’s blocking progress. A technical specialist joining the project needs the customer’s requirements and constraints. Don’t try to fit everything into one summary: write a short prompt for each reader based on the same transcript."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "A call’s path into the CRM",
   "steps": [
    "Recording with notice of recording",
    "Transcript labeled by speaker",
    "Model: summary, agreements, objections",
    "CRM fields, tasks from the manager’s promises",
    "Objection export for team-wide analysis"
   ]
  },
  {
   "kind": "code",
   "title": "A call summary prompt",
   "text": "Below is a call transcript: M — manager, C — customer.\nFill in the fields strictly from the conversation:\n— the customer’s task;\n— participants and their roles;\n— budget and timeline;\n— customer objections (quote + topic);\n— agreements: who, what, by when (with a quote).\nIf something wasn’t in the conversation, write “not discussed”.\nDon’t draw conclusions that aren’t in the text.\n<transcript>\n{{text}}\n</transcript>"
  },
  {
   "kind": "table",
   "title": "A call assessment checklist",
   "head": [
    "Item",
    "Answer",
    "Evidence"
   ],
   "rows": [
    [
     "Found out the customer’s task",
     "Yes / no / partly",
     "Quote from the transcript"
    ],
    [
     "Learned who makes the decision",
     "Yes / no / partly",
     "Quote from the transcript"
    ],
    [
     "Discussed timeline and budget",
     "Yes / no / partly",
     "Quote from the transcript"
    ],
    [
     "Agreed on a concrete step",
     "Yes / no / partly",
     "Quote with a date"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: deals stall after the demo",
  "before": "After demos, the CRM held entries like “customer is thinking.” The head of sales didn’t know what exactly was bothering customers and found out at weekly meetings from managers’ memories.",
  "after": "Every demo transcript began going through the summary and objection-extraction prompt. Objections were collected in a table, and once a month the model grouped them by theme with examples.",
  "result": "It became clear that a question about integration with the customer’s accounting system came up often, and managers had no ready answer. They prepared material and added this point to the demo script."
 },
 "err": [
  "Not checking transcript quality and speaker labels before a mass launch",
  "Asking for a summary without the “not discussed” rule — the model fills in what it expects",
  "Assessing a call with “did it go well” instead of a checklist with quotes",
  "Trusting the model to count objection frequency instead of counting in a spreadsheet"
 ],
 "why": "A call contains the information you need, but in an inconvenient form: long, linear, with interruptions and digressions. A model handles exactly this kind of transformation of speech into structure well. Fixed fields and quotes make the result verifiable, and a single extraction format lets you combine hundreds of conversations into material for management decisions.",
 "q": [
  [
   "Why check transcripts before a mass launch?",
   [
    "To lower the cost of processing each call and cut the bill for API usage overall",
    "The model can’t understand spoken language without editing",
    "If the manager’s and customer’s lines are mixed up, the conclusions will be wrong",
    "Transcripts must be anonymised as lawyers require"
   ],
   2,
   "Speech recognition errors and speaker-label mix-ups carry straight into the summary and conclusions."
  ],
  [
   "What does the “not discussed” rule in a summary prompt do?",
   [
    "The summary becomes shorter and quicker to read",
    "Speeds up call processing, because empty topics are skipped entirely",
    "Hides the customer’s sensitive data from the final summary",
    "Protects against the model filling in what it expects"
   ],
   3,
   "Without it, the model may add a budget or timeline that never came up in the conversation."
  ],
  [
   "How should a call be assessed for training?",
   [
    "By a checklist of actions, with yes/no/partly and a quote for each item",
    "With the question “did the call go well” and an overall score from one to five",
    "By the share of time the manager spoke",
    "By the customer’s tone at the end of the call"
   ],
   0,
   "A checklist with quotes shows which items a manager skips systematically."
  ],
  [
   "Who should count how often each objection occurs?",
   [
    "The model by eye, after reading all of the month’s transcripts in one big request",
    "A spreadsheet, after the model has extracted the objections in a single format",
    "The sales lead after listening to calls",
    "The model, in the same per-call summary"
   ],
   1,
   "The model finds themes well, but counting is more reliable in a spreadsheet."
  ]
 ]
}, "en");
