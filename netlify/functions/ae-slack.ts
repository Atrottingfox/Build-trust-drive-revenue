import type { Handler } from "@netlify/functions";
import { createHmac, timingSafeEqual } from "node:crypto";
import { GHL_API, GHL_VERSION, contactUrl } from "./_ghl";
import { accessToken, listInstallEvents } from "./_google";
import { toDateStr, toUtcIso, addDays } from "./_cadence";

/*
  Ask the system a question in Slack and get the live answer.

  Every bug found in this funnel over the past week was correctly logged by the
  code that hit it, and every one of them was still found by hand, hours later,
  by opening a terminal. The information existed. Nobody could reach it without
  being a developer, which means in practice only one person could reach it, and
  only when sitting down to look.

  So the same questions get a door that an operator can open from a phone:

    /ae                     what this can answer
    /ae who                 everybody in the 90 Day Install, and where they are
    /ae status <name>       one person, end to end, with their money and calls
    /ae money               every second instalment and what Stripe thinks of it
    /ae calls               what is on the calendar for the next fortnight
    /ae health              the same checks the hourly job runs

  Read only, deliberately. Nothing here tags, charges, cancels or emails. A tool
  that answers questions can be handed to somebody on their first day; a tool
  that also acts cannot. The things that act already have their own gated pages.

  Answers post back through Slack's response_url rather than being returned
  directly, so a slow upstream shows a late answer instead of a timeout. Slack
  gives a synchronous reply three seconds and GoHighLevel alone can eat that.

  Setup: api.slack.com > your app > Slash Commands > /ae pointing at
    https://authorityengine.com.au/.netlify/functions/ae-slack
  then the app's Signing Secret into SLACK_SIGNING_SECRET.
*/

const TZ = "Australia/Brisbane";

/*
  The chain, in the order somebody moves through it. Written as pairs rather
  than a lookup because the order is the point: the last tag somebody carries is
  where they actually are, and reading the list backwards gives that for free.
*/
const CHAIN: Array<[tag: string, meaning: string]> = [
  ["applied", "Applied"],
  ["invited", "Invited to a Brand Day"],
  ["brand-day-paid", "Brand Day paid"],
  ["brand-day-confirmed", "Brand Day booked and paid"],
  ["install-invited", "Invited into the 90 Day Install"],
  ["install-signed", "Signed the agreement"],
  ["step-2-paid", "First $5,000 paid"],
  ["install-slot-booked", "Calls booked"],
  ["install-payment-2-paid", "Second $5,000 paid, engagement paid in full"],
];

/* Things that are true regardless of how far along somebody is, and that
   change what you should do about them. Reported separately from the chain. */
const FLAGS: Array<[tag: string, meaning: string]> = [
  ["install-payment-failed", ":rotating_light: second payment failed"],
  ["install-parted-ways", "parted ways at day 30, second instalment voided"],
  ["install-no-operator", "no operator named yet"],
  ["prep-not-submitted", "prep form outstanding"],
  ["healthcheck-failed", "this is a health check contact, not a real person"],
];

const money = (cents: number, currency = "aud") =>
  (cents / 100).toLocaleString("en-AU", {
    style: "currency",
    currency: (currency || "aud").toUpperCase(),
    maximumFractionDigits: 0,
  });

const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-AU", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: TZ,
  });

const at = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-AU", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  });

/* Calendar events carry no title worth reading, so build one from what they do
   carry: a board call, or which week of the cadence this is. */
const callLabel = (e: { board: boolean; week: string }): string =>
  e.board ? "Content Board" : e.week ? `week ${e.week}` : "call";

const nameOf = (c: any): string =>
  [c?.firstName, c?.lastName].filter(Boolean).join(" ").trim() ||
  c?.contactName ||
  c?.email ||
  c?.id ||
  "Unnamed";

/*
  Slack signs every request. Without checking it this endpoint would answer
  anybody who found the URL, and what it answers with is a list of clients, what
  they have paid and what they have not. Same construction as Stripe's: a
  timestamped HMAC over the raw body, with a replay window.
*/
function verifySlack(raw: string, ts: string | undefined, sig: string | undefined, secret: string): boolean {
  if (!ts || !sig) return false;
  if (Math.abs(Date.now() / 1000 - parseInt(ts, 10)) > 300) return false;
  const expected = `v0=${createHmac("sha256", secret).update(`v0:${ts}:${raw}`).digest("hex")}`;
  const a = Buffer.from(expected);
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

/* Never throws. An answer that cannot be posted is a log line, not a crash:
   Slack would retry the whole command and ask everything twice. */
async function reply(responseUrl: string, text: string): Promise<void> {
  try {
    await fetch(responseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ response_type: "in_channel", text }),
    });
  } catch (err) {
    console.error("ae-slack: could not post the answer", err);
  }
}

const ghlAuth = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Version: GHL_VERSION,
  "Content-Type": "application/json",
  Accept: "application/json",
});

/* Everybody carrying a given tag. Returns an empty list rather than throwing,
   because one failed lookup should shrink the answer, not delete it. */
async function byTag(token: string, locationId: string, tag: string): Promise<any[]> {
  try {
    const res = await fetch(`${GHL_API}/contacts/search`, {
      method: "POST",
      headers: ghlAuth(token),
      body: JSON.stringify({
        locationId,
        pageLimit: 100,
        filters: [{ field: "tags", operator: "contains", value: tag }],
      }),
    });
    if (!res.ok) {
      console.error(`ae-slack: search for ${tag} returned ${res.status}`);
      return [];
    }
    return (await res.json())?.contacts || [];
  } catch (err) {
    console.error(`ae-slack: search for ${tag} failed`, err);
    return [];
  }
}

/* Where somebody is, and anything true about them that changes what to do. */
function stageOf(tags: string[]): { stage: string; flags: string[] } {
  const stage =
    [...CHAIN].reverse().find(([t]) => tags.includes(t))?.[1] || "Started an application";
  const flags = FLAGS.filter(([t]) => tags.includes(t)).map(([, m]) => m);
  return { stage, flags };
}

/*
  Stripe's view of the second instalments. One call: the list endpoint carries
  the customer's name and email on each invoice, so naming somebody costs
  nothing extra.
*/
async function invoices(secret: string): Promise<any[]> {
  try {
    const res = await fetch("https://api.stripe.com/v1/invoices?limit=100", {
      headers: { Authorization: `Bearer ${secret}` },
    });
    if (!res.ok) {
      console.error("ae-slack: Stripe returned", res.status);
      return [];
    }
    return (await res.json())?.data || [];
  } catch (err) {
    console.error("ae-slack: Stripe unreachable", err);
    return [];
  }
}

/* What Stripe's status word means for whether the money is coming. */
function invoiceLine(inv: any): string {
  const who = inv?.customer_name || inv?.customer_email || inv?.customer || "unnamed";
  const amount = money(inv?.amount_due ?? inv?.total ?? 0, inv?.currency);
  const finalises = inv?.automatically_finalizes_at
    ? day(new Date(inv.automatically_finalizes_at * 1000).toISOString())
    : null;

  switch (inv?.status) {
    case "paid":
      return `  • *${who}* ${amount} :white_check_mark: paid`;
    case "draft":
      return finalises
        ? `  • *${who}* ${amount} waiting, charges itself on ${finalises}`
        : `  • *${who}* ${amount} :warning: draft with no finalise date, so it will never charge on its own`;
    case "open":
      return `  • *${who}* ${amount} :hourglass: finalised and unpaid${
        inv?.hosted_invoice_url ? ` <${inv.hosted_invoice_url}|invoice>` : ""
      }`;
    case "uncollectible":
      return `  • *${who}* ${amount} :rotating_light: Stripe has given up, this is not arriving on its own`;
    case "void":
      return `  • *${who}* ${amount} voided`;
    default:
      return `  • *${who}* ${amount} ${inv?.status}`;
  }
}

/* ------------------------------------------------------------------ */

const HELP = [
  "*What I can tell you*",
  "`/ae who` everybody in the 90 Day Install and where they have got to",
  "`/ae status <name or email>` one person end to end, money and calls included",
  "`/ae money` every second instalment and whether Stripe will actually collect it",
  "`/ae calls` what is on the calendar for the next fortnight",
  "`/ae health` the same checks the hourly job runs",
  "",
  "_Read only. Nothing here tags, charges or emails anybody._",
].join("\n");

async function answerWho(token: string, locationId: string): Promise<string> {
  /* Four searches rather than one, because somebody who came in through the
     warm Fast Lane never gets install-invited and would be invisible. */
  const lists = await Promise.all(
    ["install-invited", "install-signed", "step-2-paid", "install-slot-booked"].map((t) =>
      byTag(token, locationId, t)
    )
  );

  const seen = new Map<string, any>();
  for (const c of lists.flat()) if (c?.id && !seen.has(c.id)) seen.set(c.id, c);

  const people = [...seen.values()].filter((c) => !(c.tags || []).includes("healthcheck-failed"));
  if (!people.length) return "Nobody is in the 90 Day Install yet.";

  /* Grouped by stage, because the useful question is never "who exists", it is
     "who is stuck", and stuck shows up as a pile at one stage. */
  const groups = new Map<string, string[]>();
  for (const c of people) {
    const { stage, flags } = stageOf(c.tags || []);
    const line = `  • <${contactUrl(c.id)}|${nameOf(c)}>${flags.length ? ` (${flags.join(", ")})` : ""}`;
    groups.set(stage, [...(groups.get(stage) || []), line]);
  }

  const ordered = CHAIN.map(([, meaning]) => meaning).filter((m) => groups.has(m));
  return [
    `*${people.length} in the 90 Day Install*`,
    ...ordered.flatMap((stage) => [`*${stage}*`, ...(groups.get(stage) || [])]),
  ].join("\n");
}

async function answerStatus(token: string, locationId: string, query: string): Promise<string> {
  if (!query) return "Give me a name or an email. `/ae status jane@example.com`";

  let found: any[] = [];
  try {
    const res = await fetch(
      `${GHL_API}/contacts/?locationId=${encodeURIComponent(locationId)}&query=${encodeURIComponent(query)}`,
      { headers: ghlAuth(token) }
    );
    if (res.ok) found = (await res.json())?.contacts || [];
  } catch (err) {
    console.error("ae-slack: contact lookup failed", err);
    return "GoHighLevel did not answer, so I cannot say where they are.";
  }

  if (!found.length) return `Nobody in GoHighLevel matches *${query}*.`;
  if (found.length > 1) {
    return [
      `${found.length} people match *${query}*. Try an email address:`,
      ...found.slice(0, 8).map((c) => `  • ${nameOf(c)} ${c.email ? `\`${c.email}\`` : ""}`),
    ].join("\n");
  }

  const c = found[0];
  const tags: string[] = c.tags || [];
  const { stage, flags } = stageOf(tags);
  const out = [`*${nameOf(c)}* <${contactUrl(c.id)}|open in GoHighLevel>`, `Stage: *${stage}*`];
  if (flags.length) out.push(...flags.map((f) => `:small_orange_diamond: ${f}`));

  /* What is left. The gap between where they are and where they should be is
     the only part of this anybody acts on. */
  const next = CHAIN.findIndex(([, m]) => m === stage);
  const outstanding = CHAIN.slice(next + 1).map(([, m]) => m);
  if (outstanding.length) out.push(`Still to happen: ${outstanding.join(", ")}`);

  /* Their money, if Stripe knows them. */
  const secret = process.env.STRIPE_SECRET_KEY;
  if (secret && c.email) {
    const theirs = (await invoices(secret)).filter(
      (i) => (i?.customer_email || "").toLowerCase() === String(c.email).toLowerCase()
    );
    if (theirs.length) out.push("", "*Stripe*", ...theirs.map(invoiceLine));
  }

  /* Their calls, if any are on the calendar. */
  try {
    const gtoken = await accessToken();
    const today = toDateStr(new Date());
    const events = await listInstallEvents(gtoken, toUtcIso(today, 0), toUtcIso(addDays(today, 120), 0));
    const theirs = events
      .filter((e) => e.client === c.id || (e.clientName || "").toLowerCase() === nameOf(c).toLowerCase())
      .slice(0, 6);
    out.push(
      "",
      "*Calendar*",
      theirs.length
        ? theirs.map((e) => `  • ${day(e.startLocal)} ${at(e.startLocal)} ${callLabel(e)}`).join("\n")
        : "  • Nothing booked."
    );
  } catch (err) {
    console.error("ae-slack: calendar unreachable", err);
    out.push("", "_Could not reach the calendar._");
  }

  return out.join("\n");
}

async function answerMoney(): Promise<string> {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return "STRIPE_SECRET_KEY is not set on this site, so I cannot ask Stripe anything.";

  const all = await invoices(secret);
  /* Only the second instalments. verify-payment stamps the session id on every
     one it raises, which is the one thing that separates them from anything
     else on the account. */
  const seconds = all.filter((i) => i?.metadata?.install_2_session);
  if (!seconds.length) {
    return all.length
      ? `Stripe has ${all.length} invoices but none of them are second instalments. Nobody has reached day one of an install yet.`
      : "Stripe has no invoices at all.";
  }

  const rank: Record<string, number> = { uncollectible: 0, open: 1, draft: 2, paid: 3, void: 4 };
  const sorted = seconds.sort((a, b) => (rank[a.status] ?? 9) - (rank[b.status] ?? 9));

  const owing = sorted
    .filter((i) => i.status !== "paid" && i.status !== "void")
    .reduce((sum, i) => sum + (i.amount_due ?? 0), 0);

  return [
    `*Second instalments* (${seconds.length})`,
    ...sorted.map(invoiceLine),
    "",
    owing
      ? `${money(owing)} still to come in.`
      : "Nothing outstanding. Every second instalment is settled or voided.",
  ].join("\n");
}

async function answerCalls(): Promise<string> {
  let events;
  try {
    const token = await accessToken();
    const today = toDateStr(new Date());
    events = await listInstallEvents(token, toUtcIso(today, 0), toUtcIso(addDays(today, 14), 0));
  } catch (err) {
    console.error("ae-slack: calendar unreachable", err);
    return "Could not reach Google Calendar.";
  }

  if (!events.length) return "Nothing on the calendar for the next fortnight.";

  const sorted = events.sort((a, b) => a.startLocal.localeCompare(b.startLocal));
  const out: string[] = [`*${sorted.length} calls in the next fortnight*`];
  let heading = "";
  for (const e of sorted) {
    const d = day(e.startLocal);
    if (d !== heading) {
      heading = d;
      out.push(`*${d}*`);
    }
    out.push(`  • ${at(e.startLocal)} *${e.clientName || e.client || "unnamed"}* ${callLabel(e)}`);
  }
  return out.join("\n");
}

async function answerHealth(): Promise<string> {
  /* Imported here rather than at the top because _health pulls in most of the
     estate, and every other command would pay for it on a cold start. */
  const { runChecks, summarise } = await import("./_health");
  const checks = await runChecks(false);
  const sum = summarise(checks);

  const bad = checks.filter((c) => !c.ok);
  return [
    sum.ok
      ? ":white_check_mark: *Everything is answering.*"
      : `:rotating_light: *${sum.failures} failing, ${sum.criticalFailures} of them critical.*`,
    /* Critical first. Something that costs money or loses an application is not
       the same kind of news as something merely worth knowing. */
    ...bad
      .sort((a, b) => Number(b.critical) - Number(a.critical))
      .map((c) => `  • ${c.critical ? ":rotating_light:" : ":small_orange_diamond:"} *${c.name}* ${c.detail || "failed"}`),
    "",
    `_${sum.total} checks run. This is the shallow pass, the same one the hourly job uses._`,
  ]
    .filter(Boolean)
    .join("\n");
}

/* ------------------------------------------------------------------ */

const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "POST only" };
  }

  const signing = process.env.SLACK_SIGNING_SECRET;
  if (!signing) {
    console.error("ae-slack: SLACK_SIGNING_SECRET not set, refusing everything.");
    return { statusCode: 200, body: "Not configured yet. Set SLACK_SIGNING_SECRET on the site." };
  }

  const raw = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : event.body || "";

  if (
    !verifySlack(
      raw,
      event.headers["x-slack-request-timestamp"],
      event.headers["x-slack-signature"],
      signing
    )
  ) {
    console.error("ae-slack: bad signature.");
    return { statusCode: 401, body: "" };
  }

  const form = new URLSearchParams(raw);
  const responseUrl = form.get("response_url") || "";
  const text = (form.get("text") || "").trim();
  const [word = "", ...rest] = text.split(/\s+/);
  const arg = rest.join(" ");

  const token = process.env.GHL_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID;

  let answer: string;
  try {
    switch (word.toLowerCase()) {
      case "who":
      case "clients":
        answer =
          token && locationId
            ? await answerWho(token, locationId)
            : "GoHighLevel is not configured on this site.";
        break;

      case "status":
      case "where":
        answer =
          token && locationId
            ? await answerStatus(token, locationId, arg)
            : "GoHighLevel is not configured on this site.";
        break;

      case "money":
      case "payments":
      case "stripe":
        answer = await answerMoney();
        break;

      case "calls":
      case "calendar":
      case "bookings":
        answer = await answerCalls();
        break;

      case "health":
      case "check":
        answer = await answerHealth();
        break;

      case "":
      case "help":
        answer = HELP;
        break;

      /* An unrecognised word is far more often somebody's name than a typo of a
         command, so try it as one before giving up. */
      default:
        answer =
          token && locationId
            ? await answerStatus(token, locationId, text)
            : HELP;
    }
  } catch (err) {
    console.error("ae-slack:", err);
    answer = `Something broke answering that. \`${String(err).slice(0, 200)}\``;
  }

  if (responseUrl) {
    await reply(responseUrl, answer);
    return { statusCode: 200, body: "" };
  }

  /* No response_url means this was not Slack, despite the signature. Answer
     inline rather than silently doing nothing. */
  return { statusCode: 200, body: answer };
};

export { handler };
