/* English lesson script and theory: ai-design-2-1 (translation of data/scripts/ai-design/2-1.js; q — check questions). */
Content.script("ai-design-2-1", {
 "lead": "A wireframe is a diagram of a screen without color or decoration: which blocks there are, in what order and what’s in them. Today you can get one from a text description in minutes. But generation speed is worth nothing if the screen’s structure hasn’t been thought through. In this lesson we’ll go from the user’s task to structure, from structure to a wireframe, and learn to check what AI suggested.",
 "hook": "A product manager asks you to sketch a subscription checkout screen for tomorrow’s meeting. You type “subscription checkout screen for a fitness app” into an AI tool and get a neat mockup with plans, reviews, a discount timer and three buttons. It looks professional, but at the meeting it turns out the product has one plan and no reviews yet. The model invented half the screen.",
 "learn": [
  "Describe a screen through the user’s task, content and states rather than its appearance",
  "Get the screen structure and user flow from AI before a visual mockup",
  "Check a generated wireframe against the task, the content and basic heuristics"
 ],
 "s": [
  [
   "Task first, then screen",
   "Every screen exists so the user can take one main action. Before generating anything, formulate it: who came to the screen, from where, what they want to do and where they’ll go next. “After the trial period, the user decides whether to pay and wants to understand what they’ll lose.” This sentence will define the structure better than any description of blocks."
  ],
  [
   "The user flow as text",
   "Ask the model to describe the user flow: the sequence of screens from entry to goal, with branches and errors. It will immediately become clear how many screens are needed, where the user might get stuck and which screens you forgot: confirmation, payment error, cancellation. Discussing this list with the team as text is cheaper than redrawing finished mockups later."
  ],
  [
   "A content inventory",
   "Before generating a wireframe, list what’s actually on the screen: what data, copy and actions. For a subscription screen it might be the plan name, the price, a list of features, a payment button and a link to the terms. Tell the model explicitly: use only this content and add nothing. Otherwise it will add typical elements from other products that you don’t have."
  ],
  [
   "A prompt for screen structure",
   "A good wireframe prompt has five parts: the device and screen type, the user’s task, the content inventory in order of importance, constraints and the output format. Constraints are, for example, “one primary button,” “a screen without scrolling on a phone,” “standard components, no custom elements.” You can ask for a text format: a list of blocks from top to bottom with explanations. It’s easy to check and then move into any tool."
  ],
  [
   "Screen states",
   "Generators almost always draw the ideal state: data loaded, everything filled in, no errors. A real screen lives in several states: empty, loading, error, partially filled. Ask the model to list the states separately and describe what the user sees in each. This is one of the most valuable prompts: the empty state and the error are forgotten most often."
  ],
  [
   "Tools: text to mockup",
   "There are AI tools and design editor plugins that turn a text description into a mockup made of blocks. Their capabilities change quickly, so the principle matters more: the more precise the input, the more useful the output. Give them not one line but the ready structure from the previous step. Treat the result as a draft for discussion, not as final design."
  ],
  [
   "Checking the wireframe",
   "Go through the generated screen with three questions. Does it solve the user’s main task, and is the primary button visible right away? Is there anything on the screen that’s not in the content inventory — that should be removed. Are states and a way back accounted for? You can ask the model for a quick evaluation against usability heuristics: visibility of status, the ability to undo an action, error prevention. But you have the final word."
  ],
  [
   "Low fidelity on purpose",
   "A wireframe deliberately stays gray and schematic: it’s for discussing structure, not button color. If AI gave you a beautiful colored mockup, the team will start arguing about fonts instead of logic. Ask for a monochrome view with labeled blocks and placeholder text where content isn’t ready yet. You’ll add visual style later, once the structure is agreed."
  ]
 ],
 "sx": [
  [
   "The wireframe as code",
   "If you work with developers, you can ask the model to describe the screen right away as plain unstyled HTML or as a component tree. Such a prototype opens in a browser, is clickable and honestly shows the order of blocks on a narrow screen. It doesn’t replace design, but it’s a quick way to test a multi-screen flow before working in an editor."
  ]
 ],
 "viz": [
  {
   "kind": "flow",
   "title": "From task to wireframe",
   "steps": [
    "The user’s task in one sentence",
    "Flow: screens, branches, errors",
    "A content inventory for each screen",
    "Block structure and states",
    "Wireframe and a check against the task"
   ]
  },
  {
   "kind": "code",
   "title": "A prompt for screen structure",
   "text": "Device: mobile app, subscription checkout screen.\nUser’s task: after the trial period, decide whether to pay\nand understand what they’ll lose without a subscription.\nContent (only this, add nothing):\n1. Plan name and monthly price\n2. Three key subscription features\n3. A “Subscribe” button\n4. A link to the terms and cancellation\nConstraints: one primary button, no scrolling.\nFormat: blocks from top to bottom with explanations, then the screen states:\nloading, payment error, subscription already active."
  },
  {
   "kind": "table",
   "title": "Checking a generated wireframe",
   "head": [
    "Question",
    "What to look for"
   ],
   "rows": [
    [
     "Does it solve the main task?",
     "The primary action is visible without searching"
    ],
    [
     "Is there anything extra?",
     "Elements not in the content inventory"
    ],
    [
     "Are states accounted for?",
     "Empty, loading, error, success"
    ],
    [
     "Is there a way back?",
     "Cancel, exit, return to the previous step"
    ]
   ]
  }
 ],
 "cs": {
  "title": "Example: a password recovery screen",
  "before": "Given “password recovery screen,” an AI tool produced a mockup with phone and email fields, a captcha and a social login block. The product only had email login, and no one had thought about the screen after the email is sent.",
  "after": "They described the user’s task, a four-step flow, a content inventory for each screen and asked for the states to be listed separately: invalid email, email sent, link expired.",
  "result": "Instead of one overloaded screen, they got a coherent flow of three simple screens with well-designed errors. Discussing it with the team took one meeting."
 },
 "err": [
  "Describing a screen’s appearance instead of the user’s task and real content",
  "Not limiting the model to the inventory — and getting invented plans, reviews and buttons",
  "Designing only the ideal state, without the empty screen, loading and error",
  "Showing the team a colored mockup at the stage when structure is being discussed"
 ],
 "why": "A model assembles a screen from typical patterns it has seen in many products. Without a task and an inventory, it fills the screen out to the market average. When you set the goal, an exact content list and the states, the patterns work for you: the model quickly lays out exactly your elements in a structure familiar to users.",
 "q": [
  [
   "What should you formulate before generating a screen?",
   [
    "The color scheme, fonts and icon style, so the screen looks finished right away",
    "The font and screen grid",
    "The user’s task: who came, from where, what they want and where they’ll go next",
    "The number of buttons and fields"
   ],
   2,
   "This sentence defines the structure better than any description of blocks."
  ],
  [
   "Why give the model a content inventory?",
   [
    "To make the prompt longer: with a detailed request the model generates neater screens",
    "Without an inventory the tool can’t build a grid",
    "To speed up generation: with a ready list the model spends less time looking for elements",
    "Otherwise it adds typical elements from other products that you don’t have"
   ],
   3,
   "Tell the model explicitly: use only this content and add nothing."
  ],
  [
   "Which screen states are forgotten most often?",
   [
    "The empty state and the error",
    "The state after a successful action",
    "The dark theme",
    "The tablet version"
   ],
   0,
   "Generators almost always draw the ideal state with everything loaded and filled in."
  ],
  [
   "Why should a wireframe stay gray and schematic?",
   [
    "To save time on drawing",
    "So the team discusses structure rather than colors and fonts",
    "Wireframing tools don’t support color or custom fonts at all",
    "Grey prints better for discussion"
   ],
   1,
   "Visual style is added later, once the structure is agreed."
  ]
 ]
}, "en");
