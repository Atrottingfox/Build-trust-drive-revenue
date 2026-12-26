import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mem = vi.hoisted(() => new Map<string, string>());
vi.mock("@netlify/blobs", () => ({
  connectLambda: () => {},
  getStore: (name: string) => ({
    get: async (k: string, o?: any) => { const v = mem.get(`${name}|${k}`) ?? null; return v && o?.type === "json" ? JSON.parse(v) : v; },
    set: async (k: string, v: string) => void mem.set(`${name}|${k}`, v),
    setJSON: async (k: string, v: unknown) => void mem.set(`${name}|${k}`, JSON.stringify(v)),
    list: async ({ prefix }: any) => ({ blobs: [...mem.keys()].filter((k) => k.startsWith(`${name}|${prefix}`)).map((k) => ({ key: k.slice(name.length + 1) })) }),
  }),
}));

import { PARTNERS } from "../netlify/functions/_partners";
import { hubFitBooked, hubKey, hubPaid } from "../netlify/functions/_partnerHub";
import { handler as hub } from "../netlify/functions/partner-hub";
import { handler as fitCall } from "../netlify/functions/fit-call";
import { handler as admin } from "../netlify/functions/partner-admin";

/* The Partner Hub (Sean, 25 Dec 2026), submission to commission paid. */

const founder = { name: "Sam Lee", company: "Lee Co", website: "lee.co", email: "sam@lee.co", revenue: "$300k", dealSize: "$8k", why: "Great results <b>", permission: true, flags: [] as string[] };
let tags: string[] = [];
let calls: { url: string; method: string; body: string }[] = [];
let ghlUp = true;

const mails = () => calls.filter((c) => c.url.includes("gmail.googleapis")).map((c) => {
  const mime = Buffer.from(JSON.parse(c.body).raw, "base64url").toString();
  return { to: /To: (.*)\r/.exec(mime)![1], body: Buffer.from(mime.split("\r\n\r\n")[1], "base64").toString() };
});
const slack = () => calls.filter((c) => c.url === "https://slack.test").map((c) => JSON.parse(c.body).text as string);
const post = async (f: unknown = founder, slug = "jane-citizen", key = hubKey(slug), terms: unknown = true) => {
  const r: any = await hub({ httpMethod: "POST", body: JSON.stringify({ slug, key, terms, founder: f }) } as any, {} as any);
  return { status: r.statusCode, ...JSON.parse(r.body) };
};
const view = async (slug = "jane-citizen", key = hubKey(slug)) => {
  const r: any = await hub({ httpMethod: "GET", queryStringParameters: { slug, key } } as any, {} as any);
  return { status: r.statusCode, ...JSON.parse(r.body) };
};
const press = async (stage: string, k = "s3cret") => {
  const id = [...mem.keys()].find((x) => x.includes("|f/jane-citizen/"))!.split("/")[2];
  const r: any = await admin({ httpMethod: "POST", queryStringParameters: { k }, body: `partner=jane-citizen&id=${id}&stage=${stage}` } as any, {} as any);
  return r as { statusCode: number; body: string };
};

beforeEach(() => {
  mem.clear(); mem.set("config|gmail-refresh", "r"); tags = []; calls = []; ghlUp = true;
  PARTNERS.push({ slug: "jane-citizen", name: "Jane Citizen", email: "jane@x.com" }, { slug: "bob-b", name: "Bob B", email: "bob@x.com" });
  Object.assign(process.env, { INSTALL_EXIT_SECRET: "x", DECIDE_SECRET: "s3cret", GHL_TOKEN: "g", GHL_LOCATION_ID: "l", SLACK_WEBHOOK_URL: "https://slack.test" });
  vi.stubGlobal("fetch", vi.fn(async (u: any, init: any = {}) => {
    const url = String(u); const method = init.method || "GET"; const body = String(init.body || "");
    calls.push({ url, method, body });
    const ok = (d: unknown) => new Response(JSON.stringify(d), { status: 200 });
    if (url.includes("oauth2")) return ok({ access_token: "t" });
    if (url.includes("leadconnectorhq")) {
      if (!ghlUp) return new Response("down", { status: 500 });
      if (url.includes("/opportunities")) return ok({ opportunity: { id: "opp1" } });
      if (url.endsWith("/tags")) { const t = JSON.parse(body).tags; tags = method === "DELETE" ? tags.filter((x) => !t.includes(x)) : [...new Set([...tags, ...t])]; return ok({}); }
      if (url.includes("?locationId")) return ok({ contacts: [{ id: "c1", email: "sam@lee.co" }] });
      return ok({ contact: { id: "c1", tags } });
    }
    return ok({});
  }));
});
afterEach(() => { PARTNERS.length = 0; vi.unstubAllGlobals(); });

describe("the private link", () => {
  it("opens only with that partner's own key", async () => {
    expect((await view()).name).toBe("Jane Citizen");
    expect((await view("jane-citizen", hubKey("bob-b"))).status).toBe(403);
    expect((await view("nobody", "x")).status).toBe(403);
    expect((await post(founder, "jane-citizen", "wrong")).status).toBe(403);
  });
  it("never shows one partner another partner's founders", async () => {
    await post();
    expect((await view("bob-b")).founders).toEqual([]);
  });
});

describe("submitting", () => {
  it("emails both sides, creates the opportunity, and does not set the $10,000 price", async () => {
    expect((await post()).ok).toBe(true);
    expect(tags).toEqual(["partner-referral", "partner-jane-citizen"]);
    const opp = calls.find((c) => c.url.endsWith("/opportunities/"))!;
    expect(JSON.parse(opp.body).name).toBe("Lee Co (via Jane Citizen)");
    expect(mails().map((m) => m.to)).toEqual(["sam@lee.co", "jane@x.com"]);
    expect(mails()[0].body).toContain("utm_content=c1");
    expect(mails()[0].body).toContain("/partnerday?partner=jane-citizen&by=Jane+Citizen&c=c1");
    expect(slack()[0]).toContain("&lt;b&gt;");
    expect((await view()).founders[0].status).toBe("Introduced, waiting for them to book");
  });
  it("lets Sean look first when a box is not ticked, then sends the same intro from his button", async () => {
    await post({ ...founder, flags: ["Publishing consistently"] });
    expect(mails().map((m) => m.to)).toEqual(["jane@x.com"]);
    expect(slack()[0]).toContain("Publishing consistently");
    expect(slack()[0]).toContain("Waiting for you");
    expect(tags).toEqual(["partner-referral", "partner-jane-citizen"]);
    expect((await view()).founders[0].status).toBe("Sean is reviewing");
    calls = [];
    expect((await press("intro")).body).toContain("Send the intro. Saved.");
    expect(mails().map((m) => m.to)).toEqual(["sam@lee.co"]);
    expect(mails()[0].body).toContain("utm_content=c1");
    expect(calls.filter((c) => c.url.endsWith("/opportunities/"))).toHaveLength(0);
    expect((await view()).founders[0].status).toBe("Introduced, waiting for them to book");
    calls = [];
    await press("intro");
    expect(mails()).toEqual([]);
  });
  it("will not send a held intro for a founder tagged to another associate", async () => {
    tags = ["partner-bob-b"];
    await post();
    expect((await press("intro")).body).toContain("already tagged to Bob B");
    expect(mails().map((m) => m.to)).toEqual(["jane@x.com"]);
  });
  it("the founder page button opens the calendar with their details, or blank", async () => {
    await post();
    const go = async (c?: string) => ((await fitCall({ httpMethod: "GET", queryStringParameters: { c } } as any, {} as any)) as any).headers.Location as string;
    expect(await go("c1")).toMatch(/fit-call\?.*email=sam%40lee\.co.*guests=jane%40x\.com/);
    expect(await go("nope")).toBe("https://calendly.com/sean-authorityengine/fit-call");
    expect(await go("../f/x")).toBe("https://calendly.com/sean-authorityengine/fit-call");
  });
  it("needs every field and permission", async () => {
    expect((await post({ ...founder, permission: false })).status).toBe(400);
    expect((await post({ ...founder, why: "" })).status).toBe(400);
    expect(calls).toEqual([]);
  });
  it("holds the intro email when we already know the founder", async () => {
    tags = ["applied"];
    await post();
    expect(mails().map((m) => m.to)).toEqual(["jane@x.com"]);
    expect(slack()[0]).toContain("Intro email held");
    expect(tags).toEqual(["applied"]);
  });
  it("still sends the intro when the founder applied from that associate's own link first", async () => {
    tags = ["applied", "applied-after-hooks", "partner-day", "partner-jane-citizen"];
    await post();
    expect(mails().map((m) => m.to)).toEqual(["sam@lee.co", "jane@x.com"]);
    expect(slack()[0]).not.toContain("Intro email held");
    expect(slack()[0]).toContain("already applied from Jane Citizen's page");
  });
  it("still holds when they applied from another associate's link, or you already decided on them", async () => {
    tags = ["applied", "partner-day", "partner-bob-b"];
    await post();
    expect(slack()[0]).toContain("already tagged to Bob B");
    mem.clear(); mem.set("config|gmail-refresh", "r"); calls = [];
    tags = ["applied", "partner-day", "partner-jane-citizen", "declined"];
    await post();
    expect(slack()[0]).toContain("Intro email held");
  });
  it("gives the referral to the first partner", async () => {
    await post();
    calls = [];
    expect((await post(founder, "bob-b")).ok).toBe(true);
    expect(mails().map((m) => m.to)).toEqual(["bob@x.com"]);
    expect(slack()[0]).toContain("submitted this same email first");
    expect((await post()).status).toBe(409);
  });
  it("still saves the founder and says so when GoHighLevel is down", async () => {
    ghlUp = false;
    expect((await post()).ok).toBe(true);
    expect((await view()).totals.submitted).toBe(1);
    expect(slack()[0]).toContain("did NOT save");
  });
});

describe("through to commission", () => {
  it("fit call, approve, pay once, commission", async () => {
    await post();
    expect(await hubFitBooked({}, "c1", "2027-01-05T00:00:00Z", "https://zoom.test/1")).toContain("Partner fit call booked");
    expect((await view()).founders[0].status).toBe("Fit call booked");
    await press("fit-done");
    const page = await press("approved");
    expect(tags).toContain("partner-day");
    expect(page.body).toContain("/partnerday/secure?c=c1");
    calls = [];
    expect(await hubPaid({}, "c1")).toContain("has been emailed");
    expect(await hubPaid({}, "c1")).toBeNull();
    expect(mails()).toHaveLength(1);
    expect((await view()).totals).toMatchObject({ fitCalls: 1, approved: 1, paid: 1, owedCents: 500000, commissionPaidCents: 0 });
    await press("commission-paid");
    expect((await view()).totals).toMatchObject({ owedCents: 0, commissionPaidCents: 500000 });
  });
  it("not a fit takes the $10,000 price off", async () => {
    await post(); await press("approved"); await press("declined");
    expect(tags).not.toContain("partner-day");
    expect((await view()).founders[0].status).toBe("Not a fit");
  });
  it("does not approve when GoHighLevel is down, or with the wrong code", async () => {
    await post();
    ghlUp = false;
    expect((await press("approved")).body).toContain("Not approved");
    expect((await view()).founders[0].status).toBe("Introduced, waiting for them to book");
    expect((await press("approved", "nope")).statusCode).toBe(403);
  });
  it("leaves payments and fit calls that did not come from a partner alone", async () => {
    expect(await hubPaid({}, "other")).toBeNull();
    expect(await hubFitBooked({}, "other", null, null)).toBeNull();
  });
});

describe("Associates additions (Sean, 25 Dec)", () => {
  it("shows Sean's personal line for that associate", async () => {
    PARTNERS[0].line = "Every founder I have met through you has been the real deal.";
    expect((await view()).line).toBe("Every founder I have met through you has been the real deal.");
    expect((await view("bob-b")).line).toBe("");
  });
  it("keeps the optional fields, and never needs them", async () => {
    expect((await post({ ...founder, content: "Agency", publishing: "5 a week", introMethod: "Email intro" })).ok).toBe(true);
    expect(slack()[0]).toContain("*Content support:* Agency");
    expect(slack()[0]).toContain("*Introducing them by:* Email intro");
    calls = [];
    expect((await post({ ...founder, email: "b@lee.co" })).ok).toBe(true);
    expect(slack()[0]).not.toContain("Content support");
  });
  it("takes their agreement to the terms once, before anything is saved or sent", async () => {
    expect((await post(founder, "jane-citizen", hubKey("jane-citizen"), false)).status).toBe(400);
    expect(calls).toEqual([]);
    expect((await view()).terms).toBe("");
    expect((await post()).ok).toBe(true);
    expect(slack()[0]).toContain("Jane Citizen agreed to the associate terms");
    const at = (await view()).terms;
    expect(at).toMatch(/^20/);
    calls = [];
    expect((await post({ ...founder, email: "c@lee.co" }, "jane-citizen", hubKey("jane-citizen"), false)).ok).toBe(true);
    expect(slack()[0]).not.toContain("agreed to the associate terms");
    expect((await view()).terms).toBe(at);
    expect((await view("bob-b")).terms).toBe("");
    expect((await press("fit-done")).body).toContain("Agreed to the terms " + at.slice(0, 10));
  });
  it("tells them how to invoice when the founder pays", async () => {
    await post(); calls = [];
    await hubPaid({}, "c1");
    expect(mails()[0].body).toContain("Reply with your invoice for $5,000, plus GST if you are registered");
    expect(mails()[0].body).toContain("within 7 days");
  });
  it("emails the associate at each button Sean presses", async () => {
    await post();
    calls = [];
    expect((await press("approved")).body).toContain("Jane Citizen has been emailed");
    expect(mails()[0].body).toContain("confirmed for the Strategy Day");
    expect(mails()[0].body).toContain("/associates/jane-citizen/");
    calls = [];
    await hubPaid({}, "c1");
    await press("delivered");
    await press("commission-paid");
    expect(mails().map((m) => m.to)).toEqual(["jane@x.com", "jane@x.com", "jane@x.com"]);
    expect(mails()[2].body).toContain("has been paid");
  });
  it("tells the associate when it is not a fit", async () => {
    await post(); calls = [];
    await press("declined");
    expect(mails()[0].body).toContain("not the right next step");
    expect(mails()[0].body).not.toContain("fit call");
  });
});
