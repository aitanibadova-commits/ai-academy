/* English lesson continuation (+5 min): ai-foundations-4-3 (translation of data/ext/ai-foundations/4-3.js). */
Content.ext("ai-foundations-4-3", {
 "s": [
  [
   "Skew in wording",
   "Bias shows not only in whom the model picks but in how it describes people. For one candidate it writes “confident leader”, for another with the same experience “diligent team player”. Such words then end up in references and letters. Check not only the final ratings but the descriptions: ask the model to describe two people with identical facts and compare the adjectives. If there is a difference, set a neutral vocabulary in the prompt."
  ],
  [
   "Diversity in image generation",
   "Ask a model to draw a doctor, engineer or executive and the result often repeats the same type. For advertising and training materials, that means part of your audience doesn’t see themselves in your images. The fix is simple: describe people explicitly and diversely in the prompt when it matters for the task, and review the whole series rather than one image. But don’t turn this into a caricature: the goal is a natural picture of the world, not a quota in every frame."
  ],
  [
   "What an “approved service” means",
   "Many AI services have different tiers: free personal accounts, paid personal plans and corporate plans with a contract. They can differ in whether your data is used for training, how long it is kept and who can access it. Don’t rely on a general impression of the brand. In a company, security and legal decide such questions, and an employee just needs to know the list of approved tools and the rules on what may be uploaded to them."
  ],
  [
   "Data that identifies a person indirectly",
   "Removing a name isn’t enough if details remain that make a person easy to recognize: a rare job title in a small company, the exact date of an event, a unique medical history. Before sending, read the text as an outsider: can you tell who it is about? If so, generalize the details: “department head” instead of the exact title, “in the spring” instead of a date, “a chronic condition” instead of a diagnosis, if the diagnosis isn’t needed for the task."
  ],
  [
   "Licenses for generated images",
   "Terms of use for generated images, music and voice are set by each service separately and differ between free and paid plans. Before publishing in advertising or using on products for sale, check whether commercial use is allowed on your plan. Keep the prompt and generation date: if a question arises, you can show how the image was produced. For logos and key brand elements it is safer to rework the result by hand."
  ],
  [
   "A one-page team policy",
   "The best protection against accidental mistakes is short rules everyone knows. One page: which services are allowed, which data must not be uploaded to them, who checks decisions about people, how to label AI-assisted material, whom to ask. Nobody reads a long policy, but one page with examples works. Revisit it when tools change or new tasks appear."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an AI assistant for sorting customer requests",
  "task": "The support team wants a model to sort requests by urgency and draft replies. Requests contain names, phone numbers, order numbers and sometimes health information. The work must be set up so there is no skew in priorities and no unnecessary data in the service.",
  "steps": [
   [
    "Check the service",
    "First we find out which AI tool the company has approved for customer data and on what terms. If none is approved, we work only with anonymized texts. This decision is made by security and legal, not by the support team on its own. We record the answer in the team’s rules so the question doesn’t come up every week."
   ],
   [
    "Anonymize the input",
    "Before sending, names, phone numbers, addresses and order numbers are automatically replaced with labels. Health information stays only in generalized form, if it affects urgency. The mapping table between labels and real data stays in the internal system. The draft reply comes back with labels, and the system fills in the real data on its side."
   ],
   [
    "Define urgency criteria",
    "Instead of asking to “determine urgency”, we describe rules: what counts as urgent, what as normal, what can wait — and require the model to state which phrase of the request the decision rests on. That way priority depends on content, not on how the email is written. Separately we check whether more polite or better-written emails get higher priority for the same problem."
   ],
   [
    "Test with pairs",
    "We take a dozen requests and make a variant of each with one attribute changed: name, writing style, mention of age. We compare the priorities. If they differ, we refine the criteria or remove the attribute from the input. We repeat this check after every significant prompt change and monthly on fresh requests."
   ],
   [
    "Leave the decision to a person",
    "The model suggests a priority and a draft; the operator confirms or changes them. Disputed and sensitive requests — complaints, health questions, threats — always go to a person with no automatic reply. Operators’ edits are collected, and once a month we look at where the model errs systematically. Responsibility stays with people, and the model saves them time."
   ]
  ]
 },
 "faq": [
  [
   "If I’ve anonymized the data, can I send anything?",
   "Anonymization greatly reduces the risk but doesn’t override company rules. Check that no indirect clues remain that could identify a person, and that the information itself isn’t a trade secret. For example, an anonymized contract still reveals the deal terms. If in doubt, ask whoever is responsible for data in the company — it is quicker than dealing with the consequences."
  ],
  [
   "Can I ask the model to check itself for bias?",
   "You can, and sometimes it helps spot obvious skews in wording. But the model checks itself with the same patterns that create the skew, so such a check doesn’t replace pair comparisons and a human eye. Use it as an extra filter, and do the main check on data: change one attribute and see whether the result changes."
  ],
  [
   "Do I own a text the model wrote at my request?",
   "That depends on the laws of your country and the service’s terms, and the rules keep changing. Many services assign rights in the output to the user in their terms, but that doesn’t guarantee copyright protection in every country. The more of your own contribution — concept, selection, reworking — the stronger your position. For important commercial material, check with a lawyer."
  ],
  [
   "Do I always need to say a text was written with AI?",
   "There is no single rule: schools, publications, platforms and companies set their own. In education and journalism disclosure is usually required; in business correspondence it is up to the company. A good rule: if a reader might make an important decision believing a person wrote and checked the text, say how AI was used and confirm the facts were checked."
  ]
 ]
}, "en");
