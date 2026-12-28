import { DAY_GETS, nextSlot } from './day-gets';

/*
  Every word a partner copies or relies on in the Partner Hub.

  Sean's own text, 25 Dec 2026 (the "Send this to one founder" kit, the Hub
  brief and "Bring us a founder. Earn $5,000"). REPUTATION and ROLE are his from
  the Oct 2026 Founding Partner Referral page in Notion. Only hyphens, spelling
  and quote marks were changed.
*/

export const REPUTATION = 'Your reputation matters more than the referral.';
export const ROLE = 'You do not need to sell, pitch, persuade, or manage the sales process. Your role is simply to make a trusted introduction.';

/* The conversation, Sean 26 Dec: "a normal conversation between two people who already have a
   relationship, not a referral script". His words. Round brackets are the gaps to fill in. */
export const CONVERSATION: { id: string; title: string; when: string; text: string }[] = [
  {
    id: 'message-1',
    title: 'Message 1',
    when: 'Ask what they are doing with content. Then wait.',
    text: `Hey (name), obviously we've been working on (specific thing) to help you (specific result), and you've already made good progress with (specific compliment or result).

Quick question. Something came up around content and I wanted to see how you're feeling about it at the moment. What are you currently doing with content?`,
  },
  {
    id: 'message-2',
    title: 'Message 2',
    when: 'Once they reply. Then wait.',
    text: `Got it. Is content something you're looking to prioritise properly at the moment, or is it more of a "we'll get to it when we can" thing?`,
  },
  {
    id: 'message-3',
    title: 'Message 3',
    when: 'If they say it is a priority, or that it could be better.',
    text: `That makes sense. I know someone who may be useful here.

His name is Sean. He works behind the scenes with established founder led businesses on brand positioning, content, and turning content into an actual acquisition system rather than just posting and hoping.

One of his big things is that every piece of content should have a job.

Would you be open to me introducing you both? Worst case, he'll probably give you a few useful ideas. If there's a fit, you can work out the next step from there.`,
  },
  {
    id: 'message-3b',
    title: 'Another way to say message 3',
    when: 'Only use this if it is true for how you know Sean.',
    text: `I know Sean through Authority Engine. He works with a small number of established founders and is very selective about who he takes on.

He focuses on positioning, content, and building the system that turns expertise into qualified demand. Not just producing more posts.

I think it could be relevant to what you're working on. Want me to see if he'd be open to a conversation?`,
  },
  {
    id: 'group-intro',
    title: 'The group introduction',
    when: 'Only if you want to introduce us yourself as well. Submit them first, then send this. Sean is on sean@authorityengine.com.au.',
    text: `Sean, meet (name).

We were talking about (specific work you've done together) and how content is currently being used to create demand. They're already doing (specific strength), but want to improve (specific gap).

I thought it would be useful for you both to speak and see whether there's actually a fit.`,
  },
];

/* Price and payment are ours to raise: founderIntro in _partnerHub.ts tells the founder the
   associate is paid, so "do not mention the $5,000" never means hiding it. */
export const CONVERSATION_RULES = [
  'Do not mention the $10,000 or the $5,000. Our first email tells them you are paid. If they ask you, say yes.',
  'Do not explain the entire Strategy Day.',
  'Do not lead with "Authority Engine", "Sean" or credentials.',
  'Do not say "I have an opportunity for you."',
  'Do not use proof or names unless they are accurate and approved.',
  'Do not promise "killer tips". Say "useful perspective".',
];

export const HANDOFF = `I've invited Authority Engine because I think they can solve the content to demand gap we discussed. I'll let them explain the process, and we can decide together whether it makes sense.`;

/* Sean's follow up script, from the Hub brief (25 Dec). No price: the partner introduces, Sean sells. */
export const FOLLOWUP = `Based on the conversation, I think the Strategy Day is the right next step. Authority Engine handles the delivery directly, and I thought it was worth introducing because you already have the offer and proof.`;

export const CHECKS = [
  'Makes $250,000+ a month',
  'Sells a $5,000+ product or service',
  'Proven results',
  'Founder led',
  'Publishing consistently',
  'Existing content support',
  'Founder willing to film',
  'Can take on more clients',
  'Existing offer and a working sales process',
];

/* Sean's words, 26 Dec 2026. He wrote it to the founder ("your expertise", "your content").
   The associate reads this page, so those two are "their". */
export const DAY = {
  /* Sean, 29 Dec: the outcome is the bold line, the time sits under it. */
  head: 'Find the constraint blocking their next $100K in profit from content.',
  line: 'Compress six months into six focused hours.',
  gets: DAY_GETS.map(([k, v]) => [k, v.replace('your content', 'their content')]),
};

export const OFFER: { title: string; lines: string[]; numbered?: boolean; after?: string }[] = [
  {
    title: 'Who it is not for',
    lines: ['Completely broken offers', 'Weak fulfilment', 'Businesses that need a sales process built', 'Founders who want done for you content production'],
  },
  {
    title: 'When you get paid',
    lines: [
      'You are paid when an approved founder purchases and pays for the Strategy Day.',
      'We email you the moment their payment clears. If you chose the $5,000, reply with your invoice and we pay it.',
      'Payment is not for submitting a lead or booking a fit call.',
      'The referral is attributed to the person who makes the first direct introduction.',
      'Founders already in an active conversation with The Authority Engine do not qualify unless agreed in writing beforehand.',
      'The founder is told you receive $5,000, or credit towards your own Strategy Day, if they go ahead.',
    ],
  },
  {
    title: 'Earning your own Strategy Day',
    lines: [
      'Two qualified founders who pay earn you one private, in person Strategy Day for your own business.',
      'You choose $5,000 or a credit for each founder, before they pay. Once they pay, it is locked.',
      'A credit cannot be swapped for cash, and cannot be given to someone else.',
      'It is the standard Strategy Day. Custom consulting, production and extra delivery are not included.',
      'Your business needs to qualify, and the date depends on calendar availability.',
      'Use it within 12 months of earning it.',
      'Travel is agreed with us before you book.',
    ],
  },
  {
    title: 'What not to say',
    lines: [
      'Do not promise revenue, lead, pipeline, or growth outcomes.',
      'Do not describe the Strategy Day as done for you content production.',
      'Do not offer alternative pricing or payment terms without written approval.',
      'Do not sell the Strategy Day before the fit call and final approval.',
      'Do not use unapproved claims, case studies, or materials.',
      'Do not represent yourself as an Authority Engine employee.',
    ],
  },
];

/* ---------- Associates, Sean 25 Dec 2026 (the conversation that renamed Partners) ---------- */

/* Sean, 26 Dec: "just change the headline to bring us a qualified founder, Make $5,000." */
export const HEADLINE = ['Bring us a qualified founder.', 'Make $5,000.'];

/* Sean, 26 Dec, his exact words. Never show how the $10,000 splits: the founder sees one
   $10,000 purchase, the associate sees what they are paid. */
export const OPENING_HEAD = 'Profit from your position';
export const OPENING = 'With no additional work or delivery burden on your end, you can give your clients access to a trusted solution for a current growth constraint, strengthen the relationship, and be properly compensated for making the introduction.';
export const SELECTIVE = 'We do not work with everyone. We only accept founders where we believe the Strategy Day can create real value. You introduce us. If we decide it is a fit, we handle the strategy and delivery, and you receive $5,000 when the founder becomes a paying client.';

/* The letter. Sean wrote this himself, 26 Dec 2026. Do not edit his wording or his line breaks.
   Only change: "I see revenue is the fuel" is "as the fuel". A line of his own about the
   associate (LINE_BANK) follows `open` when one is set. */
export const NOTE = {
  open: 'I asked you specifically, because not only do I trust you, but so do others I respect.',
  body: [
    `Just like you, we take pride in our work.
And as you know, I want to help as many people as possible.
Especially those who've got a message that must be heard, because as you know - business is a vehicle for impact, and I see revenue as the fuel.`,
    'So the more that you and I together can help legit people solve problems that actually matter, the more we all win.',
    `As you know we have big ambitions, and it's my belief that a rising tide lifts all ships.
So the more I can help people like you, the more I will, and I want to thank you for that opportunity.`,
    `Is this a smart business decision?
It's a risk, so as with all risk - maybe not.`,
    `Is it a decision I'm proud to make though?
Definitely.
Because here's the question I want to answer -
How much can you give, without sacrificing the scale of your impact?`,
    `We'll find out.
Until then - I'll keep pushing the limit.`,
  ],
};

/* Sean, 29 Dec: "Two qualified, paid founders should earn one private in-person Strategy Day."
   Never called free. The rules are in OFFER, "Earning your own Strategy Day". */
export const REWARD = {
  head: 'Choose how you get paid',
  options: [
    ['$5,000 cash', 'For every qualified founder who becomes a paying client.'],
    ['Your own Strategy Day', 'Bank a credit instead. Two qualified founders who pay earn you one private, in person Strategy Day for your own business.'],
  ],
  note: 'You choose for each founder, before they pay.',
};
export type RewardChoice = 'cash' | 'day';
export const REWARD_LABEL: Record<RewardChoice, string> = { cash: '$5,000 cash', day: 'A credit towards my own Strategy Day' };

/* The hub under the note: one line on what is behind each tab. */
export const SECTIONS = [
  { tab: 'offer', title: 'The offer', line: 'What the founder gets, how we work, and the terms.' },
  { tab: 'qualify', title: 'Qualification', line: 'Check they are a fit.' },
  { tab: 'scripts', title: 'Scripts', line: 'How to start the conversation, and introduce us.' },
  { tab: 'submit', title: 'Submit a founder', line: 'They said yes. Send us their details.' },
  { tab: 'introductions', title: 'Your introductions', line: 'Where each founder is up to, and what you are owed.' },
] as const;

/* Sean picks one when he adds an associate, filling the gap. Kept here so he can copy one into _partners.ts. */
export const LINE_BANK = [
  "I've watched how you look after [your clients / your community] for years.",
  "Every founder you've introduced me to has been someone I actually wanted to help.",
  '[Mutual name] speaks about you the way I would want people to speak about me.',
  'The founders inside [their program] are exactly who this day is built for.',
  'Working with you on [project], I saw how much you care about the people you work with.',
  "I've seen how much [your clients / your community] trust you.",
];

/* Sean's memo, 25 Dec. */
export const MEMO = "I want you to fully understand exactly what our process is, so you can feel confident walking into it, knowing we'll uphold your reputation, and of course ours as well.";

export const PROCESS = [
  { step: 'You introduce them.', line: 'Have the conversation. Once they say yes, fill in the form.' },
  { step: 'We reach out.', line: 'One short email from Sean with a link to book the fit call.' },
  { step: 'The fit call.', line: 'You, Sean and them. We work out together whether the day is right.' },
  { step: "If it's right,", line: 'they pay us directly, then choose their date.' },
  { step: "You're paid.", line: '$5,000 as soon as their payment clears, or a credit towards your own Strategy Day. For the $5,000, send us your invoice and we pay it.' },
  { step: 'We deliver the Strategy Day.', line: '' },
];

/* Sean, 25 Dec: "I love how we protect your name. I fucking love that." */
export const PROTECT = [
  { head: 'Your part is one introduction.', line: 'You do not need to sell, pitch, persuade, or manage the sales process.' },
  { head: "You're on the fit call.", line: 'We decide together, and we only go ahead when the day will genuinely help them.' },
  { head: 'Everything is out in the open.', line: 'The founder knows you are paid, from our very first email.' },
  { head: 'One considered email.', line: 'A short intro and a link to book, at their pace.' },
  { head: 'We stay focused on brand, positioning and content.', line: 'Your offer, your fulfilment and your relationship stay with you.' },
  { head: 'You see every step.', line: 'Every introduction, call and payment, on your page.' },
  { head: 'Honest about what the day does.', line: 'A clear plan and measurable next steps, so every expectation is one we can meet.' },
];

/* The one page offer (the Hub brief's section 2). Costs line: Sean, 26 Dec, "say that we pay all costs", then "all costs include everything". */
export const SUMMARY = [
  { k: 'The problem', v: 'They already have expertise, results, and a killer product. What they typically lack is a clear method for turning that expertise into content that actually creates the right demand.' },
  { k: 'Client investment', v: '$10,000 + GST' },
  { k: 'Delivery', v: 'Authority Engine delivers and manages the Strategy Day.' },
  { k: 'Your compensation', v: 'You receive $5,000 when the founder pays, or bank a credit towards your own Strategy Day.' },
  { k: 'Excluded', v: 'Fixing broken offers, weak fulfilment, building sales processes, and done for you content production.' },
  { k: 'No revenue guarantee', v: 'The day diagnoses the core constraint and produces a clear plan and measurable next steps. It does not guarantee revenue.' },
  { k: 'Costs', v: 'We pay all costs, including travel, venue and filming.' },
];

export const INTRO_METHODS = ['Email intro', 'Message or DM', 'In person', 'Not sure yet'];

/* The 60 second "What happens next" video (Hub brief, 25 Dec). Sean records it.
   Empty means the Start here page shows nothing in its place. */
export const WHAT_NEXT_VIDEO = '';

/* Founder FAQ: the questions a founder asks the partner, so nobody improvises.
   DRAFT answers from Sean's offer copy. The ones marked CHECK need his word before launch. */
export const FAQ = [
  { q: 'What happens during the day?', a: 'We identify the primary acquisition constraint and build the plan around it: positioning, the beliefs required to buy, the path from stranger to buyer, content pillars and formats, the content operations blueprint, and a first 30 day acquisition plan.' },
  /* CHECK */ { q: 'Who needs to attend?', a: 'The founder, and ideally whoever runs their content, whether that is an agency, a freelancer or an internal creative lead.' },
  /* CHECK */ { q: 'What do we need beforehand?', a: 'A short prep doc and a twenty minute prep call, so the day goes into decisions, not background.' },
  { q: 'Is this done for you content?', a: 'No. It is strategy. Their existing content resource implements it.' },
  { q: 'Is revenue guaranteed?', a: 'No. The day diagnoses the core constraint and produces a clear plan and measurable next steps.' },
  /* CHECK */ { q: 'What happens after the day?', a: 'They leave with the plan and their first 30 days mapped out. If they want support implementing it, we talk about that then.' },
  /* CHECK */ { q: 'Why does it cost $10,000 + GST?', a: 'It compresses six months of trial and error into six hours, for founders already doing $250k a month, where the constraint is costing far more than the day.' },
  { q: 'Do they pay for anything else?', a: 'No. We pay all costs, including travel, venue and filming.' },
  { q: 'When do they pay?', a: "After the fit call. If it's right, we email them the link to pay." },
  { q: 'How soon can they book their day?', a: nextSlot('They') },
  { q: 'Who handles implementation?', a: 'Their existing content resource: an agency, freelancer, or internal creative lead.' },
];
