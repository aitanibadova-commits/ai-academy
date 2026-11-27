/* English lesson continuation (+5 min): ai-design-3-2 (translation of data/ext/ai-design/3-2.js). */
Content.ext("ai-design-3-2", {
 "s": [
  [
   "Time of day and weather as light",
   "The simplest way to control light is to name the time and weather. Early morning gives a low soft sun and long shadows. Midday — short hard shadows and high contrast. An overcast day works like a huge diffuser: the light is even, shadows almost disappear, colors are calm. Evening twilight gives a cold sky and warm windows. Generators know these combinations well because they appear constantly in photos, and one phrase about weather often works more precisely than three phrases about light."
  ],
  [
   "Light in illustration",
   "In illustration, light is described differently than in photography. Flat graphics can do entirely without shadows, and you need to say so directly: “flat fills, no shadows or highlights.” You can ask for one simple shadow one tone darker, a hard boundary between light and shadow as in hand-drawn animation, or a light rim glow along the outline. If you specify nothing, the generator often adds volumetric light and gradients, and a flat illustration turns into a semi-realistic render."
  ],
  [
   "Planes and depth",
   "A flat frame often results from everything being at the same distance. Describe three planes: foreground, middle ground and background. For example, blurred leaves in the foreground, the hero in the middle, distant hazy mountains behind. An object in the foreground that we look through — a doorway, a branch, the edge of a table — immediately adds depth and a sense of presence. Atmospheric perspective, where distant planes are lighter and bluer, is also easy to specify in words."
  ],
  [
   "Where the viewer looks",
   "The eye goes first to the lightest, most contrasting spot in the frame. If that spot is a random highlight on a wall rather than the hero’s face or the product, the composition doesn’t work. So it’s useful to describe the tonal hierarchy directly: “the lightest spot is the hero’s face; the background is dark and calm.” Check the result with a simple trick: convert the picture to black and white and shrink it. If the main subject gets lost, adjust the light or background."
  ],
  [
   "An era through its technology",
   "A generator usually turns the word “retro” or “vintage” into sepia and wear. It’s more precise to describe how images of that era were made. Film grain and slightly faded colors, offset printing with a visible halftone, a limited palette of two or three inks, yellowed paper, materials typical of the time in the frame: plastic, chrome, corduroy, laminate. Then the era is felt in the details, not in a filter over the picture."
  ],
  [
   "Translating the client’s language",
   "A client says “airy,” “expensive,” “lively,” and understands each word in their own way. Your job is to translate it into decisions. “Airy” might mean lots of empty space, a light palette and soft light. “Lively” — a candid shot, movement, natural poses. Offer two or three interpretations where one parameter changes and show them side by side. Choosing between concrete pictures is much easier for a client than arguing about words."
  ]
 ],
 "walk": {
  "title": "Walkthrough: two versions of a product shot for tea",
  "task": "A tea shop needs a shot of a glass teapot of herbal blend in two versions: a bright one for the website catalog and a cozy evening one for the newsletter. Both versions must look like the same object from the same shoot, so the buyer doesn’t think they’re different products.",
  "steps": [
   [
    "Fixing what doesn’t change",
    "First we describe what doesn’t change between versions: a glass teapot with an amber herbal infusion, a wooden stand, one cup beside it, a medium shot, a slightly high angle, shallow depth of field, space for text on the right. We write this block once and then copy it verbatim. That way we control only the light and palette, not the whole picture."
   ],
   [
    "Building the daytime version",
    "For the catalog we add soft diffused light from a large window on the left, a light linen background, a palette of cream, light wood and an amber accent. We ask for no harsh reflections on the glass: for a catalog it matters that the infusion’s color reads truthfully. We generate several options and choose the one where the teapot looks even and recognizable."
   ],
   [
    "Changing only the light",
    "For the newsletter we change one block: warm low light from a lamp on the right, deep shadows, a dark background, a little steam over the cup. The palette shifts toward dark wood, amber and warm brown. Everything else stays as it was. If the generator allows using the daytime shot as a reference, we connect it so the shape of the teapot and stand match."
   ],
   [
    "Checking the tonal hierarchy",
    "We convert both versions to black and white and shrink them to email preview size. In the evening version, the lightest spot should be the glowing infusion in the teapot, not a highlight on the wall. If the eye wanders, we darken the background in an editor or ask the generator for a calmer background. We also check the daytime version: has the light teapot blended into the light background?"
   ],
   [
    "Comparing the pair side by side",
    "We place both versions side by side and check that it’s one product: the same shape, the same infusion color, the same angle. We even out small discrepancies in an editor, for example matching the drink’s color to a sample. We save the successful pair of prompts as a template: for the shop’s next products only the object description changes, while the light and palette of the two versions are already worked out."
   ]
  ]
 },
 "faq": [
  [
   "The client shows a famous artist’s work and asks for the same. What should I do?",
   "Don’t copy a living author’s recognizable manner. Figure out what exactly the client likes — palette, light, technique, mood — and describe it through traits and general art movements. The result should convey the mood but not look like a forgery of a specific author. If that exact manner is needed, the honest path is to suggest the client contact the artist directly."
  ],
  [
   "The generator won’t follow the direction of light. What now?",
   "First move the light description closer to the start of the prompt and remove words that conflict with it, like “bright” next to “soft.” It helps to describe not only the source but the consequence: “shadows fall to the right,” “the left side of the face is lit, the right in shadow.” If that doesn’t help either, use a picture with the right light as a reference or finish the light and shadow in an editor."
  ],
  [
   "Do I need to understand photography to use this?",
   "Not deeply, but a basic vocabulary pays off quickly: shot size, angle, soft and hard light, depth of field. A good way to learn is to break down photos you like: where’s the light from, what’s the shot size, where’s the emptiness. Over time you’ll see it immediately, and your prompts will become shorter and more precise, because every word will be a decision rather than a hope."
  ]
 ]
}, "en");
