/* English lesson continuation (+5 min): ai-foundations-2-1 (translation of data/ext/ai-foundations/2-1.js). */
Content.ext("ai-foundations-2-1", {
 "s": [
  [
   "The task verb defines the result",
   "Words like “help”, “take a look” or “work on this text” don’t tell the model what exactly to do, so it chooses: sometimes a summary, sometimes advice, sometimes a new version. A precise verb sets the type of result at once. “List” gives a list without judgments. “Compare” gives a side-by-side on shared criteria. “Evaluate” gives a verdict with reasons. “Rewrite” gives new text instead of comments. Before sending a prompt, find its main verb and ask yourself: if it were carried out literally, would I get what I need?"
  ],
  [
   "The model takes you literally",
   "Modern models follow wording closely. Ask “suggest edits to the email” and you get a list of suggestions, not a corrected email. Ask “can you shorten the text?” and sometimes you get “yes, I can” plus a question about how. If you need an action, ask for the action: “Rewrite the email, shortening it to five sentences, and list below it what you removed.” If you only need advice, say so. The less the model has to guess your intent, the fewer extra rounds of back-and-forth."
  ],
  [
   "Measurable length and scope",
   "Words like “brief”, “detailed” or “a little” mean something different to everyone, the model included. Set scope through things you can check: the number of points, paragraphs or lines, reading time, where the text will be shown. “Three points, each no longer than a line” or “text that fits on one slide” give a predictable result. Tie length to purpose: “for a notification preview” immediately suggests both the length and that the main point must come in the first words."
  ],
  [
   "Tone through the reader, not adjectives",
   "“Write in a friendly but professional tone” is one of the most common and weakest instructions: thousands of different texts fit it. Tone is better set through the situation: who is reading, what your relationship is, what they are feeling right now. “A long-standing customer facing a delay for the first time; irritated but keen to resolve it” describes tone more precisely than any set of adjectives. If the tone is still off, that is the signal to move to samples, the subject of the next lesson."
  ],
  [
   "Ask the model to improve the prompt",
   "Models are good at spotting gaps in a brief. Before an important request you can send the prompt itself with the question: “What is ambiguous in this task? What would you ask before doing it? Rewrite the prompt so the answer is unambiguous.” It will often find missing context or contradictory requirements. Just check the improved version: the model may add details that don’t exist, such as an invented audience or constraints. Take its questions and structure; take facts only from yourself."
  ],
  [
   "Clarifying questions before starting",
   "For large tasks you haven’t fully thought through yourself, a reverse order helps: the model asks questions first, then works. “Before writing, ask me up to five questions whose answers would change the result most. Don’t start until I answer.” Limiting the number and requiring the most important ones makes the model think about what really affects the result. Your answers plus the original task effectively become a full brief."
  ]
 ],
 "walk": {
  "title": "Walkthrough: turning a weak interview-prep prompt into a strong one",
  "task": "A team lead is preparing to interview candidates for an analyst role and writes to the model: “Come up with interview questions for an analyst.” The result is twenty generic questions that would suit any company. The prompt needs rewriting so the questions genuinely help choose a candidate.",
  "steps": [
   [
    "Diagnose the original prompt",
    "We go through the five elements from the lesson. No role. There is a task, but no result verb: does “come up with” mean a list, a script, a scoring form? No context: what company, what the analyst will do, what level. No criteria: what makes a good question different from a bad one. No format. The generic result is a direct consequence of an empty prompt, not a weak model."
   ],
   [
    "Add the goal and context",
    "We describe the real situation: “We’re hiring an analyst for the sales department. They will build weekly funnel reports and investigate why conversion dropped. They work with spreadsheets and basic SQL. What matters most to us is asking good questions of data and explaining conclusions to a manager without jargon.” This paragraph immediately rules out questions unrelated to the job."
   ],
   [
    "State the criteria",
    "We explain what counts as a good question: “It tests a specific skill from the description. It can’t be answered with a memorized phrase. The answer lets you tell a strong candidate from a weak one.” The last criterion is the most useful: it makes the model think not only about the question but about what to do with the answer."
   ],
   [
    "Set format and scope",
    "We ask for: “Eight questions grouped under three skills. For each, what a strong answer should show and what answer would be a red flag. One practical data task with a small hypothetical table.” The number of questions is limited by interview time, and the strong-answer/red-flag pairs turn the list into a working tool."
   ],
   [
    "Give a way out and test",
    "We add: “If you lack information about the job for some skill, ask me rather than inventing it.” Then we show the result to a colleague who also interviews and ask which questions they would drop. Their comments become refinements of the criteria, and the prompt is saved as a template for future vacancies."
   ]
  ]
 },
 "faq": [
  [
   "How long should a prompt be?",
   "Long enough to contain everything that will change the result, and nothing extra. Translating a paragraph needs one line. A report for a manager or a reply to a complaint can reasonably take a dozen lines with goal, criteria and format. The guideline is the same: if you were handing the task to a new employee, what would you be sure to tell them? That is the content of the prompt."
  ],
  [
   "Do I need to be polite to the model?",
   "Politeness doesn’t hurt, and if that is how you usually write, keep doing it. But “please” doesn’t replace specifics: the result is determined by a clear task, context and criteria. Rudeness and pressure such as threats or all caps don’t improve the answer either and can make it more anxious and over-cautious. Write as you would to a capable colleague."
  ],
  [
   "Will one prompt work for Claude, ChatGPT and Gemini?",
   "The core will: goal, context, criteria and format help any model equally. Details will differ: how literally the model follows the format, how detailed it is by default, how it responds to tag markup. If a prompt is used regularly, run it on a few real examples in each service and adjust the small things rather than rewriting from scratch."
  ]
 ]
}, "en");
