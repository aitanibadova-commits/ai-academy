/* English lesson script and theory: ai-business-5-1 (translation of data/scripts/ai-business/5-1.js; q — check questions). */
Content.script("ai-business-5-1", {
 "lead": "A few successful pilots don’t yet make a company stronger. For AI to deliver an effect systematically, you need a strategy: a link to business goals, a portfolio of initiatives with priorities and a one-year roadmap with clear stages. This lesson covers how to assemble such a strategy from what you already know how to do: process maps, ROI estimates and pilots.",
 "hook": "Five departments in a company have launched their own AI projects: marketing bought a text generator, support is testing a chatbot, finance a reporting tool, sales something of its own. Each project is small on its own, but together they add up to noticeable spending, different services, different security rules and no understanding of which of them actually serves the company’s goals.",
 "learn": [
  "Link AI initiatives to business goals, not to technology trends",
  "Assemble a portfolio of initiatives and prioritize by value and complexity",
  "Build a one-year roadmap with stages, owners and review points"
 ],
 "s": [
  [
   "Start with business goals",
   "An AI strategy isn’t a separate technology plan but a way to reach the company’s goals faster. If the year’s goal is customer retention, AI in support and churn analysis matters more than an ad copy generator. Take the company’s three to five main goals and for each ask: in which processes related to this goal can AI deliver a noticeable effect? That gives the strategy focus right away."
  ],
  [
   "Inventory what already exists",
   "Before planning anything new, gather what’s already in use: which services, in which departments, for which tasks, at what cost, and what data goes into them. It often turns out that the same tasks are handled by three different tools, and some subscriptions are used by no one. An inventory saves money and shows where there’s already experience to build on."
  ],
  [
   "A portfolio of initiatives",
   "Gather all ideas and current projects into one list. For each initiative, assess value — savings, revenue growth, risk reduction — and complexity: data, integrations, process changes, risks. It’s convenient to sort them into four groups: quick wins with high value and low complexity, strategic projects with high value and high complexity, minor improvements, and things better dropped."
  ],
  [
   "Quick wins and big bets",
   "A good portfolio combines two types of initiatives. Quick wins deliver results in weeks, show the team the benefit and build trust. Big bets take months but change key processes. If you do only quick wins, AI will remain a set of small improvements. If only big bets, people will tire of waiting for results. It’s usually worth starting with a few quick wins and one or two big bets."
  ],
  [
   "A shared foundation",
   "Many initiatives rely on the same things: approved services, data handling rules, an up-to-date knowledge base, access to systems, employee training. This is the foundation, and it’s cheaper to build it once for the whole company than to have each department solve it anew. In the roadmap, the foundation comes first or in parallel with the first quick wins."
  ],
  [
   "A roadmap by quarter",
   "Lay out initiatives by quarter, taking into account dependencies and team workload. In the first quarter: the foundation and two or three quick wins. In the second: scaling what worked and starting a big bet. After that, based on results. For each initiative, name an owner from the business, not just from IT, the expected result and a metric. Without a business owner, a project quickly loses its meaning."
  ],
  [
   "Governance and rules",
   "A strategy needs a governance mechanism: who approves new initiatives, who oversees security and compliance, how departments share experience. This doesn’t have to be a big committee: often a small group of representatives from the business, IT, security and legal that meets once a month is enough. Its job is to keep the portfolio focused and prevent a chaos of unconnected projects."
  ],
  [
   "Review every quarter",
   "Technology and business change quickly, so the roadmap is a living document. Once a quarter, look at the results: what worked, what didn’t, what new opportunities have appeared. Stop projects that didn’t meet expectations and move resources to successful ones. A strategy that isn’t reviewed describes a different reality within six months."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "A portfolio of AI initiatives",
   "head": [
    "Group",
    "Value",
    "Complexity",
    "What to do"
   ],
   "rows": [
    [
     "Quick wins",
     "High",
     "Low",
     "Do first"
    ],
    [
     "Big bets",
     "High",
     "High",
     "One or two, in stages"
    ],
    [
     "Minor improvements",
     "Low",
     "Low",
     "When resources allow"
    ],
    [
     "Drop",
     "Low",
     "High",
     "Don’t start"
    ]
   ]
  },
  {
   "kind": "flow",
   "title": "How to assemble an AI strategy",
   "steps": [
    "Business goals",
    "Inventory of current tools",
    "Portfolio and priorities",
    "Foundation and roadmap",
    "Review every quarter"
   ]
  },
  {
   "kind": "code",
   "title": "A roadmap line",
   "text": "Initiative: support reply drafts from the knowledge base\nBusiness goal: customer retention\nOwner: head of support\nQuarter: 1 — pilot, 2 — scaling\nDependencies: updated knowledge base, approved service\nMetric: response time, repeat contacts\nReview criterion: errors in replies no higher\n  than before implementation"
  }
 ],
 "cs": {
  "title": "Example: from scattered projects to a strategy",
  "before": "Five departments bought different AI services, security rules aren’t aligned, spending is growing, and no one can show how the projects connect to the company’s goals.",
  "after": "An inventory, a portfolio of twelve initiatives rated by value and complexity, a shared foundation, a quarterly roadmap with owners and a monthly meeting of a small working group.",
  "result": "Duplicate services were cut, the first quick wins delivered results within a quarter, and every initiative is tied to a company goal and has a metric."
 },
 "err": [
  "Building an AI strategy around technologies rather than business goals",
  "Letting each department choose its own services and rules without a shared foundation",
  "Doing only quick wins or only big bets instead of a balanced portfolio",
  "Approving a roadmap once and never revisiting it based on results"
 ],
 "why": "A link to business goals directs limited resources to where the effect matters most. A portfolio rated by value and complexity replaces arguments of opinion with a clear choice, and a shared foundation lowers the cost of every subsequent initiative. Regular review lets the strategy keep up with rapidly changing opportunities.",
 "q": [
  [
   "Where should an AI strategy start?",
   [
    "With choosing a model and provider",
    "With buying subscriptions for all departments",
    "With hiring an AI development team",
    "With the company’s business goals"
   ],
   3,
   "AI is a way to reach the company’s goals faster, not a separate technology plan."
  ],
  [
   "What is a quick win in a portfolio of initiatives?",
   [
    "A project with high value and low complexity",
    "A project with high value and high complexity",
    "Any cheap project",
    "A project competitors are already doing"
   ],
   0,
   "Quick wins deliver results in weeks and build the team’s trust."
  ],
  [
   "Why build a shared foundation?",
   [
    "So all projects go through one team",
    "Many initiatives rely on the same services, data rules and training",
    "To replace business owners with a centralised artificial intelligence team",
    "To get a volume discount from the provider"
   ],
   1,
   "Building the foundation once is cheaper than having each department solve it anew."
  ],
  [
   "How often should the roadmap be revised?",
   [
    "Never: it is approved once for the whole period",
    "Every month, as new models come out",
    "About once a quarter, based on results",
    "Only when the company’s management changes"
   ],
   2,
   "A strategy that isn’t reviewed describes a different reality within six months."
  ]
 ]
}, "en");
