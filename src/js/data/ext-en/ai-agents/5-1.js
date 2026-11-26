/* English lesson continuation (+5 min): ai-agents-5-1 (translation of data/ext/ai-agents/5-1.js). */
Content.ext("ai-agents-5-1", {
 "s": [
  [
   "The process owner writes the criteria",
   "The most insidious problem in evaluation is ambiguous tasks. If two employees would solve the same task differently, the agent can’t pass it reliably, and a failure says nothing about its quality. So write success criteria together with someone who knows the process. A simple test for a task: give it to two colleagues. If their answers differ, clarify the task or criterion rather than editing the agent’s prompt."
  ],
  [
   "A balanced set",
   "A set in which the agent must always call a tool teaches you to reward unnecessary calls. A set where the agent must always answer doesn’t check whether it can stop. Add paired cases: where an action is needed and where it is forbidden, where there is enough data and where it must ask a question, where the task is routine and where it must be handed to a person. Then an improvement in one direction doesn’t hide a breakage in another."
  ],
  [
   "LLM judge biases",
   "A judge has known weaknesses. It tends to rate longer answers higher, answers in a style familiar to it, and — when comparing two options — the one in a particular position. Protect yourself with concrete criteria about content rather than impression. In pairwise comparison, run the pair twice with the order swapped and count only matching verdicts. Ask the judge to give its reasoning first and then the verdict."
  ],
  [
   "Evaluating parts and the whole",
   "In a multi-agent setup, evaluating only the outcome isn’t enough: a failure may hide in one worker. Keep two levels. End-to-end tasks check the system as a whole. Separate sets for each component check the router, a worker, the extraction step. When the end-to-end score drops, the component sets quickly show which part to fix, so you don’t have to take apart the whole chain."
  ],
  [
   "Quality together with cost",
   "Record the number of steps, tokens and time next to each task’s result. Two agent versions with the same quality can differ in cost several times over, and without these figures you will pick the more expensive one. Look especially closely at failed runs: they are often the longest too. An agent that fails usually wanders for a long time before failing."
  ],
  [
   "When the set stops teaching",
   "If almost all tasks pass reliably, the set no longer helps tell a good version from an excellent one. Add hard cases from real work. And split the set in two. The working set you look at with every prompt edit. The control set you open rarely and only to decide on rollout. Otherwise the prompt gradually gets tuned to specific tasks rather than to the task in general."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a task set for an appointment-booking agent",
  "task": "An agent receives customers’ messages, finds free time in specialists’ calendars, books the customer and replies. It is about to be moved to a new model. An evaluation is needed on which the switch can be decided, rather than trusting a couple of successful conversations.",
  "steps": [
   [
    "Collect tasks",
    "We export real requests from a past period and pick a few dozen varied ones: a simple booking, a reschedule, a cancellation, a request for a taken slot, a message with no date, a customer not in the database, a request the agent should decline. We add cases where the agent used to fail. For each, together with an administrator, we record the correct outcome."
   ],
   [
    "Write the checks",
    "The outcome check is in code: was a booking created for the right specialist and time, and no extra one? The trajectory is checked against a list of mandatory and forbidden calls: before booking the agent must check availability; cancelling a booking without an explicit request is forbidden. For tone and clarity of the answer we prepare narrow yes-or-no questions for the judge."
   ],
   [
    "Set up stubs",
    "In tests the calendar and customer database are replaced with stubs that return a prerecorded state for each task. No real bookings appear, and the run is reproducible: if the result changes, the model or prompt is to blame, not the data. The stub also logs every call, and the trajectory is built from that log."
   ],
   [
    "Calibrate the judge",
    "The administrator manually rates answers on the same questions as the judge, on a small sample. We compare. Where the judge disagrees with the person, we refine the criterion’s wording, add examples of good and bad answers and compare again. Only when disagreements almost disappear do we start trusting the judge’s ratings."
   ],
   [
    "Compare the models",
    "We run each task several times on the old and new models. We look not only at the overall result but at tasks that got worse, the share passed reliably and the cost per task. We open failed trajectories and read them. The switch is decided from this picture, and problems found become new tasks in the set."
   ]
  ]
 },
 "faq": [
  [
   "Where do I get tasks if the agent hasn’t launched yet?",
   "From how the process works with people now: requests, emails, tickets and their correct outcomes. If there are few real cases, you can ask a model to generate variations from a description of typical and hard situations, but a person reviews every generated task. After launch, the set quickly fills with real failures from the traces."
  ],
  [
   "Can the judge be the same model as the agent?",
   "Yes — the judge solves a different, narrower task: evaluating a finished answer against a specific criterion. But remember models’ tendency to rate their own familiar style higher. The deciding factor isn’t the choice of model but checking the judge against manual labels. If that check shows agreement with people, the judge is fit for purpose."
  ],
  [
   "How often should the full run be done?",
   "Before every rollout of a change — always. While working on a prompt, it is convenient to run a quick subset of the most telling tasks and run the full set before deciding. Plus a periodic run with no changes on your side: the provider may update the model, and external systems may change their data format."
  ]
 ]
}, "en");
