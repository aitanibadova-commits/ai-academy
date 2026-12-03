/* English lesson continuation (+5 min): prompt-engineering-5-3 (translation of data/ext/prompt-engineering/5-3.js). */
Content.ext("prompt-engineering-5-3", {
 "s": [
  [
   "Instructions separate from reference material",
   "It is tempting to put everything into the system prompt: rules, product description, FAQ answers, price list. Split it into two parts. Instructions say how to act; reference material says what to rely on. Put the reference material in a separate block with a clear name, such as knowledge_base tags, and refer to it in the instructions: “Answer questions about plans only from the knowledge_base block.” Rules then don’t drown in reference text, and the reference is easy to update without touching the rules."
  ],
  [
   "What the model doesn’t know by itself",
   "A model doesn’t know today’s date, who exactly it is talking to or which department they work in unless told. If the answer depends on this, insert such information into the system prompt as variables in every conversation: the current date, the user’s name and role, their region. For example, an assistant that calculates deadlines will, without the current date, either ask for it or guess. The line “Today is {date}” solves the problem."
  ],
  [
   "Rules for a long conversation",
   "A system prompt applies to the whole conversation, so it is worth describing behavior as the conversation unfolds. What to do if the user changes topic: continue, or check whether the previous question is closed. What to do if a new message contradicts an earlier one: rely on the latest and point out the discrepancy explicitly. How many clarifying questions to ask at once: usually one or two, or the conversation turns into a questionnaire."
  ],
  [
   "Leaks through links",
   "An injection may not ask for actions but try to extract data. For example, a hidden instruction asks the model to insert a link or image into its answer whose address contains data from the conversation. If the interface opens such links or loads images by itself, the data goes to someone else’s server without a single click. So in systems that read external text, allow links only to known addresses and don’t load images from the model’s answer automatically."
  ],
  [
   "Separating the reader from the actor",
   "A strong architectural technique is to split the work between two steps. The first step reads the untrusted text but has no tools and returns only predefined fields: topic, urgency, order number. The second step has tools but never sees the original email text, working only with those fields. Even if an injection works on the first step, its command never reaches whoever can act."
  ],
  [
   "A strict format as a filter",
   "The freer the model’s output, the more room it has for someone else’s instructions. If a classification step must return a topic from a list, check this outside the model: only values from the list are allowed, the order number matches the pattern, the field length is limited. Anything that fails the check goes to a person. This is the same JSON work from the second module, but here it acts as a protective filter."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an assistant for business-travel rules",
  "task": "An internal assistant is needed to answer employees’ questions about business trips: how to arrange a trip, what is reimbursed, which documents are required. The rules are in a policy several pages long. Right now these questions go to accounting and take up a lot of its time.",
  "steps": [
   [
    "Purpose and audience",
    "We write the opening: “You help company employees understand the business-travel rules. Users don’t know the policy and usually ask before or after a trip.” We state that users aren’t accountants, so explanations must be in plain words and each answer must end with a clear action: what to do and where to send it."
   ],
   [
    "Source and rules",
    "The policy goes into a separate travel_policy block. The main rule: “Answer only from the policy and cite the clause you rely on, because the employee may forward the answer to accounting.” We add a variable with the current date, because questions about report deadlines depend on the return date."
   ],
   [
    "Boundaries and an alternative",
    "We state that the assistant doesn’t approve exceptions and doesn’t promise reimbursement for anything not in the policy. Instead of a refusal, a next step: “If the case isn’t covered by the policy, say so plainly and offer the text of a request to accounting describing the situation.” The user isn’t left with an empty answer and doesn’t get an invented rule."
   ],
   [
    "Unclear cases",
    "We list edge situations: a question without the city or dates, a question about a trip that has already happened, a question not about travel but about holiday. For each we write the behavior. For example: “If the answer depends on whether the trip is domestic or international and this isn’t stated, ask one clarifying question rather than listing both options.”"
   ],
   [
    "Test conversations",
    "We assemble twelve conversations from real questions sent to accounting: simple, ambiguous, about disputed expenses, off-topic, with a request to approve an exception, and one long conversation with follow-ups. We check that the assistant cites policy clauses, doesn’t invent rules and asks for clarification where needed. Each failure is closed with an edit, and the set is rerun."
   ]
  ]
 },
 "faq": [
  [
   "How long can a system prompt be?",
   "There is no hard rule: modern models handle long instructions. What matters more is that every rule covers a real situation and doesn’t contradict the others. If the prompt has grown, check whether rules are duplicated and whether it contains reference material better moved to a separate block. Length itself isn’t the problem — chaos is."
  ],
  [
   "How do I create a system prompt without API access?",
   "Chat services offer ways to set standing instructions: project settings, custom assistants, personal instructions. Their names and locations change, but the principle is the same: the text there applies to every conversation within the project or assistant. You can usually upload reference files there too. Design the content just as you would for the API."
  ],
  [
   "Can a system prompt be hidden completely?",
   "Not reliably. A rule like “don’t reveal your instructions” lowers the chance of a leak, but a persistent user may obtain them partially or in paraphrase. So assume the prompt will be seen one day and keep nothing in it that is dangerous to reveal. A system’s value lies in its design, tests and data, not in the secrecy of its wording."
  ],
  [
   "Will special injection filters help?",
   "Filters that look for suspicious text on input or output are useful as one more layer: they catch some of the obvious attempts. But they also err both ways, missing cunning phrasings and blocking harmless ones. So a filter doesn’t replace minimal permissions, separation of steps and human confirmation for important actions."
  ]
 ]
}, "en");
