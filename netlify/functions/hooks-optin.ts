import type { Handler } from "@netlify/functions";
import { contactUrl, findOrCreateByEmail } from "./_ghl";

/*
  /hooks lead magnet (Sean, 12 Dec 2026: "turn the hooks video in
  contentengine.live into a lead magnet"). Training 05 Hooks That Convert.

  Name and email in, one GHL contact tagged lead-magnet-hooks, one Slack line.
  Always answers ok so the video unlocks even when GHL is down: a person who
  gave their email should never be stuck behind a broken form. A failed save
  says so in Slack instead.
*/

const headers = { "Content-Type": "application/json" };
const ok = { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
const TAGS = ["lead-magnet", "lead-magnet-hooks"];

async function slack(text: string): Promise<void> {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return;
  await fetch(url, { method: "POST", headers, body: JSON.stringify({ text }) }).catch(() => {});
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ error: "POST only" }) };

  let b: any = {};
  try { b = JSON.parse(event.body || "{}"); } catch { /* empty */ }
  const email = String(b.email || "").trim().toLowerCase();
  const name = String(b.name || "").trim().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "email" }) };
  }
  if (b.team) return ok;

  const token = process.env.GHL_TOKEN;
  const location = process.env.GHL_LOCATION_ID;
  const [firstName, ...rest] = name.split(/\s+/);
  const id = token && location
    ? await findOrCreateByEmail(token, location, email, { firstName: firstName || undefined, lastName: rest.join(" ") || undefined, tags: TAGS })
    : null;

  await slack(
    `*New lead magnet signup: Hooks That Convert*\n${name || "(no name)"} - ${email}\n` +
      (id ? `<${contactUrl(id)}|Open in GHL> (tagged lead-magnet-hooks)` : "Not saved to GHL. Add them by hand.")
  );
  return ok;
};
