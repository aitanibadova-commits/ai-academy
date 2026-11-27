/* English lesson continuation (+5 min): ai-design-1-3 (translation of data/ext/ai-design/1-3.js). */
Content.ext("ai-design-1-3", {
 "s": [
  [
   "A user journey map",
   "A useful tool between research and concept is a user journey map: the steps a person goes through to accomplish a task, with their actions, thoughts and emotions at each step. The map shows where the person finds things hard, boring or stressful. The model will help draft a map from interview transcripts, but check each step against real observations. The sharpest moments on the map are good places for a concept."
  ],
  [
   "Don’t fall in love with the first idea",
   "Teams often pick the first idea they like and then defend it. To avoid this, generate many options before discussing and postpone evaluation. Ask the model for solutions opposite to your favorite idea and compare honestly. If the favorite idea really is better, it will survive the comparison. If not, you’ve saved months of work on a weak concept."
  ],
  [
   "The concept as a story",
   "A concept is easier to understand and discuss if told as a short story: a user in a specific situation, their problem, how they use the solution and what changes. For example: “Anna buys a coffee, takes out her phone and with one tap says ‘coffee, four dollars,’ and the expense is recorded.” Such a story shows value better than a feature list. AI will help write several versions of the story for different users."
  ],
  [
   "Visualizing concepts",
   "Image generation is useful for quickly showing a concept: a screen sketch, a usage scene, a mood. This helps the team and the client imagine the idea. But don’t make the visualization too finished: people start discussing colors and style instead of the substance. Deliberately simple images that illustrate the idea, rather than posing as finished design, work well."
  ],
  [
   "Testing assumptions",
   "Behind every concept are assumptions: people will use voice input in public, they find one-tap marking convenient. Write down the concept’s main assumptions and mark the riskiest ones — those that, if false, would destroy the idea. Those are the ones to test first in the prototype. The model will help find non-obvious assumptions if you ask it to play a skeptic."
  ],
  [
   "Choosing as a team",
   "It’s better to choose the concept together with the team and, if possible, with business and engineering representatives. Everyone rates the options against agreed criteria, then disagreements are discussed. Voting helps but shouldn’t replace discussion: sometimes an idea backed by only one person sees what the others missed. Record the choice and the reasons in the decision log."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a concept for a city library app",
  "task": "A city library wants a mobile app to attract young readers. A designer conducted eight interviews with people aged twenty to thirty-five who rarely visit the library. The task is to move from notes to a concept worth prototyping.",
  "steps": [
   [
    "Grouping the observations",
    "The designer gives the model the interview transcripts, with participants’ consent, and asks it to group the observations by theme with quotes. The groups: “I don’t know what’s there,” “inconvenient opening hours,” “the library is for kids and retirees,” “I read electronically,” “I like the quiet but don’t know if I can just come and work.” The designer checks the groups and merges two similar ones."
   ],
   [
    "Finding the insight",
    "The most unexpected group is about quiet and a place to work. Many participants are looking for a calm place to study and work remotely but don’t know the library offers this and think of it as a place only for books. An insight is formulated: young people look for a quiet, free place to work but don’t see the library as such a place, because they view it only as a book repository."
   ],
   [
    "Framing the question",
    "From the insight comes the question: how might we show young people that the library is a convenient place to work and study, and make the first visit easy? The question isn’t too broad, like “how to attract young people,” and doesn’t dictate a solution, like “how to build desk booking.” The library team agrees this is an unexpected and promising direction."
   ],
   [
    "Options from AI and the team",
    "The model generates twenty ideas: booking a workspace, a real-time map of free seats, information about outlets and Wi-Fi, evening quiet hours, group study sessions, a membership without a visit. The team adds its own: interest clubs, events. We rate them by value to the user and complexity for the library."
   ],
   [
    "Describing the concept",
    "We choose the concept “A workspace at the library”: the app shows which branches have free seats, outlets and Wi-Fi, and lets you book a desk for a few hours. We describe the user story, the main assumptions — people will want to book, the library will be able to show free seats — and what to test in the prototype. The book catalog stays, but not at the center."
   ]
  ]
 },
 "faq": [
  [
   "How many insights does a concept need?",
   "One strong insight is usually better than several average ones. It gives a clear focus for the “how might we” question and the concept. The other insights don’t disappear: they can become the basis for later iterations or additional features. If there are many insights and all seem important, choose the one most closely tied to the project’s goal that surprised the team the most."
  ],
  [
   "Can AI be trusted to formulate insights?",
   "The model can suggest wordings and help find patterns in a large volume of notes. But an insight must rest on data, and only the team that did the research can judge whether it’s true and how important it is. Check every wording: which quotes and observations does it rest on? If there’s no support, it’s a hypothesis, not an insight."
  ],
  [
   "What if the research didn’t yield a clear insight?",
   "Perhaps the research was too broad or there were too few participants. Look at the observations again for contradictions and surprises. If there’s still no clarity, run a few additional interviews focused on the most interesting theme. It’s better to spend a week clarifying than months on a concept built on an unclear problem."
  ],
  [
   "How do I convince a client of an unexpected concept?",
   "Rely on data: show users’ quotes, the observation groups and the path from observations to insight. An unexpected concept is more convincing when it’s clear it grew out of what real people said. Suggest testing it on a prototype with users before big investments. Testing is the best argument, and it removes the risk for the client."
  ]
 ]
}, "en");
