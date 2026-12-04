/* English lesson script and theory: vibe-coding-3-2 (translation of data/scripts/vibe-coding/3-2.js; q — check questions). */
Content.script("vibe-coding-3-2", {
 "lead": "An interface should work equally well on a phone and a laptop, with a mouse and a keyboard, for sighted people and for those who use a screen reader. In this lesson you’ll learn to ask AI for responsive layout and build in accessibility from the start — semantics, focus, contrast — and to check the result rather than take it on faith.",
 "hook": "The app looks beautiful on your monitor. A friend opens it on a phone — buttons overlap each other, and the page slides sideways. Another tries to go through the form with a keyboard and gets stuck: focus isn’t visible, and the button turned out to be an ordinary block with no role.",
 "learn": [
  "Describe to AI how the interface behaves on different screens and check responsiveness in device mode",
  "Require semantic markup, visible focus and sufficient contrast",
  "Check accessibility with simple means: the keyboard, browser tools and a screen reader"
 ],
 "s": [
  [
   "Layout: Flexbox and Grid",
   "Almost any layout in modern CSS is done with two tools. Flexbox arranges elements in one line — a row or a column — and distributes space between them: a menu, a row of buttons, a card with an icon and text. Grid builds a grid of rows and columns: a gallery, a block of cards, a page layout. Name the result for the assistant: “cards in a grid, as many as fit across, but no narrower than 250 pixels.”"
  ],
  [
   "Mobile first",
   "The mobile-first approach means base styles are written for a narrow screen, and media queries — rules that switch on from a certain width — are added for wider ones. A narrow screen forces you to set priorities: what’s most important and in what order. It’s easier to expand a simple column into a grid than to squeeze a complex grid into a column. Ask for this directly in the task."
  ],
  [
   "Describe how screens behave",
   "Instead of “make it responsive,” describe how a block behaves at different widths: “on a phone, cards in one column; on a tablet, two; on a computer, three; on a phone the menu collapses into a button.” This is both the task and the way to check it. And if the layout can adapt by itself, like a grid with an automatic number of columns, you won’t need media queries at all."
  ],
  [
   "Finding sideways scrolling",
   "If a page slides sideways on a phone, some element is wider than the screen. In the developer tools, hover over elements and find the one sticking out past the edge: often it’s an image without a width limit, a long link that doesn’t wrap or a block with a fixed width. Give the assistant the specific element and its styles — that’s much faster than asking it to “fix the mobile version.”"
  ],
  [
   "Semantics instead of div",
   "The browser and screen-access software understand what elements mean. A button made with the button tag gets focus by itself, is activated by Enter and Space and is announced as a button. A div block with a click handler can do none of this. The rule is simple: an action is a button, going to another page is a link, structure is headings in order of level. Require this explicitly in the task."
  ],
  [
   "Keyboard and focus",
   "Everything that can be done with a mouse must be available from the keyboard. The Tab order must match the visual order. The focused element must be clearly visible: AI often removes the focus outline because it’s “ugly” — that must not be done; it can only be restyled. An open modal window must receive focus and close with the Escape key."
  ],
  [
   "Contrast, and not just color",
   "Pale gray text on a white background looks elegant but reads poorly. The WCAG standard sets a minimum contrast ratio: for normal text, 4.5 to 1. Ask the assistant to check the main color pairs. And don’t convey meaning with color alone: mark a field error with both color and text. The interface must remain usable when the page is zoomed in."
  ],
  [
   "How to check",
   "Automated checks, such as Lighthouse in Chrome or extensions based on axe, quickly find some problems: fields without labels, low contrast, empty buttons. But they miss a lot, such as an awkward focus order. So add a manual check: go through the main scenario using only the keyboard, then turn on the screen reader built into your system and listen to the page."
  ]
 ],
 "viz": [
  {
   "kind": "code",
   "title": "Mobile first: a card grid and variables",
   "text": ":root { --space: 16px; --accent: #2f6fde; }\n\n.cards {\n  display: grid;\n  gap: var(--space);\n  grid-template-columns: 1fr; /* phone: one column */\n}\n@media (min-width: 640px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}\n@media (min-width: 1024px) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}"
  },
  {
   "kind": "split",
   "title": "A button: div vs button",
   "bad": "<div class='btn' onclick='pay()'>\n  Pay\n</div>\n// no focus, can’t be pressed from the keyboard",
   "good": "<button type='button' onclick='pay()'>\n  Pay\n</button>\n// focus, Enter and Space, announced as a button",
   "note": "The right element gives accessibility for free, while a div would have to be laboriously taught the same things."
  }
 ],
 "cs": {
  "title": "Example: a catalog that slid sideways",
  "before": "A workshop catalog scrolled sideways on phones, and the cards shrank until unreadable. The assistant “fixed the mobile version” twice, adding new media queries, and broke the desktop view.",
  "after": "In device mode they found the culprit — a size table with a fixed width. Then they asked for the grid to be rewritten mobile-first, with columns described per width, and the spacing moved into variables.",
  "result": "Sideways scrolling disappeared, the styles got shorter, and design changes are now made by editing variables rather than searching through dozens of scattered rules."
 },
 "err": [
  "Asking to “make it responsive” without describing behavior at different widths",
  "Giving blocks a hard width in pixels",
  "Making buttons from a div with a click handler instead of the button tag",
  "Removing the focus outline for design without replacing it with a visible style"
 ],
 "why": "The browser lays out elements by the rules of normal flow, Flexbox and Grid, and most responsive breakages are a single element breaking those rules with a hard size. The mobile-first approach and describing behavior per width give the model a clear goal, and variables keep styles from sprawling with every edit.",
 "q": [
  [
   "What does “mobile first” mean?",
   [
    "Build a phone-only version",
    "Testing on a phone last, once the desktop version is fully finished and approved by everyone",
    "Base styles for a narrow screen, with media queries adding rules for wider ones",
    "Using a mobile framework"
   ],
   2,
   "It’s easier to expand a column into a grid than to squeeze a grid into a column."
  ],
  [
   "A page scrolls sideways on a phone. What’s the usual cause?",
   [
    "Too many fonts loaded, which stops lines of text from wrapping properly on a narrow screen",
    "An outdated browser that miscalculates the screen width on newer phones",
    "Paragraphs that are too long",
    "Some element is wider than the screen, often with a fixed width"
   ],
   3,
   "Find the specific element in the developer tools and give it to the assistant."
  ],
  [
   "Why use a button tag instead of a clickable div?",
   [
    "It gets focus, works with Enter and Space and is announced as a button",
    "A button looks neater without extra styling",
    "A button loads faster and puts less load on the browser than a div with a click handler",
    "A div can’t be made clickable in Safari"
   ],
   0,
   "The right element gives accessibility for free."
  ],
  [
   "The assistant removed the focus outline because it looks ugly. What should you do?",
   [
    "Agree: the outline is only needed for debugging",
    "Restore it or replace it with another clearly visible style",
    "Remove keyboard support so the outline no longer appears",
    "Keep the outline on input fields only"
   ],
   1,
   "The focused element must always be clearly visible."
  ]
 ]
}, "en");
