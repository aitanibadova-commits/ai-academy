/* English lesson continuation (+5 min): vibe-coding-2-1 (translation of data/ext/vibe-coding/2-1.js). */
Content.ext("vibe-coding-2-1", {
 "s": [
  [
   "The first-screen headline",
   "The first-screen headline must answer “what is this and why do I need it” in a couple of seconds. A working pattern: what you offer, for whom and what result the person will get. Compare “Discover the world of photography” with “A phone photography course for beginners: in a month, learn to shoot portraits in any light.” Ask the assistant for five options following this pattern based on your facts, choose the best and remove anything that sounds like an ad for any product."
  ],
  [
   "The five-second test",
   "A simple clarity check: show the first screen to an acquaintance for five seconds, close it and ask what the page is about and what you can do on it. If the person can’t answer, the issue is almost always the headline or an inconspicuous button, not colors and fonts. This test needs no tools and is a good reality check after long styling edits. Repeat it after changes to the first screen, and show the page to people who haven’t seen it yet."
  ],
  [
   "Where the button leads",
   "The main button must lead to an action that actually works. It can be a form on the same page, a messenger link, a phone call or an email. A call uses a link with the tel prefix, an email a link with the mailto prefix: on a phone they open the right app immediately. Check each such link on a real phone. If bookings go through an external service, make sure the link leads to the right booking page, not the homepage."
  ],
  [
   "Basics for search and social media",
   "Ask the assistant to fill in the page’s metadata. The title tag — the tab name and the headline in search results. The meta description — the short text under it. One top-level heading on the page. Open Graph tags, from which social networks and messengers build a link preview: title, description and image. And a site icon for the tab. It’s a few lines of code, but without them a link to your landing page in a chat looks bare and faceless."
  ],
  [
   "Analytics without excess",
   "To understand whether the page works, two things are enough: how many people visited and how many clicked the main button. Connect one analytics service and one event for the button click, not everything at once. Keep in mind that analytics collects data about visitors, so check your country’s legal requirements and mention it on the page if needed. The assistant will help insert the tracking code, but the choice of service and settings is your decision."
  ],
  [
   "A truthful page",
   "Before publishing, go through the facts once more asking “can this be confirmed?” Testimonials — only real ones, with their authors’ consent. Figures like “hundreds of happy students” — only if they really exist. Photos — your own or with a clear license. If you collect contacts, you need a short text on how you use them. The model easily adds plausible details, and on a live site they become promises you’re responsible for."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a landing page for a mobile photography course",
  "task": "A photographer is launching a small phone photography course for beginners and wants to make, in one evening, a page where people can apply for the next cohort. The texts exist only as notes, and there was no site before. We’re working in a builder with a preview and a chat.",
  "steps": [
   [
    "Gather the facts in one document",
    "Before opening the builder, we combine the notes into one text: who the course is for, what a person will learn to do, format and length, how classes work, who the author is, three frequent questions, contacts. Nothing that isn’t in this document should appear on the page. If a fact is missing, such as the exact start date, we write “date to be confirmed” rather than letting the model invent one."
   ],
   [
    "Ask for a skeleton from the document",
    "We paste the document and ask for a skeleton: a first screen with a headline and an “Apply” button, a “what you’ll learn” block, the course format, about the author, questions, a repeated button, contacts. We add: “use only facts from the document, don’t invent anything, simple styling.” First we check whether all the blocks are in place and in the right order, and only then think about style."
   ],
   [
    "Polish the first screen",
    "We ask for five headline options following the “what, for whom, what result” pattern and choose one. We check that a phone screen shows the headline, one line of explanation and the button without scrolling. We do the five-second test on an acquaintance. If they didn’t understand it’s a course, we change the headline, not the colors. We record the good version in the history."
   ],
   [
    "Hook up applications",
    "The button leads to a short form: name and contact method. Until we reach the lesson on forms, a messenger link or an email is fine — it’s an honest, working option. We check the link from a phone: does the right app open, and is the address correct? Next to the button, one line on what happens after applying: “I’ll reply within a day and tell you about the schedule.”"
   ],
   [
    "Final check",
    "We ask the assistant to fill in the title, description, social preview tags and a site icon. We send the preview link to ourselves in a messenger and see how it looks. We read all the texts aloud, click every link, open the page on a phone and a computer. We make sure there are no invented figures or testimonials on the page. Only then do we show it to people."
   ]
  ]
 },
 "faq": [
  [
   "Can I use generated images on a landing page?",
   "Yes, if the generation service’s terms allow such use and the image isn’t misleading. Illustrations and backgrounds are a good option. But generated “student photos,” “team photos” or “results” present as reality something that never happened and undermine trust. For the author block and work examples, it’s better to use real photos, even if they’re simpler."
  ],
  [
   "How do I make the landing page findable in search?",
   "The basics are correct metadata tags, a clear headline, meaningful texts and fast loading. But a one-page site rarely gets much search traffic on its own: usually people arrive via links from social media, newsletters and communities. So think about where you’ll share the link and check how its preview looks. The assistant can’t guarantee search rankings, and don’t believe promises about that."
  ],
  [
   "What if the assistant keeps rewriting my texts?",
   "Repeat the ban in every task: “don’t change the texts, only the styling.” Even more reliable is to move the texts into a separate file or block and tell the assistant it only includes them but doesn’t edit them. If an edit still changed the wording, reject it and repeat with the ban. And write the important rule into the project rules file so you don’t have to remind it every time."
  ]
 ]
}, "en");
