/* English lesson continuation (+5 min): ai-design-3-3 (translation of data/ext/ai-design/3-3.js). */
Content.ext("ai-design-3-3", {
 "s": [
  [
   "A standard, not a chain",
   "A common series trap is using the last successful picture as the reference. Each new generation differs slightly from the previous one, and if you always rely on the freshest one, deviations accumulate: by the tenth picture the style has drifted noticeably from the first. So choose one or several standards at the start and compare every new picture with them. The standard changes only deliberately, when you’ve decided to revise the whole series’ style."
  ],
  [
   "The series’ world has features too",
   "We’re used to fixing a character’s features, but a series also drifts through its setting. If the hero’s apartment, a café or a street recurs, describe them just as strictly: the floor material, wall color, window shape, one recognizable detail like a round green lamp. Recurring objects — a mug, a bicycle, a bag — also need a short description. Then viewers recognize the series’ world even in a frame where the hero is barely visible."
  ],
  [
   "Variety by plan",
   "A series of pictures with identical compositions quickly gets boring. The visual language should be consistent, not the frame. Decide in advance what varies in the series: shot size, angle, pose, time of day within one palette. It’s convenient to alternate wide, medium and close shots, as in a storyboard. Write this into the template’s variable part: then variety becomes planned rather than random, and the series looks alive yet cohesive."
  ],
  [
   "A generation log",
   "A month later the client will ask for three more pictures, and you won’t remember what exactly worked. Keep a simple log: the full prompt, which generator and standards were used, the main settings, the chosen result and what was edited by hand. It can be a spreadsheet next to the project folder. The log is especially important because generators get updated, and the same prompt in a new version may give a different result. With the log, you’ll at least understand what changed."
  ],
  [
   "One scene in different formats",
   "A series often has to be released in several aspect ratios: horizontal for a website, square and vertical for social media. Generating each format anew means getting three different pictures. It’s more reliable to make the main version with spare empty background and then extend the canvas or crop. Extending the canvas with the generator is convenient, but check the seam: repeated details and perspective glitches easily appear there."
  ],
  [
   "If the hero still changes",
   "Sometimes even with a character sheet and a reference, the hero’s face differs from picture to picture. Then it’s worth simplifying the character design itself. Recognizability holds better on silhouette, large color blocks and one bright detail than on facial features. Show the hero more often from behind, at a distance or in action. And in key frames where the face matters, finish it by hand against the standard — that’s faster than dozens of regenerations."
  ]
 ],
 "walk": {
  "title": "Walkthrough: six illustrations for a help center",
  "task": "An online bookkeeping service needs six small illustrations for help center sections: invoices, taxes, employees, banking, reports, settings. The illustrations sit side by side in a grid on one page, so any style discrepancy will be immediately visible. There are no characters, only objects.",
  "steps": [
   [
    "Making and approving the standard",
    "We start with one illustration, for example for invoices: a stack of papers and a calculator. We go through options until we get a picture we’re ready to show as the style sample. We agree it with the team before making the rest. Changing the style at this stage costs one picture; after the sixth, it costs the whole series."
   ],
   [
    "Describing the anchor and framing rules",
    "From the standard we write a style anchor: isometric flat illustration, two main colors and one accent, an even thin line, a light background without details. We add framing rules that matter specifically for a grid: one large object and no more than two small ones, the object occupies the same share of the frame, with the same margin around it. These rules hold the series together as well as the palette does."
   ],
   [
    "Generating and keeping a log",
    "For each section we change only the variable part: taxes — a folder of documents and a stamp, banking — a card and coins, settings — gears. Each time we connect the same standard, not the previous picture. In the log we record the prompt, the chosen variant and notes. If an object is complex, we simplify its description to a recognizable silhouette."
   ],
   [
    "Assembling the grid and finding outliers",
    "We lay out all six pictures in the same grid that will be on the page and look at them shrunk down. It’s immediately visible that the bank card came out more three-dimensional than the rest, and reports have an extra color. We check against the checklist: palette, line, object size, margin. We regenerate the outliers with the standard or edit a region, leaving the rest untouched."
   ],
   [
    "Finishing and checking in the interface",
    "In the editor we bring colors to the brand codes and even out margins and object sizes. We place the illustrations on the real help center page and look at them in light and dark themes, if there is one. We save the template, standard and log in the project folder: when a seventh section appears, any team member can make its illustration by the same rules."
   ]
  ]
 },
 "faq": [
  [
   "The generator was updated and the series drifted. What now?",
   "First check against the log that the prompt and standards are the same. If the style still differs, you have two paths. If the service lets you choose the previous model version, finish the series in it. If not, adapt the prompt to the new version, comparing results with the standard, and finish the discrepancies in an editor. For large series, it’s useful to make a reserve of pictures while the style is stable."
  ],
  [
   "Can I make a recurring character from a real person’s photo?",
   "Only with that person’s explicit consent and an understanding of where and how the images will be used. For a commercial project, this consent is best put in writing. Generating recognizable people without consent, especially public figures, isn’t allowed: it violates their rights and can mislead viewers. For most tasks it’s safer to invent your own character."
  ],
  [
   "When is it easier to assemble a series in an editor than to generate it?",
   "If a complex object or character recurs in different settings, it’s sometimes more efficient to generate it once on a neutral background, separate it from the background and place it into different scenes in an editor. Backgrounds are generated separately with the same style anchor. That way the main object stays literally identical, and you finish the consistency of light and shadow by hand."
  ]
 ]
}, "en");
