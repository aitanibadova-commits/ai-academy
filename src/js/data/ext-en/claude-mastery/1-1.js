/* English lesson continuation (+5 min): claude-mastery-1-1 (translation of data/ext/claude-mastery/1-1.js). */
Content.ext("claude-mastery-1-1", {
 "s": [
  [
   "The model can’t cope, or the prompt is weak",
   "When an answer disappoints, the first thought is to take a more powerful model. But first it’s worth understanding the cause. If the model invents details you didn’t give or answers too generally, it most likely lacks context, and a top-tier model will make the same mistake. If the model drops one of ten conditions, gets lost in a long chain of logic or contradicts itself at the end, that looks like the model’s limit. In the first case, improve the prompt; in the second, move to the top-tier model or turn on thinking mode."
  ],
  [
   "Several runs, not one",
   "A model’s answers don’t repeat word for word: the same request twice gives two slightly different results. So comparing models on one answer is unreliable — you may simply have been lucky or unlucky. Send each model the same task two or three times in new chats and look at the spread. If the fast model consistently meets your criteria, you can trust it. If it succeeds only every other time, it isn’t enough for this task, even if the best answer looked great."
  ],
  [
   "Blind comparison",
   "When you know which answer the top-tier model wrote, you unconsciously rate it higher. A simple trick against this: copy the two models’ answers into a document, label them option A and option B, shuffle them and rate them a few minutes later against your criteria. You can ask a colleague to pick the best one without saying which model is which. If the choice often falls on the fast model’s answer or the options are equal, you’ve just saved yourself time on all similar tasks."
  ],
  [
   "How to write for thinking mode",
   "With thinking mode you don’t need to spell out for the model how to think step by step. It’s better to describe the goal, constraints and criteria of a good result in detail and leave the reasoning path to it. Instead of “first calculate this, then compare that,” write: “I need a monthly on-call schedule for six people. The conditions are such-and-such. Check that no condition is violated.” It helps to add a request at the end to re-check the result against the list of conditions — then the model spends its thinking on verification, not just on finding a solution."
  ],
  [
   "The “good enough” threshold",
   "Before choosing a model, decide what result satisfies you. For a draft post, an answer that needs light editing is enough. For a reply to a customer about contract terms, you need full factual accuracy. Write the threshold in one sentence: “acceptable if there are no more than two edits and no errors in numbers.” With such a threshold, choosing a model becomes testable rather than a matter of taste. Without it, it’s easy to chase a more powerful model endlessly where better isn’t needed."
  ],
  [
   "Benchmark tasks for updates",
   "Anthropic regularly releases new model versions, and behavior may change slightly: in some places answers become more accurate, elsewhere the style changes. Collect three to five of your typical tasks with good reference answers and save them in your notes. When a new model appears in the interface, run this set on it and compare with the reference. It takes a quarter of an hour, but you’ll know whether to switch to the new model and whether your usual prompts need adjusting."
  ]
 ],
 "walk": {
  "title": "Walkthrough: choosing a model for working with reviews",
  "task": "A customer-experience specialist labels new reviews by topic every day, and once a week writes a summary for their manager: the main problems, examples, what to propose. We need to decide which model to use for daily labeling and which for the weekly summary, and to test the decision rather than guess.",
  "steps": [
   [
    "Split the task into parts",
    "Daily labeling and the weekly summary are different tasks, and the model for each should be chosen separately. Labeling is short, repeated many times and easy to check: the topic is either right or wrong. The summary is rare and requires connecting dozens of reviews and drawing conclusions for a manager. Already from this description it’s clear the first task is a candidate for a fast model, while the second may need a top-tier one."
   ],
   [
    "Prepare a test set",
    "We take twenty real reviews and label them by topic ourselves — that’s the reference. For the summary we take last week, for which a report was already written by hand. We write one labeling prompt with the topic list and a “review — topic” format, and one summary prompt describing the reader and structure. Without a reference, the comparison turns into “seems fine.”"
   ],
   [
    "Run the labeling",
    "We send the labeling prompt to a fast and an all-round model twice each in new chats. We compare with the reference: how many topics matched, where the models go wrong. If the fast model confuses only borderline cases where we hesitated too, it’s sufficient. If it confuses obvious topics, we first add one example per topic to the prompt and run again, and only then think about a more powerful model."
   ],
   [
    "Run the summary",
    "We send the summary to the all-round and top-tier models, turning on thinking mode in the top-tier one’s second run. We evaluate blind on three criteria: conclusions rest on the reviews, not generic words; exact quotes are given; proposals are concrete. We look at whether there is a difference the manager would notice. If not, we take the all-round model; if so, the top-tier one."
   ],
   [
    "Record the decision",
    "We write the result in our notes: for labeling, this model with this prompt; for the summary, that one, with or without thinking mode. The test set and references are saved alongside. When a new model appears or the review topics change, we’ll repeat the test in half an hour rather than argue again about which is better."
   ]
  ]
 },
 "faq": [
  [
   "Why does Claude answer the same question differently?",
   "The model generates an answer with an element of randomness: at each step one of several suitable continuations is chosen. So wording and the order of ideas change from time to time. For creative tasks this is a plus: you can get different options. For tasks that need consistency, a clear format, examples of the right answer and explicit criteria help. The more precisely the result is described, the smaller the spread between answers."
  ],
  [
   "Can I ask Claude which model it is?",
   "You can ask, but you shouldn’t rely on the answer. A model doesn’t always know its own name and version precisely and sometimes names what it encountered in its training data. The reliable source is the interface itself: in the app the selected model is visible in the chat window, and in Claude Code and via the API you set it explicitly. If it matters which model is answering, check the settings, not the conversation."
  ],
  [
   "Should I use the top-tier model and thinking for every important task?",
   "A task’s importance and its complexity are different things. An email to the director is important but essentially simple: context and wording decide it, not depth of reasoning. The top-tier model and thinking mode pay off where there are many conditions, long logic or calculations. For an important but simple task, it’s better to spend time on a good prompt and careful review of the result than to wait for a long answer that won’t be noticeably better."
  ]
 ]
}, "en");
