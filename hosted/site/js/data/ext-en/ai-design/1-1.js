/* English lesson continuation (+5 min): ai-design-1-1 (translation of data/ext/ai-design/1-1.js). */
Content.ext("ai-design-1-1", {
 "s": [
  [
   "A process sized to the task",
   "A full process with interviews and tests is needed for important products, not for every banner image. Scale the process to the task: for a small fix, talking to a couple of users and quickly testing an option is enough. For a new product — full research and several test cycles. The main thing is not to skip stages entirely: at least briefly answer for yourself whom the solution is for and how you’ll know it works."
  ],
  [
   "Design thinking beyond interfaces",
   "This process applies not only to screens. You can design a service, a customer service process, packaging, a sign or a document the same way. Research who uses it and how, define the problem, come up with options, make a quick prototype — even on paper — and test it. AI helps at the same stages. The course is mainly about visual design, but the thinking will be useful everywhere."
  ],
  [
   "Constraints as part of the task",
   "Any design is created within constraints: budget, deadlines, technical capabilities, brand rules, accessibility requirements. Write them down at the start and give them to the model together with the task. Otherwise AI will suggest solutions that can’t be implemented: an animation the platform doesn’t support, or a style that contradicts the brand book. Constraints don’t hinder creativity; they direct it."
  ],
  [
   "Accessibility from the start",
   "Design must work for people with different abilities: poor eyesight, motor impairments, screen reader users. Build accessibility in from the first stages: contrast, font and button sizes, clear labels, keyboard navigation. Fixing it at the end costs more. AI can help check contrast and suggest labels, but testing with different users is still necessary."
  ],
  [
   "Teamwork with AI",
   "In a team, it’s important to agree on how AI is used: who generates options, how to store and compare them, how to record decisions. Without agreements, hundreds of scattered images appear, and it’s unclear why one option or another was chosen. Keep a decision log: the problem, the options considered, the choice and the reason. It will come in handy for presenting to a client and for a portfolio."
  ],
  [
   "Rights to generated output",
   "When using generation in client work, remember the services’ terms and copyright. Check whether commercial use of outputs is allowed on your plan, don’t use living artists’ names in prompts to copy their style, and don’t reproduce other companies’ logos and characters. For key brand elements, it’s safer to refine the result by hand. More on this in the branding block."
  ]
 ],
 "walk": {
  "title": "Walkthrough: redesigning a small store’s checkout page",
  "task": "An online store owner sees that many shoppers leave the checkout page. He asks a designer to make it “more modern” and sent some beautiful examples. The designer wants to solve the real problem, not just refresh the look, and uses AI at every stage of the process.",
  "steps": [
   [
    "Research",
    "The designer looks at the page analytics and session recordings, if available, reads support requests about payment problems and holds five short conversations with shoppers. The model helps prepare questions and then group the answers. It turns out shoppers are put off by an unexpected shipping cost and don’t understand why registration is required."
   ],
   [
    "Define the problem",
    "From the observations, the problem is formulated: shoppers leave because unexpected conditions appear on the checkout page — the shipping cost and mandatory registration. The model suggests several wordings of a “how might we...” question. We choose: how might we make sure the shopper knows all the conditions before checkout and can buy without registering."
   ],
   [
    "Ideate",
    "The model generates twenty solution ideas: show the shipping cost in the cart, a shipping calculator on the product page, guest checkout with an offer to create an account after payment, a step-by-step checkout progress indicator. The designer selects three ideas that directly address the problem and can be implemented on the store’s platform."
   ],
   [
    "Prototype",
    "The designer makes simple wireframes of the cart and checkout page with the three changes, using AI for interface copy: clear labels and error messages. The prototype is deliberately unpolished — gray blocks and text — so that testing focuses on logic, not colors. The owner’s visual examples are set aside until the polishing stage."
   ],
   [
    "Test",
    "Five people complete a task: buy a product with shipping. The designer watches where they hesitate. The shipping cost in the cart is clear to everyone, and guest checkout too, but the button for changing the shipping method goes unnoticed. We fix it and test again. Only then do we do the visual polish in the store’s style and launch, tracking the share of people leaving the checkout page."
   ]
  ]
 },
 "faq": [
  [
   "Will AI replace designers?",
   "AI is changing designers’ work: options, prototypes, interface copy and visual concepts are made faster. But understanding people, choosing the problem, selecting solutions, testing with users and responsibility for the result remain with the person. Designers who know how to use AI in the process become faster and more valuable. Those who only make pictures from descriptions compete directly with generation."
  ],
  [
   "Do I need to go through all the stages if the client just wants a beautiful picture?",
   "At least briefly, yes. Ask whom the picture is for, what task it solves and how you’ll know it works. Those five minutes of conversation often change the task: “a beautiful banner” turns out to be “a banner that explains a new service to elderly customers.” The answers to these questions make the result better, even without full research."
  ],
  [
   "Can user research be done with AI instead of real people?",
   "The model can play a user to help prepare questions or test an interview script. But that’s not research: the model answers with typical, averaged responses and doesn’t know your users’ real context. Use such simulations for preparation, and draw conclusions only from conversations with and observations of real people."
  ],
  [
   "Which AI tools does a designer need?",
   "The set depends on the tasks and changes quickly: image generators, tools for wireframes and prototypes, language models for copy and research analysis, video tools. What matters more than specific services is understanding at which stage of the process and for what you’re using a tool. Start with a language model and one image generator, and add the rest as tasks require."
  ]
 ]
}, "en");
