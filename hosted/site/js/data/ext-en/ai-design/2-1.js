/* English lesson continuation (+5 min): ai-design-2-1 (translation of data/ext/ai-design/2-1.js). */
Content.ext("ai-design-2-1", {
 "s": [
  [
   "Several structures, not one",
   "If you ask the model for one screen option, it will give the most typical one. It’s much more useful to ask for two or three fundamentally different approaches and an explanation of each one’s trade-offs. For example, checkout as one long screen or as a three-step wizard. The first is faster for experienced users, the second calmer for newcomers. Comparing options helps the team discuss logic rather than the first pattern that came along."
  ],
  [
   "Hierarchy for the task",
   "A content inventory isn’t yet an order of blocks. Ask the model to rank the elements by importance for the user’s specific task and explain why. What should be visible right away, without scrolling, and what can go lower or be hidden behind an expandable block. Check this order against the research findings: if users in interviews looked for delivery times first and the model put them at the very bottom, the order needs to change."
  ],
  [
   "Real data and edge cases",
   "A wireframe with neat short placeholders lies. In real life a product name can run three lines, a user might have zero orders or two hundred, a price can be discounted or not. Ask the model to generate a set of plausible test data for the screen, including edge cases: the longest name, an empty list, a very large number. Plug them into the diagram, and it will immediately show where the structure breaks."
  ],
  [
   "One screen on different devices",
   "A screen’s structure on a phone and on a computer often differs in more than width. On a narrow screen blocks stack into one column, and order becomes critical. A filter sidebar turns into a separate screen or a slide-out sheet. Ask the model to describe the structure for both devices and separately note what changes in between. That way you’ll notice in advance that an important button ends up at the very bottom on a phone."
  ],
  [
   "Accessibility is built into the diagram",
   "Many accessibility decisions are made already at the wireframe level. A logical order of headings and blocks for a screen reader to follow. Labels on every field, not just placeholder text inside it. States that differ by more than color. Sufficiently large tap areas. Ask the model to check your structure against these points. Fixing block order in a diagram is easy; in a built screen it’s rework."
  ],
  [
   "Annotations for the team",
   "A wireframe without explanations is understood differently by everyone. Add annotations: where data comes from, what happens on a tap, what the validation rules are, what a user without access sees. The model writes such notes well from your text structure if you ask it to briefly describe each block’s behavior. Check them with a developer: annotations often surface questions no one had thought of."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a filter screen in a bookstore catalog",
  "task": "A bookstore’s mobile app. Users complain they can’t find a book by the conditions they need: genre, price, availability at a nearby store. The task is to design a filter screen and show the team its structure before visual design.",
  "steps": [
   [
    "Task and context",
    "We formulate the user’s task: “I know roughly what I want and want to quickly narrow the choice to books I can buy today.” We add context from research: people most often filter by genre and availability, price matters, and almost no one cares about the publisher. We pass this context to the model so it doesn’t arrange the filters alphabetically or copy another store."
   ],
   [
    "Inventory and priority",
    "We list all the filters the catalog actually supports and ask the model to rank them by importance with an explanation. We add mandatory elements: a show-results button with the number of books found, a reset, closing the screen. We ask it not to add filters that aren’t on the list. We get an order with genre and availability at the top and rare filters collapsed."
   ],
   [
    "Two alternatives",
    "We ask for two approaches: a full-screen sheet with all filters, and a horizontal strip of quick filters above the book list plus a sheet for the rest. The model describes the trade-offs: the strip is faster for frequent scenarios, the sheet clearer for complex searches. We bring both options to the discussion instead of choosing silently. The team chooses a combination: a strip for the two main filters and a sheet for everything else."
   ],
   [
    "States and edge cases",
    "We ask for a list of states: nothing found, filters applied, loading, no connection. For an empty result we add a hint about which filter to remove. We generate test data: a genre with a very long name, a store with no books at all, hundreds of results. We plug them into the diagram and see that the long genre breaks the quick-filter strip — we agree on abbreviating it."
   ],
   [
    "Annotations and review",
    "For the final structure, the model writes short annotations: the number on the button updates with every change, and reset clears everything except the selected city. We check it against the lesson’s table: does the screen solve the task, is there anything extra, are states accounted for, is there a way back. Separately we go through the block order for a screen reader. We show the team the gray diagram with annotations, and the discussion is about logic, not color."
   ]
  ]
 },
 "faq": [
  [
   "Will such tools replace interface designers?",
   "They replace part of the routine: quickly laying out typical blocks and first drafts. But decisions about which task a screen solves, what matters more, which states are needed and how it fits the research are made by the designer. A generator lays out what it’s given. The better a designer understands the user and the product, the more useful these tools are to them."
  ],
  [
   "How do I quickly move a text structure into an editor?",
   "Keep a set of simple gray blocks in the editor: heading, text, field, button, card, list. Transfer the text structure from top to bottom, labeling each block. If you use an AI plugin that builds a mockup from a description, give it an already-checked structure. The simple HTML prototype we discussed in the lesson also works if the team prefers to look in a browser."
  ],
  [
   "A product manager brings a finished generated mockup. What should I do?",
   "Don’t reject it or accept it right away. Go through it together using the same questions: which task does the screen solve, what content actually exists, which states are accounted for. Mark elements that aren’t in the product and missing states. After such a review the mockup usually becomes a good starting point, and the product manager sees why the structure stage is needed."
  ]
 ]
}, "en");
