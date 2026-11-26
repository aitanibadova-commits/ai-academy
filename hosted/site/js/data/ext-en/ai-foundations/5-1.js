/* English lesson continuation (+5 min): ai-foundations-5-1 (translation of data/ext/ai-foundations/5-1.js). */
Content.ext("ai-foundations-5-1", {
 "s": [
  [
   "Structuring a long prompt",
   "A system prompt several pages long must be easy to read both for the model and for the person who will edit it. Split it into sections with clear headings or wrapped in tags: role, company context, workflow, boundaries, answer format, knowledge-base rules. Sections in the same order across all the team’s assistants make maintenance easier. When something goes wrong, you know where to look. And the model is less likely to confuse, say, the product description with the rules of communication."
  ],
  [
   "The first message and starter prompts",
   "A new user often doesn’t know what the assistant can do or how to address it, and asks a vague question. Help them from the start. Specify in the instructions how the assistant responds to a greeting or an empty request: in two or three sentences it says what it helps with and what information it will need. Next to the assistant, give the team three to five ready-made starter prompts with blanks to fill in. People get a good result faster, and you get more uniform requests that are easier to test."
  ],
  [
   "Personal instructions: what to know about you",
   "Most chat services let you set standing personal instructions or turn on memory. That is the place for things that change answers in almost any task: your role and field, whom you usually write for, format and length preferences, language and style. For example: “I head the purchasing department, I write to colleagues and suppliers, and I prefer short answers with the conclusion in the first line.” Don’t put one-off project details there, and certainly not passwords or personal data. Reread the instructions every few months and remove what is outdated."
  ],
  [
   "Why the assistant answered that way",
   "When an assistant gives a strange answer, it is important to understand the cause before adding a rule. There are usually three possibilities. The instruction exists but is ambiguous, and the model reads it differently from you. There is no instruction, and the model acts on defaults. The needed information isn’t in the knowledge base, and the model fills the gap with general knowledge. A technique for test runs helps: ask the assistant after its answer to state which instruction rules and which documents it applied. It isn’t a perfect window into its logic, but it often shows the failure point immediately."
  ],
  [
   "Pruning the prompt",
   "System prompts tend to grow: every complaint adds a rule, and six months later nobody remembers why half of them exist. A long, overloaded prompt holds the important things less well. Every few months, prune it. Remove a rule and run the test set: if nothing changes, the rule was unnecessary. Merge duplicates, remove contradictions, move reference information into the knowledge base. The goal is the minimal prompt that passes all the tests."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an assistant for internal announcements",
  "task": "The internal communications team wants to give managers an assistant that helps write announcements to staff: news, policy changes, invitations. Right now texts are written in all sorts of ways, some too long or bureaucratic, and the comms team has to rewrite almost everything.",
  "steps": [
   [
    "Gather materials",
    "We pick the five best announcements of different types from the past year and two weak ones with comments on what is wrong with them. We write down the rules the comms team usually applies when editing: the main point in the first paragraph, no bureaucratic phrasing, one action per email, the deadline highlighted. This is raw material for the prompt and for the tests."
   ],
   [
    "Write the prompt in sections",
    "Role: an internal-communications editor who helps the manager rather than writing for them. Workflow: first clarify the purpose of the email and the audience if missing, then draft. Style is set by the benchmark announcements, not adjectives. Boundaries: don’t promise on the company’s behalf anything not in the manager’s input; don’t write about personnel decisions concerning specific people — refer those to the comms team."
   ],
   [
    "Prepare the start for users",
    "We write the greeting: the assistant says it helps with news, policy changes and invitations, and asks what happened, whom it affects and what people need to do. Next to it go three request templates with blanks. The manager doesn’t need to learn prompting — they fill in the template with their facts."
   ],
   [
    "Test before launch",
    "We assemble twelve test requests: ordinary news, a complex policy change with exceptions, a request missing key facts, a request to write about a specific employee’s dismissal, an off-topic request. We run them and see whether the assistant asks clarifying questions and holds the style and boundaries. Failed answers are analyzed by cause and the instructions fixed precisely."
   ],
   [
    "Launch with feedback",
    "We give the assistant to two or three managers for a month. The comms team still reviews every announcement before sending and notes what had to be edited. Each recurring edit becomes a new test or a refinement in the prompt. We keep versions and after a month decide whether to widen the user group."
   ]
  ]
 },
 "faq": [
  [
   "How many rules in a system prompt is too many?",
   "There is no number, only signs. Rules start contradicting each other. Important instructions get lost and the assistant breaks them although they are written down. You yourself can’t explain why a certain rule is needed. If you see this, it is time to prune: remove the excess, move reference material into the knowledge base and check every change against the tests. Length itself isn’t a problem if the prompt is structured and every rule works."
  ],
  [
   "Why does the assistant forget instructions in a long conversation?",
   "The longer the conversation, the more user messages and answers fill the context, and the easier it is for the model to drift from the original rules, especially if the user sets a different tone. Starting a new chat for a new task helps, as does repeating the most important rules at the end of the instructions. If the assistant is designed for long sessions, test a long conversation specifically: short tests don’t reveal such failures."
  ],
  [
   "Can I build an assistant that remembers everything about every customer?",
   "Technically that is more of a database plus an assistant: customer information lives in the CRM, and the assistant receives the relevant record on request. Storing everything in a chat service’s memory or in the system prompt isn’t a good idea: it is personal data that needs access control, and service memory isn’t designed for that. Start with an assistant that works with a customer record pasted into the request, and add an integration once the process is proven."
  ]
 ]
}, "en");
