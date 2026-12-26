import { connectLambda, getStore } from "@netlify/blobs";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { PARTNERS, PARTNER_PAYOUT_CENTS, type Partner } from "./_partners";
import { sendEmail } from "./_gmail";
import { GHL_API, GHL_VERSION } from "./_ghl";

/*
  The Partner Hub's records (Sean, 25 Dec 2026: "Give each partner one private
  link", "No spreadsheets").

  Netlify Blobs, store "partner-hub":
    f/<partner>/<id>           the founder a partner submitted
    s/<partner>/<id>/<stage>   one key per thing that happened, { at }
    m/<email hash>             who submitted that email first
    c/<GHL contact id>         which submission a booking or payment belongs to
    o/<partner>/<id>           the GHL opportunity id
    t/<partner>/<version>      when they agreed to the associate terms

  One key per stage, never one record edited in place: blob reads can be a
  minute old, so two quick updates to one record could lose one of them.

  The private link is /partners/<slug>/<key>. The key is an HMAC of the slug, so
  there is nothing to store and it cannot be guessed. Uses INSTALL_EXIT_SECRET
  (the site is at the env size limit). Rotating it changes every partner's link.
*/

/* "intro" is Sean's email to the founder, sent by the form or by his button. */
export const STAGES = ["intro", "fit-booked", "fit-done", "approved", "declined", "paid", "delivered", "commission-paid"] as const;
export type Stage = (typeof STAGES)[number];

export type Founder = {
  id: string;
  partner: string;
  at: string;
  name: string;
  company: string;
  website: string;
  email: string;
  revenue: string;
  dealSize: string;
  why: string;
  /* Optional, added 25 Dec from the Hub brief. Older submissions have none. */
  content?: string;
  publishing?: string;
  introMethod?: string;
  /* Checklist lines they did not tick. Never blocks a submission. */
  flags: string[];
};
export type Row = Founder & { stages: Partial<Record<Stage, string>> };

export function hubKey(slug: string): string | null {
  const secret = process.env.INSTALL_EXIT_SECRET;
  if (!secret) return null;
  return createHmac("sha256", secret).update(`partner-hub:${slug}`).digest("base64url").slice(0, 24);
}

export function hubPartner(slug: unknown, key: unknown): Partner | null {
  const partner = PARTNERS.find((p) => p.slug === String(slug || "").toLowerCase());
  const want = partner && hubKey(partner.slug);
  if (!partner || !want) return null;
  const a = Buffer.from(String(key || ""));
  const b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b) ? partner : null;
}

export const CONTACT_ID = /^[A-Za-z0-9]{1,40}$/;

/* The founder page of the associate cycle, opened without the password and with their booking filled in. */
export const founderPage = (partner: Partner, contactId: string) =>
  `https://authorityengine.com.au/partnerday?${new URLSearchParams({ partner: partner.slug, by: partner.name, c: contactId })}`;
/* Where an approved founder pays. Never /lock-in, that is the direct $5,000 cycle. */
export const securePage = (contactId: string) => `https://authorityengine.com.au/partnerday/secure?c=${encodeURIComponent(contactId)}`;

/* /associates since 25 Dec; /partners/<slug>/<key> links still open the same page. */
export const hubLink = (slug: string) => `https://authorityengine.com.au/associates/${slug}/${hubKey(slug)}`;

/* The status emails Sean's buttons send the partner (25 Dec: "Automated status updates ...
   This protects trust and removes follow-up work"). Submitted, fit booked and paid
   send from their own events; these four go when Sean presses the button. */
export function stageEmail(stage: Stage, f: Row, partner: Partner): { subject: string; body: string } | null {
  const hi = `Hi ${first(partner.name)},`;
  const end = [`You can see where everything is up to here:\n${hubLink(partner.slug)}`, "Sean"];
  const mail = (subject: string, line: string) => ({ subject, body: [hi, line, ...end].join("\n\n") });
  if (stage === "approved") return mail(`Fit confirmed with ${f.name}`, `After the fit call, ${f.name} is confirmed for the Strategy Day. I'm sending them the agreement and payment link now.`);
  /* Sean can say no before a call has happened, so only mention one that did. */
  const met = f.stages["fit-booked"] || f.stages["fit-done"];
  if (stage === "declined") return mail(`${f.name}: an update`, `${met ? "After the fit call, we agreed" : "I've looked at this one myself, and"} the Strategy Day is not the right next step for ${f.name} right now. Thank you for the introduction.`);
  if (stage === "delivered") return mail(`${f.company}'s Strategy Day is done`, `We delivered ${f.name}'s Strategy Day. Thank you for the introduction.`);
  if (stage === "commission-paid") return mail(`Your $5,000 for ${f.company} is paid`, `Your $5,000 commission for introducing ${f.name} has been paid. Thank you.`);
  return null;
}

export function openStore(event: unknown) {
  connectLambda(event as any);
  return getStore("partner-hub");
}
type Store = ReturnType<typeof openStore>;

/* The terms on the page are TERMS in src/content/partner-hub.ts. A new version asks everyone again. */
export const TERMS_VERSION = "2026-12-26";
export async function termsAgreed(store: Store, slug: string): Promise<string> {
  const t = (await store.get(`t/${slug}/${TERMS_VERSION}`, { type: "json" })) as { at: string } | null;
  return t?.at || "";
}
export const agreeTerms = (store: Store, slug: string) =>
  store.setJSON(`t/${slug}/${TERMS_VERSION}`, { at: new Date().toISOString() });

const emailKey = (email: string) => `m/${createHash("sha256").update(email.trim().toLowerCase()).digest("hex")}`;

/* Saves the founder. `earlier` is whoever submitted that email first. */
export async function addFounder(store: Store, data: Omit<Founder, "id" | "at">) {
  const mk = emailKey(data.email);
  const earlier = (await store.get(mk, { type: "json" })) as { partner: string; id: string; at: string } | null;
  if (earlier?.partner === data.partner) return { founder: null, earlier };
  const founder: Founder = { ...data, id: randomBytes(6).toString("hex"), at: new Date().toISOString() };
  await store.setJSON(`f/${founder.partner}/${founder.id}`, founder);
  if (!earlier) await store.setJSON(mk, { partner: founder.partner, id: founder.id, at: founder.at });
  return { founder, earlier };
}

/* Every submission, newest first. One partner's, or everyone's. */
export async function listFounders(store: Store, slug?: string): Promise<Row[]> {
  const under = slug ? `${slug}/` : "";
  const [f, s] = await Promise.all([store.list({ prefix: `f/${under}` }), store.list({ prefix: `s/${under}` })]);
  const [founders, stages] = await Promise.all([
    Promise.all(f.blobs.map((b) => store.get(b.key, { type: "json" }) as Promise<Founder | null>)),
    Promise.all(s.blobs.map(async (b) => ({ key: b.key, at: ((await store.get(b.key, { type: "json" })) as any)?.at || "" }))),
  ]);
  const rows = founders.filter((x): x is Founder => !!x).map((x) => ({ ...x, stages: {} }) as Row);
  for (const { key, at } of stages) {
    const [, partner, id, stage] = key.split("/");
    const row = rows.find((r) => r.partner === partner && r.id === id);
    if (row) row.stages[stage as Stage] = at;
  }
  return rows.sort((a, b) => b.at.localeCompare(a.at));
}

/* What the partner reads next to each founder. */
export function statusOf(s: Row["stages"]): string {
  if (s.delivered) return "Strategy Day delivered";
  if (s.paid) return "Founder has paid";
  if (s.declined) return "Not a fit";
  if (s.approved) return "Approved, waiting for payment";
  if (s["fit-done"]) return "Fit call completed";
  if (s["fit-booked"]) return "Fit call booked";
  if (s.intro) return "Introduced, waiting for them to book";
  return "Sean is reviewing";
}

export function totals(rows: Row[]) {
  const n = (f: (s: Row["stages"]) => unknown) => rows.filter((r) => f(r.stages)).length;
  return {
    submitted: rows.length,
    fitCalls: n((s) => s["fit-done"]),
    approved: n((s) => s.approved && !s.declined),
    paid: n((s) => s.paid),
    owedCents: n((s) => s.paid && !s["commission-paid"]) * PARTNER_PAYOUT_CENTS,
    commissionPaidCents: n((s) => s["commission-paid"]) * PARTNER_PAYOUT_CENTS,
  };
}

export const setStage = (store: Store, partner: string, id: string, stage: Stage) =>
  store.setJSON(`s/${partner}/${id}/${stage}`, { at: new Date().toISOString() });

/* ---------- GoHighLevel opportunity ---------- */

/* "Application pipeline". Ids read live from the account, 25 Dec 2026. */
const PIPELINE = "zswp975xa70B1Y3qT6SL";
const OPP_STAGE = {
  review: "84611ead-8ec2-41d1-a30e-450437fa95f9",
  invited: "a7cbcd1e-ebb0-4e15-b7dc-45bc1d97139d",
  paid: "a597c73c-493a-4fcb-aaf1-72ddde4796bd",
};

async function ghl(method: string, path: string, body: unknown) {
  const res = await fetch(`${GHL_API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${process.env.GHL_TOKEN}`, Version: GHL_VERSION, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`GHL ${method} ${path}: ${res.status} ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

/* The partner is on the opportunity by name and source. False when GHL refused. */
export async function createOpportunity(store: Store, f: Founder, partnerName: string, contactId: string): Promise<boolean> {
  try {
    const d = await ghl("POST", "/opportunities/", {
      pipelineId: PIPELINE,
      locationId: process.env.GHL_LOCATION_ID,
      name: `${f.company} (via ${partnerName})`,
      pipelineStageId: OPP_STAGE.review,
      status: "open",
      contactId,
      monetaryValue: 10000,
      source: `Partner: ${partnerName}`,
    });
    const id = d?.opportunity?.id;
    if (!id) return false;
    await store.set(`o/${f.partner}/${f.id}`, id);
    return true;
  } catch (err) {
    console.error("partner hub: opportunity not created", err);
    return false;
  }
}

/* Keeps the opportunity in step with the Hub. The Hub is the record, so a
   failure here is logged and nothing else stops. */
export async function moveOpportunity(store: Store, partner: string, id: string, stage: Stage) {
  const change = {
    approved: { pipelineId: PIPELINE, pipelineStageId: OPP_STAGE.invited, status: "open" },
    paid: { pipelineId: PIPELINE, pipelineStageId: OPP_STAGE.paid, status: "won" },
    declined: { status: "lost" },
  }[stage as string];
  if (!change) return;
  try {
    const opp = await store.get(`o/${partner}/${id}`);
    if (opp) await ghl("PUT", `/opportunities/${opp}`, change);
  } catch (err) {
    console.error("partner hub: opportunity not moved", stage, err);
  }
}

/* ---------- emails, from Sean's Gmail ---------- */

const first = (name: string) => name.trim().split(/\s+/)[0];

/* Opens the fit call calendar with the founder filled in and the partner as a
   guest. utm_content is how calendly-booked.ts finds the submission again. */
export function fitCallLink(f: Founder, partner: Partner, contactId: string): string {
  const q = new URLSearchParams({ name: f.name, email: f.email, utm_source: "partner", utm_content: contactId });
  if (partner.email) q.set("guests", partner.email);
  return `https://calendly.com/sean-authorityengine/fit-call?${q}`;
}

export const founderIntro = (f: Founder, partner: Partner, contactId: string) => ({
  subject: `${first(partner.name)} suggested we talk`,
  body: [
    `Hi ${first(f.name)},`,
    `${partner.name} thinks we may be able to help ${f.company}, so I wanted to introduce myself.`,
    "I'm Sean from The Authority Engine. We run a Strategy Day where we identify and attack the exact constraint stopping viewers turning into buyers.",
    `So you know, ${first(partner.name)} is paid a $5,000 referral fee if you go ahead with the Strategy Day.`,
    `The next step is a short fit call with you and me. ${first(partner.name)} is invited too. We'll decide together whether it makes sense, and either side may decline.`,
    `Pick a time here:\n${fitCallLink(f, partner, contactId)}`,
    `Everything about the day is here:\n${founderPage(partner, contactId)}`,
    "Sean",
  ].join("\n\n"),
});

export const partnerReceipt = (f: Founder, partner: Partner, introSent: boolean) => ({
  subject: `We have ${f.name} from ${f.company}`,
  body: [
    `Hi ${first(partner.name)},`,
    `Thank you for introducing ${f.name} from ${f.company}.`,
    introSent
      ? `I've emailed ${first(f.name)} to introduce myself, with a link to book the fit call. You'll hear from us when it's booked.`
      : "I'll look at it myself before anything goes to them.",
    `You can see where everything is up to here:\n${hubLink(partner.slug)}`,
    "Sean",
  ].join("\n\n"),
});

/* The founder booked the fit call. Tells the partner when it is. Returns the
   Slack line, or null when this booking did not come through a partner. */
export async function hubFitBooked(event: unknown, contactId: string, startTime: string | null, joinUrl: string | null): Promise<string | null> {
  try {
    const store = openStore(event);
    const ref = (await store.get(`c/${contactId}`, { type: "json" })) as { partner: string; id: string } | null;
    if (!ref) return null;
    const partner = PARTNERS.find((p) => p.slug === ref.partner);
    const f = (await store.get(`f/${ref.partner}/${ref.id}`, { type: "json" })) as Founder | null;
    if (!partner || !f) return null;
    await setStage(store, ref.partner, ref.id, "fit-booked");
    const when = startTime
      ? `${new Date(startTime).toLocaleString("en-AU", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "Australia/Brisbane" })} Brisbane time`
      : "";
    const sent = partner.email
      ? await sendEmail(event, partner.email, `Fit call booked with ${f.name}`, [
          `Hi ${first(partner.name)},`,
          `${f.name} from ${f.company} has booked the fit call${when ? ` for ${when}` : ""}.`,
          ...(joinUrl ? [`Join here:\n${joinUrl}`] : []),
          "You're invited. If you can't make it, it goes ahead and we'll tell you how it went.",
          `What to say at the start is on your page:\n${hubLink(partner.slug)}`,
          "Sean",
        ].join("\n\n"))
      : false;
    return `:calendar: *Partner fit call booked: ${f.name}, ${f.company}*${when ? `\n${when}` : ""}\nFrom ${partner.name}. ${sent ? "They have been emailed the time." : "The email to them did NOT go, tell them yourself."}`;
  } catch (err) {
    console.error("partner hub: fit call not recorded", contactId, err);
    return null;
  }
}

/*
  The founder's payment cleared. Marks it and emails the partner, once: Stripe
  can send the same event twice. Returns a line for Slack, or null when the
  payment did not come through the Hub. Never throws, it sits in the webhook.
*/
export async function hubPaid(event: unknown, contactId: string): Promise<string | null> {
  if (!contactId) return null;
  try {
    const store = openStore(event);
    const ref = (await store.get(`c/${contactId}`, { type: "json" })) as { partner: string; id: string } | null;
    if (!ref) return null;
    if (await store.get(`s/${ref.partner}/${ref.id}/paid`)) return null;
    await setStage(store, ref.partner, ref.id, "paid");
    await moveOpportunity(store, ref.partner, ref.id, "paid");
    const partner = PARTNERS.find((p) => p.slug === ref.partner);
    const founder = (await store.get(`f/${ref.partner}/${ref.id}`, { type: "json" })) as Founder | null;
    if (!partner?.email || !founder) return "Marked paid in the Partner Hub. No partner email on file, so tell them yourself.";
    const sent = await sendEmail(
      event,
      partner.email,
      `${founder.company} has paid for their Strategy Day`,
      [
        `Hi ${first(partner.name)},`,
        `${founder.name} from ${founder.company} has paid for their Strategy Day. Your $5,000 commission is ready to be paid.`,
        "Reply with your invoice for $5,000, plus GST if you are registered, with your bank details on it. We pay it within 7 days.",
        `You can see it on your page:\n${hubLink(partner.slug)}`,
        "Sean",
      ].join("\n\n"),
    );
    return sent ? `Marked paid in the Partner Hub and ${partner.name} has been emailed.` : `Marked paid in the Partner Hub. The email to ${partner.name} FAILED, tell them yourself.`;
  } catch (err) {
    console.error("partner hub: paid not recorded", contactId, err);
    return "The Partner Hub did NOT record this payment. Mark it paid there by hand.";
  }
}
