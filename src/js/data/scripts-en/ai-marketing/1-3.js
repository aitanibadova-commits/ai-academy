/* English lesson script and theory: ai-marketing-1-3 (translation of data/scripts/ai-marketing/1-3.js; q — check questions). */
Content.script("ai-marketing-1-3", {
 "lead": "Competitors and customer reviews are the two main sources of truth about a market. In this lesson you’ll learn to collect competitor data with sources and consolidate it into a matrix, and then to label a large body of reviews so you find real insights rather than retelling what’s already known.",
 "hook": "The model gave you an analysis of ten competitors in a minute. Half the facts couldn’t be found on their websites, and the “weaknesses” turned out to be generic phrases. Meanwhile you have two thousand reviews that no one has read in full — and they hold the answer to why customers leave.",
 "learn": [
  "Collect competitor data with sources and compare it in a single matrix",
  "Label a body of reviews using a topic list, and count rather than eyeball",
  "Tell an observation from an insight and check conclusions against the source texts"
 ],
 "s": [
  [
   "Who your competitor really is",
   "A competitor is anything a customer can choose instead of you. Besides direct players with a similar product, there are indirect ones that solve the same problem differently, and the alternative of “doing nothing” or “doing it yourself.” Lean on the persona from the previous lesson: “Here are our segments’ situations and jobs. List the ways people currently handle these jobs, including free and homemade ones.” The list usually comes out broader and more honest than the familiar roster of brands."
  ],
  [
   "Collecting data with sources",
   "Take facts about competitors from primary sources: their websites, pricing pages, newsletters, social media, ads, reviews. Perplexity helps find these pages quickly and shows the links. The rule is simple: any claim without a link doesn’t go into the table. The model’s knowledge about specific companies may be outdated or simply wrong, so we don’t analyze competitors “from memory.”"
  ],
  [
   "A comparison matrix",
   "When the breakdowns are ready, consolidate them into one table: rows are competitors, columns are the same fields. Ask the model to output it as a table you can paste into Google Sheets or Excel. In this form, repetition becomes visible right away: for example, five companies out of six promise “time savings,” and no one talks about reliability. That’s already material for positioning."
  ],
  [
   "A conclusion, not a retelling",
   "A table by itself decides nothing. The last step is to ask the model to formulate conclusions for your product: “Given the matrix and our segments’ persona, name three positions that competitors haven’t taken and that matter to customers. For each, state how we can prove it.” If there’s nothing to prove it with, the position isn’t yours yet, even if it’s free."
  ],
  [
   "An observation and an insight aren’t the same",
   "“Customers complain about delivery” is an observation. An insight explains what lies behind the behavior and suggests an action. For example: “Shoppers order gifts at the last minute and fear they won’t arrive in time for the holiday, so they choose a store with a clear delivery date rather than the lowest price.” A handy formula: a person wants one thing, but another gets in the way, because of a third. That’s exactly how to ask the model to phrase its conclusions."
  ],
  [
   "Labeling in batches",
   "A large body doesn’t fit into one message, and labeling quality drops on very long inputs. Split the reviews into batches and give each the same prompt with the topic list. Ask for the answer as a table: review number, topics, sentiment for each topic, a short quote. If a review touches several topics, it gets several labels — that’s normal and even useful."
  ],
  [
   "Where insights hide",
   "The most interesting things are usually not in the most frequent topics but at the intersections. Compare topics in high- and low-rated reviews. Look at the words customers use when they praise: they’re ready-made arguments. Find unexpected use cases: people often use a product differently from what the team intended. Ask the model: “Find reviews where the product is used for a task we don’t mention in the description.”"
  ],
  [
   "Checking against the raw text",
   "Every insight should rest on several verbatim quotes from different reviews. Ask the model to attach them to each conclusion, then open the sources: is the quote really there and does it mean what’s claimed? The model may smooth or paraphrase a phrase so that the meaning shifts. A conclusion backed by a single vivid quote remains a hypothesis for now."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "Competitor analysis with AI",
   "steps": [
    "Define the circle: direct, indirect, alternatives",
    "Collect primary sources with links",
    "Break down each one by a single scheme with quotes",
    "Consolidate into a matrix and a message map",
    "Formulate free positions and proof"
   ]
  },
  {
   "kind": "flow",
   "title": "From a body of reviews to insights",
   "steps": [
    "Collect reviews and requests in one table",
    "Clean: duplicates, empty entries, personal data",
    "Draft and approve a topic list",
    "Label in batches and count frequencies",
    "Formulate insights and check quotes"
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for breaking down a competitor’s page",
   "text": "Below is the text of a competitor’s home page in the <page> tag.\nBreak it down by fields:\n1. Whom the product is for\n2. The main promise\n3. Proof (figures, case studies, guarantees)\n4. Key features\n5. Pricing model\n6. Call to action\nFor each field — a verbatim quote from the page.\nIf there’s no data, write “no data”. Don’t make anything up.\n<page>...</page>"
  }
 ],
 "cs": {
  "title": "Example: an online booking service for salons",
  "before": "A marketer asked the model to “analyze competitors in the online booking market” and got a generic text from the model’s memory, in which some of the features turned out to be outdated.",
  "after": "They collected the pages of six services and reviews of them, broke each down by a single scheme with quotes, and consolidated them into a matrix and, separately, a map of first-screen promises.",
  "result": "It became clear that almost everyone promises “more bookings,” while in reviews customers complain about complicated setup. Ease of getting started became a positioning candidate to test."
 },
 "err": [
  "Analyzing competitors from the model’s memory without links to primary sources",
  "Comparing only direct competitors and forgetting alternatives and “doing nothing”",
  "Asking to “find insights” in a pile of reviews without a topic list or analysis plan",
  "Changing the set of topics from batch to batch — the labeling won’t add up to a common total"
 ],
 "why": "A model is good at extracting structure from text and finding repetition in large volumes, but it knows little about the current state of specific companies. So a working scheme divides the roles: facts come from primary sources, a single field scheme makes them comparable, and quotes keep the model from replacing extraction with invention.",
 "q": [
  [
   "Which of these counts as a competitor?",
   [
    "Only companies with the same product, price and audience that operate in your region",
    "Only the market leaders in your category",
    "Companies with a similar product in your city",
    "Anything a customer can choose instead of you, including “doing nothing” and “doing it yourself”"
   ],
   3,
   "Indirect competitors and alternatives often compete for the customer more than direct players."
  ],
  [
   "What is the rule for facts in a competitor matrix?",
   [
    "No link to a primary source — the claim doesn’t go into the table",
    "Take facts from the model’s memory if it answers confidently and in detail",
    "A fact is fine if two models confirm it",
    "Only figures go into the table, not wording"
   ],
   0,
   "The model’s knowledge about specific companies may be outdated or wrong."
  ],
  [
   "How does an insight differ from an observation?",
   [
    "An insight is longer and rests on more respondents than an ordinary observation does",
    "An insight explains what lies behind the behavior and suggests an action",
    "An observation is always wrong, because it relies on what customers say rather than on what they do",
    "An insight is confirmed by a survey; an observation isn’t"
   ],
   1,
   "“Customers complain about delivery” is an observation; an insight explains why and what to do."
  ],
  [
   "When does a conclusion from reviews remain a hypothesis?",
   [
    "When it’s backed by many similar quotes",
    "When the model marked it as uncertain",
    "When it rests on a single vivid quote",
    "When the reviews come from the last month"
   ],
   2,
   "Every insight should rest on several verbatim quotes from different reviews."
  ]
 ]
}, "en");
