/* English lesson continuation (+5 min): ai-foundations-1-1 (translation of data/ext/ai-foundations/1-1.js). */
Content.ext("ai-foundations-1-1", {
 "s": [
  [
   "The model can’t erase",
   "A model has no delete key. A token that has been generated stays in the text, and everything after it is built on top. If a wrong claim appears early in the answer, the model is more likely to develop and justify it than to turn around mid-paragraph. Hence a practical technique: don’t demand a perfect result in one pass. Ask for a draft, then in the next message ask for a critique of that draft and a corrected version. In the second pass the first pass’s mistake becomes part of the input, so the model can see it instead of continuing it."
  ],
  [
   "A chat is one long document",
   "To the model, a conversation looks like a single text with turns labeled by role: the service’s instructions, your message, its reply, yours again. Every new answer continues that whole document. So the regenerate button simply gives another sample from the same distribution, while editing your earlier message creates a new branch with a different beginning. If the conversation has gone off track, it is often faster to edit the original request than to argue three messages later: the argument also stays in the document and pulls the answers along."
  ],
  [
   "Variation as a diagnostic",
   "When you run a prompt several times, look not only at whether the answers are good but at how exactly they differ. If the format drifts — a list one time, a paragraph the next — the format isn’t specified. If the conclusions change, the prompt has no criteria and the model picks its own each time. If facts, names or numbers differ, that is a warning sign: the model is filling in what isn’t in the input. Each type of variation points to its own fix, which is far more useful than picking the best answer and forgetting the rest."
  ],
  [
   "Zero temperature is no guarantee",
   "Low temperature makes answers repeatable, not correct. If a prompt is ambiguous, the model will consistently produce the same weak answer, and the consistency creates a false sense of reliability. Also, even at zero temperature answers sometimes differ slightly because of technical details of how the service computes them. So temperature is a dial for diversity, not quality. Quality comes from instructions, examples and checking; temperature only sets how widely the model explores options."
  ],
  [
   "How the model decides to stop",
   "The end of an answer is also a prediction: the model generates a special token meaning “the text is finished”. It stops when similar texts usually end, not when it has met your length requirement. Models are poor at counting words as they go, so “exactly one hundred words” is met only roughly. It is more reliable to set length through structure: “three bullet points, one sentence each” or “a paragraph for an email preview, no longer than two lines”. Models hold structure far more precisely than a count."
  ],
  [
   "You can set the opening in chat too",
   "Prefill, discussed in the lesson, is available in the API only for some models, but you can get a similar effect in an ordinary chat. Describe how the answer must begin: “Start straight with the line Conclusion: and one sentence, no introduction.” Or give a template to fill in: section headings with blank space for the text. The model continues the document, and the specified first line sets the trajectory just as a prefill does. It is an easy way to remove polite preambles and get the required shape immediately."
  ]
 ],
 "walk": {
  "title": "Walkthrough: subject-line ideas and picking the best one",
  "task": "You need a subject line for a newsletter telling customers about a new feature. You want many different ideas, but the final choice should be reasoned rather than random. We work in an ordinary chat, without access to the temperature setting.",
  "steps": [
   [
    "Separate generating from choosing",
    "These are two different tasks with different needs for randomness. Ideas need wide variation; choosing needs rigor and repeatability. If you ask for “the best subject line”, the model gives the most probable, and therefore most generic, option. So first a separate request for options, then a separate request for selection."
   ],
   [
    "Widen the variety with words",
    "Since temperature can’t be changed in chat, set diversity with instructions: “Suggest twelve subject lines, three for each approach: customer benefit, a question to the reader, a specific number or deadline, light intrigue. Options within an approach must not repeat each other in meaning.” Explicit approaches push the model away from a single most-likely template."
   ],
   [
    "Select by criteria",
    "In a new message give the criteria and ask for the verdict after the analysis, not before: “Rate each subject line on three criteria: is it clear what the email is about; does it promise anything we won’t deliver; does the meaning fit in the first few words. First a short rating of each, then the top three with reasons.” This way the conclusion rests on analysis already written."
   ],
   [
    "Check that the choice is stable",
    "Repeat the selection request twice more in new branches. If the same lines make the top three every time, the choice is stable. If the top three keeps changing, the criteria are too vague: add the missing one, for example “the subject must be clear to a customer who hasn’t used the feature yet”, and repeat."
   ],
   [
    "Final human check",
    "Read the two or three lines that passed selection through the customer’s eyes and check the facts: does the promised feature exist in exactly that form, are the dates right. The model chose by the form of the text, not by the truth about the product. The final decision and responsibility for the promise in the subject line stay with you."
   ]
  ]
 },
 "faq": [
  [
   "Does the model really understand text or just guess the next word?",
   "Mechanically, it really does predict the next token. But to do that well across a huge volume of text, the model has learned internal representations of meaning, grammar and links between concepts. So the “understands or guesses” debate isn’t very useful in practice. It is more useful to remember the consequence: the model aims for a plausible continuation, and plausible doesn’t always mean true."
  ],
  [
   "Why did the same question get a different answer yesterday?",
   "There are several reasons. First, sampling: every answer is a new random draw from the distribution. Second, context: another chat had a different conversation history, and sometimes memory or project files are connected. Third, the service may have updated the model or its own instructions. If you need a repeatable result, fix the whole prompt, start with a clean chat and specify the format explicitly."
  ],
  [
   "Where can I set temperature in a chat?",
   "In most chat interfaces temperature is hidden and the service chooses it. Sampling settings are available in the API and in providers’ developer consoles. In an ordinary chat you steer variety with wording: for ideas, ask for many options with different approaches; for precise tasks, give a closed list of answers, a strict format and an example."
  ]
 ]
}, "en");
