/* English lesson continuation (+5 min): ai-content-1-4 (translation of data/ext/ai-content/1-4.js). */
Content.ext("ai-content-1-4", {
 "s": [
  [
   "Replacement pairs instead of bans",
   "A list of bans tells the model what not to do but doesn’t suggest what to do instead. So keep replacement pairs next to the bans. Not “in today’s world” — go straight to the point. Not “it’s important to note” — the idea itself without a preamble. Not “user” — “client.” Not “effective” — what exactly became faster or easier. A replacement pair works more powerfully than a ban: the model gets a ready solution and is less likely to substitute another similar cliché for the one removed."
  ],
  [
   "One voice, different registers",
   "You sound slightly different in a post, a newsletter, a video script and a reply to a comment. These aren’t different voices but registers of one. Add a short section on registers to the guide: where you allow jokes, where you write more formally, where you use first names and casual address, and where you keep it formal. Without this, the model carries a post’s tone into a business email or, conversely, makes a reply to a follower too official."
  ],
  [
   "How to choose samples",
   "Samples are the strongest part of the guide, so choose them deliberately. You need not your most polished texts but typical ones: those you wrote on an ordinary day and were happy with. Take excerpts of different types — an opening, an explanation, an ending. Note for each what makes it valuable: “this shows how I start with a situation,” “this shows how I explain a term without jargon.” The note helps the model adopt the technique rather than copy the phrases."
  ],
  [
   "Auditing against the guide",
   "Besides the read-aloud test, there’s a point-by-point check. Give the model the guide and a finished draft and ask it to go through each point: is it followed, where is it broken, which quote shows this. It’s important to ask not for a score but for specific places. Such an audit quickly shows which guide rules the model understands poorly. Usually that means the rule is phrased too abstractly and needs rewriting through an example."
  ],
  [
   "Voice drift",
   "In a long conversation, the model gradually drifts away from your style: instructions from the start of the conversation influence the answer less and less, and the averaged manner returns. If you notice drift, don’t fight it with edits one phrase at a time. Start a new conversation with the guide at the beginning, or restate the whole guide before the next task. For serial work, short sessions are more convenient: one task, one guide, one result."
  ],
  [
   "The guide ages too",
   "An author’s voice changes along with the author: new topics, new words, a different audience appear. Every few months, review the guide. Replace some samples with fresh texts you like, remove bans that are no longer needed and add new observations. You can ask the model to compare old and new texts and describe what has changed. You decide whether to keep a change in your voice."
  ]
 ],
 "walk": {
  "title": "Walkthrough: a style guide for a blog about traveling with kids",
  "task": "An author writes about traveling with small children: honestly, with humor, with everyday details. Drafts from the neural network come out sounding like a travel agency brochure. The author has about ten posts she’s happy with and several voice messages to a friend about her last trip. The task is to build a working guide and test it in practice.",
  "steps": [
   [
    "Gathering the sources",
    "We take eight posts of different types: a trip story, a list of tips, a reply to a follower. We add transcripts of the voice messages: in speech, a voice often sounds brighter than in edited posts. We remove the children’s names and personal details from the texts that aren’t needed for style analysis. We label each text briefly: “story,” “tips,” “reply.”"
   ],
   [
    "Asking for a style description",
    "We paste the texts into ChatGPT and ask it to describe the style layer by layer with supporting quotes, without judgments. The model notices what the author hadn’t: almost every post starts with an everyday mishap, the humor is aimed at herself rather than the kids, and tips always come with the caveat “here’s what worked for us.” That’s the material for the guide."
   ],
   [
    "Assembling the guide",
    "We lay out one page: the tone “honest and self-ironic,” rhythm rules, favorite phrases, replacement pairs like “instead of ‘an unforgettable vacation’ — what exactly was memorable.” We add registers: posts keep a slightly more polished register, while replies to followers can be casual if the follower wrote that way. At the end, three sample excerpts noting which technique each shows."
   ],
   [
    "Trying it on a real task",
    "We ask for a draft post about a train trip, giving the model her bullet points and a couple of everyday details. We read it aloud and mark the places where “I wouldn’t say it like that.” Then we run an audit against the guide: the model finds that the rule about tips with a caveat was broken and that an exclamatory call to action appeared at the end. We fix only those fragments."
   ],
   [
    "Updating the guide",
    "We turn the problems found into rules. The exclamatory call to action goes into the bans, with a replacement pair next to it: “instead of a call to action — a question to followers about their experience.” We rewrite the rule about tips through an example from a sample, because the abstract wording didn’t work. After three or four such cycles there are noticeably fewer edits, and the guide stays a living document."
   ]
  ]
 },
 "faq": [
  [
   "What if I have almost no texts of my own?",
   "Everyone who speaks has a voice, even if they write little. Record a few voice messages on your blog’s topics, as if explaining to a friend, and transcribe them. Your work emails, replies to clients and comments will also do. You can ask ChatGPT to interview you on a topic and analyze the style of your answers. After a few weeks, add your first published texts that you’re happy with to the guide."
  ],
  [
   "Is it honest to publish a text written with a neural network under my name?",
   "Honesty here rests on content and responsibility. If the thoughts, experience and facts are yours and the model helped with the wording, the text remains yours, and you’re responsible for every word in it. It’s dishonest to present stories that never happened as personal experience or to publish unverified claims. Separately, follow platform rules and your employer’s or client’s requirements on disclosing the use of neural networks."
  ],
  [
   "Won’t the guide make all my texts the same?",
   "The guide sets the manner, while variety comes from content: different ideas, stories, pillar formats. If texts start sounding like carbon copies, overly rigid rules like “always start with a question” are usually to blame. Rephrase them as preferences and provide several different sample openings. A living person’s voice is recognizable but not monotonous, and the guide should allow for that."
  ]
 ]
}, "en");
