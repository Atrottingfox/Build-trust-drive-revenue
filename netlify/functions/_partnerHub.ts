import { connectLambda, getStore } from "@netlify/blobs";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { PARTNERS, PARTNER_DAY_TAG, PARTNER_PAYOUT_CENTS, loadPartners, partnerTag, type Partner } from "./_partners";
import { sendEmail } from "./_gmail";
import { GHL_API, GHL_VERSION, addTags, contactUrl, findOrCreateByEmail, getContact } from "./_ghl";

/*
  The Partner Hub's records (Sean, 25 Dec 2026: "Give each partner one private
  link", "No spreadsheets").

  Netlify Blobs, store "partner-hub":
    f/<partner>/<id>           the founder a partner submitted
    s/<partner>/<id>/<stage>   one key per thing that happened, { at }
    m/<email hash>             who submitted that email first
    p/<partner>                the partner: name, email, line, test
    c/<GHL contact id>         which submission a booking or payment belongs to
    o/<partner>/<id>           the GHL opportunity id
    h/<partner>/<id>           held for Sean, so no fit call link goes out
    r/<partner>/<id>           { reward } what the associate chose for this founder
    v/<partner>/<visit>/<what> the associate's page visits: open, a tab, a copy

  Sean, 29 Dec: for each founder who pays, the associate takes $5,000 cash or
  banks one credit. Two credits earn one private Strategy Day for their own
  business. They choose before the founder pays, then it is locked, so nobody is
  paid the cash and counts the same founder again. No choice means cash. On a
  credit, the "commission-paid" stage means the credit has been used.

  One key per stage, never one record edited in place: blob reads can be a
  minute old, so two quick updates to one record could lose one of them.

  The private link is /partners/<slug>/<key>. The key is an HMAC of the slug, so
  there is nothing to store and it cannot be guessed. Uses INSTALL_EXIT_SECRET
  (the site is at the env size limit). Rotating it changes every partner's link.
*/

export const STAGES = ["fit-booked", "fit-done", "approved", "declined", "paid", "delivered", "commission-paid"] as const;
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
export type Reward = "cash" | "day";
export const CREDITS_FOR_A_DAY = 2;
export const asReward = (v: unknown): Reward | null => (v === "cash" || v === "day" ? v : null);
export type Row = Founder & { stages: Partial<Record<Stage, string>>; reward: Reward };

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

/* /associates since 25 Dec; /partners/<slug>/<key> links still open the same page. */
export const hubLink = (slug: string) => `https://authorityengine.com.au/associates/${slug}/${hubKey(slug)}`;

/* Every email on a trial run says it is one, first thing. */
export const markTest = <M extends { subject: string; body: string }>(partner: Partner, m: M): M =>
  partner.test ? { ...m, subject: `TEST: ${m.subject}`, body: `This is a test. Nothing here is real and nobody needs to pay anything.\n\n${m.body}` } : m;

/* The status emails Sean's buttons send the partner (25 Dec: "Automated status updates ...
   This protects trust and removes follow-up work"). Submitted, fit booked and paid
   send from their own events; these four go when Sean presses the button. */
export function stageEmail(stage: Stage, f: Founder & { reward?: Reward }, partner: Partner): { subject: string; body: string } | null {
  const hi = `Hi ${first(partner.name)},`;
  const end = [`You can see where everything is up to here:\n${hubLink(partner.slug)}`, "Sean"];
  const mail = (subject: string, line: string) => markTest(partner, { subject, body: [hi, line, ...end].join("\n\n") });
  if (stage === "approved") return mail(`Fit confirmed with ${f.name}`, `After the fit call, ${f.name} is confirmed for the Strategy Day. I'm sending them the payment link now.`);
  if (stage === "declined") return mail(`${f.name}: an update`, `After the fit call, we agreed the Strategy Day is not the right next step for ${f.name} right now. Thank you for the introduction.`);
  if (stage === "delivered") return mail(`${f.company}'s Strategy Day is done`, `We delivered ${f.name}'s Strategy Day. Thank you for the introduction.`);
  /* A used credit is their own Strategy Day, which Sean arranges with them himself. */
  if (stage === "commission-paid" && f.reward !== "day") return mail(`Your $5,000 for ${f.company} is paid`, `Your $5,000 commission for introducing ${f.name} has been paid. Thank you.`);
  return null;
}

export function openStore(event: unknown) {
  connectLambda(event as any);
  return getStore("partner-hub");
}
type Store = ReturnType<typeof openStore>;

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
  const [f, s, r] = await Promise.all([store.list({ prefix: `f/${under}` }), store.list({ prefix: `s/${under}` }), store.list({ prefix: `r/${under}` })]);
  const [founders, stages, rewards] = await Promise.all([
    Promise.all(f.blobs.map((b) => store.get(b.key, { type: "json" }) as Promise<Founder | null>)),
    Promise.all(s.blobs.map(async (b) => ({ key: b.key, at: ((await store.get(b.key, { type: "json" })) as any)?.at || "" }))),
    Promise.all(r.blobs.map(async (b) => [b.key, asReward(((await store.get(b.key, { type: "json" })) as any)?.reward)] as const)),
  ]);
  const rows = founders.filter((x): x is Founder => !!x)
    .map((x) => ({ ...x, stages: {}, reward: rewards.find(([k]) => k === `r/${x.partner}/${x.id}`)?.[1] || "cash" }) as Row);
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
  if (s.paid) return "Paid";
  if (s.declined) return "Not a fit";
  if (s.approved) return "Approved";
  if (s["fit-done"]) return "Fit call completed";
  if (s["fit-booked"]) return "Fit call booked";
  return "Awaiting fit review";
}

export function totals(rows: Row[]) {
  const n = (f: (s: Row["stages"], cash: boolean) => unknown) => rows.filter((r) => f(r.stages, r.reward === "cash")).length;
  return {
    submitted: rows.length,
    fitCalls: n((s) => s["fit-done"]),
    approved: n((s) => s.approved && !s.declined),
    paid: n((s) => s.paid),
    owedCents: n((s, cash) => cash && s.paid && !s["commission-paid"]) * PARTNER_PAYOUT_CENTS,
    commissionPaidCents: n((s, cash) => cash && s["commission-paid"]) * PARTNER_PAYOUT_CENTS,
    credits: n((s, cash) => !cash && s.paid && !s["commission-paid"]),
  };
}

export const setStage = (store: Store, partner: string, id: string, stage: Stage) =>
  store.setJSON(`s/${partner}/${id}/${stage}`, { at: new Date().toISOString() });

export const setReward = (store: Store, partner: string, id: string, reward: Reward) =>
  store.setJSON(`r/${partner}/${id}`, { reward, at: new Date().toISOString() });

const rewardOf = async (store: Store, partner: string, id: string): Promise<Reward> =>
  asReward(((await store.get(`r/${partner}/${id}`, { type: "json" })) as any)?.reward) || "cash";

/* For the payment alert: whether this sale owes money or a credit. Any doubt is
   cash, so a debt is never hidden. */
export async function hubReward(event: unknown, contactId: string): Promise<Reward> {
  try {
    const store = openStore(event);
    const ref = contactId ? ((await store.get(`c/${contactId}`, { type: "json" })) as { partner: string; id: string } | null) : null;
    return ref ? await rewardOf(store, ref.partner, ref.id) : "cash";
  } catch (err) {
    console.error("partner hub: reward not read", contactId, err);
    return "cash";
  }
}

/* ---------- visits ---------- */

/* Sean, 29 Dec: "can i track that and get a notification when they go on". He is
   told when an associate opens their page, and when they copy a script or the
   founder link. The tabs they looked at are on the admin page. */
const TAB_NAMES: Record<string, string> = { start: "Start here", offer: "The offer", qualify: "Qualification", scripts: "Scripts", submit: "Submit a founder", introductions: "Your introductions" };
const COPY_NAMES: Record<string, string> = {
  "copy-message-1": "Message 1", "copy-message-2": "Message 2", "copy-message-3": "Message 3", "copy-message-3b": "the other Message 3",
  "copy-group-intro": "the group introduction", "copy-founder-page": "the founder page link", "copy-handoff": "the handoff", "copy-followup": "the follow up",
};
export const isVisit = (visit: unknown, what: unknown): boolean =>
  /^[a-z0-9]{8,24}$/.test(String(visit)) && (what === "open" || Object.hasOwn(TAB_NAMES, String(what)) || Object.hasOwn(COPY_NAMES, String(what)));

/* Once per thing per visit, so a refresh is never a second message. */
export async function recordVisit(store: Store, partner: Partner, visit: string, what: string): Promise<void> {
  const key = `v/${partner.slug}/${visit}/${what}`;
  if (await store.get(key)) return;
  await store.setJSON(key, { at: new Date().toISOString() });
  if (what !== "open" && !(what in COPY_NAMES)) return;
  let text = `:pushpin: ${partner.test ? "*TEST* " : ""}*${partner.name} copied ${COPY_NAMES[what]}*`;
  if (what === "open") {
    const { blobs } = await store.list({ prefix: `v/${partner.slug}/` });
    const n = new Set([visit, ...blobs.map((b) => b.key.split("/")[2])]).size;
    text = `:eyes: ${partner.test ? "*TEST* " : ""}*${partner.name} ${n === 1 ? "opened their associates page for the first time" : "is back on their associates page"}*${n === 1 ? "" : `\nVisit ${n}.`}`;
  }
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return;
  await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) })
    .then((r) => { if (!r.ok) console.error("partner hub: Slack refused a visit", r.status); })
    .catch((err) => console.error("partner hub: Slack failed on a visit", err));
}

/* For the admin page: how often, when last, and what they looked at or copied. */
export async function visitSummary(store: Store): Promise<Map<string, string>> {
  const { blobs } = await store.list({ prefix: "v/" });
  const by = new Map<string, { visits: Set<string>; whats: Set<string>; opens: string[] }>();
  for (const { key } of blobs) {
    const [, slug, visit, what] = key.split("/");
    const x = by.get(slug) || { visits: new Set<string>(), whats: new Set<string>(), opens: [] };
    x.visits.add(visit); x.whats.add(what);
    if (what === "open") x.opens.push(key);
    by.set(slug, x);
  }
  const out = new Map<string, string>();
  await Promise.all([...by].map(async ([slug, x]) => {
    const ats = await Promise.all(x.opens.map(async (k) => ((await store.get(k, { type: "json" })) as any)?.at || ""));
    const last = ats.sort().pop();
    const when = last ? new Date(last).toLocaleString("en-AU", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Australia/Brisbane" }) : "";
    const named = (names: Record<string, string>) => Object.keys(names).filter((k) => x.whats.has(k)).map((k) => names[k]).join(", ");
    const copied = named(COPY_NAMES);
    out.set(slug, `Opened ${x.visits.size} ${x.visits.size === 1 ? "time" : "times"}${when ? `, last ${when} Brisbane time` : ""}. Looked at: ${named(TAB_NAMES) || "nothing yet"}.${copied ? ` Copied: ${copied}.` : ""}`);
  }));
  return out;
}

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
export async function createOpportunity(store: Store, f: Founder, partnerName: string, contactId: string, test = false): Promise<boolean> {
  try {
    const d = await ghl("POST", "/opportunities/", {
      pipelineId: PIPELINE,
      locationId: process.env.GHL_LOCATION_ID,
      name: `${test ? "TEST " : ""}${f.company} (via ${partnerName})`,
      pipelineStageId: OPP_STAGE.review,
      status: "open",
      contactId,
      monetaryValue: test ? 0 : 10000,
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
export function fitCallLink(f: Founder, partner: Partner, contactId: string | null, self = false): string {
  const q = new URLSearchParams({ name: f.name, email: f.email, utm_source: "partner", a1: `${f.company}, ${f.website}` });
  /* On the founder's own form anybody could read this link, so it carries no
     contact id and no associate email. calendly-booked.ts then finds them by the
     email they typed, and the associate is emailed the time and the link to join. */
  if (contactId && !self) q.set("utm_content", contactId);
  if (partner.email && !self) q.set("guests", partner.email);
  /* %20, never +: the calendar on the page would show "Sam+Lee". */
  return `https://calendly.com/sean-authorityengine/fit-call?${q.toString().replace(/\+/g, "%20")}`;
}

export const founderIntro = (f: Founder, partner: Partner, link: string, self = false) => markTest(partner, {
  subject: `${first(partner.name)} suggested we talk`,
  body: [
    `Hi ${first(f.name)},`,
    `${partner.name} thinks we may be able to help ${f.company}, so I wanted to introduce myself.`,
    "I'm Sean from The Authority Engine. We run a Strategy Day where we identify and attack the exact constraint stopping viewers turning into buyers.",
    `So you know, ${first(partner.name)} receives a $5,000 referral fee, or credit towards a Strategy Day of their own, if you go ahead.`,
    `The next step is a short fit call with you, me and ${first(partner.name)}. We'll decide together whether it makes sense, and either side may decline.`,
    `${self ? "If you haven't picked a time yet, do it here" : "Pick a time here"}:\n${link}`,
    "Sean",
  ].join("\n\n"),
});

/* Sean approved them. The only email that carries the associate payment page. */
export const payLink = (contactId: string) => `https://authorityengine.com.au/partnerday/pay?c=${encodeURIComponent(contactId)}`;
export const founderApproved = (f: Founder, partner: Partner, contactId: string) => markTest(partner, {
  subject: "Your Strategy Day",
  body: [
    `Hi ${first(f.name)},`,
    `After our fit call, ${f.company} is confirmed for the Strategy Day.`,
    "It is $10,000 + GST, so $11,000 in total. We pay all costs, including travel, venue and filming.",
    `Pay here, and you choose your date straight after:\n${payLink(contactId)}`,
    "Sean",
  ].join("\n\n"),
});

export const partnerReceipt = (f: Founder, partner: Partner, introSent: boolean, self = false) => markTest(partner, {
  subject: `We have ${f.name} from ${f.company}`,
  body: [
    `Hi ${first(partner.name)},`,
    self ? `${f.name} from ${f.company} came through your link, so you don't need to submit them.` : `${f.name} from ${f.company} is submitted and awaiting fit review.`,
    introSent
      ? `I've emailed ${first(f.name)} to introduce myself, with a link to book the fit call. You'll hear from us when it's booked.`
      : "I'll look at it and come back to you before anything goes to them.",
    `You can see where everything is up to here:\n${hubLink(partner.slug)}`,
    "Sean",
  ].join("\n\n"),
});

const sendPartner = (event: unknown, partner: Partner, subject: string, body: string) => {
  const m = markTest(partner, { subject, body });
  return sendEmail(event, partner.email!, m.subject, m.body);
};

/* The founder booked the fit call. Tells the partner when it is. Returns the
   Slack line, or null when this booking did not come through a partner. */
export async function hubFitBooked(event: unknown, contactId: string, startTime: string | null, joinUrl: string | null): Promise<string | null> {
  try {
    const store = openStore(event);
    const ref = (await store.get(`c/${contactId}`, { type: "json" })) as { partner: string; id: string } | null;
    if (!ref) return null;
    await loadPartners(event);
    const partner = PARTNERS.find((p) => p.slug === ref.partner);
    const f = (await store.get(`f/${ref.partner}/${ref.id}`, { type: "json" })) as Founder | null;
    if (!partner || !f) return null;
    await setStage(store, ref.partner, ref.id, "fit-booked");
    const when = startTime
      ? `${new Date(startTime).toLocaleString("en-AU", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "Australia/Brisbane" })} Brisbane time`
      : "";
    const sent = partner.email
      ? await sendPartner(event, partner, `Fit call booked with ${f.name}`, [
          `Hi ${first(partner.name)},`,
          `${f.name} from ${f.company} has booked the fit call${when ? ` for ${when}` : ""}.`,
          ...(joinUrl ? [`Join here:\n${joinUrl}`] : []),
          `What to say at the start is on your page:\n${hubLink(partner.slug)}`,
          "Sean",
        ].join("\n\n"))
      : false;
    return `:calendar: ${partner.test ? "*TEST* " : ""}*Partner fit call booked: ${f.name}, ${f.company}*${when ? `\n${when}` : ""}\nFrom ${partner.name}. ${sent ? "They have been emailed the time." : "The email to them did NOT go, tell them yourself."}`;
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
    await loadPartners(event);
    if (await store.get(`s/${ref.partner}/${ref.id}/paid`)) return null;
    await setStage(store, ref.partner, ref.id, "paid");
    await moveOpportunity(store, ref.partner, ref.id, "paid");
    const partner = PARTNERS.find((p) => p.slug === ref.partner);
    const founder = (await store.get(`f/${ref.partner}/${ref.id}`, { type: "json" })) as Founder | null;
    if (!partner?.email || !founder) return "Marked paid in the Partner Hub. No partner email on file, so tell them yourself.";
    const reward = await rewardOf(store, ref.partner, ref.id);
    /* This one counts even if the list is a moment behind. */
    const credits = reward === "day" ? 1 + (await listFounders(store, ref.partner)).filter((r) => r.id !== ref.id && r.reward === "day" && r.stages.paid && !r.stages["commission-paid"]).length : 0;
    const earned = credits > 0 && credits % CREDITS_FOR_A_DAY === 0;
    const sent = await sendPartner(
      event,
      partner,
      `${founder.company} has paid for their Strategy Day`,
      [
        `Hi ${first(partner.name)},`,
        `${founder.name} from ${founder.company} has paid for their Strategy Day.${reward === "cash" ? " Your $5,000 commission is approved for payment." : ""}`,
        reward === "cash"
          ? "Reply to this email with your invoice and I'll pay it."
          : earned
            ? "That's two credits, so you've earned one private, in person Strategy Day for your own business. Reply to this email and we'll find a date."
            : "That's one credit towards your own Strategy Day. One more founder who pays, and you've earned it.",
        `You can see it on your page:\n${hubLink(partner.slug)}`,
        "Sean",
      ].join("\n\n"),
    );
    const owed = reward === "day" ? ` They banked a credit${earned ? ", and have now EARNED their own Strategy Day" : ""}.` : "";
    return sent ? `Marked paid in the Partner Hub and ${partner.name} has been emailed.${owed}` : `Marked paid in the Partner Hub. The email to ${partner.name} FAILED, tell them yourself.${owed}`;
  } catch (err) {
    console.error("partner hub: paid not recorded", contactId, err);
    return "The Partner Hub did NOT record this payment. Mark it paid there by hand.";
  }
}

/* ---------- what a new founder sets off ---------- */

const ACTIVE = /^(applied|invited|declined|concierge|brand-day-|install-|intensive-|founding-paid|founder-partner$|step-)/;

const slackSafe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

type Earlier = { partner: string; id: string; at: string } | null;

/*
  Runs once a founder is saved, however they arrived: the associate's form, or
  the founder filling in the associate's page themselves (self). Returns the fit
  call link, or null when Sean has to look at it first.
*/
export async function announceFounder(event: unknown, store: Store, partner: Partner, founder: Founder, earlier: Earlier, self = false): Promise<string | null> {
  const f = founder;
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
      if (fromTheirPage) notes.push(`They already applied from ${partner.name}'s page, so there is an application from them too. They will be charged $10,000 + GST.`);
      const other = PARTNERS.find((p) => p.slug !== partner.slug && tags.includes(partnerTag(p.slug)));
      if (!hold && other) hold = `they are already tagged to ${other.name}`;
      if (!hold && active.length) hold = `they are already in GoHighLevel (${active.join(", ")})`;
      if (contactId && !hold) {
        await store.setJSON(`c/${contactId}`, { partner: partner.slug, id: founder.id });
        const [tagged, opp] = await Promise.all([
          addTags(token, contactId, ["partner-referral", partnerTag(partner.slug)]),
          createOpportunity(store, founder, partner.name, contactId, partner.test),
        ]);
        if (!tagged) notes.push("GoHighLevel refused the partner tag.");
        if (!opp) notes.push("The GoHighLevel opportunity was NOT created. Add it by hand.");
      }
    }
    if (!contactId) notes.push("GoHighLevel did NOT save this founder, so no intro email went. Press Approve later to try again, and introduce yourself by hand.");
  } catch (err) {
    console.error("partner-hub: GHL", err);
    notes.push("GoHighLevel failed part way. Check their record.");
  }

  if (hold) await store.set(`h/${partner.slug}/${founder.id}`, "1");

  let introSent = false;
  if (contactId && !hold) {
    const m = founderIntro(founder, partner, fitCallLink(founder, partner, contactId, self), self);
    introSent = await sendEmail(event, founder.email, m.subject, m.body);
    if (!introSent) notes.push("The intro email to the founder did NOT send. Email them the fit call link.");
  }
  if (partner.email) {
    const m = partnerReceipt(founder, partner, introSent, self);
    if (!(await sendEmail(event, partner.email, m.subject, m.body))) notes.push(`The confirmation to ${partner.name} did NOT send.`);
  }

  const reward = await rewardOf(store, partner.slug, f.id);
  const url = process.env.SLACK_WEBHOOK_URL;
  const admin = `https://authorityengine.com.au/.netlify/functions/partner-admin?k=${encodeURIComponent(process.env.DECIDE_SECRET || "")}`;
  if (url) {
    const text = [
      `:handshake: ${partner.test ? "*TEST* " : ""}*${self ? `${slackSafe(f.name)}, ${slackSafe(f.company)} came through ${partner.name}'s page` : `${partner.name} submitted a founder: ${slackSafe(f.name)}, ${slackSafe(f.company)}`}*`,
      `${slackSafe(f.email)} | ${slackSafe(f.website)}`,
      `*Monthly revenue:* ${slackSafe(f.revenue)}   *Average sale:* ${slackSafe(f.dealSize)}`,
      f.content || f.publishing ? `*Content support:* ${slackSafe(f.content || "not given")}   *Publishing:* ${slackSafe(f.publishing || "not given")}` : "",
      f.introMethod ? `*Introducing them by:* ${slackSafe(f.introMethod)}` : "",
      `*Why they may be a fit:* ${slackSafe(f.why)}`,
      f.flags.length ? `*Not ticked on the checklist:* ${slackSafe(f.flags.join(", "))}` : "",
      reward === "day" ? "*Reward:* a credit towards their own Strategy Day, not $5,000. They can change it until the founder pays." : "",
      hold ? `:warning: *Intro email held:* ${hold}. Decide whether this one counts for ${partner.name}.` : introSent ? "Intro email sent with the fit call link." : "",
      ...notes.map((n) => `:rotating_light: ${n}`),
      `<${admin}|Open partner submissions>${contactId ? ` | <${contactUrl(contactId)}|Open in GoHighLevel>` : ""}`,
    ].filter(Boolean).join("\n");
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) })
      .then((r) => { if (!r.ok) console.error("partner-hub: Slack refused", r.status); })
      .catch((err) => console.error("partner-hub: Slack failed", err));
  }
  return hold ? null : fitCallLink(founder, partner, contactId, self);
}
