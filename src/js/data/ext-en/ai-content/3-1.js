/* English lesson continuation (+5 min): ai-content-3-1 (translation of data/ext/ai-content/3-1.js). */
Content.ext("ai-content-3-1", {
 "s": [
  [
   "Aspect ratios and the safe zone",
   "The same cover may be shown in different aspect ratios: horizontal in a video list, square in a feed, vertical in stories. Platforms also crop thumbnail edges and overlay their own elements. So generate the image with margins at the edges and keep the main subject and the text space closer to the center. Check current size requirements in the platform’s help pages: they change, and there’s no point memorizing them."
  ],
  [
   "The grayscale test",
   "A simple trick of artists and designers: convert the cover to black and white. Color can deceive: a red object on a green background seems bright, but their lightness is almost the same, and in a small thumbnail everything blends. In grayscale you see immediately whether the subject separates from the background and whether the text is readable. If the cover turns into a gray blob in black and white, increase the lightness contrast, not the color saturation."
  ],
  [
   "Neighbors in the feed",
   "A cover is seen not alone but among others. Before choosing a palette, open the feed or search results for your topic and look at which colors and techniques dominate. If all the neighbors have bright close-up faces and yellow text, another such cover will get lost. Sometimes a calm cover with one object on a clean background stands out more. Take a screenshot of the feed and mentally place your option next to the others — that makes the test honest."
  ],
  [
   "ChatGPT as an art director",
   "The model is useful not only for ideas but for critique. If the service lets you upload an image, show it the finished cover and ask it to describe what’s visible at first glance, what the piece seems to be about and which details distract. Compare the answer with your intent. If the model didn’t understand what the cover is about, viewers might not either. Remember that this is one opinion, not a measurement: the live audience’s reactions are the final test."
  ],
  [
   "A layout in the editor",
   "To make the series recognizable without extra work, build a layout in a graphics editor: a fixed place and font for the title, a panel or backing under the text, margins, space for an episode number or pillar name. The neural network generates only the image, which you drop into the layout. That way each new cover takes a few minutes, and the series stays consistent thanks to the layout, even if individual images differ slightly."
  ],
  [
   "A cover doesn’t deceive",
   "A cover is a promise. If it shows a result the piece doesn’t contain, or an emotion that doesn’t match the content, the viewer will click once and remember the disappointment. Be especially careful with generated before-and-after images and with people: don’t pass off a fictional character as a real client, and don’t show a result that can’t be achieved by the described method. An honest cover builds trust in the whole series."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a cover series for a photography pillar",
  "task": "The author of a video blog on photography for beginners is launching the pillar “Mistake of the week.” Currently each cover is made differently, and the generated images are overloaded with details. The task is a cover series that can be made quickly, is recognized in the feed and honestly shows the episode’s content.",
  "steps": [
   [
    "The episode’s metaphor",
    "We take the first episode’s key idea: “The photo comes out dark because the camera meters light from the bright window.” We ask ChatGPT for five visual metaphors and choose the simplest: the silhouette of a houseplant against a bright window. The subject is clear without a caption, and the mistake is visible right away. We’ll look for a metaphor the same way for every future episode."
   ],
   [
    "The prompt template",
    "We build the prompt in parts: the subject changes from episode to episode, everything else is fixed. Composition: subject in the right half of the frame, the left third a plain calm background for text, margins at the edges. Style: clean photography, soft light, a muted palette with one accent color. Restrictions: no text, no people, no logos or recognizable branded equipment."
   ],
   [
    "Options and tests",
    "We generate several options and compare them side by side at small size. Then we convert the best ones to grayscale: in one option the plant blends with the window frame, so we discard it. We show the remaining one to the model and ask it to describe what’s visible at first glance. The answer matches the intent, so the image reads."
   ],
   [
    "Text on the layout",
    "In the editor we build the series layout: the pillar name small at the top, a large three-to-four-word caption on the left, a fixed font and color. We get caption options from ChatGPT based on the episode’s thesis and choose a short one: “Why is my photo dark?” We check that the text doesn’t fall into the zone the platform covers with its own elements."
   ],
   [
    "Testing in the feed",
    "We place the finished cover on a screenshot of the feed next to topical neighbors and see whether it stands out and is recognized as part of the series. We check that the cover doesn’t promise more than the episode delivers. The prompt, layout and discovered restrictions are saved next to the pillar card: the next cover will start by swapping in a new subject."
   ]
  ]
 },
 "faq": [
  [
   "What if the generator stubbornly adds text and extra details?",
   "First simplify the description: the more objects and adjectives in the prompt, the more the model tends to fill the frame. Describe the scene by what’s in it, for example “a plain wall” instead of “no details on the wall.” If the service has a separate field for exclusions, list text, letters and captions there. Small extra elements are easier to remove in an editor than to chase a perfect generation."
  ],
  [
   "Can I use my own photo as the basis for a cover?",
   "Yes, that’s a good approach, especially if the cover features your face: a real photo is more honest and recognizable than a generated character. A neural network can be used for the background, refining the light or an extra object next to you. Don’t alter your appearance so that the cover misleads viewers. Use other people’s photos only with the right to use them and the consent of the people pictured."
  ],
  [
   "Can generated covers be used commercially?",
   "That depends on the specific service’s terms of use and the laws of your country, and both may change. Read the service’s terms on commercial use and rights to the output before putting covers on a paid product or advertising. Don’t include other companies’ trademarks, characters or real people in prompts. If in doubt on a serious commercial project, it’s worth consulting a lawyer."
  ]
 ]
}, "en");
