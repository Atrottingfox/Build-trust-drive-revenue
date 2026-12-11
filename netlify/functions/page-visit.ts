import type { Handler } from "@netlify/functions";
import { getContact } from "./_ghl";
import { isVideoPath } from "../../src/lib/videoPath";

/*
  Posts visits to unlisted client pages into Slack. Called by usePageVisits,
  which SEO switches on for every noIndex page.

  One line when somebody opens a page, one when they leave saying how long they
  were on it, how far down they got and what they clicked. The location is
  there because most of these pages have no contact id, and "Gold Coast,
  iPhone" next to a client in Melbourne is how a team visit gets told apart.

  Deliberately not authenticated, same as track-hub: the page has to be able to
  call it, and all it can do is post a line to Slack. Inputs are checked and
  trimmed so it cannot be used to post anything else.

  Env:
    SLACK_WEBHOOK_VISITS   optional, its own channel. Falls back to SLACK_WEBHOOK_URL.
*/

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

const clean = (v: unknown, max: number) =>
  String(v ?? "")
    .replace(/[<>&*_`~|]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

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

function duration(s: number): string {
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
}

const ROBOT_TOWNS = new Set([
  // Meta data centres
  "prineville", "forest city", "altoona", "fort worth", "luleå", "lulea", "clonee", "odense",
  "los lunas", "papillion", "henrico", "sandston", "new albany", "huntsville", "eagle mountain",
  "dekalb", "gallatin", "stanton springs", "jeffersonville",
  // Google data centres
  "north charleston", "moncks corner", "council bluffs", "the dalles", "lenoir", "pryor",
]);

const handler: Handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  /* Sean, 11 Dec: "push a test". Opening this address with ?test posts one
     fixed line to the visits channel and says whether Slack took it. It can
     post nothing else, and it names which webhook is in use, never its value. */
  if (event.httpMethod === "GET" && event.queryStringParameters && "test" in event.queryStringParameters) {
    const hook = process.env.SLACK_WEBHOOK_VISITS || process.env.SLACK_WEBHOOK_URL;
    const which = process.env.SLACK_WEBHOOK_VISITS ? "SLACK_WEBHOOK_VISITS" : process.env.SLACK_WEBHOOK_URL ? "SLACK_WEBHOOK_URL" : "none";
    if (!hook) return { statusCode: 200, headers, body: JSON.stringify({ configured: false, webhook: which }) };
    let slack = "no answer";
    try {
      const r = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: "[test] Video page visit alerts are connected. This is where they arrive." }),
      });
      slack = `${r.status} ${(await r.text()).slice(0, 60)}`;
    } catch (e) {
      slack = `failed: ${String((e as Error)?.message || e).slice(0, 60)}`;
    }
    return { statusCode: 200, headers, body: JSON.stringify({ configured: true, webhook: which, slack }) };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  let b: Record<string, any>;
  try {
    b = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false }) };
  }

  const path = clean(b.path, 80);
  if (!/^\/[a-z0-9\-/]*$/i.test(path)) return { statusCode: 400, headers, body: JSON.stringify({ ok: false }) };

  const url = process.env.SLACK_WEBHOOK_VISITS || process.env.SLACK_WEBHOOK_URL;
  if (!url) return { statusCode: 200, headers, body: JSON.stringify({ ok: false, configured: false }) };

  /* A contact id in the link names the person. Without one, the page title does. */
  let who = "";
  const contactId = clean(b.contactId, 40);
  if (contactId && process.env.GHL_TOKEN) {
    const c = await getContact(process.env.GHL_TOKEN, contactId);
    who = clean([c?.firstName, c?.lastName].filter(Boolean).join(" "), 60);
  }
  /* A personal link (?for=jane-smith) names the visit when there is no contact id. */
  if (!who && b.forName) who = clean(String(b.forName).replace(/[-_+]/g, " "), 60);

  const page = `authorityengine.com.au${path}`;
  const title = clean(b.title, 80);
  const visit = clean(b.visitId, 12);
  const tag = b.team ? "[team] " : "";
  /* Sean, 25 Nov: returning visitors, ad source, and the Clarity tag to find the recording. */
  const n = Math.max(0, Math.min(9999, Number(b.visitNumber) || 0));
  const nth = n > 1 ? `, ${n}${n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : n % 10 === 1 && n % 100 !== 11 ? "st" : "th"} visit` : n === 1 ? ", first visit" : "";
  const utm = clean(b.utm, 120);
  const remembered = b.remembered ? " (remembered from an earlier link)" : "";
  const from = [where(event.headers), device(event.headers["user-agent"] || "")].filter(Boolean).join(", ");

  /* Sean, 11 Dec: "make sure any notifications that are me going on page aren't
     included". A browser marked with ?team posts nothing. Neither do the robots
     that open a link when it is sent in WhatsApp, Instagram, Messenger or Gmail:
     they come from Meta's and Google's data centre towns, sit 0 to 10 seconds,
     and never press play. */
  if (b.team) return { statusCode: 200, headers, body: JSON.stringify({ ok: true, skipped: "team" }) };
  const city = where(event.headers).split(",")[0].trim().toLowerCase();
  if (ROBOT_TOWNS.has(city)) return { statusCode: 200, headers, body: JSON.stringify({ ok: true, skipped: "robot" }) };

  let text: string;
  const v = b.video;
  if (b.kind === "summary" && isVideoPath(path) && v && typeof v === "object") {
    /* Sean, 10 Dec: one line per video page visit. Name, how much, what speed. */
    const num = (x: unknown, max: number) => Math.max(0, Math.min(max, Number(x) || 0));
    const total = num(v.duration, 36000);
    const watched = Math.min(num(v.watched, 36000), total || 36000);
    const furthest = Math.min(num(v.furthest, 36000), total || 36000);
    const seconds = num(b.seconds, 86400);
    const speedList = (Array.isArray(v.speeds) ? v.speeds : [])
      .map((x: unknown) => num(x, 4))
      .filter((x: number) => x > 0)
      .slice(0, 6);
    const rate = num(v.rate, 4) || 1;
    const name = title && title !== "Video" ? title : page;
    const pct = (s: number) => (total ? Math.round((s / total) * 100) : 0);
    const watchedPart = !v.started && !watched
      ? "opened their video page and did NOT press play"
      : v.ended
        ? `watched to the END: ${duration(watched)} of ${duration(total)} (${pct(watched)}%)`
        : `watched ${duration(watched)} of ${duration(total)} (${pct(watched)}%), got as far as ${pct(furthest)}%`;
    const speedPart = !v.started && !watched
      ? ""
      : speedList.some((x: number) => x !== 1)
        ? `, speed ${rate}x (tried ${[...new Set(speedList)].sort().map((x) => `${x}x`).join(", ")})`
        : ", at 1x";
    text =
      `${tag}${name} ${watchedPart}${speedPart}. ${duration(seconds)} on the page` +
      nth +
      (from ? `, from ${from}` : "") +
      ` (visit ${visit})`;
  } else if (b.kind === "summary") {
    const seconds = Math.max(0, Math.min(86400, Number(b.seconds) || 0));
    const scroll = Math.max(0, Math.min(100, Number(b.scroll) || 0));
    const clicks = (Array.isArray(b.clicks) ? b.clicks : [])
      .slice(0, 20)
      .map((c: unknown) => clean(c, 60))
      .filter(Boolean);
    text =
      `${tag}${who || page}: ${duration(seconds)} on the page, scrolled ${scroll}%` +
      (clicks.length ? `, clicked: ${clicks.map((c: string) => `"${c}"`).join(", ")}` : ", no clicks") +
      ` (visit ${visit}, Clarity tag visit=${visit})`;
  } else {
    const ref = clean(b.referrer, 120);
    text =
      `${tag}${who ? `${who}${remembered} opened ` : "Opened "}${page}` +
      (title ? ` (${title})` : "") +
      nth +
      (from ? `, from ${from}` : "") +
      (ref && !ref.includes("authorityengine.com.au") ? `, via ${ref}` : "") +
      (utm ? `, ad: ${utm}` : "") +
      ` (visit ${visit})`;
  }

  try {
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
  } catch {
    /* a missed line is not worth an error on somebody's page */
  }

  return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
};

export { handler };
