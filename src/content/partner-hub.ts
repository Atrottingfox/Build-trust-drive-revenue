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

It is a $10,000 investment, and I think it may be relevant to your current growth constraint. I'll pass your details on, and they'll reach out so we can quickly determine whether it is actually a fit.`;

export const HANDOFF = `I've invited Authority Engine because I think they can solve the content to demand gap we discussed. I'll let them explain the process, and we can decide together whether it makes sense.`;

export const CHECKS = [
  '$250k+ monthly revenue',
  '$5k+ average sale',
  'Proven results',
  'Founder led',
  'Publishing consistently',
  'Existing content support',
  'Founder willing to film',
  'Capacity for more demand',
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
      'Once the payment clears, your $5,000 commission is approved for payment.',
      'We schedule and deliver the Strategy Day.',
    ],
  },
  {
    title: 'When you get paid',
    lines: [
      'You are paid when an approved founder purchases and pays for the Strategy Day.',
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
