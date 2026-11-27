S({
 lead: "A cover is the first thing a person sees in the feed, even before the title and text. Its job isn’t to be a pretty picture but to explain in a split second what the piece is about and stand out from its neighbors. Neural networks give you a quick background and image, but the author still designs the meaning, composition and text on the cover.",
 hook: "You generate a cover for a video and get a striking image: lots of detail, dramatic light, small objects in the corners. In a thumbnail the size of a postage stamp, it all blurs into a blob, the title is unreadable, and the neighboring videos somehow look exactly the same.",
 learn: [
  "Come up with a cover idea from the piece’s key idea rather than abstract beauty",
  "Write an image prompt: subject, composition, style, light and space for the title",
  "Build a series of recognizable covers and test them at small size"
 ],
 s: [
  ["One idea per cover", "A strong cover shows one thing: an object, an emotion, a contrast or a result. Start from the piece’s key idea. If the video is about getting tasks in order, the image can be simple: a chaos of sticky notes on the left and a clean desk on the right. Ask ChatGPT for five visual metaphors for your idea and choose the simplest."],
  ["The thumbnail test", "A cover is most often seen small — in the feed, in a list, on a phone screen. So test it at reduced size before refining it. If it isn’t clear in the thumbnail what’s depicted, remove details. A large object, strong contrast, few elements and a clear background read better than a complex scene with many objects."],
  ["Prompt structure", "It’s convenient to build an image prompt in parts. The main subject and action. Composition: where the subject is in the frame, what shot size, where the empty space is. Style: photography, flat illustration, 3D. Light and color: soft daylight, high contrast, the brand palette. And restrictions: no extra objects, no text. The more specific each part, the fewer accidents."],
  ["Space for the title", "Decide in advance where the text will go and ask for calm empty space there: “subject in the right third of the frame, plain background on the left.” It’s more reliable to add the text itself in a graphics editor rather than generate it in the image: generators don’t always render letters accurately, especially in non-Latin scripts. In the editor you control the font, size and contrast."],
  ["Text on the cover", "Cover text doesn’t repeat the title but complements it. Three to five words are enough: a promise, a question or a result. Ask ChatGPT for ten short options based on the piece’s thesis and choose the one that reads in a second. Use a large font and strong contrast with the background. Check that the text isn’t covered by the platform’s interface elements."],
  ["Series and recognizability", "A pillar’s covers should look like one series: a shared style, palette and text placement. Save a successful prompt as a template and change only the subject in it. Keep the working style description separately and use it for all covers in the series. That way viewers recognize your piece in the feed before reading its title."],
  ["Rights and ethics", "Don’t use the names of real people, other companies’ logos, characters and brand names in prompts, or requests “in the style of” a specific living artist. That’s both a reputational and a legal risk. Describe the style you want in your own words: technique, color, mood. Check the platform’s and service’s rules on labeling generated images."]
 ],
 sx: [
  ["Options and selection", "Generate several options at once and compare them side by side at small size. If none fits, don’t rewrite the whole prompt: change one part at a time — composition, light or style. That way you understand what exactly affects the result and reach a working template faster."]
 ],
 viz: [
  {kind: "flow", title: "A cover from idea to thumbnail", steps: ["The piece’s key idea", "ChatGPT: 5 visual metaphors, choose a simple one", "Prompt: subject, composition, style, light", "Add 3–5 words of text in the editor", "Test at small size"]},
  {kind: "code", title: "A cover prompt template", text: "Subject: a desk, a chaos of sticky notes on the left,\na clean surface and one cup on the right.\nComposition: close-up, subject in the right third of the frame,\nthe left third a plain light background for the title.\nStyle: clean studio photography.\nLight and color: soft daylight, warm palette,\naccent color — yellow.\nRestrictions: no text, no logos,\nno people, minimal small details.\nFormat: horizontal."},
  {kind: "split", title: "A picture and a cover", bad: "A beautiful fantasy-style study, lots of detail, dramatic light.", good: "A chaos of sticky notes on the left and a clean desk on the right, close-up, plain background on the left for the title, soft light, no text.", note: "A cover is designed for the thumbnail and the title, not for the impression at full size."}
 ],
 cs: {
  title: "Example: covers for a personal finance channel",
  before: "The author generated a separate striking image in a new style for every video. He added the cover text over the details, and in the feed it was hard to read.",
  after: "They built a template: one large object, space for text on the left, a fixed palette. Short captions were chosen with ChatGPT, added in the editor and tested at small size.",
  result: "The covers became readable in thumbnails and formed a recognizable series, and making a new one takes noticeably less time."
 },
 err: [
  "Lots of small details — in a thumbnail the cover turns into a blob",
  "Generating text directly in the image and getting distorted letters",
  "Every cover in a new style — the series isn’t recognized in the feed",
  "Using real people’s names, brands and living artists’ styles in prompts"
 ],
 why: "In the feed, a cover is judged in an instant and at small size, so simplicity and contrast win, not detail. A structured prompt reduces the randomness of generation, a separate text layer gives control over readability, and a fixed template turns individual images into the channel’s recognizable visual language.",
 q: [
  ["What is a cover’s main job?", ["To be a beautiful picture", "To explain in a split second what the piece is about and stand out in the feed", "To show as many details as possible", "To repeat the title"], 1, "A cover is designed for the thumbnail, not for the full-size impression."],
  ["Why test a cover at small size?", ["To save space", "It’s most often seen small, in the feed and on a phone", "Platforms require it", "Large images load slowly"], 1, "If it’s unclear in the thumbnail what’s depicted, remove details."],
  ["Where is it more reliable to add text to a cover?", ["Generate it in the image", "In a graphics editor, over space reserved for it", "In the video description", "Nowhere"], 1, "Generators don’t always render letters accurately; in the editor you control font and contrast."],
  ["How do you make covers recognizable as a series?", ["Use a new style every time", "Save a successful prompt as a template and change only the subject", "Add more colors", "Use different fonts"], 1, "A shared style, palette and text placement let viewers recognize your piece."]
 ]
});
X({
 s: [
  ["Aspect ratios and the safe zone", "The same cover may be shown in different aspect ratios: horizontal in a video list, square in a feed, vertical in stories. Platforms also crop thumbnail edges and overlay their own elements. So generate the image with margins at the edges and keep the main subject and the text space closer to the center. Check current size requirements in the platform’s help pages: they change, and there’s no point memorizing them."],
  ["The grayscale test", "A simple trick of artists and designers: convert the cover to black and white. Color can deceive: a red object on a green background seems bright, but their lightness is almost the same, and in a small thumbnail everything blends. In grayscale you see immediately whether the subject separates from the background and whether the text is readable. If the cover turns into a gray blob in black and white, increase the lightness contrast, not the color saturation."],
  ["Neighbors in the feed", "A cover is seen not alone but among others. Before choosing a palette, open the feed or search results for your topic and look at which colors and techniques dominate. If all the neighbors have bright close-up faces and yellow text, another such cover will get lost. Sometimes a calm cover with one object on a clean background stands out more. Take a screenshot of the feed and mentally place your option next to the others — that makes the test honest."],
  ["ChatGPT as an art director", "The model is useful not only for ideas but for critique. If the service lets you upload an image, show it the finished cover and ask it to describe what’s visible at first glance, what the piece seems to be about and which details distract. Compare the answer with your intent. If the model didn’t understand what the cover is about, viewers might not either. Remember that this is one opinion, not a measurement: the live audience’s reactions are the final test."],
  ["A layout in the editor", "To make the series recognizable without extra work, build a layout in a graphics editor: a fixed place and font for the title, a panel or backing under the text, margins, space for an episode number or pillar name. The neural network generates only the image, which you drop into the layout. That way each new cover takes a few minutes, and the series stays consistent thanks to the layout, even if individual images differ slightly."],
  ["A cover doesn’t deceive", "A cover is a promise. If it shows a result the piece doesn’t contain, or an emotion that doesn’t match the content, the viewer will click once and remember the disappointment. Be especially careful with generated before-and-after images and with people: don’t pass off a fictional character as a real client, and don’t show a result that can’t be achieved by the described method. An honest cover builds trust in the whole series."]
 ],
 walk: {
  title: "Walkthrough: a cover series for a photography pillar",
  task: "The author of a video blog on photography for beginners is launching the pillar “Mistake of the week.” Currently each cover is made differently, and the generated images are overloaded with details. The task is a cover series that can be made quickly, is recognized in the feed and honestly shows the episode’s content.",
  steps: [
   ["The episode’s metaphor", "We take the first episode’s key idea: “The photo comes out dark because the camera meters light from the bright window.” We ask ChatGPT for five visual metaphors and choose the simplest: the silhouette of a houseplant against a bright window. The subject is clear without a caption, and the mistake is visible right away. We’ll look for a metaphor the same way for every future episode."],
   ["The prompt template", "We build the prompt in parts: the subject changes from episode to episode, everything else is fixed. Composition: subject in the right half of the frame, the left third a plain calm background for text, margins at the edges. Style: clean photography, soft light, a muted palette with one accent color. Restrictions: no text, no people, no logos or recognizable branded equipment."],
   ["Options and tests", "We generate several options and compare them side by side at small size. Then we convert the best ones to grayscale: in one option the plant blends with the window frame, so we discard it. We show the remaining one to the model and ask it to describe what’s visible at first glance. The answer matches the intent, so the image reads."],
   ["Text on the layout", "In the editor we build the series layout: the pillar name small at the top, a large three-to-four-word caption on the left, a fixed font and color. We get caption options from ChatGPT based on the episode’s thesis and choose a short one: “Why is my photo dark?” We check that the text doesn’t fall into the zone the platform covers with its own elements."],
   ["Testing in the feed", "We place the finished cover on a screenshot of the feed next to topical neighbors and see whether it stands out and is recognized as part of the series. We check that the cover doesn’t promise more than the episode delivers. The prompt, layout and discovered restrictions are saved next to the pillar card: the next cover will start by swapping in a new subject."]
  ]
 },
 faq: [
  ["What if the generator stubbornly adds text and extra details?", "First simplify the description: the more objects and adjectives in the prompt, the more the model tends to fill the frame. Describe the scene by what’s in it, for example “a plain wall” instead of “no details on the wall.” If the service has a separate field for exclusions, list text, letters and captions there. Small extra elements are easier to remove in an editor than to chase a perfect generation."],
  ["Can I use my own photo as the basis for a cover?", "Yes, that’s a good approach, especially if the cover features your face: a real photo is more honest and recognizable than a generated character. A neural network can be used for the background, refining the light or an extra object next to you. Don’t alter your appearance so that the cover misleads viewers. Use other people’s photos only with the right to use them and the consent of the people pictured."],
  ["Can generated covers be used commercially?", "That depends on the specific service’s terms of use and the laws of your country, and both may change. Read the service’s terms on commercial use and rights to the output before putting covers on a paid product or advertising. Don’t include other companies’ trademarks, characters or real people in prompts. If in doubt on a serious commercial project, it’s worth consulting a lawyer."]
 ]
});
Q([
 ["Какая главная задача обложки?", ["Быть красивой картинкой", "За долю секунды объяснить, о чём материал, и выделиться в ленте", "Показать как можно больше деталей", "Повторить заголовок"], 1, "Обложка проектируется под превью, а не под впечатление в полном размере."],
 ["Зачем проверять обложку в маленьком размере?", ["Чтобы сэкономить место", "Её чаще всего видят маленькой — в ленте и на экране телефона", "Так требуют площадки", "Большие картинки долго грузятся"], 1, "Если в превью непонятно, что изображено, детали нужно убирать."],
 ["Где надёжнее добавлять текст на обложку?", ["Генерировать прямо на картинке", "В графическом редакторе поверх оставленного места", "В описании видео", "Нигде"], 1, "Генераторы не всегда точно передают буквы, а в редакторе вы контролируете шрифт и контраст."],
 ["Как сделать обложки узнаваемой серией?", ["Каждый раз использовать новый стиль", "Зафиксировать удачный промпт как шаблон и менять только объект", "Добавить больше цветов", "Использовать разные шрифты"], 1, "Общий стиль, палитра и расположение текста позволяют узнать ваш материал."]
]);
