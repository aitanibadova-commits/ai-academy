/* English lesson continuation (+5 min): ai-marketing-6-3 (translation of data/ext/ai-marketing/6-3.js). */
Content.ext("ai-marketing-6-3", {
 "s": [
  [
   "The first slide is the whole strategy",
   "If the audience has time for only one slide, what should it be? Put a summary slide at the start: goal, main idea, key channels, budget and what you’re asking to decide today. Ask the model to compress the presentation into such a five-line slide from the headlines. It works like the first line of a report: if the summary convinces the manager, the rest of the presentation becomes justification rather than a search for meaning. And if the meeting is cut short, you’ve already said the main thing."
  ],
  [
   "Numbers that read easily",
   "A number on a slide should be readable at a glance. Round to sensible precision: no one will remember a figure to the cent. State the units and the period. Compare with something familiar: the plan, last year, our current level. Ask the model to check all the numbers in the presentation against these rules and suggest where a table can be replaced by one large number. And check every number against its source: nice rounding mustn’t change the meaning."
  ],
  [
   "Content separate from design",
   "Models can help with slide design too, but it’s more reliable to split the work. Ask the model to output each slide’s content as a table: conclusion headline, main evidence, visualization type, speaker notes. You transfer this table into the corporate presentation template. That way you keep the brand style, make content edits in one place and don’t fight automatic layout."
  ],
  [
   "What you can claim about contribution",
   "In a review it’s tempting to write: “the campaign brought in so many sales.” But the ad account and analytics show sales attributed to the campaign by an attribution model, not the sales that wouldn’t have happened without it. Separate these claims in the text. Attributed sales are a counting fact. The campaign’s incremental contribution can be claimed only if there was a test with a control group. Ask the model to check the review’s wording and flag statements that claim causation without such a test."
  ],
  [
   "Delayed effect",
   "The campaign is over, but its effect isn’t yet. People who saw the ads may buy weeks later, especially in niches with a long decision process. Newsletter subscribers will start buying later. So it’s useful to review in two stages: a quick one right after the campaign ends and a repeat one after a period matching your purchase cycle. Ask the model to compare the two snapshots and flag which conclusions from the first review changed. That way you learn the length of your cycle and stop judging channels too early."
  ],
  [
   "The quality of acquired customers",
   "Two campaigns with the same number of sales may turn out very different in value: in one, customers came back for a repeat purchase; in the other, they came only for the discount and left. If you have data on repeat purchases and returns, compare customers from different channels and creatives not only by the first purchase. Ask the model to make such a slice and flag where the sample is too small for conclusions. This often changes the assessment of which channel is really best."
  ]
 ],
 "walk": {
  "title": "Walkthrough: defending a strategy for entering a new segment",
  "task": "A client booking service has worked with beauty salons and wants to reach private tutors. A marketer needs to prepare a strategy presentation for management within a week and secure a budget for a pilot campaign. There’s a campaign document, research results and a forecast in several scenarios.",
  "steps": [
   [
    "Building the storyline from headlines",
    "We ask Claude to suggest an eight-to-ten-slide storyline from the campaign document and to write the headlines as conclusions right away. We get a chain: tutors lose time on scheduling messages, existing solutions are built for salons, we can adapt the product with little effort, a pilot will test demand. We check that the story reads without gaps from the headlines alone."
   ],
   [
    "Preparing the summary and numbers",
    "We make the first slide a summary: the pilot’s goal, idea, channels, budget and ask. We show the forecast as a range with assumptions rather than a single number, and separately note that the segment data so far comes from research, not our own sales. The model checks all numbers for rounding, units and comparison with a clear reference point."
   ],
   [
    "Separating facts from assumptions",
    "We ask the model to find statements that sound like facts but are assumptions. For example, “tutors are willing to pay for the service” is a hypothesis the pilot will test. We rewrite such places and add a “what we’ll test and when” slide, with the criteria for continuing or stopping the pilot. This removes management’s main fear — spending money blindly."
   ],
   [
    "Aligning in advance",
    "Two days before the meeting we send the CFO the summary and forecast with a short email the model helped draft. He asks how much adapting the product costs and who will do it. We add the answer on a separate slide and agree the estimate with the product team in advance, so no new numbers come up at the meeting."
   ],
   [
    "Rehearsing and following up",
    "We role-play the meeting with the model as the CFO and the head of product, and prepare answers to awkward questions. After the meeting we assemble an email from the notes: the pilot is approved with a smaller budget, a checkpoint in a month, owners and deadlines. The model formats it, and we check that each decision was actually made."
   ]
  ]
 },
 "faq": [
  [
   "How many slides should a strategy presentation have?",
   "As many as your storyline needs in the time available, and no more. Go by time, not slide count: if the meeting is half an hour and half of it will go to discussion, the main part must fit into the remaining time with room to spare. Everything else goes to the appendix. The check is simple: say the presentation aloud with a timer."
  ],
  [
   "Can I show generated images on slides?",
   "Yes, as a concept and mood board, clearly labeled as an illustration of the idea rather than a finished creative or the real product. Don’t use generated images where the audience might take them as fact: real customers, interiors, results. If a slide shows the product, it’s better to use a real photo."
  ],
  [
   "How much time should a results review take?",
   "In proportion to the campaign’s scale and the cost of error, but a review shouldn’t drag on for weeks. With the model, the main work — consolidating data, verdicts and drafting entries — takes much less time than by hand. A retrospective with the team is one short meeting. The main rule: the review happens before the next campaign starts, otherwise its conclusions won’t have time to influence decisions."
  ],
  [
   "What if the measurement plan wasn’t written down before launch?",
   "Honestly acknowledge it in the review and do what’s possible: describe the results without verdicts on hypotheses, note which conclusions can’t be drawn without criteria fixed in advance, and don’t rationalize after the fact. The main conclusion of such a review is about process: in the next campaign, the measurement plan appears before launch. That’s valuable knowledge for the library too."
  ]
 ]
}, "en");
