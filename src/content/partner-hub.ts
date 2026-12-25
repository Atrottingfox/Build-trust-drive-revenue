/*
  Every word a partner copies or relies on in the Partner Hub.

  Sean's own text, 25 Dec 2026 (the "Send this to one founder" kit, the Hub
  brief and "Bring us a founder. Earn $5,000"). REPUTATION and ROLE are his from
  the Oct 2026 Founding Partner Referral page in Notion. Only hyphens, spelling
  and quote marks were changed.
*/

export const REPUTATION = 'Your reputation matters more than the referral.';
export const ROLE = 'You do not need to sell, pitch, persuade, or manage the sales process. Your role is simply to make a trusted introduction.';

export const MESSAGE = `I thought of you because you already have the offer, expertise, and results. The gap is turning that expertise into a content system that consistently creates demand.

I work with Authority Engine, who run a Strategy Day to build the positioning, buyer beliefs, content architecture, operating system, and 30 day acquisition plan around the business.

I think you should meet Sean. I'll pass your details on, and he'll reach out so we can quickly work out whether it's actually a fit.`;

export const HANDOFF = `I've invited Authority Engine because I think they can solve the content to demand gap we discussed. I'll let them explain the process, and we can decide together whether it makes sense.`;

/* Sean's follow up script, from the Hub brief (25 Dec). No price: the partner introduces, Sean sells. */
export const FOLLOWUP = `Based on the conversation, I think the Strategy Day is the right next step. Authority Engine handles the delivery directly, and I thought it was worth introducing because you already have the offer and proof.`;

export const CHECKS = [
  '$250k+ monthly revenue',
  '$5k+ average sale',
  'Proven results',
  'Founder led',
  'Publishing consistently',
  'Existing content support',
  'Founder willing to film',
  'Capacity for more demand',
  'Existing offer and sales process work',
];

export const OFFER: { title: string; lines: string[]; numbered?: boolean; after?: string }[] = [
  {
    title: 'What the founder gets',
    lines: [
      'Brand and content positioning',
      'A map for exact beliefs required to buy',
      'A documented path for taking qualified prospects from stranger to buyer',
      'Core content topics, pillars, formats and angles',
      'An internal content operations blueprint covering responsibilities, workflow, approvals and publishing',
      'Signature series content concepts',
      'First 30 day acquisition plan',
      'Defined commercial target',
    ],
    after: 'It does not guarantee revenue.',
  },
  {
    title: 'Who it is not for',
    lines: ['Completely broken offers', 'Weak fulfilment', 'Businesses that need a sales process built', 'Founders who want done for you content production'],
  },
  {
    title: 'What happens next',
    numbered: true,
    lines: [
      'You submit the founder.',
      'We introduce ourselves and send them a link to book the fit call.',
      'You join the fit call. Either side may decline if the Strategy Day is not appropriate.',
      'If approved, the founder signs with Authority Engine and pays Authority Engine directly.',
      'Once the payment clears, we email you, you send your invoice, and we pay your $5,000 within 7 days.',
      'We schedule and deliver the Strategy Day.',
    ],
  },
  {
    title: 'When you get paid',
    lines: [
      'You are paid when an approved founder purchases and pays for the Strategy Day.',
      'When it clears we email you. Reply with your invoice for $5,000, plus GST if you are registered, and we pay it within 7 days.',
      'Payment is not for submitting a lead or booking a fit call.',
      'The referral is attributed to the person who makes the first direct introduction.',
      'Founders already in an active conversation with The Authority Engine do not qualify unless agreed in writing beforehand.',
      'The founder is told you are paid $5,000 if they go ahead.',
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

export const HEADLINE = ['Bring us a qualified founder.', 'We deliver the Strategy Day.', 'You earn $5,000.'];

/* The note. {line} is the one line Sean picks for each associate (LINE_BANK, or his own). */
export const NOTE = {
  open: 'I asked you specifically because not only do I trust you, but so do others I respect.',
  body: 'Our goal is to help as many people with a message that must be heard as possible. Everything you need is on this page.',
  close: 'Thank you for the opportunity. I look forward to getting you rightfully compensated for the value you deliver.',
};

/* Sean picks one when he adds an associate, filling the gap. Kept here so he can copy one into _partners.ts. */
export const LINE_BANK = [
  "I've watched how you look after [your clients / your community] for years.",
  'Every founder I have met through you has been the real deal.',
  '[Mutual name] speaks about you the way I would want people to speak about me.',
  'The founders inside [their program] are exactly who this day is built for.',
  'Working with you on [project], I saw how much you care about the people you work with.',
  "You've built something people genuinely trust, and that's rare.",
];

/* Sean's memo, 25 Dec. */
export const MEMO = "I want you to fully understand exactly what our process is, so you can feel confident walking into it, knowing we'll uphold your reputation, and of course ours as well.";

export const PROCESS = [
  { step: 'You introduce them.', line: 'Send the message and the founder page, then fill in the form.' },
  { step: 'We reach out.', line: 'One short email from Sean with a link to book the fit call.' },
  { step: 'The fit call.', line: 'You, Sean and them. We work out together whether the day is right.' },
  { step: "If it's right,", line: 'they sign and pay us directly.' },
  { step: "You're paid.", line: 'We email you when their payment clears. Send your invoice and we pay your $5,000 within 7 days.' },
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

/* The one page offer (the Hub brief's section 2). Travel line: Sean's founder partner terms. */
export const SUMMARY = [
  { k: 'The founder problem', v: 'They already have expertise, results, and a killer product. What they typically lack is a clear method for turning that expertise into content that actually creates the right demand.' },
  { k: 'The investment', v: '$10,000, paid by the founder directly to Authority Engine.' },
  { k: 'Your commission', v: '$5,000, plus GST if you are registered. Paid within 7 days of your invoice, once their payment clears.' },
  { k: 'Excluded', v: 'Fixing broken offers, weak fulfilment, building sales processes, and done for you content production.' },
  { k: 'No revenue guarantee', v: 'The day diagnoses the core constraint and produces a clear plan and measurable next steps. It does not guarantee revenue.' },
  { k: 'Travel', v: 'Travel, accommodation, venue, production costs, and third party costs are excluded unless agreed separately.' },
];

/* How the money reaches them. Sean, 26 Dec, asked for a recommendation and to build it:
   they invoice, GST on top if registered, paid within 7 days of the invoice.
   The paid email (netlify/functions/_partnerHub.ts) says the same. */
export const GET_PAID = [
  { step: 'The founder pays.', line: 'We email you as soon as their payment clears.' },
  { step: 'You send your invoice.', line: 'Reply to that email with an invoice for $5,000, plus GST if you are registered. Put your bank details on it.' },
  { step: 'We pay you.', line: 'Within 7 days of your invoice.' },
];

/* What an associate agrees to with their first founder: the last two OFFER lists.
   Change what they say in a way that matters and TERMS_VERSION in _partnerHub.ts
   goes up too, so everyone is asked again. */
export const TERMS = OFFER.filter((o) => ['When you get paid', 'What not to say'].includes(o.title));

/* Already public on /partnered. */
export const CONTACT = { email: 'sean@authorityengine.com.au', phone: '0418 544 311' };

/* Results they may forward. Only what the site already publishes (CaseStudyModal.tsx, BrandDayOffer.tsx). */
export const SHARE = [
  { name: 'Jay Wright', text: 'Jay Wright went from 46k to 90k followers in 10 months with Authority Engine. The content was attributed to many millions in additional revenue and a PE acquisition.' },
  { name: 'Mitch Revs', text: 'Mitch Revs hated being on camera. Authority Engine built a system around who he already was, and he had 1.2M+ organic impressions, three months straight.' },
  { name: 'Taki Moore', text: 'Taki Moore added $5M+ in revenue from content in 12 months with Authority Engine.' },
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
  /* CHECK */ { q: 'What do we need beforehand?', a: 'A short intake before the day, so the time together goes into decisions, not background.' },
  { q: 'Is this done for you content?', a: 'No. It is strategy. Their existing content resource implements it.' },
  { q: 'Is revenue guaranteed?', a: 'No. The day diagnoses the core constraint and produces a clear plan and measurable next steps.' },
  /* CHECK */ { q: 'What happens after the day?', a: 'They leave with the plan and their first 30 days mapped out. If they want support implementing it, we talk about that then.' },
  /* CHECK */ { q: 'Why does it cost $10,000?', a: 'It compresses six months of trial and error into six hours, for founders already doing $250k a month, where the constraint is costing far more than the day.' },
  { q: 'Who handles implementation?', a: 'Their existing content resource: an agency, freelancer, or internal creative lead.' },
];
