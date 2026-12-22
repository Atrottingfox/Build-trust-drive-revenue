import type { Handler } from "@netlify/functions";
import { connectLambda, getStore } from "@netlify/blobs";
import { addTags, contactUrl, findOrCreateByEmail, GHL_API, GHL_VERSION } from "./_ghl";

/*
  Every lead magnet page (src/pages/LeadMagnet.tsx, config in src/content/lead-magnets.ts).
  Sean, 12 Dec 2026: "complete and absolute tracking built out properly".

  Two kinds of call:

  optin   name + email + first/last touch. One GHL contact, tagged lead-magnet and
          lead-magnet-<slug> (plus src-<utm_source> when there is one), with a note
          holding the full attribution. One Slack line in #applications.
          Always answers ok so the video opens even when GHL is down; a failed save
          says so in Slack instead.

  interest sent when an unlocked lead clicks a card or chapter (Sean, 12 Dec, his BANT
          note: "tag each video for what he's inside and if someone clicks we send them an
          automated follow up in 24 hours"). Tag interest-<slug>-<topic>. GHL sends the email.

  watch   sent by the player at 25/50/75/100% and when the page is left. Adds
          <slug>-watched-25/50/75/100 tags (so GHL workflows can follow up on how far
          they got) and, on leave, one Slack line: how long they watched and how far.

  Only slugs listed in MAGNETS are accepted, so the endpoint cannot be used to tag
  contacts with anything else. No new env vars (the site is at Netlify's 4KB limit).
*/

const MAGNETS: Record<string, string> = {
  hooks: "Hooks That Convert",
  "events-playbook": "The Events Playbook",
  "content-formats": "Content Formats",
  "story-sequences": "Instagram Story Sequences",
  "case-studies": "Case Study Videos That Convert",
  "stealing-ideas": "Stealing Ideas Effectively",
  positioning: "Positioning, Values and Differentiation",
  "content-archetype": "Content Archetype",
  "format-picker": "Format Picker",
};

const headers = { "Content-Type": "application/json" };
const reply = (code: number, body: unknown) => ({ statusCode: code, headers, body: JSON.stringify(body) });
const clean = (v: unknown, max = 120) => String(v ?? "").replace(/[<>&*_`~|]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
const tagSafe = (v: unknown) => clean(v, 40).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");

async function slack(text: string): Promise<void> {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return;
  await fetch(url, { method: "POST", headers, body: JSON.stringify({ text }) }).catch(() => {});
}

function where(h: Record<string, string | undefined>): string {
  try {
    const geo = JSON.parse(Buffer.from(h["x-nf-geo"] || "", "base64").toString("utf8"));
    return [geo?.city, geo?.subdivision?.code, geo?.country?.code].filter(Boolean).join(", ");
  } catch {
    return "";
  }
}

function device(ua: string): string {
  if (/iPhone/i.test(ua)) return "iPhone";
  if (/iPad/i.test(ua)) return "iPad";
  if (/Android/i.test(ua)) return "Android";
  if (/Macintosh/i.test(ua)) return "Mac";
  if (/Windows/i.test(ua)) return "Windows";
  return "";
}

const mins = (s: number) => (s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`);

/* "instagram / reel / dec-launch" or the referrer or "direct". */
function touch(t: any): string {
  if (!t || typeof t !== "object") return "unknown";
  const utm = [t.utm_source, t.utm_medium, t.utm_campaign].filter(Boolean).map((x: unknown) => clean(x, 60)).join(" / ");
  const click = t.fbclid ? " (Meta ad click)" : t.gclid ? " (Google ad click)" : "";
  return (utm || (t.referrer ? clean(t.referrer, 100) : "direct")) + click;
}
const day = (iso: unknown) => {
  const d = new Date(String(iso || ""));
  return isNaN(+d) ? "" : d.toLocaleString("en-AU", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Australia/Brisbane" });
};

async function note(token: string, contactId: string, body: string): Promise<void> {
  await fetch(`${GHL_API}/contacts/${contactId}/notes`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, Version: GHL_VERSION, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ body }),
  }).catch(() => {});
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") return reply(405, { error: "POST only" });

  let b: any = {};
  try { b = JSON.parse(event.body || "{}"); } catch { /* empty */ }
  const slug = String(b.slug || "");
  const magnet = MAGNETS[slug];
  if (!magnet) return reply(400, { error: "slug" });

  const email = String(b.email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, { error: "email" });
  if (b.team) return reply(200, { ok: true, skipped: "team" });

  const token = process.env.GHL_TOKEN;
  const location = process.env.GHL_LOCATION_ID;
  const name = clean(b.name, 80);
  const [firstName, ...rest] = name.split(/\s+/).filter(Boolean);
  const h = event.headers as Record<string, string | undefined>;
  const place = where(h);
  const dev = device(h["user-agent"] || "");

  if (b.kind === "interest") {
    const topic = tagSafe(b.topic);
    if (token && location && topic) await findOrCreateByEmail(token, location, email, { tags: [`interest-${slug}-${topic}`] });
    return reply(200, { ok: true });
  }

  if (b.kind === "watch") {
    const watched = Math.max(0, Math.round(Number(b.watched) || 0));
    const pct = Math.max(0, Math.min(100, Math.round(Number(b.percent) || 0)));
    const duration = Math.round(Number(b.duration) || 0);
    const marks = [25, 50, 75, 100].filter((m) => pct >= m);
    let id: string | null = null;
    if (token && location && marks.length) {
      id = await findOrCreateByEmail(token, location, email, { tags: marks.map((m) => `${slug}-watched-${m}`) });
    }
    if (b.final && watched >= 20) {
      await slack(
        `*${magnet}: ${name || email} watched ${mins(watched)}*${duration ? ` of ${mins(duration)}` : ""}, got to ${pct}%` +
          `${b.ended ? ", watched to the end" : ""}${b.returning ? " (came back)" : ""}` +
          `${[dev, place].filter(Boolean).length ? `\n${[dev, place].filter(Boolean).join(", ")}` : ""}` +
          (id ? `\n<${contactUrl(id)}|Open in GHL>` : "")
      );
    }
    return reply(200, { ok: true });
  }

  /* optin */
  const first = b.attribution?.first;
  const last = b.attribution?.last;
  const tags = ["lead-magnet", `lead-magnet-${slug}`];
  const src = tagSafe(last?.utm_source || first?.utm_source);
  if (src) tags.push(`src-${src}`);

  const id = token && location
    ? await findOrCreateByEmail(token, location, email, { firstName: firstName || undefined, lastName: rest.join(" ") || undefined, tags })
    : null;
  if (id && token) {
    /* Tags again: findOrCreateByEmail only tags on the paths it takes, this makes sure. */
    await addTags(token, id, tags).catch(() => {});
    const lines = [
      `Lead magnet: ${magnet} (${day(new Date().toISOString())})`,
      `Signed up on: ${clean(b.page, 80) || "/"}${b.form ? ` (${clean(b.form, 40)} form)` : ""}`,
      `This visit came from: ${touch(last)}`,
      `First found us: ${touch(first)}${first?.at ? ` on ${day(first.at)}` : ""}, landed ${clean(first?.landing, 100) || "?"}`,
      first?.utm_content || last?.utm_content ? `Ad / post: ${clean(last?.utm_content || first?.utm_content)}` : "",
      first?.utm_term || last?.utm_term ? `Term: ${clean(last?.utm_term || first?.utm_term)}` : "",
      `Device: ${[dev, place].filter(Boolean).join(", ") || "unknown"}`,
      b.secondsOnPage ? `Time on page before signing up: ${mins(Math.round(Number(b.secondsOnPage) || 0))}` : "",
    ].filter(Boolean);
    await note(token, id, lines.join("\n"));
  }

  /* For lead-magnet-sweep: 24 hours on, no play means <slug>-not-watched-24h. */
  if (id) {
    try {
      connectLambda(event as any);
      await getStore("lead-magnets").setJSON(`${slug}:${id}`, { slug, id, email, at: Date.now() });
    } catch (err) {
      console.error("lead-magnet: sweep record failed", err);
    }
  }

  await slack(
    `*New lead magnet signup: ${magnet}*${b.returning ? " (signed up again)" : ""}\n${name || "(no name)"} - ${email}\n` +
      `*This visit came from:* ${touch(last)}\n*First found us:* ${touch(first)}${first?.at ? ` (${day(first.at)})` : ""}\n` +
      `${[dev, place].filter(Boolean).join(", ")}\n` +
      (id ? `<${contactUrl(id)}|Open in GHL> (tagged ${tags.join(", ")})` : ":warning: Not saved to GHL. Add them by hand.")
  );
  return reply(200, { ok: true, id });
};
