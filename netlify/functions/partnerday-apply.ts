import type { Handler } from "@netlify/functions";
import { findPartner, loadPartners } from "./_partners";
import { addFounder, announceFounder, fitCallLink, openStore, type Founder } from "./_partnerHub";

/*
  The founder's side of an associate's introduction (Sean, 27 Dec 2026: "a specific
  funnel that's explicitly for founders going through the associates path").

  POST { partner, founder }  from the form on /partnerday?partner=<slug>.

  Lands on the associate's page exactly as if the associate had filled in their own
  form, then hands back the fit call calendar. Nobody goes through /builder, the
  Brand Day invite or /lock-in. When Sean has to look first (we already know them,
  or another associate sent them), link is null and the page says he will email.
*/

const json = (body: unknown, statusCode = 200) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  body: JSON.stringify(body),
});
const FIELDS = { name: 120, email: 200, company: 160, website: 300, revenue: 80, dealSize: 80 } as const;

const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const b = JSON.parse(event.body || "{}");
    if (b.founder?.extra) return json({ ok: true, link: null }); /* a field people never see */
    if (!(await loadPartners(event))) return json({ error: "That did not go through. Try again." }, 503);
    const partner = findPartner(b.partner);
    if (!partner) return json({ error: "Open this page from the link you were sent, then try again." }, 400);

    const f = {} as Record<keyof typeof FIELDS, string>;
    for (const [k, max] of Object.entries(FIELDS)) f[k as keyof typeof FIELDS] = String(b.founder?.[k] ?? "").trim().replace(/\s+/g, " ").slice(0, max);
    if (Object.values(f).some((v) => !v)) return json({ error: "Every field is required." }, 400);
    if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(f.email)) return json({ error: "That email doesn't look right." }, 400);

    const store = openStore(event);
    const { founder, earlier } = await addFounder(store, { ...f, why: `They filled in ${partner.name}'s page themselves.`, flags: [], partner: partner.slug });
    if (founder) return json({ ok: true, link: await announceFounder(event, store, partner, founder, earlier, true) });

    /* Already on this associate's page, usually because the associate sent them in
       first. Straight to the calendar, and nobody is emailed twice. */
    const held = earlier && (await store.get(`h/${partner.slug}/${earlier.id}`));
    return json({ ok: true, link: held ? null : fitCallLink({ ...f, partner: partner.slug } as Founder, partner, null, true) });
  } catch (err) {
    console.error("partnerday-apply:", err);
    return json({ error: "That did not go through. Try again." }, 500);
  }
};

export { handler };
