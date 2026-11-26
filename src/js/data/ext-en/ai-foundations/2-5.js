/* English lesson continuation (+5 min): ai-foundations-2-5 (translation of data/ext/ai-foundations/2-5.js). */
Content.ext("ai-foundations-2-5", {
 "s": [
  [
   "A manual chain, no automation",
   "You don’t need a programmer to work with chains. Keep each step’s prompt in your notes as a template with a slot for the input. Run each step in a new chat or a separate conversation in a project: that way the history of earlier steps doesn’t influence it. Copy each step’s result into the next template after a quick check. Such a manual pipeline is slower than an automated one, but it lets you debug the chain on real tasks before investing in automation."
  ],
  [
   "Pass on only what is needed",
   "It is tempting to pass everything to the next step: the source document, intermediate results, reasoning. But every extra piece of context distracts the model from the step’s task. The email-writing step needs the extracted facts and tone requirements, not the forty pages of original correspondence. Decide for each step what its input is and pass exactly that. The exception is the review step: it needs both the result and the source, or it can’t compare one with the other."
  ],
  [
   "Where to put a person",
   "A person isn’t needed everywhere in a chain, but where an error is most expensive and easiest to catch. Usually that is two points. The first is after fact extraction: checking a short list of facts is quick, and an error in it ruins everything downstream. The second is before the result leaves the team: to a client, management, a system. Intermediate steps such as drafting and internal critique can be left to the model and inspected only when the final result isn’t satisfactory."
  ],
  [
   "Limit the revision loop",
   "A “critic — revision” pair of steps can spin forever, and each round doesn’t necessarily improve the text. The critic model almost always finds something, since that is what it was asked to do, and revisions start erasing good parts and making the text more uniform. Set a stop condition: the loop ends when every checklist item is met or after two rounds. If problems remain after two rounds, that is a signal to look at the step’s prompt rather than keep looping."
  ],
  [
   "Branches instead of one path",
   "Not every input needs to take the same path. Add a classification step at the start of the chain: simple request, complex, non-standard. A simple one goes straight to a short reply template. A complex one takes the full path with fact extraction and review. A non-standard one goes to a person. Branches save time and tokens on simple cases and give more attention to complex ones. The key is making classification reliable, with a list of categories, examples and an “unclear” category for borderline cases."
  ],
  [
   "When a chain is unnecessary",
   "A chain isn’t a goal in itself. If a task fits in one prompt and the result consistently passes your checklist, there is no point splitting it: each new step adds time, a place for errors at the joins and maintenance work. Start with one good prompt. Split when you see a specific problem: the model loses part of the data, mixes analysis with writing, the check inside the answer doesn’t work. Each step in a chain should solve a problem you have seen, not one that might arise someday."
  ]
 ],
 "walk": {
  "title": "Walkthrough: an FAQ section from support conversations",
  "task": "The support team wants to update the FAQ section on the website. There is an export of customer requests from the last quarter and the internal knowledge base. A single prompt produced generic questions, and some answers contradicted the knowledge base. We build a chain of several steps.",
  "steps": [
   [
    "Extraction step",
    "We split the export into parts and ask the same thing for each: “List the customers’ questions, rephrasing each as one sentence from the customer’s point of view. Keep the request number.” The format is a table: request number and question. The number lets any question be checked against the original request. Gate: the number of rows matches the number of requests containing questions."
   ],
   [
    "Grouping step",
    "We merge the tables and ask for similar questions to be grouped, each group given one wording, with the number of requests in the group. The groups with the most requests go into the section. Here we put a person: a support specialist checks that different problems weren’t merged into one group and that an important topic with few requests wasn’t lost."
   ],
   [
    "Answers from the knowledge base",
    "For each selected question we pass only the relevant knowledge-base articles and ask for a customer-facing answer: short, without internal jargon, with a link to the source article. We add a rule: if the base has no answer, write “not in the base” rather than making one up. Such questions become a to-do list for updating the base itself."
   ],
   [
    "Review step",
    "A separate request with the role of a picky editor receives the answer and the source article and checks against a checklist: does the answer match the article, is it clear to a customer without context, does it promise anything beyond what the base says. Answers with remarks go back to the answer step together with the remark, for at most one more round."
   ],
   [
    "Assembly and final check",
    "We assemble the section, order the questions by topic and give it to the head of support for a final read before publishing. All step prompts are saved as versioned templates. A quarter later we run the chain on a new export: the section is updated in hours rather than weeks, and we can see which questions are being asked more often."
   ]
  ]
 },
 "faq": [
  [
   "How do I know it’s time to split a task into a chain?",
   "There are several signs. The result of a single prompt is unstable and it is hard to tell what exactly breaks. The model skips part of the input data. The task mixes different kinds of work: find, calculate, write, check. The prompt has grown so large that you yourself struggle to read it. If you see at least two signs, try separating out the first step, usually fact extraction, and compare the result."
  ],
  [
   "Do I need a programmer to run a chain?",
   "Not to start. A chain can be run by hand in chat with templates in your notes, and many services let you save instructions in projects. A programmer or automation tools are needed when the chain works reliably and the volume is large: then joins, gates and retries are easier to handle in code. But it is better to debug the logic of the steps by hand before automating."
  ],
  [
   "How many times should the critique step run?",
   "Usually one round of critique and revision is enough, sometimes two. Beyond that the benefit drops quickly and the risk of spoiling good parts grows. What matters more than the number of rounds is the quality of the checklist: the critic should check specific criteria rather than look for something to improve. If the text still fails after two rounds, the problem is in how the writing step is set up."
  ]
 ]
}, "en");
