/* English lesson script and theory: ai-marketing-2-2 (translation of data/scripts/ai-marketing/2-2.js; q — check questions). */
Content.script("ai-marketing-2-2", {
 "lead": "Tone of voice is how a brand speaks: with which words, at what distance, with how much seriousness. If it isn’t described, every author and every prompt sounds different, and texts written with AI slide into a recognizable, faceless style. In this lesson we’ll turn the brand voice into an instruction that both people and the model understand.",
 "hook": "A company’s brand book has the phrase: “Our tone is friendly, expert, modern.” You paste it into a prompt, and the model writes a post with exclamation marks, “friends” at the start and the word “unique” in every paragraph. Formally friendly. But the brand has never spoken like that, and any regular customer will feel it.",
 "learn": [
  "Describe the brand voice through scales and “we are this, but not that” pairs",
  "Build a tone guide with rules, a vocabulary and reference examples for the model",
  "Check and edit texts for tone consistency with AI"
 ],
 "s": [
  [
   "Adjectives don’t work",
   "Everyone understands the words “friendly” and “expert” in their own way, and the model understands them in the most common way. You need reference points that can be checked. The first is scales: formal or conversational, serious or ironic, restrained or emotional, simple or technical. Mark where your brand sits on each scale, and that’s already more precise than any set of epithets."
  ],
  [
   "We are this, but not that",
   "The second technique is boundary pairs. “We’re friendly, but not overly familiar: we keep a respectful register and avoid slang.” “We’re confident, but not arrogant: we explain rather than lecture.” The second half of the pair is especially important for the model: it shows where it mustn’t slide. If you don’t have a ready description, give the model a dozen of the brand’s best texts and ask it to formulate such pairs from them."
  ],
  [
   "The voice is constant; the tone changes",
   "A brand has one voice, but the tone depends on the situation. A reply to a complaint, a new feature announcement and a post with a useful tip sound different, though recognizably from the same brand. Add short rules for typical situations to the guide: where a joke is appropriate and where it isn’t, how briefly to reply, when to apologize. Then the model won’t joke in response to a complaint."
  ],
  [
   "The brand vocabulary",
   "Specific words control style more than general rules. Make two lists. Words the brand uses: what you call customers, the product, key actions. And words it doesn’t: bureaucratic jargon, empty intensifiers, clichés like “unique,” “innovative,” “in today’s world.” It’s worth separately adding phrases models tend to overuse — you’ll quickly spot them after a dozen generated texts."
  ],
  [
   "Examples are stronger than rules",
   "The most reliable part of a guide is reference texts. Put three to five short examples for the same channel and genre you need now into the prompt, and note what’s characteristic about them. This technique is called few-shot, meaning learning from a few examples right in the request. The model copies rhythm, sentence length and manner from samples more accurately than from a description. The key is to ask it to adopt the style, not the content."
  ],
  [
   "The guide as a standing instruction",
   "To avoid pasting the guide into every request, save it as a standing instruction: in a Claude project or in a separate custom GPT in ChatGPT. Inside: the scales, boundary pairs, situational rules, vocabulary and reference examples. Keep the guide compact: a few clear rules are followed more reliably than ten pages of brand book where the main point gets lost."
  ],
  [
   "Checking a text for tone",
   "The model is useful not only as an author but as an editor. Give it the guide and a finished text, yours or generated, and ask: “Find fragments that violate the guide. For each — a quote, which rule is broken and a suggested fix.” That way checking becomes concrete: you see not “it sounds off” but a list of places and reasons. Keep the decision on edits for yourself."
  ]
 ],
 "sx": [
  [
   "Tone without references",
   "A new brand has no references yet. Then ask the model to write the same short text in three or four different tones according to your scales, show them to the team and, if possible, to a few customers. The chosen version, refined by hand, becomes the first reference. Over time, add the brand’s best real texts to the guide."
  ]
 ],
 "viz": [
  {
   "kind": "table",
   "title": "Brand voice scales",
   "head": [
    "Scale",
    "Where we are",
    "How it sounds"
   ],
   "rows": [
    [
     "Formal — conversational",
     "Closer to conversational",
     "Respectful register, short sentences, no jargon"
    ],
    [
     "Serious — ironic",
     "Serious, light irony",
     "We joke about the situation, not the customer"
    ],
    [
     "Restrained — emotional",
     "Restrained",
     "No exclamations or superlatives"
    ],
    [
     "Simple — technical",
     "Simple",
     "A term only with an explanation"
    ]
   ]
  },
  {
   "kind": "code",
   "title": "A tone guide skeleton for the model",
   "text": "Brand voice:\n— Friendly, but not overly familiar: respectful register, no slang.\n— Confident, but not arrogant: we explain, we don’t lecture.\nTone by situation:\n— Complaint: no jokes, acknowledge the problem, give the next step.\n— Announcement: the customer benefit in the first sentence.\nVocabulary: we say “customer”, “dashboard”; we don’t use\n“unique”, “innovative”, “in today’s world”.\nReferences: <examples>...</examples>\nAdopt the references’ style, but not their content."
  },
  {
   "kind": "split",
   "title": "Tone by adjectives and tone by guide",
   "bad": "Write a post about the update in a friendly and expert tone.",
   "good": "Write a post about the update following the guide in the project instructions.\nSituation: announcement. Channel: newsletter.\nUse the three references in the examples block as a guide.\nAfter the text, list which guide rules you applied.",
   "note": "A guide and references give the model checkable reference points rather than room for interpretation."
  }
 ],
 "cs": {
  "title": "Example: a brand voice for a tool rental service",
  "before": "Texts were written by different authors and by the model on request “friendly and with humor.” In some posts the brand sounded like a buddy, in others like a safety manual.",
  "after": "They gave Claude the ten best old texts, got scales and boundary pairs from them, added a vocabulary and situational rules. The guide with three references was saved in a project.",
  "result": "Texts by different authors began to sound like one brand. Checking against the guide started finding specific violations, and edits came down to pinpoint remarks."
 },
 "err": [
  "Describing tone with three adjectives and expecting the model to understand them as you do",
  "Not setting boundaries — what the brand doesn’t do — and getting overshoots",
  "Giving references from another genre: the model carries over a foreign rhythm and length",
  "Copying the whole brand book into the prompt instead of a short working guide"
 ],
 "why": "By default, a model writes in the most likely, averaged style. Scales and boundary pairs narrow the space of acceptable wording, the vocabulary fixes specific words, and references provide a sample of rhythm and manner that the model copies more accurately than it follows abstract descriptions.",
 "q": [
  [
   "Why doesn’t “friendly, expert, modern” in a prompt work?",
   [
    "The model blends these words into an average tone",
    "Models ignore adjectives and rely only on nouns and verbs in the prompt",
    "Three adjectives aren’t enough; you need ten",
    "Everyone, including the model, interprets such adjectives in their own way"
   ],
   3,
   "Scales and boundary pairs give reference points that can be checked."
  ],
  [
   "What does the second half of a “we are this, but not that” pair give the model?",
   [
    "It shows where the text mustn’t slide",
    "Nothing: models don’t understand negation",
    "A list of topics and words banned for the brand",
    "A limit on text length and format"
   ],
   0,
   "For example, “friendly, but not overly familiar” keeps the model from going too far."
  ],
  [
   "What controls a model’s style most reliably?",
   [
    "A long description of the company’s values and mission",
    "Three to five reference texts of the same genre and channel",
    "The words “creative” and “engaging” in the prompt",
    "A detailed role: “you are the brand’s best copywriter”"
   ],
   1,
   "The model copies rhythm and manner from samples more accurately than from a description."
  ],
  [
   "How does the voice differ from the tone?",
   [
    "Nothing, they’re synonyms",
    "The tone is constant across all texts, while the voice changes from channel to channel",
    "The voice is constant, while the tone changes with the situation",
    "The voice is only for audio and video, while the tone covers all brand texts"
   ],
   2,
   "A reply to a complaint and an announcement sound different but are recognizable as one brand."
  ]
 ]
}, "en");
