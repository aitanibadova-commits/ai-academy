/* English lesson script and theory: ai-marketing-1-2 (translation of data/scripts/ai-marketing/1-2.js; q — check questions). */
Content.script("ai-marketing-1-2", {
 "lead": "The whole course starts with the audience persona: positioning, content, creatives and the choice of metrics all depend on it. AI is a strong helper here, but only if you feed it real data about customers. Without it, the model produces an averaged stereotype that sounds convincing and says nothing about your people.",
 "hook": "You ask ChatGPT to “create a target audience persona for an online personal finance course” and get Anna, 32, a manager who “values quality and saves time.” Half the country fits that persona. Writing ads from it is impossible: it’s unclear what exactly is bothering Anna, what words she uses to describe it and why she hasn’t bought anything yet.",
 "learn": [
  "Build an audience persona from real sources, not the model’s guesses",
  "Describe a segment through its situation, job, barriers and the customer’s own words",
  "Separate verified facts from hypotheses in a persona and prepare interviews based on them"
 ],
 "s": [
  [
   "Why the model draws a stereotype",
   "A language model knows how people usually write about a “target audience” and reproduces the most common template: age, gender, income, abstract values. It knows nothing about your customers. So the first question isn’t “which prompt to write” but “what customer data do I have.” A persona without data is a hypothesis, and it’s more honest to call it that from the start."
  ],
  [
   "Where to get raw material for a persona",
   "Almost every company already has material: recordings of sales calls, support correspondence, survey answers, social media comments, website inquiries, reviews. Gather a few dozen such fragments into one document. Before uploading it to the model, remove names, phone numbers and emails: they’re not needed for analysis, and personal data must not be passed to an external service without grounds."
  ],
  [
   "Situation matters more than demographics",
   "Demographics rarely explain why a person buys. It’s much more useful to describe the situation: what happened in their life or work, after which they started looking for a solution. Ask the model to identify segments exactly this way: “Group customers by the situation in which they came for the product, not by age and income.” Two people of different ages in the same situation will buy for the same reason."
  ],
  [
   "The skeleton of a working persona",
   "A good persona answers seven questions: what situation is the person in, what job are they trying to get done, how did they handle it before, what got in the way, by what criteria do they choose, what doubts stop the purchase and what words do they use to describe all this. Give the model this skeleton explicitly. Then instead of a pretty story about “Anna” you’ll get a table you can write offers and copy from."
  ],
  [
   "The customer’s words are the main value",
   "The most useful thing AI pulls out of raw data is customers’ verbatim wording. A marketer writes “optimizing your personal budget,” while a customer says “I want to stop living paycheck to paycheck.” Ask the model to give two or three quotes from the sources for each point of the persona, without paraphrasing. These phrases will later become headlines, keywords and arguments."
  ],
  [
   "Fact or hypothesis",
   "Every statement in a persona should be marked: confirmed by data or assumed. Add a rule to the prompt: “For each conclusion, state which fragments it rests on. If there’s no support, mark it as a hypothesis.” That way you immediately see the persona’s weak spots. Don’t throw hypotheses away: they’re a ready list of questions to check with live customers."
  ],
  [
   "Public sources via Perplexity",
   "If you have little data of your own, start with open sources: forums, discussions, topical communities, category reviews. Perplexity is convenient because it shows sources next to the answer. Ask it to look specifically for people’s own statements, not marketers’ articles about them, and open the links yourself. A search model’s answer is a hint about where to look, not a finished conclusion."
  ],
  [
   "From persona to interview",
   "A persona built on correspondence data is still incomplete: it lacks those who didn’t buy. Use the model to prepare an interview: “Based on the hypotheses in the persona, write a 30-minute guide. Questions should be about past experience, without leading wording and without questions about future behavior.” Questions about what a person has already done yield facts, while “would you buy” questions yield polite promises."
  ]
 ],
 "sx": [
  [
   "The synthetic customer: where it helps",
   "You can ask the model to play a customer from the persona and put questions to it. This is useful as a rehearsal: checking whether the offer is clear, honing interview questions, finding obvious objections. But such a character’s answers are assembled from the model’s templates, not from your customers’ lives. You can’t draw conclusions about demand from them — only prepare for conversations with real people."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "How to build an audience persona with AI",
   "steps": [
    "Gather raw material: calls, support, surveys, reviews",
    "Anonymize the data",
    "Segment by situation and job",
    "Fill in the skeleton with quotes and marks",
    "Test hypotheses in interviews"
   ]
  },
  {
   "kind": "split",
   "title": "A prompt “off the top of your head” and a data-driven prompt",
   "bad": "Create a target audience persona for an online personal finance course.",
   "good": "Below are 40 anonymized fragments of correspondence with customers of a personal finance course.\nIdentify 3–4 segments by the situation in which people came.\nFor each: job, past solutions, barriers, selection criteria, doubts.\nFor each point — 2 verbatim quotes. Without support in the data — mark it “hypothesis”.",
   "note": "The second prompt rests on customers’ real words and immediately shows what still needs checking."
  },
  {
   "kind": "table",
   "title": "The segment persona skeleton",
   "head": [
    "Question",
    "What it gives marketing"
   ],
   "rows": [
    [
     "Situation: what happened?",
     "The moment and reason for communication"
    ],
    [
     "Job: what do they want to achieve?",
     "The offer’s main promise"
    ],
    [
     "Barriers and doubts",
     "Arguments and answers to objections"
    ],
    [
     "Selection criteria",
     "What to show in a comparison"
    ],
    [
     "Customer’s words",
     "Headlines, key phrases, copy"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a persona for a healthy meal delivery service",
  "before": "The team worked with the persona “woman aged 25–40, health-conscious, values her time.” The copy came out generic, and all the ad variants sounded the same.",
  "after": "They uploaded anonymized support correspondence and sales notes to Claude and asked it to segment by situation and give quotes. Segments emerged such as “got back into training” and “no energy to cook after work.”",
  "result": "Each segment got its own words, barriers and reasons to buy. Some conclusions were marked as hypotheses, and an interview guide for five conversations was built from them."
 },
 "err": [
  "Asking for a persona without data and taking the model’s stereotype for knowledge about the audience",
  "Describing people by demographics and values instead of situation and job",
  "Not asking for verbatim quotes — and losing customers’ living language",
  "Uploading correspondence with customers’ names and contacts to the model"
 ],
 "why": "A model does well what’s hard for a person: it reads dozens of fragments, finds repetitions and groups them. But a conclusion can only be correct within the limits of the data. The skeleton sets what to look for, quotes tie conclusions to sources, and the “hypothesis” mark keeps a plausible guess from passing itself off as fact.",
 "q": [
  [
   "Why does a persona “off the top of the model’s head” come out as a stereotype?",
   [
    "The model deliberately simplifies to keep the answer short",
    "The prompt is too short, so the model fills the persona with data from industry-wide ad reports",
    "The model knows nothing about your customers and reproduces the most common template",
    "Personas are always stereotypes whoever writes them, so this is a normal, expected result of the method"
   ],
   2,
   "A persona without data is a hypothesis, and it’s more honest to call it that from the start."
  ],
  [
   "What is more useful to segment customers by?",
   [
    "Age, gender, income and place of residence",
    "By the channel they came through",
    "By favourite social network and time online",
    "The situation in which they came for the product"
   ],
   3,
   "Two people of different ages in the same situation will buy for the same reason."
  ],
  [
   "Why ask the model for verbatim customer quotes?",
   [
    "Customers’ own words become headlines, keywords and arguments",
    "To make the persona longer and more convincing in a presentation for management",
    "Quotes are needed to confirm consent to data processing",
    "So the model works faster and doesn’t spend tokens retelling reviews"
   ],
   0,
   "A customer says “stop living paycheck to paycheck,” not “optimize the budget.”"
  ],
  [
   "Which interview questions yield facts?",
   [
    "“Would you buy this if the price were lower?”",
    "Questions about what the person has already done in the past",
    "Questions about what the person likes in the product",
    "Questions about their future plans and wishes"
   ],
   1,
   "Questions about past experience give facts, while “would you buy” gives polite promises."
  ]
 ]
}, "en");
