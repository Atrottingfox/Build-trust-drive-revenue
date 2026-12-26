/*
  What a founder leaves the Strategy Day with. Sean's words, 26 Dec 2026, written to
  the founder. The associates page reads the same list, so there it says "their".
*/
export const DAY_GETS: [string, string][] = [
  ['Brand and Content Positioning', 'complete workbook'],
  ['Buyer Belief Map', 'showing what prospects currently believe, what they need to believe to buy, and how your content creates that shift'],
  ['Content to Client Path', 'mapping the brand and content journey from first exposure to qualified buyer'],
  ['Content Strategy Architecture', 'including core topics, pillars, formats, angles, and the job each piece of content must perform'],
  ['Internal Content Operations Blueprint', 'covering responsibilities, workflow, approvals, publishing, and performance review'],
  ['Signature Series options to test', 'with the format, promise, structure, CTA, and initial episode concepts'],
  ['First 30 Day Acquisition Plan', 'with assets, owners, publishing cadence and success metrics'],
];

/* Sean, 26 Dec: "founder can book day from 4th jan - one week in future". The date
   drops off by itself once it has passed. */
export const dayFrom = (who: 'You' | 'They', now = Date.now()) =>
  `${now < Date.UTC(2027, 0, 4) ? 'From 4 January, and at least one week ahead.' : 'At least one week ahead.'} ${who} choose the date right after paying.`;
