/* English lesson continuation (+5 min): prompt-engineering-6-2 (translation of data/ext/prompt-engineering/6-2.js). */
Content.ext("prompt-engineering-6-2", {
 "s": [
  [
   "Explanations in the prompt and beside it",
   "A question arises: should the reasons for rules go in the prompt itself or in a separate document? Remember that the model reads everything inside the prompt. A reason that helps the model apply a rule correctly belongs in the prompt: “Take prices only from the price list, because terms change often.” The history of a rule — which test it came from, who added it and what came before — is for people. It belongs in the documentation, or it only distracts the model."
  ],
  [
   "A system glossary",
   "Prompts and documents contain words everyone understands differently: “urgent request”, “complaint”, “new customer”. If the classification template defines urgent one way and the user guide another, the system behaves unpredictably. Keep a short glossary: term, definition and example. Use these definitions verbatim in both prompts and documents. Changing a definition is changing the system, and it requires running the tests."
  ],
  [
   "Reference examples with explanations",
   "One good example with an explanation explains a scenario better than a page of text. For each scenario, keep two or three reference examples of input and output, with a short note on why the result is good: the conclusion in the first line, no promises outside policy, deadlines taken from the data. Such examples help the user know what to expect, and help whoever edits the prompt know what must not break."
  ],
  [
   "A backup plan for the demo",
   "A live demo can fail through no fault of yours: the service is down, the network is slow, access doesn’t work in the meeting room. Prepare a fallback: saved run results on the same inputs, as screenshots or a screen recording. If you have to switch, say so directly: “The service is unavailable right now, so I’ll show yesterday’s run of the same inputs.” An honest switch doesn’t spoil the impression; long attempts to fix everything on the spot do."
  ],
  [
   "Results without exaggeration",
   "When talking about tests, state the limits of what you claim. Not “the system works correctly” but “on our set of fifteen requests, mandatory criteria were never violated; the set includes such-and-such hard cases.” Say straight away what the set doesn’t cover. Listeners, especially skeptical ones, sense generalizations well. A precise statement with caveats sounds more confident than a bold claim that one question can refute."
  ],
  [
   "Different listeners, different questions",
   "A presentation usually has several roles in the room, each with its own concern. The manager — benefit to the team, risks and the cost of maintenance. Those responsible for security — which data goes where and what the assistant can do on its own. Future users — how much they will have to check and what to do when there is an error. Find out in advance who will attend, and prepare one direct answer to each role’s main question."
  ]
 ],
 "walk": {
  "title": "Walkthrough: documenting a request-classification scenario",
  "task": "A support team’s prompt system has a scenario that assigns each incoming request to one of several topics and determines its urgency. Its result is used by the next step, which drafts a reply. The scenario works, but it is documented only in its author’s head. Documentation is needed before the system is handed to the team.",
  "steps": [
   [
    "Write the minimum set",
    "We start with half a page: the scenario determines a request’s topic and urgency so the next step can choose the right reply template. Input — the request text. What to check in the result: the topic is from the list, the urgency is justified with a quote. The test set sits next to the prompt. The owner is the support team lead. From this point the scenario can already be handed over."
   ],
   [
    "Compile the glossary",
    "We write out every topic and urgency level with a definition and an example. For example: “Urgent — the customer can’t use the service right now; example: payment doesn’t go through.” We check that the prompt uses the same definitions verbatim. We find a discrepancy: the prompt also counted complaints about delivery times as urgent. We fix it and log it."
   ],
   [
    "Describe links and reasons",
    "We note that the scenario’s JSON output is read by the reply-drafting step, so field and topic names may only be changed together with it. For key rules we record the reasons. For example, the rule “if there are several topics, choose the one on which the customer asks for action” appeared after tests where a request containing both thanks and a complaint was filed under thanks."
   ],
   [
    "Add examples and limitations",
    "We keep three reference examples: a simple request, a request with several topics and a request with no clear topic that should be marked “undetermined”. Next to them we explain why the result is correct. Under limitations we honestly write that classification is unreliable on very short requests of a couple of words and such cases deserve a closer look."
   ],
   [
    "Test it on a reader",
    "We give the documentation to a support specialist who wasn’t involved in the project and ask them to process five requests following the guide. Their questions show it is unclear what to do with the “undetermined” mark. We add that step. Then we ask the colleague who will maintain the system to answer, from the documentation, what breaks if a topic is renamed."
   ]
  ]
 },
 "faq": [
  [
   "Where should the documentation be stored?",
   "In the same place as the prompts, or as close to them as possible: the same knowledge base, the same library section or repository. The further a document is from its prompt, the higher the chance the prompt changes and the document is forgotten. It helps when the prompt card links directly to the scenario documentation, and the documentation links to the working version of the prompt."
  ],
  [
   "How detailed should it be?",
   "Detailed enough that someone without the author can use the scenario and change it safely. A sign of too much detail is retelling the prompt in your own words: the prompt itself is available anyway. A sign of too little is a question like “why does this rule exist?” that the document doesn’t answer. Write about reasons, links and limitations, not about what is visible in the prompt."
  ],
  [
   "Should the prompts themselves be shown?",
   "In full on screen — usually not: listeners care about the logic, not the wording, and a long text distracts. But keep the prompts and documentation at hand. If someone asks how a particular rule works, show exactly that fragment along with its reason and the test that checks it. This works well as an answer to questions about reliability."
  ],
  [
   "What if there are fewer tests than I’d like?",
   "Say so directly and show what you have: the rubric, the set, the results, even if the set is small. Explain which cases it covers and which it doesn’t, and propose extending it during the pilot with real requests. A small honest set convinces better than general claims that everything has been tested many times."
  ]
 ]
}, "en");
