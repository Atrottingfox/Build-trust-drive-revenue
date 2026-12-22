/*
  The 90 day price, by the month it is bought.

  Sean, 22 Dec 2026:
  - Monthly steps: $15k in January, $20k in February, $25k in March, $30k from
    April (his "Weekly and daily rhythm" doc, confirmed that day).
  - "Day included": the $5,000 Strategy Day counts, so in January a founder pays
    $10,000 more. That is the 2 x $5,000 this checkout already charged.
  - A founder who came through a partner paid $10,000 for the day: "make it so
    the whole is 20k, their full 10k hits, they pay an additional 10k to go into
    90". So they pay $10,000 more whatever the month.

  The month is Brisbane's, taken when the checkout opens. The second payment is
  worked out at the same moment and travels in the session metadata
  (install_2_cents), so somebody who buys on 31 January is invoiced January's
  second payment even though it falls due in March.

  This replaces INSTALL_PAYMENT_1_CENTS and INSTALL_PAYMENT_2_CENTS as the source
  of the amounts. They are still required to switch the checkout on, and still
  checked by the health report, but changing them no longer changes the price.
  Change it here.
*/

export const DAY_CREDIT_CENTS = 500_000;
export const PARTNER_INSTALL_CENTS = 1_000_000;

/* Day included totals. Before the first step, the January price applies. */
export const BASE_TOTAL_CENTS = 1_500_000;

/*
  NOT SWITCHED ON. The steps Sean set are:
    { from: "2027-02", totalCents: 2_000_000 },
    { from: "2027-03", totalCents: 2_500_000 },
    { from: "2027-04", totalCents: 3_000_000 },
  The 90 day agreement (src/content/install-terms.ts, section 4) states the fee
  as AUD $10,000 in two instalments of $5,000, and the signature records the
  terms version. A step that moves the charge without moving the signed wording
  would bill somebody an amount they did not agree to. So the steps go live in
  the same change that makes section 4 state the price and bumps the version,
  before 1 February 2027.
*/
export const STEPS: { from: string; totalCents: number }[] = [];

export function brisbaneMonth(when: Date = new Date()): string {
  /* en-CA gives YYYY-MM-DD. */
  return when.toLocaleDateString("en-CA", { timeZone: "Australia/Brisbane" }).slice(0, 7);
}

export function totalCents(when: Date = new Date()): number {
  const m = brisbaneMonth(when);
  let total = BASE_TOTAL_CENTS;
  for (const s of STEPS) if (m >= s.from) total = s.totalCents;
  return total;
}

/* What is still to pay for the 90 days after the Strategy Day. */
export function installCents(when: Date = new Date(), viaPartner = false): number {
  return viaPartner ? PARTNER_INSTALL_CENTS : totalCents(when) - DAY_CREDIT_CENTS;
}

/* Two payments, the first now and the second at day 30. Whole dollars, the
   first never smaller than the second. */
export function splitTwo(cents: number): [number, number] {
  const dollars = Math.round(cents / 100);
  const first = Math.ceil(dollars / 2);
  return [first * 100, (dollars - first) * 100];
}
