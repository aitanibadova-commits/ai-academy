/* English lesson continuation (+5 min): vibe-coding-3-2 (translation of data/ext/vibe-coding/3-2.js). */
Content.ext("vibe-coding-3-2", {
 "s": [
  [
   "Text that’s comfortable to read",
   "Good typography starts with three settings. The base font size shouldn’t be smaller than the browser’s default. Limit line length: a line across a whole wide monitor is hard to read, so a text block is given a maximum width, for example in ch units, which are tied to character width. Line spacing for body text is set slightly larger than the font size. Ask the assistant to check these three things for the page’s main text."
  ],
  [
   "Headings without media queries",
   "A heading that looks great on a computer often takes up half the screen on a phone. Instead of several media queries, you can use the clamp function: it sets a minimum size, a preferred size that depends on screen width, and a maximum. The heading changes smoothly between these limits. Ask the assistant to apply clamp to large headings and check the result by slowly stretching the window from narrow to wide."
  ],
  [
   "Fingers are thicker than a cursor",
   "On a phone there’s no hover and no precise cursor — there’s a finger. Buttons and links must be large enough, with space between them: the guideline from mobile platform recommendations is about 44–48 pixels per tap target. Don’t hide important things behind mouse hover: on a touch screen they simply won’t be seen. If a hover effect is needed, it can be enabled only on devices that support it, through the hover media query."
  ],
  [
   "Page structure",
   "Screen readers let people move quickly between a page’s headings and regions, the way a sighted person skims it. That requires markup: one top-level heading, then levels in order without skipping; header, nav, main and footer regions. A “Skip to content” link at the very start also helps: it becomes visible when navigating by keyboard and lets you skip the menu. Ask the assistant to check the heading and region structure on every page."
  ],
  [
   "Messages that need to be heard",
   "When something on a page changes without a reload — “Request sent” or an error appears — a sighted person sees it, but a screen reader may stay silent. Live regions exist for such messages: a container with the aria-live attribute or the status role announces text changes. For form errors, it helps to move focus to the first invalid field. Ask for this explicitly in the task: the assistant often stops at red text."
  ],
  [
   "Modal windows done right",
   "A modal window is one of the hardest places for accessibility. While it’s open, focus must not escape to the page beneath, and after closing it must return to the button that opened the window. Modern browsers have a built-in dialog element: opened with the showModal method, it makes the rest of the page unavailable to focus and closes with Escape. Ask the assistant to use it instead of a homemade window built from divs."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a responsive header with a menu",
  "task": "A workshop site has a header with a logo and five menu items. On a computer everything is on one line, but on a phone the items wrap and overlap. On a narrow screen the menu should collapse into a button, and on a wide one it should stay a row.",
  "steps": [
   [
    "Describe the behavior",
    "We phrase the task by width: on a phone, the logo on the left, a menu button on the right, items hidden; on tap they expand as a list under the header; from a width of 768 pixels there’s no button and the items sit in a row. We add: “mobile first, no new libraries, spacing and colors from variables.” That way the task already contains the test scenario."
   ],
   [
    "Require a proper button",
    "The menu button is a real button element with a clear label for screen readers, such as “Open menu.” Its state is conveyed by the aria-expanded attribute: whether the menu is open or not. The menu must close with Escape and after following an item. It’s a little code, but without it the menu works only with a mouse — more on this in the accessibility lesson."
   ],
   [
    "Read the styles",
    "In the resulting styles we look for familiar problems. Is there a fixed width on the header or items? Any important flags? Are base styles written for the phone, with the row layout switched on by a media query from 768 pixels? Does the expanded menu scroll if there are many items and the screen is short? We ask for unclear rules to be explained one at a time."
   ],
   [
    "Try to break it",
    "In device mode we slowly stretch the window from the narrowest to wide and watch the transition width around 768 pixels. We double the length of one item’s name and check that nothing overlaps. We open the menu, rotate the phone screen, increase text zoom. We check that tap targets are large enough for a finger."
   ],
   [
    "Check on a phone",
    "We open the site on a real phone. We tap the menu button, follow an item, go back and make sure the menu is closed. We check whether the expanded menu covers important page buttons. If everything works, we record the result with a commit and ask the assistant to write the width decisions into the project rules file."
   ]
  ]
 },
 "faq": [
  [
   "Which is better for working with AI: Tailwind or plain CSS?",
   "Assistants write both confidently. Tailwind’s advantage is that it already defines a system of spacing, colors and sizes, so styles don’t sprawl. Plain CSS is easier for a beginner to read and doesn’t require knowing the classes. The main thing is to choose one approach for the project, write it into the rules and not let the assistant mix them without reason. Switching approaches mid-project is a big separate task."
  ],
  [
   "How do I give the assistant a ready design mockup?",
   "If the tool accepts images, attach a screenshot of the mockup and describe in words what the picture doesn’t show: how a block behaves on a phone, what happens on hover, which color and spacing values are used. Exact colors and sizes are better copied from the mockup than hoping the model will determine them from the picture. After the layout, compare the result side by side with the mockup and edit one block at a time."
  ],
  [
   "How do I turn on a screen reader on my device?",
   "It’s already built into the main systems. On Apple computers and phones it’s VoiceOver, on Windows it’s Narrator, on Android it’s TalkBack. They can be turned on in the accessibility settings. Before the first launch, check how to turn it off, because it changes gesture and key controls. Ten minutes is enough to start: listen to your page and go through the main scenario."
  ],
  [
   "Does a project need full WCAG compliance?",
   "For a learning project the goal is different: cover the basics that give the biggest effect — semantic markup, labels, keyboard, focus and contrast. It’s a small amount of work if built in from the start. If the project is commercial or governmental, check your country’s legal requirements: for some sites a certain level of compliance is mandatory. In that case it’s worth bringing in an accessibility specialist."
  ]
 ]
}, "en");
