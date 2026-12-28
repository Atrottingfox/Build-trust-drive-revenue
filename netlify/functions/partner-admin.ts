import type { Handler } from "@netlify/functions";
import { timingSafeEqual } from "node:crypto";
import { addTags, contactUrl, findOrCreateByEmail, getTags, removeTags } from "./_ghl";
import { PARTNERS, PARTNER_DAY_TAG, loadPartners, partnerTag, putPartner, type Partner } from "./_partners";
import { STAGES, hubLink, listFounders, founderApproved, moveOpportunity, openStore, payLink, setStage, stageEmail, statusOf, visitSummary, type Row, type Stage } from "./_partnerHub";
import { sendEmail } from "./_gmail";

/*
  Sean's side of the Partner Hub. Opened from the Slack line, behind
  DECIDE_SECRET like decide.ts. A GET only shows the page. Every change is a
  button press (POST), so a link scanner cannot approve anybody.

  Approve is the one with weight. It finds or creates the founder in GoHighLevel
  and tags partner-day and partner-<slug>, which is what makes checkout charge
  $10,000 + GST. It then emails the founder their payment page, /partnerday/pay,
  and the associate that they are confirmed (Sean, 27 Dec: "make sure the process
  is just simple"). Not a fit takes those tags off again.
*/

const LABEL: Record<Stage, string> = {
  "fit-booked": "Fit call booked",
  "fit-done": "Fit call completed",
  approved: "Approve and send the payment link",
  declined: "Not a fit",
  paid: "Mark paid",
  delivered: "Strategy Day delivered",
  "commission-paid": "Commission paid",
};

/* Two credits earn the associate their own Strategy Day (Sean, 29 Dec). */
const labelFor = (s: Stage, r: Row) => (s === "commission-paid" && r.reward === "day" ? "Credit used on their Strategy Day" : LABEL[s]);

/* The buttons that make sense from here. */
export function nextStages(s: Row["stages"]): Stage[] {
  if (s.paid) return (["delivered", "commission-paid"] as Stage[]).filter((x) => !s[x]);
  if (s.declined) return [];
  if (s.approved) return ["paid", "declined"];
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
  form{display:inline}form.add{display:block}label{display:block;margin:14px 0 0}label input:not([type=checkbox]){display:block;box-sizing:border-box;width:100%;min-height:44px;margin-top:4px;padding:0 12px;border:1px solid #55524c;background:none;color:#ECE8E0;font:inherit}button{min-height:44px;margin:14px 8px 0 0;padding:0 18px;border:1px solid #55524c;background:none;color:#ECE8E0;font:inherit;font-size:15px;cursor:pointer}
  button.go{background:#ECE8E0;color:#0B0B0A}.msg{color:#ECE8E0;font-weight:500}</style></head><body><main>${body}</main></body></html>`,
});

const handler: Handler = async (event) => {
  const secret = process.env.DECIDE_SECRET || "";
  const given = Buffer.from(event.queryStringParameters?.k || "");
  const want = Buffer.from(secret);
  if (!secret || given.length !== want.length || !timingSafeEqual(given, want)) return html("<h1>This link is not valid.</h1>", 403);

  const store = openStore(event);
  let msg = "";
  const loaded = await loadPartners(event);
  let rows = await listFounders(store);

  if (event.httpMethod === "POST") {
    const raw = event.isBase64Encoded ? Buffer.from(event.body || "", "base64").toString("utf8") : event.body || "";
    const f = new URLSearchParams(raw);
    if (f.has("associate")) {
      msg = loaded ? await saveAssociate(store, f) : "Nothing changed. The list of associates could not be read. Try again.";
    } else {
    const stage = f.get("stage") as Stage;
    const row = rows.find((r) => r.partner === f.get("partner") && r.id === f.get("id"));
    if (!row || !STAGES.includes(stage) || !nextStages(row.stages).includes(stage)) {
      msg = "Nothing changed. That was already done, or the page was out of date.";
    } else {
      msg = await act(store, row, stage);
      if (!msg) {
        /* Shown straight away: a fresh list can be up to a minute behind. */
        row.stages[stage] = new Date().toISOString();
        msg = `${row.name}: ${labelFor(stage, row)}. Saved.`;
        const partner = PARTNERS.find((p) => p.slug === row.partner);
        const m = partner ? stageEmail(stage, row, partner) : null;
        if (stage === "approved") {
          const c = (await contactIds(store, [row])).get(`${row.partner}/${row.id}`);
          const mail = c && founderApproved(row, partner || { slug: row.partner, name: row.partner }, c);
          msg += mail && (await sendEmail(event, row.email, mail.subject, mail.body)) ? ` The payment link is on its way to ${row.email}.` : " The payment link did NOT send. Send it yourself, it is below.";
        }
        if (m && partner?.email) {
          msg += (await sendEmail(event, partner.email, m.subject, m.body)) ? ` ${partner.name} has been emailed.` : ` The email to ${partner.name} FAILED, tell them yourself.`;
        } else if (m) {
          msg += ` No email on file for ${partner?.name || row.partner}, so tell them yourself.`;
        }
      }
      rows = [...rows];
    }
    }
  }

  const contacts = await contactIds(store, rows);
  const list = rows.map((r) => {
    const c = contacts.get(`${r.partner}/${r.id}`);
    const partner = PARTNERS.find((p) => p.slug === r.partner)?.name || r.partner;
    const buttons = nextStages(r.stages).map((s) =>
      `<form method="POST"><input type="hidden" name="partner" value="${esc(r.partner)}"><input type="hidden" name="id" value="${esc(r.id)}"><button class="${s === "approved" ? "go" : ""}" name="stage" value="${s}">${labelFor(s, r)}</button></form>`).join("");
    return `<section><h2>${esc(r.name)}, ${esc(r.company)}</h2><p><b>${statusOf(r.stages)}</b>${r.reward === "day" ? ` | ${r.stages["commission-paid"] ? "Credit used" : r.stages.paid ? "Credit banked, no cash owed" : "Wants a credit, not cash"}` : r.stages.paid ? ` | Commission ${r.stages["commission-paid"] ? "paid" : "owed"}` : ""} | from ${esc(partner)}, ${r.at.slice(0, 10)}</p>
      <p>${esc(r.email)} | ${esc(r.website)}</p><p>Revenue: ${esc(r.revenue)} | Average deal: ${esc(r.dealSize)}</p><p>Why: ${esc(r.why)}</p>${r.flags?.length ? `<p>Not ticked on the checklist: ${esc(r.flags.join(", "))}</p>` : ""}
      ${c ? `<p><a href="${esc(contactUrl(c))}">Open in GoHighLevel</a></p>` : ""}
      ${c && r.stages.approved && !r.stages.paid && !r.stages.declined ? `<p>Their $10,000 + GST payment link:<br><b>${esc(payLink(c))}</b></p>` : ""}${buttons}</section>`;
  }).join("");

  const seen = await visitSummary(store).catch(() => new Map<string, string>());
  const links = PARTNERS.map((p) => `<p><b>${esc(p.name)}</b>${p.test ? " (test)" : ""}<br>${esc(p.email || "No email on file")}<br>${esc(hubLink(p.slug))}</p><p>${esc(seen.get(p.slug) || "Not opened yet.")}</p><form method="POST"><input type="hidden" name="slug" value="${esc(p.slug)}"><button name="associate" value="${p.test ? "live" : "test"}">${p.test ? "Test is done, make it real" : "Make this a test"}</button></form>`).join("");
  const add = `<section><h2>Add an associate</h2><p>This makes their private link. It does not email them, so send them the link and the password: Chosen.</p><form method="POST" class="add"><label>Full name<input name="name" required maxlength="80"></label><label>Email<input name="email" type="email" required maxlength="200"></label><label>A personal line for their letter (optional)<input name="line" maxlength="300"></label><label class="tick"><input type="checkbox" name="test" value="1"> This is a test</label><button class="go" name="associate" value="add">Add them</button></form></section>`;
  return html(`<h1>Partner submissions</h1>${msg ? `<p class="msg" role="status">${esc(msg)}</p>` : ""}${list || "<section><p>No founders submitted yet.</p></section>"}<section><h2>Partner links</h2>${links || "<p>No partners added yet.</p>"}</section>${add}`);
};

/* Adds an associate, or turns their test on and off. Returns what to tell Sean. */
async function saveAssociate(store: ReturnType<typeof openStore>, f: URLSearchParams): Promise<string> {
  const what = f.get("associate");
  if (what === "add") {
    const name = (f.get("name") || "").trim().replace(/\s+/g, " ").slice(0, 80);
    const email = (f.get("email") || "").trim().toLowerCase().slice(0, 200);
    const line = (f.get("line") || "").trim().slice(0, 300);
    const slug = name.normalize("NFD").toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/[ -]+/g, "-").slice(0, 40);
    if (slug.length < 2 || !/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(email)) return "Not added. Check the name and the email.";
    if (PARTNERS.some((p) => p.slug === slug)) return `Not added. ${name} is already on the list.`;
    const p: Partner = { slug, name, email, ...(line && { line }), ...(f.get("test") && { test: true }) };
    await store.setJSON(`p/${slug}`, p);
    putPartner(p);
    return `${name} is added. Their link is below. It can take a minute to open.`;
  }
  const p = PARTNERS.find((x) => x.slug === f.get("slug"));
  if (!p || (what !== "test" && what !== "live")) return "Nothing changed. The page was out of date.";
  const next: Partner = { ...p, test: what === "test" };
  await store.setJSON(`p/${p.slug}`, next);
  putPartner(next);
  return next.test ? `${p.name} is now a test.` : `${p.name} is now real. Nothing says test any more.`;
}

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
async function act(store: ReturnType<typeof openStore>, row: Row, stage: Stage): Promise<string> {
  const token = process.env.GHL_TOKEN;
  const location = process.env.GHL_LOCATION_ID;
  const mine = [PARTNER_DAY_TAG, partnerTag(row.partner)];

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
