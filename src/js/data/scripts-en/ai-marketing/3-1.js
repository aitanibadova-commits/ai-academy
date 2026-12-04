/* English lesson script and theory: ai-marketing-3-1 (translation of data/scripts/ai-marketing/3-1.js; q — check questions). */
Content.script("ai-marketing-3-1", {
 "lead": "Content attracts customers when it answers what people actually search for and comes out on a plan, not on inspiration. In this lesson you’ll build an SEO foundation — search intents and query clusters based on real data — and turn it into a content plan by funnel stage with briefs for authors.",
 "hook": "A company blog has been publishing twice a week for a year, but only a handful of people come from search. Topics were chosen on the principle of “what we’ve long wanted to write about,” and articles were written without a brief: each about something of its own, and none answering the question a person came with.",
 "learn": [
  "Determine a query’s intent and cluster queries using real data, not the model’s guesses",
  "Build a content plan from the goal and funnel stages as a matrix",
  "Write an SEO brief from which an author can produce the piece without back-and-forth"
 ],
 "s": [
  [
   "Intent is what the person wants to get",
   "Search intent is the task behind a query. “How to choose running shoes” — the person wants to understand. “Best running shoes for asphalt” — to compare options. “Buy” — to make a purchase. Different intents need different pages: a guide, a roundup, a product page. Ask the model to determine the intent for each query and explain which page type suits it."
  ],
  [
   "Query data doesn’t come from the model",
   "A language model doesn’t know real query volumes and may invent plausible numbers. Take the list of queries and their volumes from search engines’ statistics services and SEO tools. Bring in the model at the next step: to clean the list of junk, group it, find missing phrasings that should then be checked in the same tools."
  ],
  [
   "Clustering queries",
   "A cluster is a group of queries answered by one page. Give the model the list and ask: “Group the queries so that each group contains queries with the same intent that one article can answer. For each group, suggest a main query and a topic.” Check disputed cases against search results: if a search engine shows the same pages for two queries, they can usually be merged."
  ],
  [
   "An SEO brief for the author",
   "The result of the work is a brief from which a person or the model will write the article. It contains the intent and page type, the main and secondary queries, the title and description, an H1–H3 outline with section theses, an FAQ block, internal links to your pages and the places where first-hand experience is needed: examples, photos, an expert’s opinion. It’s experience that sets an article apart from dozens of rehashes."
  ],
  [
   "Goal first, then topics",
   "Start not with topics but with what the content should change over the quarter. For example, bring more leads from a new segment, reduce the number of repetitive questions in support or prepare the audience for a product launch. Each goal has its own metric and its own set of formats. The first line of the prompt: “The content goal for the quarter is such-and-such. Every topic in the plan must serve it, and for each, state how.”"
  ],
  [
   "Funnel stages",
   "People at different stages search for different things. While someone is only becoming aware of the problem, they need explanations and examples. When choosing — comparisons, breakdowns, case studies. Before deciding — answers to doubts and proof. Ask the model to distribute topics by stage and show the balance. A common picture: almost the whole plan serves the first stage and leaves those who are already choosing without the arguments they need."
  ],
  [
   "The plan matrix",
   "A convenient form for the plan is a table: week, rubric, topic, funnel stage, segment, format, channel, call to action. Ask the model to output it as a table or in CSV format, meaning delimited text that opens in any spreadsheet. In a table, the plan is easy to sort, filter and hand out to authors, and gaps are visible right away."
  ],
  [
   "A brief instead of one line",
   "A one-line topic gives an author too much freedom. For each content unit, ask the model to make a short brief: for whom, what task it solves, the main thesis, which proof to use, what the reader should do, a link to the tone guide. Then both the author and the model at the writing stage get an equally clear assignment."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From queries to an SEO brief",
   "steps": [
    "Collect queries and volumes in SEO tools",
    "Determine intent and group into clusters",
    "Study the results for the main query",
    "Build an H1–H3 outline, title and description",
    "Assemble a brief with FAQ, links and spots for experience"
   ]
  },
  {
   "kind": "flow",
   "title": "How to build a quarterly content plan",
   "steps": [
    "The quarter’s goal and metric",
    "Rubrics from the message hierarchy",
    "Topics from customers’ questions and objections",
    "Distribution by stage, format, week",
    "A brief for every content unit"
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for an article’s structure",
   "text": "You are an SEO editor. Below is a query cluster with volumes from an SEO tool.\nIntent: informational; the person is choosing their first running shoes.\n1. Suggest an H1 with the main query.\n2. Build an H2–H3 outline: each important query in the cluster gets its own section.\n3. For each section — a one-sentence thesis.\n4. Give 3 title options and 2 description options.\n5. Mark where our experience is needed: examples, photos, a coach’s opinion.\nHeadings in natural language, without stuffing keywords.\n<queries>...</queries>"
  }
 ],
 "cs": {
  "title": "Example: an article for a sports shoe store’s blog",
  "before": "Articles were written from a list of key phrases: one page per phrasing, with frequent repetition. The texts duplicated each other and competed with one another.",
  "after": "They collected queries in an SEO tool, grouped them by intent with the model, studied the search results and built one H1–H3 outline per cluster. Frequent questions and store salespeople’s tips were added to the brief.",
  "result": "Instead of several similar texts, there was one thorough article where each reader question has its own section and there’s experience competitors don’t have."
 },
 "err": [
  "Taking query volumes from the model instead of SEO tool data",
  "Writing one article for queries with different intents — or several for one",
  "Asking for “post ideas” without a quarterly goal — the plan isn’t tied to a result",
  "Making up topics instead of using real customers’ questions and objections"
 ],
 "why": "Search engines aim to show the page that best solves a person’s task. Intent determines what kind of page it should be, the cluster determines which questions to cover on it, and the heading structure determines how quickly the answer can be found. The model speeds up this work, while data and experience make the result competitive.",
 "q": [
  [
   "What is search intent?",
   [
    "The number of searches per month for a keyword across the regions",
    "A page’s position in search results and how it changed last month",
    "A list of keywords",
    "The task behind the query: understand, compare or buy"
   ],
   3,
   "Different intents need different pages: a guide, a roundup, a product page."
  ],
  [
   "Where should query volumes come from?",
   [
    "From search engine statistics services and SEO tools",
    "From the model’s answer when asked to estimate demand",
    "From competitors’ articles that already rank at the top",
    "From the number of search results"
   ],
   0,
   "A model doesn’t know real volumes and may invent plausible numbers."
  ],
  [
   "What is a query cluster?",
   [
    "A random set of keywords collected in one go from search engine suggestions",
    "A group of queries with the same intent that one page answers",
    "All queries the site appears for in search",
    "Queries sharing the same main keyword"
   ],
   1,
   "If a search engine shows the same pages for two queries, they can usually be merged."
  ],
  [
   "Where should building a content plan start?",
   [
    "With a list of topics the team finds interesting",
    "With a list of the highest-volume queries",
    "With the quarter’s goal and metric",
    "With the publishing schedule"
   ],
   2,
   "Every topic in the plan must serve the goal, and it should be clear how."
  ]
 ]
}, "en");
