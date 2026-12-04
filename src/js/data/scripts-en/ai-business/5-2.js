/* English lesson script and theory: ai-business-5-2 (translation of data/scripts/ai-business/5-2.js; q — check questions). */
Content.script("ai-business-5-2", {
 "lead": "Tools are rolled out in weeks, while people’s habits change over months. The effect of AI in a company is determined not by licenses but by how well employees can work with it and which rules they follow. This lesson covers how to train a team, write clear AI usage rules and sustain a culture where AI helps rather than creating hidden risks.",
 "hook": "A company bought an AI service for all employees. Three months later, half don’t use it, a quarter use it like a search engine, and a few people paste customer contracts into it and send texts without checking. The manager asks why a tool that did so well in the pilot isn’t delivering.",
 "learn": [
  "Plan team training for different roles and levels",
  "Write short AI usage rules that people actually follow",
  "Sustain a culture of sharing experience and being honest about mistakes"
 ],
 "s": [
  [
   "Why the tool isn’t enough",
   "Access to an AI service doesn’t teach anyone how to use it. People who don’t know how to set a task get weak answers and become disappointed. Those who don’t know the rules put data at risk. So rollout isn’t just licenses but also training, rules, examples and support. Without them, even a good tool is used at a fraction of its potential, or used dangerously."
  ],
  [
   "Training by role",
   "Different employees need different training. Everyone needs the basics: what AI can and can’t do, how to set a task, how to check the result, which rules apply. Those who actively use AI at work need practice on tasks from their role: a manager on emails and the CRM, an analyst on formulas and queries. A small group needs an advanced level: automation, integrations, helping colleagues."
  ],
  [
   "Learning on your own tasks",
   "Training on employees’ real tasks works best, not abstract examples. Ask participants to bring a task from their work and solve it with AI during the session. A person immediately sees the benefit for themselves and leaves with a finished result. Collect successful prompts into a shared library so colleagues don’t have to start from scratch."
  ],
  [
   "Rules on one page",
   "AI usage rules should fit on one page and be understandable without a lawyer. Which services are allowed. Which data must not be uploaded: customers’ personal data, trade secrets, passwords — unless the service is approved for them. Who checks the result and what must be checked. How to label materials created with AI. Whom to go to with questions. No one will read a long policy."
  ],
  [
   "Examples instead of prohibitions",
   "Rules work better with examples: “Allowed: ask AI to shorten your draft report. Not allowed: upload a customer contract to a personal account. Must check: any numbers and facts before sending to a customer.” Examples show how a rule applies in real work and reduce the number of questions. Update them when new typical situations arise."
  ],
  [
   "Responsibility stays with the person",
   "The most important rule of an AI working culture: the person who sent the result is responsible for it, regardless of who wrote the draft. “The AI made a mistake” can’t excuse an error in an email to a customer. This rule is about attitude, not punishment: AI is the employee’s tool, and the employee checks its work just as they would check an intern’s."
  ],
  [
   "Champions and sharing experience",
   "Every department benefits from a person who understands AI more deeply and helps colleagues: answers questions, shares good techniques, collects problems. A regular short experience exchange — say, fifteen minutes every two weeks — spreads good practices faster than any training. People learn from colleagues who solve similar tasks."
  ],
  [
   "Honesty about mistakes",
   "There will be mistakes with AI: an invented fact in a report, a poor email, data in the wrong service. If people are punished for them, they start hiding their AI use, and the risks go underground. It’s better to review mistakes openly, without looking for someone to blame: what happened, why, how to change the rules or training. Such a culture makes working with AI safer than any prohibitions."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Training by level",
   "head": [
    "Level",
    "For whom",
    "Content"
   ],
   "rows": [
    [
     "Basic",
     "All employees",
     "Capabilities, setting tasks, checking, rules"
    ],
    [
     "Practical",
     "Active users",
     "Tasks of their role, prompt library"
    ],
    [
     "Advanced",
     "Department champions",
     "Automation, integrations, helping colleagues"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "One-page rules for working with AI",
   "text": "Allowed services: the corporate AI assistant.\nDo not upload to other services: customer data,\n  contracts, financial statements, passwords and keys.\nAlways check: numbers, facts, names,\n  legal wording before sending.\nThe person who sends the result is responsible for it.\nLabel material for customers if AI helped prepare it.\nQuestions — to your department champion or the “AI help” channel.\nWe review mistakes openly, without looking for someone to blame."
  },
  {
   "kind": "flow",
   "title": "Rolling out AI in a team",
   "steps": [
    "One-page rules",
    "Basic training for everyone",
    "Practice on the tasks of one’s role",
    "Champions and experience sharing",
    "Mistake reviews and rule updates"
   ]
  }
 ],
 "cs": {
  "title": "Example: an AI assistant for the whole company",
  "before": "Licenses were bought for everyone with no training or rules. Half don’t use it, some use it as search, and a few people upload contracts and send texts without checking.",
  "after": "One-page rules with examples, basic training on participants’ tasks, champions in every department, a prompt library and regular mistake reviews.",
  "result": "Most employees use the tool under clear rules, good techniques spread through champions, and mistakes are discussed and fixed rather than hidden."
 },
 "err": [
  "Assuming that access to a service will by itself teach people to use it",
  "Writing a long policy instead of one page of rules with examples",
  "Allowing the excuse “the AI made a mistake” instead of holding the sender responsible",
  "Punishing mistakes with AI, which drives its use underground"
 ],
 "why": "The effect of AI in a company is made up of thousands of daily employee decisions: what to ask, what to check, which data to send. Training on one’s own tasks builds skills, short rules with examples set clear boundaries, and a culture of open mistake review keeps those boundaries alive. A tool without these three parts is used weakly or dangerously.",
 "q": [
  [
   "Why isn’t buying licenses enough for AI to deliver an effect?",
   [
    "People need training, rules and support to use the tool well and safely",
    "Licenses are too expensive, so companies buy them for only some employees",
    "Staff don’t trust AI until IT approves it",
    "Licences don’t cover work with company data"
   ],
   0,
   "Without training, people get weak answers; without rules, they put data at risk."
  ],
  [
   "What makes AI usage rules work?",
   [
    "A long, detailed policy that spells out every possible case and the sanctions for violations",
    "One page with concrete examples of what’s allowed, not allowed and what to check",
    "A technical block on everything not explicitly allowed",
    "Approval of the rules by lawyers only, with every employee signing that they’ve read them"
   ],
   1,
   "No one reads a long policy, while examples show how a rule applies in real work."
  ],
  [
   "Who is responsible for a result prepared with AI?",
   [
    "The AI service vendor",
    "The IT department that set up the tool",
    "The person who sent it",
    "The manager who approved using AI"
   ],
   2,
   "AI is the employee’s tool, and the employee checks its work like an intern’s."
  ],
  [
   "Why review AI mistakes openly instead of punishing them?",
   [
    "To save time on internal investigations",
    "Mistakes with AI happen less often than without it",
    "A review helps decide who shouldn’t use AI",
    "Punishment makes people hide AI use, and risks go underground"
   ],
   3,
   "Open review leads to better rules and training, which makes work safer."
  ]
 ]
}, "en");
