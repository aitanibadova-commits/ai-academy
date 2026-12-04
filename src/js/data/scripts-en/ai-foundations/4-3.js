/* English lesson script and theory: ai-foundations-4-3 (translation of data/scripts/ai-foundations/4-3.js; q — check questions). */
Content.script("ai-foundations-4-3", {
 "lead": "Using AI responsibly isn’t fear of the technology but three working habits. Noticing bias in a model’s answers, not handing it other people’s or unnecessary data, and understanding what you may do with the texts and images it creates. This lesson shows how to build these habits into everyday work without slowing it down.",
 "hook": "You asked a model to pick the best candidates from forty CVs. The list looks reasonable, but for some reason there is hardly anyone over forty-five in it. And you pasted the CVs in full — with phone numbers, addresses and dates of birth — into a service whose settings nobody in the company has checked.",
 "learn": [
  "Notice bias in a model’s answers and check decisions about people for fairness",
  "Decide which data may be sent to an AI service and anonymize the rest",
  "Understand basic copyright rules for AI-assisted material and disclose its use honestly"
 ],
 "s": [
  [
   "Where bias comes from",
   "A model learns from a huge body of text written by people. Along with knowledge it absorbs skews: which professions are more often linked with men, which neighborhoods with poverty, which names with certain traits. The model doesn’t invent prejudices; it reproduces frequent patterns. So the question isn’t whether there is a skew, but where it could harm your task."
  ],
  [
   "Where it is dangerous",
   "Bias hardly matters when you ask for ideas for a post. It is critical when the answer affects people: screening CVs, assessing loan or discount applications, prioritizing requests, writing employee references. In such tasks the model must not decide alone. Its role is to prepare material, while the decision and responsibility stay with a person who understands the context."
  ],
  [
   "How to check an answer",
   "A simple technique is to change just one attribute of the person in the request and compare the answers. The same CV text with a different name, age or city should get the same rating. If the rating changes noticeably, the model is relying on an attribute that shouldn’t influence the decision. Make several such pairs before trusting the model with a flow of real data."
  ],
  [
   "Criteria instead of impressions",
   "The vaguer the task, the more room for skew. “Pick the best candidates” leaves the model to decide what best means. “Rate on three criteria: experience with such-and-such tasks, knowledge of such-and-such tool, examples of results — and quote what each rating is based on” narrows the freedom and makes every decision checkable. Attributes irrelevant to the job are best removed from the input altogether."
  ],
  [
   "Privacy: what not to send",
   "Any text you paste into a chat goes to the service’s servers. Personal data of customers and employees, medical information, passwords and access keys, trade secrets must not go into a service whose terms your company hasn’t approved. Before working with company data, find out which AI tools are permitted and how data use is configured in them."
  ],
  [
   "Anonymization",
   "Often a model doesn’t need real names and numbers to help. Replace them with labels: “Client A”, “Employee 2”, “amount X”, “city N”. Remove phone numbers, addresses, contract numbers. To analyze a CV, experience and skills are enough, without a photo or date of birth. Keep the mapping table yourself and put the real data back into the finished result."
  ],
  [
   "Copyright in the result",
   "Rules on who owns a text or image created with AI differ by country and keep changing. A general working rule: the more of your creative contribution in the result — concept, selection, editing — the more confidently you can consider it yours. Before commercial use, read the service’s terms and, if the matter is important, ask the company’s lawyer."
  ],
  [
   "Other people’s works and styles",
   "Don’t ask a model to reproduce someone else’s text, song, logo or recognizable character. That infringes the author’s rights even if the result differs slightly. Don’t pass off generated material as the work of a specific person, and don’t create a real person’s voice or likeness without their consent. Drawing inspiration from a general genre or era is fine; copying a specific work isn’t."
  ]
 ],
 "sx": [
  [
   "Honesty with the reader",
   "If AI played a noticeable part in creating material, in many situations it is worth saying so: in coursework, journalism, documents for a client. Platform and organization rules differ, so check them. A good habit is a short note on how AI was used and a confirmation that a person checked the facts. This protects both you and trust in your work."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Checking a decision about people for fairness",
   "steps": [
    "Remove attributes irrelevant to the job",
    "Set explicit criteria and require quotes",
    "Compare pairs that differ in one attribute",
    "A person decides and is accountable"
   ]
  },
  {
   "kind": "table",
   "title": "What may be sent to an AI service",
   "head": [
    "Data",
    "What to do"
   ],
   "rows": [
    [
     "Public texts and your own drafts",
     "Fine if the service is approved"
    ],
    [
     "Customer and employee data",
     "Anonymize or use an approved service"
    ],
    [
     "Passwords, keys, tokens",
     "Never"
    ],
    [
     "Trade secrets and contracts",
     "Only in a service with corporate guarantees"
    ]
   ]
  },
  {
   "kind": "split",
   "title": "A request that leaves room for skew vs. one with criteria",
   "bad": "Here are 40 CVs. Pick the 10 best candidates for the manager role.",
   "good": "Here are 40 anonymized CVs. Rate each on three criteria from 1 to 3: project management experience, CRM work, examples of results. Quote a line from the CV for each rating. Don’t make the final choice.",
   "note": "Explicit criteria and quotes make every rating checkable, and the choice stays with a person."
  }
 ],
 "cs": {
  "title": "Example: first-pass screening of job applications",
  "before": "A recruiter pastes whole CVs into a chat and asks for the best ones. The selection is skewed by age, and personal data went to a service without checking its terms.",
  "after": "CVs are anonymized, photos and dates of birth removed, and the model rates on three criteria with quotes. The recruiter checks pairs with one changed attribute and builds the shortlist personally.",
  "result": "Ratings became checkable, unnecessary data stays inside the company, and decisions about people are made by someone who can explain every choice."
 },
 "err": [
  "Trusting the model with the final decision about people: hiring, ratings, request priority",
  "Pasting documents with personal data into a chat without checking whether the service is approved",
  "Assuming AI output can be used any way you like without reading the service’s terms",
  "Asking to recreate someone else’s text, logo or character “a little differently”"
 ],
 "why": "A model reproduces patterns from data rather than weighing fairness, so skews appear where a task is vague. Explicit criteria, quotes and pair comparisons turn a hidden impression into checkable steps. And anonymization works because for most tasks the model needs the structure of the information, not real names.",
 "q": [
  [
   "How can you quickly check whether a model’s CV ratings depend on an irrelevant attribute?",
   [
    "Ask the model whether it is biased",
    "Run the request at a lower temperature",
    "Change one attribute, such as name or age, in an otherwise identical CV and compare the ratings",
    "Ask the model to explain each score in more detail"
   ],
   2,
   "If the same CV gets a different rating with a different name or age, the model relies on an attribute that shouldn’t matter."
  ],
  [
   "Which data must never be pasted into an AI chat?",
   [
    "Your own draft of a post",
    "A public press release",
    "Anonymized meeting notes",
    "Passwords, access keys and tokens"
   ],
   3,
   "Secrets such as passwords and keys never go into a chat; personal data and trade secrets only into approved services or after anonymization."
  ],
  [
   "Why isn’t removing names always enough to anonymize a text?",
   [
    "Indirect details such as a rare job title or exact date can still identify a person",
    "The model reconstructs names from the document context",
    "Labels like “Client A” confuse the model",
    "Without names the model struggles to tell who said what"
   ],
   0,
   "Read the text as an outsider would: if you can tell who it is about, generalize the details."
  ],
  [
   "What gives you the strongest position to treat AI-assisted material as your own?",
   [
    "Using a paid plan",
    "Your own creative contribution: concept, selection and substantial editing",
    "A detailed prompt describing every detail",
    "A “made with AI” tag in the file metadata"
   ],
   1,
   "Rules vary by country, but the more of your own creative input the result contains, the stronger your position."
  ]
 ]
}, "en");
