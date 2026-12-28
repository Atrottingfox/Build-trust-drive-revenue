import type { Handler } from "@netlify/functions";
import { loadPartners } from "./_partners";
import { addFounder, announceFounder, asReward, hubPartner, isVisit, listFounders, openStore, recordVisit, setReward, statusOf, totals } from "./_partnerHub";

/*
  The Partner Hub page's data (src/pages/PartnerHub.tsx).
    GET  ?slug&key             that partner's founders and commission
    POST { slug, key, founder }  submit a founder
    POST { slug, key, reward: { id, choice } }  cash or a credit, until that founder pays
    POST { slug, key, seen: { visit, what } }  they opened the page, a tab, or copied something

  What a submission sets off (Sean, 25 Dec): saved to the Hub, the founder in
  GoHighLevel tagged to the partner, an opportunity, an intro email to the
  founder with the fit call link, a confirmation to the partner, one Slack line.

  It never tags partner-day. That tag sets the price to $10,000, so it waits for
  Sean's Approve (partner-admin.ts).

  The intro email is held when the founder is already talking to us or came from
  another partner first. His rule, Oct 2026: "Founders already in an active
  conversation with The Authority Engine do not qualify unless agreed in writing
  beforehand", and the referral belongs to the first direct introduction.
*/

const json = (body: unknown, statusCode = 200) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  body: JSON.stringify(body),
});

const FIELDS = { name: 120, company: 160, website: 300, email: 200, revenue: 80, dealSize: 80, why: 2000 } as const;
/* Optional (Hub brief, 25 Dec): kept out of FIELDS so a blank never blocks a submission. */
const OPTIONAL = { content: 300, publishing: 80, introMethod: 40 } as const;

const handler: Handler = async (event) => {
  try {
    /* Not read is not the same as not there: say try again, never "not active". */
    if (!(await loadPartners(event))) return json({ error: "That did not load. Try again." }, 503);
    if (event.httpMethod === "GET") {
      const q = event.queryStringParameters || {};
      const partner = hubPartner(q.slug, q.key);
      if (!partner) return json({ error: "This link is not active." }, 403);
      const rows = await listFounders(openStore(event), partner.slug);
      return json({
        name: partner.name,
        line: partner.line || "",
        test: !!partner.test,
        totals: totals(rows),
        founders: rows.map((r) => ({
          id: r.id,
          name: r.name,
          company: r.company,
          at: r.at,
          status: statusOf(r.stages),
          reward: r.reward,
          commission: r.stages["commission-paid"] ? "paid" : r.stages.paid ? "owed" : null,
        })),
      });
    }

    if (event.httpMethod !== "POST") return json({ error: "Method not allowed" }, 405);
    const b = JSON.parse(event.body || "{}");
    const partner = hubPartner(b.slug, b.key);
    if (!partner) return json({ error: "This link is not active." }, 403);

    if (b.seen) {
      if (!isVisit(b.seen.visit, b.seen.what)) return json({ error: "Not recorded." }, 400);
      await recordVisit(openStore(event), partner, String(b.seen.visit), String(b.seen.what));
      return json({ ok: true });
    }

    if (b.reward) {
      const store = openStore(event);
      const choice = asReward(b.reward.choice);
      const row = (await listFounders(store, partner.slug)).find((r) => r.id === String(b.reward.id));
      if (!choice || !row) return json({ error: "That did not save. Load the page again." }, 400);
      if (row.stages.paid || row.stages.declined) return json({ error: "This one is locked now." }, 409);
      await setReward(store, partner.slug, row.id, choice);
      return json({ ok: true });
    }

    const f = {} as Record<keyof typeof FIELDS, string>;
    for (const [k, max] of Object.entries(FIELDS)) f[k as keyof typeof FIELDS] = String(b.founder?.[k] ?? "").trim().slice(0, max);
    if (Object.values(f).some((v) => !v)) return json({ error: "Every field is required." }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return json({ error: "That email doesn't look right." }, 400);
    if (b.founder?.permission !== true) return json({ error: "We need their permission before we contact them." }, 400);
    const extra = {} as Record<keyof typeof OPTIONAL, string>;
    for (const [k, max] of Object.entries(OPTIONAL)) extra[k as keyof typeof OPTIONAL] = String(b.founder?.[k] ?? "").trim().slice(0, max);
    const flags = (Array.isArray(b.founder?.flags) ? b.founder.flags : []).slice(0, 9).map((x: unknown) => String(x).slice(0, 80));

    const store = openStore(event);
    const { founder, earlier } = await addFounder(store, { ...f, ...extra, flags, partner: partner.slug });
    if (!founder) return json({ error: "This founder is already on your page. See Your introductions." }, 409);

    if (asReward(b.founder?.reward) === "day") await setReward(store, partner.slug, founder.id, "day");
    await announceFounder(event, store, partner, founder, earlier);
    return json({ ok: true, id: founder.id });
  } catch (err) {
    console.error("partner-hub:", err);
    return json({ error: "That did not go through. Try again." }, 500);
  }
};

export { handler };
