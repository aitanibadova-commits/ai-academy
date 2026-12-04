/* English lesson script and theory: claude-mastery-1-3 (translation of data/scripts/claude-mastery/1-3.js; q — check questions). */
Content.script("claude-mastery-1-3", {
 "lead": "A project in Claude is a workspace where all chats share common instructions and a common knowledge base: documents, reference material, examples. You explain the context once, and every new chat inside the project already knows who you are, what you’re working on and which materials to use. In this lesson we build a project that genuinely saves time.",
 "hook": "You prepare materials for one product: descriptions, customer replies, presentations. And every time you upload the same spec, paste the tone rules and explain who the target audience is. A week later you have twenty chats, each with its own version of the spec, and it’s no longer clear which one is current.",
 "learn": [
  "Decide which tasks to move into a separate project and which to leave in ordinary chats",
  "Write project instructions that set the role, rules and format for all chats",
  "Fill the knowledge base so Claude finds what it needs and cites the source"
 ],
 "s": [
  [
   "What a project is",
   "A project combines three things: instructions that apply in all its chats, a knowledge base of uploaded files and texts, and the chats on that topic themselves. When you start a chat in a project, Claude already sees the instructions and can draw on the base’s materials. In essence it’s the persistent context from the previous lesson, only tied not to you personally but to a specific piece of work."
  ],
  [
   "When you need a project",
   "A project is justified when tasks repeat and rely on the same materials. Good candidates: a product or client you work with for months; a course you’re writing; research with a set of sources; regular reports using one template. A one-off question or quick translation doesn’t need a project. The guideline is simple: if you’re uploading the same file for the third time, it’s time to create a project."
  ],
  [
   "Project instructions",
   "Instructions are the system role for all chats in the project. They should describe who you are and whom you work for, the overall goal, rules for tone and terminology, the default answer format and how to use the knowledge base. Write them concretely and briefly, like a memo for a new employee. Don’t put a particular day’s tasks in the instructions — those go into chat messages."
  ],
  [
   "How to refer to the knowledge base",
   "For Claude to rely on the materials rather than general knowledge, say so explicitly in the instructions: “Answer based on the project files. If they don’t contain the answer, say so. Name the file the information comes from.” The last rule is especially useful: you immediately see where a fact comes from and can check it in the original source in a minute."
  ],
  [
   "What to put in the base",
   "Materials you already use work best: specs, a glossary, a style guide, examples of good texts, answers to frequent questions. Samples are valuable: two or three reference emails or reports show the model the needed level better than any description. Don’t put in everything: drafts, outdated versions and duplicates create contradictions, and the model may rely on the wrong file."
  ],
  [
   "Order in the files",
   "Give files clear names: “Product glossary,” “Tone and style — rules,” “Price list — current.” At the start of a long document it helps to write one line about what it is and what it’s for. When a document is updated, replace the old version rather than adding the new one alongside. Two versions of the same policy in the base are a common cause of answers that contradict your current rules."
  ],
  [
   "Chats inside a project",
   "Inside a project the rule “one task, one chat” still applies. The project provides the shared context, and each chat stays short and focused. Good results from chats can be returned to the base: for example, an approved presentation structure or an agreed list of terms. That way the project accumulates the team’s knowledge over time, not just the original files."
  ],
  [
   "Projects in a team",
   "In team accounts a project can be shared with colleagues. Then everyone has the same instructions and the same base, and customer replies or documents come out in a single style. Assign someone responsible for the knowledge base: they keep the files current and edit the instructions when rules change. Without an owner, a shared project quickly fills up with outdated materials."
  ]
 ],
 "sx": [
  [
   "A large knowledge base",
   "When there are many materials, Claude may work with the base selectively, pulling in the most relevant fragments for the question. So phrase questions with keywords from the documents and name the file you need if you know it: “Using the document on return conditions, check whether an item can be returned after a month.” This raises the chance that exactly the right section gets into the answer."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "A project instructions template",
   "text": "You help the support team of a grocery delivery service.\nGoal: fast, accurate and friendly replies to customers.\nRely only on the project files. If the answer isn’t there, say so directly.\nState which file a fact comes from.\nTone: polite, calm, no bureaucratic language or stock apologies.\nCustomer reply format: up to 100 words, the solution and the next step.\nTerms strictly as in the “Glossary” file."
  },
  {
   "kind": "table",
   "title": "What to put in a project’s knowledge base",
   "head": [
    "Material",
    "Why the model needs it"
   ],
   "rows": [
    [
     "Glossary and terms",
     "Consistent names and wording"
    ],
    [
     "Tone and style rules",
     "A recognizable voice in every answer"
    ],
    [
     "Reference samples",
     "A guide to level and structure"
    ],
    [
     "Policies and conditions",
     "Facts instead of guesses"
    ],
    [
     "Frequent questions and answers",
     "Ready solutions for typical situations"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "How to build a working project",
   "steps": [
    "Choose recurring work with shared materials",
    "Write short instructions: role, goal, rules",
    "Upload current files with clear names",
    "Test on three typical tasks",
    "Update the base and instructions as you go"
   ]
  }
 ],
 "cs": {
  "title": "Example: a project for a product launch",
  "before": "The team prepared launch texts in scattered chats. Each had its own version of the product description, and the materials used three different names for one feature.",
  "after": "They created a project: instructions with a role and tone rules, and in the base the current spec, a glossary and two reference texts. They asked the model to state the source file for facts.",
  "result": "New texts use consistent terms right away, and disputed facts are easy to check against the cited file. Updating the spec now means replacing one file."
 },
 "err": [
  "Putting drafts and old versions in the base next to current ones — the model takes the wrong file",
  "Writing a particular day’s tasks into the project instructions instead of permanent rules",
  "Not asking for file citations and then not knowing where a fact in the answer came from",
  "Creating a project for a one-off question where an ordinary chat would do"
 ],
 "why": "Answer quality is determined by context, and a project makes good context permanent. Instructions set the role and rules before the first message, the knowledge base provides facts instead of guesses, and the requirement to name the source makes the answer checkable. The model doesn’t have to guess, and you don’t have to repeat yourself.",
 "q": [
  [
   "When is it time to create a project?",
   [
    "For any question, so chats don’t get lost",
    "Only for team accounts",
    "When you’re uploading the same files for the third time for recurring tasks",
    "When a chat gets longer than ten messages and the model starts forgetting the beginning"
   ],
   2,
   "Projects suit recurring work that relies on the same materials."
  ],
  [
   "What belongs in project instructions?",
   [
    "Today’s specific task",
    "The full text of every project document, pasted straight into the instructions so the model sees it",
    "A list of every file in the knowledge base with a short description",
    "Role, goal, tone, default format and how to use the base"
   ],
   3,
   "A particular day’s tasks go into chat messages."
  ],
  [
   "Why ask Claude to name the source file?",
   [
    "You can see where a fact comes from and check it quickly",
    "It makes answers longer and more detailed",
    "It’s a mandatory condition for uploading files to a project",
    "Otherwise the model won’t use the uploaded files"
   ],
   0,
   "A cited answer becomes checkable."
  ],
  [
   "A policy was updated. What should you do with the base?",
   [
    "Add the new version next to the old one, labelled with dates",
    "Replace the old version with the new one",
    "Keep both, marking the new one in its name",
    "Create a new project with the updated policy"
   ],
   1,
   "Two versions of one policy cause contradictory answers."
  ]
 ]
}, "en");
