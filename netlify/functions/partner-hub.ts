import type { Handler } from "@netlify/functions";
import { sendEmail } from "./_gmail";
import { addTags, contactUrl, findOrCreateByEmail, getContact } from "./_ghl";
import { PARTNERS, PARTNER_DAY_TAG, partnerTag } from "./_partners";
import { addFounder, agreeTerms, createOpportunity, founderIntro, hubPartner, listFounders, openStore, partnerReceipt, setStage, statusOf, termsAgreed, totals } from "./_partnerHub";

/*
  The Partner Hub page's data (src/pages/PartnerHub.tsx).
    GET  ?slug&key             that partner's founders and commission
    POST { slug, key, founder }  submit a founder

  What a submission sets off (Sean, 25 Dec): saved to the Hub, the founder in
  GoHighLevel tagged to the partner, an opportunity, an intro email to the
  founder with the fit call link, a confirmation to the partner, one Slack line.

  It never tags partner-day. That tag sets the price to $10,000, so it waits for
  Sean's Approve (partner-admin.ts).

  The intro email is held when the founder is already talking to us or came from
  another partner first. His rule, Oct 2026: "Founders already in an active
  conversation with The Authority Engine do not qualify unless agreed in writing
  beforehand", and the referral belongs to the first direct introduction.

  It also waits when a checklist box was not ticked (Sean, 26 Dec: the two sales
  cycles). The founder is still saved and attributed. Sean reads it and presses
  Send the intro, or Not a fit, on partner-admin.
*/

const ACTIVE = /^(applied|invited|declined|concierge|brand-day-|install-|intensive-|founding-paid|founder-partner$|step-)/;

const json = (body: unknown, statusCode = 200) => ({
  statusCode,
  headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  body: JSON.stringify(body),
});

const FIELDS = { name: 120, company: 160, website: 300, email: 200, revenue: 80, dealSize: 80, why: 2000 } as const;
/* Optional (Hub brief, 25 Dec): kept out of FIELDS so a blank never blocks a submission. */
const OPTIONAL = { content: 300, publishing: 80, introMethod: 40 } as const;
const slackSafe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const handler: Handler = async (event) => {
  try {
    if (event.httpMethod === "GET") {
      const q = event.queryStringParameters || {};
      const partner = hubPartner(q.slug, q.key);
      if (!partner) return json({ error: "This link is not active." }, 403);
      const store = openStore(event);
      const [rows, terms] = await Promise.all([listFounders(store, partner.slug), termsAgreed(store, partner.slug)]);
      return json({
        name: partner.name,
        line: partner.line || "",
        terms,
        totals: totals(rows),
        founders: rows.map((r) => ({
          id: r.id,
          name: r.name,
          company: r.company,
          at: r.at,
          status: statusOf(r.stages),
          commission: r.stages["commission-paid"] ? "paid" : r.stages.paid ? "owed" : null,
        })),
      });
    }

    if (event.httpMethod !== "POST") return json({ error: "Method not allowed" }, 405);
    const b = JSON.parse(event.body || "{}");
    const partner = hubPartner(b.slug, b.key);
    if (!partner) return json({ error: "This link is not active." }, 403);

    const f = {} as Record<keyof typeof FIELDS, string>;
    for (const [k, max] of Object.entries(FIELDS)) f[k as keyof typeof FIELDS] = String(b.founder?.[k] ?? "").trim().slice(0, max);
    if (Object.values(f).some((v) => !v)) return json({ error: "Every field is required." }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return json({ error: "That email doesn't look right." }, 400);
    if (b.founder?.permission !== true) return json({ error: "We need their permission before we contact them." }, 400);
    const extra = {} as Record<keyof typeof OPTIONAL, string>;
    for (const [k, max] of Object.entries(OPTIONAL)) extra[k as keyof typeof OPTIONAL] = String(b.founder?.[k] ?? "").trim().slice(0, max);
    const flags = (Array.isArray(b.founder?.flags) ? b.founder.flags : []).slice(0, 9).map((x: unknown) => String(x).slice(0, 80));

    const store = openStore(event);
    const newTerms = !(await termsAgreed(store, partner.slug));
    if (newTerms && b.terms !== true) return json({ error: "Please agree to the associate terms first." }, 400);
    if (newTerms) await agreeTerms(store, partner.slug);
    const { founder, earlier } = await addFounder(store, { ...f, ...extra, flags, partner: partner.slug });
    if (!founder) return json({ error: "You have already submitted this founder." }, 409);

    /* Saved. Nothing below may turn this into an error for the partner: what
       fails is named in the Slack line instead. */
    const notes: string[] = [];
    let contactId: string | null = null;
    let hold = earlier ? `*${earlier.partner}* submitted this same email first, on ${earlier.at.slice(0, 10)}` : "";
    const token = process.env.GHL_TOKEN;
    const location = process.env.GHL_LOCATION_ID;
    try {
      if (token && location) {
        const [firstName, ...rest] = f.name.split(/\s+/);
        contactId = await findOrCreateByEmail(token, location, f.email, { firstName, lastName: rest.join(" ") });
        const contact = contactId ? await getContact(token, contactId) : null;
        if (contactId && !contact) hold = hold || "their GoHighLevel record could not be read, so I could not check whether you already know them";
        const tags: string[] = contact?.tags || [];
        /* The associate sends the founder page before filling in the form, so a
           founder may already have applied from it. That application is this same
           introduction, not an earlier conversation with us. */
        const fromTheirPage = tags.includes(PARTNER_DAY_TAG) && tags.includes(partnerTag(partner.slug));
        const active = tags.filter((t) => ACTIVE.test(t) && !(fromTheirPage && /^applied(-after-|$)/.test(t)));
        if (fromTheirPage) notes.push(`They already applied from ${partner.name}'s page, so there is an application from them too. They will be charged $10,000.`);
        const other = PARTNERS.find((p) => p.slug !== partner.slug && tags.includes(partnerTag(p.slug)));
        if (!hold && other) hold = `they are already tagged to ${other.name}`;
        if (!hold && active.length) hold = `they are already in GoHighLevel (${active.join(", ")})`;
        if (contactId && !hold) {
          await store.setJSON(`c/${contactId}`, { partner: partner.slug, id: founder.id });
          const [tagged, opp] = await Promise.all([
            addTags(token, contactId, ["partner-referral", partnerTag(partner.slug)]),
            createOpportunity(store, founder, partner.name, contactId),
          ]);
          if (!tagged) notes.push("GoHighLevel refused the partner tag.");
          if (!opp) notes.push("The GoHighLevel opportunity was NOT created. Add it by hand.");
        }
      }
      if (!contactId) notes.push("GoHighLevel did NOT save this founder, so no intro email went. Press Send the intro to try again.");
    } catch (err) {
      console.error("partner-hub: GHL", err);
      notes.push("GoHighLevel failed part way. Check their record.");
    }

    let introSent = false;
    if (contactId && !hold && !flags.length) {
      const m = founderIntro(founder, partner, contactId);
      introSent = await sendEmail(event, founder.email, m.subject, m.body);
      if (introSent) await setStage(store, partner.slug, founder.id, "intro");
      if (!introSent) notes.push("The intro email to the founder did NOT send. Press Send the intro to try again.");
    }
    if (partner.email) {
      const m = partnerReceipt(founder, partner, introSent);
      if (!(await sendEmail(event, partner.email, m.subject, m.body))) notes.push(`The confirmation to ${partner.name} did NOT send.`);
    }

    const url = process.env.SLACK_WEBHOOK_URL;
    const admin = `https://authorityengine.com.au/.netlify/functions/partner-admin?k=${encodeURIComponent(process.env.DECIDE_SECRET || "")}`;
    if (url) {
      const text = [
        `:handshake: *${partner.name} submitted a founder: ${slackSafe(f.name)}, ${slackSafe(f.company)}*`,
        `${slackSafe(f.email)} | ${slackSafe(f.website)}`,
        `*Monthly revenue:* ${slackSafe(f.revenue)}   *Average sale:* ${slackSafe(f.dealSize)}`,
        extra.content || extra.publishing ? `*Content support:* ${slackSafe(extra.content || "not given")}   *Publishing:* ${slackSafe(extra.publishing || "not given")}` : "",
        extra.introMethod ? `*Introducing them by:* ${slackSafe(extra.introMethod)}` : "",
        `*Why they may be a fit:* ${slackSafe(f.why)}`,
        flags.length ? `*Not ticked on the checklist:* ${slackSafe(flags.join(", "))}` : "",
        newTerms ? `${partner.name} agreed to the associate terms with this submission.` : "",
        hold ? `:warning: *Intro email held:* ${hold}. Decide whether this one counts for ${partner.name}.` : introSent ? "Intro email sent with the fit call link." : flags.length && contactId ? ":hourglass: *Waiting for you:* not every box was ticked, so nothing has gone to the founder. Press Send the intro or Not a fit." : "",
        ...notes.map((n) => `:rotating_light: ${n}`),
        `<${admin}|Open partner submissions>${contactId ? ` | <${contactUrl(contactId)}|Open in GoHighLevel>` : ""}`,
      ].filter(Boolean).join("\n");
      await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) })
        .then((r) => { if (!r.ok) console.error("partner-hub: Slack refused", r.status); })
        .catch((err) => console.error("partner-hub: Slack failed", err));
    }
    return json({ ok: true });
  } catch (err) {
    console.error("partner-hub:", err);
    return json({ error: "That did not go through. Try again." }, 500);
  }
};

export { handler };
