/* English lesson continuation (+5 min): ai-foundations-4-4 (translation of data/ext/ai-foundations/4-4.js). */
Content.ext("ai-foundations-4-4", {
 "s": [
  [
   "A data traffic light for the team",
   "A usage policy only works if it can be applied in a second. A convenient form is a traffic light. Green data may go into any approved service: public texts, anonymized templates, general questions. Amber — only into a corporate service with a contract: internal documents, plans, correspondence without personal data. Red — nowhere without a separate decision: customers’ personal data, passwords and keys, trade secrets. Put this traffic light next to the instructions and give two or three examples from your work for each color."
  ],
  [
   "Anonymization done properly",
   "Replacing a name with “Client A” is only the start. Indirect attributes also give a person away: a rare job title, a city, the date of an event, the name of a small project. Together they often point unambiguously to a specific person or deal. So anonymize combinations too: replace an exact date with “early in the month”, a city with “a regional branch”. Keep a mapping table of labels and real data for yourself. The model works with labels, and you put the real values back in your own environment."
  ],
  [
   "The model’s answer is untrusted input too",
   "We are used to worrying about what goes into a model, but there is risk on the way out too. A model may suggest a formula or command that deletes data if run on the wrong folder. It may refer to a programming library that doesn’t exist — and attackers sometimes register packages with such plausible names. It may insert a link that leads somewhere else. The rule: check code, commands and links from an answer before running them, and in automations execute them with minimal permissions."
  ],
  [
   "A knowledge base is visible to every user",
   "If documents are loaded into a team’s shared assistant, assume any of its users can get their contents. Not necessarily through an attack — it is enough to ask. So a shared base should contain only what everyone with access to the assistant may see. Documents for a narrow circle — salaries, personnel files, terms for individual clients — belong in a separate assistant with restricted access or in a system that checks permissions per document. An instruction saying “don’t show this” is not protection."
  ],
  [
   "Connectors and extensions are permissions",
   "When you connect an AI service to your email, drive or calendar, you grant it access in your name. The same goes for browser extensions that read pages. Before connecting, check exactly which permissions are requested: read only or send as well, one folder or the whole drive. Once a quarter go through the list of connected apps and revoke what you don’t use. The fewer broadly-permissioned connections, the smaller the damage if one of them or the account itself is compromised."
  ],
  [
   "If a secret has already leaked",
   "Mistakes happen: a configuration file with an access key or a spreadsheet of customer data gets pasted into a chat. Deleting the chat doesn’t guarantee the data is gone from the provider, so act on substance. Replace the key or password immediately and revoke the old one. Report to security through the established procedure, without trying to hide it. Record exactly what was sent, where and when. A good policy describes these steps in advance and doesn’t punish honest reporting — otherwise people simply stop reporting such incidents."
  ]
 ],
 "walk": {
  "title": "Walkthrough: anonymizing a complaint for analysis",
  "task": "A manager wants a model’s help analyzing a customer complaint: a two-page letter with surnames, phone numbers, a contract number, amounts and a description of a conflict with a specific employee. There is no corporate service, but they would like AI to help sort out the arguments and prepare a reply.",
  "steps": [
   [
    "Identify what is sensitive",
    "First we mark up the text. Direct identifiers: surnames, phone numbers, addresses, contract number, bank details. Indirect ones: the employee’s job title, the name of a small office, exact dates and rare details that make the situation recognizable. Separately we mark what is needed for analysis: the substance of the complaint, the timeline, the customer’s demands. The goal is to keep the meaning and remove recognizability."
   ],
   [
    "Replace with labels",
    "Surnames become roles: “Customer”, “Manager”, “Branch head”. The contract number becomes “Contract”; amounts are rounded or replaced with “amount A” if only the difference matters. Exact dates become relative: “two weeks after delivery”. The mapping table of labels and real values stays with us and never goes into the chat."
   ],
   [
    "Check what remains",
    "We reread the anonymized text as an outsider: can you tell who it is about? We search for surnames, numbers and names so nothing remains in the signature or a quote. Special attention goes to the signature and header: that is where phone numbers and job titles most often remain. Only then can the text go to an external service."
   ],
   [
    "Work with the model",
    "We ask for an analysis of the complaint: which demands are justified by the description and which aren’t, which facts need checking, and a draft reply in a calm tone. The model works with labels and doesn’t know the real names. We add a request not to invent contract details: we will check those against our own documents."
   ],
   [
    "Restore the data on your side",
    "The draft moves into our own environment and the real values are filled in from the mapping table. Every statement about the contract is checked against the contract itself. The chat with the anonymized text can be deleted, but the main thing is already done: nothing went to the external service from which the customer and employee could be identified."
   ]
  ]
 },
 "faq": [
  [
   "If the company has a contract with the provider, can we send everything?",
   "A contract changes the data-processing terms but doesn’t override common sense. It usually defines whether data is used for training, how long it is kept and who can access it. But internal rules still apply: personal data is processed only for permitted purposes, and secrets like passwords are never needed by the model. Check with legal and security what exactly your contract allows and reflect it in the data traffic light."
  ],
  [
   "Can a model remember my data and reveal it to another user?",
   "By itself, a model doesn’t carry information from your chat into someone else’s during a conversation. The risk arises if data is used to train future versions, which depends on the service’s settings and terms, so check them. Also keep memory features and shared projects in mind: they are visible to you or your team, and it is easy to put something there by accident. The most reliable approach is not to send what shouldn’t be stored by the provider."
  ],
  [
   "How can I tell whether an AI browser extension is safe?",
   "See who released it and whether the developer has a clear data policy. Check the requested permissions: access to all sites and reading all pages means the extension sees your email, bank and internal systems. Find out whether such extensions are allowed in your company. If in doubt, use the AI service in a separate tab and paste in only the fragment you need: less convenient, but less risky."
  ]
 ]
}, "en");
