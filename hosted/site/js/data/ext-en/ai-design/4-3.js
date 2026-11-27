/* English lesson continuation (+5 min): ai-design-4-3 (translation of data/ext/ai-design/4-3.js). */
Content.ext("ai-design-4-3", {
 "s": [
  [
   "A quick-start page",
   "Most people will open a brand book once and look for the answer to a specific question. So right at the start you need a single quick-start page: where the logo is, which three colors are primary, which font to use, where to find templates and whom to ask. Ask the model to compress the whole brand book into such a page, then check that nothing important was lost. Often this page becomes the most-used part of the document."
  ],
  [
   "Templates instead of rules",
   "People would rather take a ready template than read rules. For the most frequent tasks — a social post, a presentation cover, a poster, an email signature — make templates in the tools the client’s team actually uses. The rules are built into the template: margins already correct, colors from the palette, fonts connected. The brand book explains how to fill the template and what not to change in it. A good template prevents more mistakes than any rules section."
  ],
  [
   "A prompt library by scenario",
   "One style anchor is a good start, but the team needs ready prompts for typical tasks. For example: a product photo on a neutral background, people at work, a post background without objects, an illustration for an article. For each scenario — a tested template, two or three references of what the result should look like, and an example of a failed result with an explanation of why it can’t be published. That way a person without design experience sees not only instructions but the quality bar."
  ],
  [
   "Compliance checks with AI",
   "A brand book can be turned into a checking tool. Give a text model the voice rules and glossary and ask it to check a post or newsletter text before publishing: terms, tone, banned words. For images, models that can look at pictures can be a first filter: noticing an off-brand color, text in a photo, obvious artifacts. But the decision to publish stays with a person holding the brand book checklist."
  ],
  [
   "An accessibility section",
   "A brand that’s hard to read loses people. Add a short accessibility section to the brand book: which color pairs are allowed for text on a background, the minimum text size on screen and in print, the rule not to convey meaning by color alone, the requirement to write alt text for images on social media and the website. The model will help phrase these rules in plain language, and check the color pairs with a contrast tool and record them right in the palette section."
  ],
  [
   "Versions and a changelog",
   "A living brand book changes, and people need to understand what exactly changed. Keep a short changelog: date, section, what changed and why. Mark updated sections and remove old templates from shared access so people don’t use them out of habit. For the generation section, record which tool the prompts were tested in. When the generator updates, the responsible person will re-check the references and update the templates."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a minimum brand book for an online drawing school",
  "task": "A small online drawing school got a new identity. Posts, lesson covers and newsletters are made by three people without design training, and they use a generator for post illustrations. A compact brand book is needed that they’ll use every day, not just at launch.",
  "steps": [
   [
    "Roles and frequent tasks",
    "We ask the model to list tasks for each role: the social media manager makes posts and stories, the curriculum designer makes lesson covers, the head makes presentations for partners. We check the list with the staff themselves: it turns out they make lesson covers most often and presentations rarely. We structure the brand book from the most frequent tasks."
   ],
   [
    "Quick start and templates",
    "We make a quick-start page: links to logos, three colors with codes, the font, links to templates and the designer’s contact. We create templates for a lesson cover, a post and a story in the editor the team uses. In the brand book, for each template we write which fields change and which don’t. Rules for the logo and color are phrased checkably, with “do” and “don’t” pairs."
   ],
   [
    "A prompt library",
    "For post illustrations we identify three scenarios: an artist’s workspace, close-up materials, a background for a quote. For each we write a style anchor and a variable-part template and pick references from already approved pictures. We add an example of a failed generation: a glossy picture in someone else’s style with distorted brushes. We spell out prohibitions separately, including artists’ names in prompts."
   ],
   [
    "Testing on a newcomer",
    "We give the brand book to someone who hasn’t seen the project and ask them to make a lesson cover and a post with an illustration. We watch where they hesitate and what they ask. They couldn’t find where to get the teacher’s photo and generated a picture with text. We add a link to the photo folder in the quick start and a “no text in image” rule to every prompt template."
   ],
   [
    "Release and support",
    "We publish the brand book as a shared document with a changelog and assign a responsible person on the school’s side. We agree on a simple ritual: periodically the responsible person checks whether the prompts work in the current generator version and collects the team’s questions. If a question repeats, it’s a signal the section needs rewriting, not explaining again in private messages."
   ]
  ]
 },
 "faq": [
  [
   "How long should a brand book be?",
   "Long enough to cover real tasks and no more. A small team often needs just a few pages, templates and a prompt library. A large organization with contractors and print materials needs a detailed document. Use this question as a guide: are there sections in the brand book that nobody will ever open? If so, it’s better to remove them or move them to an appendix for designers."
  ],
  [
   "How do I get the client’s team to actually use the brand book?",
   "Make it more convenient than working without it. Templates that save time, a quick start, clear navigation and a link to the brand book where people work, such as a pinned message in the work chat. A short training session reviewing common mistakes helps. And it’s important that questions are answered with a link to a brand book page: that way the team gets used to looking there first."
  ],
  [
   "Should the brand book name a specific generator?",
   "It’s worth stating which tool the prompts and references were tested in, because different generators interpret the same words differently. But don’t build the whole section around one service’s quirks and settings: they change. The section’s foundation is the style anchor, reference images and prohibitions. These will survive a change of tool, and the responsible person will adapt the prompt templates when switching."
  ]
 ]
}, "en");
