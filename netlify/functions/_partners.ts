/*
  Partners who sell the Strategy Day.

  Sean, 22 Dec 2026: the partner sells the Strategy Day at $10k and Sean keeps
  $5k. The founder still applies first and is approved first ("there is no
  obligation but they must be approved and first apply"). Then: "Founder pays
  you $10k". The founder pays the $10,000 on the same /lock-in checkout as
  everyone else, and Sean pays the partner $5,000 within 7 days of delivering
  the day. The partner never handles money.

  How a founder is marked as a partner's: they land on any page with
  ?partner=<slug> (src/lib/attribution.ts keeps it), apply, and the application
  tags the GHL contact `partner-<slug>`. From then on /lock-in charges that
  contact the partner price.

  Only slugs in PARTNERS count. An unknown slug is ignored and named in the
  Slack alert, so a typo in a partner's link is seen and nobody is charged
  $10,000 on the strength of a made up word. Add a partner here when they sign.
*/

export const PARTNER_SEAT_CENTS = 1_000_000; /* $10,000 AUD, what the founder pays */
export const PARTNER_PAYOUT_CENTS = 500_000; /* $5,000 AUD, what Sean pays the partner */

export type Partner = { slug: string; name: string };

export const PARTNERS: Partner[] = [
  /* { slug: "jane-citizen", name: "Jane Citizen" }, */
];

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

/*
  The partner a GHL contact came through, read live from their tags. Any doubt,
  including GHL being unreachable, means no partner and the normal $5,000: the
  checkout must never fail because the CRM is slow. That case shows in Slack as a
  $5,000 payment from someone the application alert named as a partner's.
*/
export async function contactPartner(contactId: string | undefined | null): Promise<Partner | null> {
  const token = process.env.GHL_TOKEN;
  if (!token || !contactId || PARTNERS.length === 0) return null;
  try {
    const res = await fetch(`https://services.leadconnectorhq.com/contacts/${encodeURIComponent(String(contactId))}`, {
      headers: { Authorization: `Bearer ${token}`, Version: "2021-07-28", Accept: "application/json" },
    });
    if (!res.ok) return null;
    return partnerFromTags((await res.json())?.contact?.tags);
  } catch {
    return null;
  }
}
