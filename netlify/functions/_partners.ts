import { connectLambda, getStore } from "@netlify/blobs";

/*
  Partners who sell the Strategy Day.

  Sean, 22 Dec 2026: the partner sells the Strategy Day at $10k and Sean keeps
  $5k. The founder still applies first and is approved first ("there is no
  obligation but they must be approved and first apply"). Then: "Founder pays
  you $10k". The founder pays the $10,000 on the same /lock-in checkout as
  everyone else, and Sean pays the partner $5,000 once the payment clears
  (Sean, 25 Dec; it was within 7 days of the day). The partner never handles money.

  Sean, 22 Dec, later: "the partner offer day needs to be separate", "it should
  be password locked too with Scale". So the partner day is its own page,
  /partnerday (password Scale), and only an application from that page is a
  partner day. It tags the GHL contact `partner-day`, and /lock-in charges a
  partner-day contact $10,000. /strategyday and /brandday stay at $5,000 for
  everyone, whatever link brought them.

  Which partner gets the $5,000: the partner's link is /partnerday?partner=<slug>
  (src/lib/attribution.ts keeps it), and a listed slug also tags
  `partner-<slug>`. Only slugs in PARTNERS count. A partner day with no listed
  partner still costs $10,000, and Slack says nobody is named, so Sean checks
  who sent them before paying anyone. Add a partner on the partner-admin page.
*/

export const PARTNER_DAY_TAG = "partner-day";

export const PARTNER_SEAT_CENTS = 1_100_000; /* $10,000 + 10% GST as one GST inclusive line, like founding-checkout.ts (Sean, 26 Dec) */
export const PARTNER_PAYOUT_CENTS = 500_000; /* $5,000 AUD, what Sean pays the partner */

/* email: where the "your founder has paid" email goes.
   line: the one personal line in Sean's note at the top of their Hub, picked
   from LINE_BANK in src/content/partner-hub.ts or written fresh (25 Dec). */
/* test: a trial run. Their page, every email and every Slack line say so. */
export type Partner = { slug: string; name: string; email?: string; line?: string; test?: boolean };

/*
  Filled by loadPartners, never by hand: this repo is public, so names and email
  addresses do not go in it (26 Dec 2026). Each one is stored at p/<slug> in the
  "partner-hub" blob store, and Sean adds them on the partner-admin page.
*/
export const PARTNERS: Partner[] = [];

/* Call at the top of anything that looks a partner up. False when the store
   could not be read in time, and then PARTNERS holds whatever it held before.
   Never throws and never hangs: it also sits in the application and checkout. */
export async function loadPartners(event: unknown): Promise<boolean> {
  try {
    const read = async () => {
      connectLambda(event as any);
      const store = getStore("partner-hub");
      const { blobs } = await store.list({ prefix: "p/" });
      return Promise.all(blobs.map((b) => store.get(b.key, { type: "json" }) as Promise<Partner | null>));
    };
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<never>((_, no) => { timer = setTimeout(() => no(new Error("timed out")), 4000); });
    const found = await Promise.race([read(), late]).finally(() => clearTimeout(timer));
    for (const p of found) if (p) putPartner(p);
    return true;
  } catch (err) {
    console.error("partners: the list could not be read", err);
    return false;
  }
}

export function putPartner(p: Partner) {
  const i = PARTNERS.findIndex((x) => x.slug === p.slug);
  if (i < 0) PARTNERS.push(p);
  else PARTNERS[i] = p;
}

const SLUG = /^[a-z0-9-]{2,40}$/;

export const partnerTag = (slug: string) => `partner-${slug}`;

export function cleanSlug(raw: unknown): string | null {
  const s = String(raw ?? "").trim().toLowerCase();
  return SLUG.test(s) ? s : null;
}

export function findPartner(raw: unknown, list: Partner[] = PARTNERS): Partner | null {
  const s = cleanSlug(raw);
  return s ? list.find((p) => p.slug === s) || null : null;
}

/* The partner a contact came through, from their GHL tags. `founder-partner`
   and other tags that merely contain the word do not start with `partner-`. */
export function partnerFromTags(tags: unknown, list: Partner[] = PARTNERS): Partner | null {
  if (!Array.isArray(tags)) return null;
  for (const t of tags) {
    const s = String(t);
    if (s.startsWith("partner-")) {
      const p = findPartner(s.slice("partner-".length), list);
      if (p) return p;
    }
  }
  return null;
}

export type PartnerDay = { partnerDay: boolean; partner: Partner | null };

/* Read from GHL tags: a partner day, and whose. */
export function partnerDayFromTags(tags: unknown, list: Partner[] = PARTNERS): PartnerDay {
  const partnerDay = Array.isArray(tags) && tags.some((t) => String(t) === PARTNER_DAY_TAG);
  return { partnerDay, partner: partnerDay ? partnerFromTags(tags, list) : null };
}

/*
  Whether a GHL contact applied for the partner day, read live from their tags.
  Any doubt, including GHL being unreachable, means not a partner day and the
  normal $5,000: the checkout must never fail because the CRM is slow. That case
  shows in Slack as a $5,000 payment from someone the application alert called a
  partner day.
*/
export async function contactPartnerDay(contactId: string | undefined | null, event?: unknown): Promise<PartnerDay> {
  const none: PartnerDay = { partnerDay: false, partner: null };
  const token = process.env.GHL_TOKEN;
  if (!token || !contactId) return none;
  try {
    const res = await fetch(`https://services.leadconnectorhq.com/contacts/${encodeURIComponent(String(contactId))}`, {
      headers: { Authorization: `Bearer ${token}`, Version: "2021-07-28", Accept: "application/json" },
    });
    if (!res.ok) return none;
    const tags = (await res.json())?.contact?.tags;
    /* The price comes from the tag alone. The list only adds whose founder it is. */
    if (event && partnerDayFromTags(tags).partnerDay) await loadPartners(event);
    return partnerDayFromTags(tags);
  } catch {
    return none;
  }
}
