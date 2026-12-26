import type { Handler } from "@netlify/functions";
import { timingSafeEqual } from "node:crypto";
import { addTags, contactUrl, findOrCreateByEmail, getTags, removeTags } from "./_ghl";
import { PARTNERS, PARTNER_DAY_TAG, partnerTag } from "./_partners";
import { STAGES, createOpportunity, founderIntro, hubLink, listFounders, moveOpportunity, openStore, securePage, setStage, stageEmail, statusOf, termsAgreed, type Row, type Stage } from "./_partnerHub";
import { sendEmail } from "./_gmail";

/*
  Sean's side of the Partner Hub. Opened from the Slack line, behind
  DECIDE_SECRET like decide.ts. A GET only shows the page. Every change is a
  button press (POST), so a link scanner cannot approve anybody.

  Approve is the one with weight. It finds or creates the founder in GoHighLevel
  and tags partner-day and partner-<slug>, which is what lets them pay
  $10,000 on /partnerday/secure. It never emails the founder: the page then shows
  their payment link for Sean to send with the agreement. Not a fit takes those tags off again.
*/

const LABEL: Record<Stage, string> = {
  intro: "Send the intro",
  "fit-booked": "Fit call booked",
  "fit-done": "Fit call completed",
  approved: "Approve",
  declined: "Not a fit",
  paid: "Mark paid",
  delivered: "Strategy Day delivered",
  "commission-paid": "Commission paid",
};

/* The buttons that make sense from here. */
export function nextStages(s: Row["stages"]): Stage[] {
  if (s.paid) return (["delivered", "commission-paid"] as Stage[]).filter((x) => !s[x]);
  if (s.declined) return [];
  if (s.approved) return ["paid", "declined"];
  if (!s.intro && !s["fit-booked"] && !s["fit-done"]) return ["intro", "approved", "declined"];
  return (["fit-booked", "fit-done", "approved", "declined"] as Stage[]).filter((x) => !s[x] && !(x === "fit-booked" && s["fit-done"]));
}

const esc = (s: string) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const html = (body: string, statusCode = 200) => ({
  statusCode,
  headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  body: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Partner submissions</title><style>
  :root{color-scheme:dark}body{margin:0;background:#0B0B0A;color:#ECE8E0;font:16px/1.6 -apple-system,BlinkMacSystemFont,sans-serif}
  main{max-width:760px;margin:0 auto;padding:48px 20px 96px}h1{font-size:30px;font-weight:400;margin:0 0 24px}h2{font-size:21px;font-weight:500;margin:0}
  section{border-top:1px solid #2c2b28;padding:28px 0}p{margin:6px 0;color:#aaa69e;overflow-wrap:anywhere}b{color:#ECE8E0;font-weight:500}a{color:#ECE8E0}
  form{display:inline}button{min-height:44px;margin:14px 8px 0 0;padding:0 18px;border:1px solid #55524c;background:none;color:#ECE8E0;font:inherit;font-size:15px;cursor:pointer}
  button.go{background:#ECE8E0;color:#0B0B0A}.msg{color:#ECE8E0;font-weight:500}</style></head><body><main>${body}</main></body></html>`,
});

const handler: Handler = async (event) => {
  const secret = process.env.DECIDE_SECRET || "";
  const given = Buffer.from(event.queryStringParameters?.k || "");
  const want = Buffer.from(secret);
  if (!secret || given.length !== want.length || !timingSafeEqual(given, want)) return html("<h1>This link is not valid.</h1>", 403);

  const store = openStore(event);
  let msg = "";
  let rows = await listFounders(store);

  if (event.httpMethod === "POST") {
    const raw = event.isBase64Encoded ? Buffer.from(event.body || "", "base64").toString("utf8") : event.body || "";
    const f = new URLSearchParams(raw);
    const stage = f.get("stage") as Stage;
    const row = rows.find((r) => r.partner === f.get("partner") && r.id === f.get("id"));
    if (!row || !STAGES.includes(stage) || !nextStages(row.stages).includes(stage)) {
      msg = "Nothing changed. That was already done, or the page was out of date.";
    } else {
      msg = await act(event, store, row, stage);
      if (!msg) {
        /* Shown straight away: a fresh list can be up to a minute behind. */
        row.stages[stage] = new Date().toISOString();
        msg = `${row.name}: ${LABEL[stage]}. Saved.`;
        const partner = PARTNERS.find((p) => p.slug === row.partner);
        const m = partner ? stageEmail(stage, row, partner) : null;
        if (m && partner?.email) {
          msg += (await sendEmail(event, partner.email, m.subject, m.body)) ? ` ${partner.name} has been emailed.` : ` The email to ${partner.name} FAILED, tell them yourself.`;
        } else if (m) {
          msg += ` No email on file for ${partner?.name || row.partner}, so tell them yourself.`;
        }
      }
      rows = [...rows];
    }
  }

  const contacts = await contactIds(store, rows);
  const list = rows.map((r) => {
    const c = contacts.get(`${r.partner}/${r.id}`);
    const partner = PARTNERS.find((p) => p.slug === r.partner)?.name || r.partner;
    const buttons = nextStages(r.stages).map((s) =>
      `<form method="POST"><input type="hidden" name="partner" value="${esc(r.partner)}"><input type="hidden" name="id" value="${esc(r.id)}"><button class="${s === (r.stages["fit-booked"] || r.stages["fit-done"] ? "approved" : "intro") ? "go" : ""}" name="stage" value="${s}">${LABEL[s]}</button></form>`).join("");
    return `<section><h2>${esc(r.name)}, ${esc(r.company)}</h2><p><b>${statusOf(r.stages)}</b>${r.stages.paid ? ` | Commission ${r.stages["commission-paid"] ? "paid" : "owed"}` : ""} | from ${esc(partner)}, ${r.at.slice(0, 10)}</p>
      <p>${esc(r.email)} | ${esc(r.website)}</p><p>Revenue: ${esc(r.revenue)} | Average deal: ${esc(r.dealSize)}</p><p>Why: ${esc(r.why)}</p>${r.flags?.length ? `<p>Not ticked on the checklist: ${esc(r.flags.join(", "))}</p>` : ""}
      ${c ? `<p><a href="${esc(contactUrl(c))}">Open in GoHighLevel</a></p>` : ""}
      ${c && r.stages.approved && !r.stages.paid && !r.stages.declined ? `<p>Their $10,000 payment link, to send with the agreement:<br><b>${esc(securePage(c))}</b></p>` : ""}${buttons}</section>`;
  }).join("");

  const agreed = await Promise.all(PARTNERS.map((p) => termsAgreed(store, p.slug)));
  const links = PARTNERS.map((p, i) => `<p><b>${esc(p.name)}</b><br>${esc(hubLink(p.slug))}<br>${agreed[i] ? `Agreed to the terms ${agreed[i].slice(0, 10)}` : "Has not agreed to the terms yet"}</p>`).join("");
  return html(`<h1>Partner submissions</h1>${msg ? `<p class="msg" role="status">${esc(msg)}</p>` : ""}${list || "<section><p>No founders submitted yet.</p></section>"}<section><h2>Partner links</h2>${links || "<p>No partners added yet.</p>"}</section>`);
};

async function contactIds(store: ReturnType<typeof openStore>, rows: Row[]) {
  const out = new Map<string, string>();
  if (!rows.some((r) => r.stages.approved)) return out;
  const { blobs } = await store.list({ prefix: "c/" });
  await Promise.all(blobs.map(async (b) => {
    const ref = (await store.get(b.key, { type: "json" })) as { partner: string; id: string } | null;
    if (ref) out.set(`${ref.partner}/${ref.id}`, b.key.slice(2));
  }));
  return out;
}

/* Returns what went wrong, or "" when it saved. */
async function act(event: unknown, store: ReturnType<typeof openStore>, row: Row, stage: Stage): Promise<string> {
  const token = process.env.GHL_TOKEN;
  const location = process.env.GHL_LOCATION_ID;
  const mine = [PARTNER_DAY_TAG, partnerTag(row.partner)];

  /* The intro that was held, sent now. Same email the form sends. */
  if (stage === "intro") {
    const partner = PARTNERS.find((p) => p.slug === row.partner);
    if (!token || !location || !partner) return "Not sent: GoHighLevel is not connected, or this associate is no longer listed.";
    const [firstName, ...rest] = row.name.split(" ");
    const id = await findOrCreateByEmail(token, location, row.email, { firstName, lastName: rest.join(" ") });
    if (!id) return "Not sent: GoHighLevel would not save the founder. Try again.";
    const held = await getTags(token, id);
    const other = PARTNERS.find((p) => p.slug !== row.partner && held.includes(partnerTag(p.slug)));
    if (other) return `Not sent: this founder is already tagged to ${other.name}. Take that tag off in GoHighLevel first if this is right.`;
    await store.setJSON(`c/${id}`, { partner: row.partner, id: row.id });
    if (!(await addTags(token, id, ["partner-referral", partnerTag(row.partner)]))) return "Not sent: GoHighLevel refused the associate's tag. Try again.";
    if (!(await store.get(`o/${row.partner}/${row.id}`))) await createOpportunity(store, row, partner.name, id);
    const m = founderIntro(row, partner, id);
    if (!(await sendEmail(event, row.email, m.subject, m.body))) return "The intro email did NOT send. Try again.";
  }

  if (stage === "approved") {
    if (!token || !location) return "Not approved: GoHighLevel is not connected.";
    const [firstName, ...rest] = row.name.split(" ");
    const id = await findOrCreateByEmail(token, location, row.email, { firstName, lastName: rest.join(" ") });
    if (!id) return "Not approved: GoHighLevel would not save the founder. Try again.";
    const tags = await getTags(token, id);
    if (tags.includes("brand-day-paid")) return "Not approved: this founder has already paid for a Strategy Day.";
    const other = PARTNERS.find((p) => p.slug !== row.partner && tags.includes(partnerTag(p.slug)));
    if (other) return `Not approved: this founder is already tagged to ${other.name}. Take that tag off in GoHighLevel first if this is right.`;
    /* The payment reference first: tagged but unlinked would lose the commission. */
    await store.setJSON(`c/${id}`, { partner: row.partner, id: row.id });
    if (!(await addTags(token, id, mine))) return "Not approved: GoHighLevel refused the tags, so they would have been charged $5,000. Try again.";
  }

  if (stage === "declined" && row.stages.approved) {
    const id = (await contactIds(store, [row])).get(`${row.partner}/${row.id}`);
    if (!token || !id) return "Not changed: could not reach their GoHighLevel contact to take the $10,000 price off.";
    await removeTags(token, id, mine);
    if ((await getTags(token, id)).includes(PARTNER_DAY_TAG)) return "Not changed: GoHighLevel kept the partner-day tag. Try again.";
  }

  await setStage(store, row.partner, row.id, stage);
  await moveOpportunity(store, row.partner, row.id, stage);
  return "";
}

export { handler };
