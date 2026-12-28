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
import { hubFitBooked, hubKey, hubPaid, hubReward } from "../netlify/functions/_partnerHub";
import { handler as hub } from "../netlify/functions/partner-hub";
import { handler as apply } from "../netlify/functions/partnerday-apply";
import { handler as admin } from "../netlify/functions/partner-admin";

/* The Partner Hub (Sean, 25 Dec 2026), submission to commission paid. */

const founder = { name: "Sam Lee", company: "Lee Co", website: "lee.co", email: "sam@lee.co", revenue: "$300k", dealSize: "$8k", why: "Great results <b>", permission: true, flags: ["Publishing consistently"] };
let tags: string[] = [];
let calls: { url: string; method: string; body: string }[] = [];
let ghlUp = true;

const mails = () => calls.filter((c) => c.url.includes("gmail.googleapis")).map((c) => {
  const mime = Buffer.from(JSON.parse(c.body).raw, "base64url").toString();
  return { to: /To: (.*)\r/.exec(mime)![1], body: Buffer.from(mime.split("\r\n\r\n")[1], "base64").toString() };
});
const slack = () => calls.filter((c) => c.url === "https://slack.test").map((c) => JSON.parse(c.body).text as string);
const post = async (f: unknown = founder, slug = "jane-citizen", key = hubKey(slug)) => {
  const r: any = await hub({ httpMethod: "POST", body: JSON.stringify({ slug, key, founder: f }) } as any, {} as any);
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
    expect(slack()[0]).toContain("Publishing consistently");
    expect(slack()[0]).toContain("&lt;b&gt;");
    expect((await view()).founders[0].status).toBe("Awaiting fit review");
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
    expect(page.body).toContain("/partnerday/pay?c=c1");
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
    expect((await view()).founders[0].status).toBe("Awaiting fit review");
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
  it("emails the associate at each button Sean presses", async () => {
    await post();
    calls = [];
    expect((await press("approved")).body).toContain("Jane Citizen has been emailed");
    expect(mails().map((m) => m.to)).toEqual(["sam@lee.co", "jane@x.com"]);
    expect(mails()[0].body).toContain("/partnerday/pay?c=c1");
    expect(mails()[0].body).toContain("$11,000 in total");
    expect(mails()[1].body).toContain("confirmed for the Strategy Day");
    expect(mails()[1].body).toContain("/associates/jane-citizen/");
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
  });
});

describe("associates Sean adds himself", () => {
  const send = async (body: string) => (await admin({ httpMethod: "POST", queryStringParameters: { k: "s3cret" }, body } as any, {} as any)) as any;
  const add = (more = "") => send(`associate=add&name=Test+Person&email=test%40x.com${more}`);
  it("makes a link that opens, from the store and not from memory", async () => {
    expect((await add()).body).toContain("Test Person is added");
    PARTNERS.length = 0;
    const v = await view("test-person");
    expect([v.status, v.name, v.test]).toEqual([200, "Test Person", false]);
    expect(mails()).toEqual([]);
  });
  it("refuses a second one with the same name, and a bad email", async () => {
    await add();
    expect((await add()).body).toContain("already on the list");
    expect((await send("associate=add&name=Al+B&email=nope")).body).toContain("Not added");
  });
  it("a test says so in every email and Slack line, until it is made real", async () => {
    await add("&test=1");
    expect((await view("test-person")).test).toBe(true);
    await post(founder, "test-person");
    expect(mails()).toHaveLength(2);
    expect(mails().every((m) => m.body.startsWith("This is a test."))).toBe(true);
    expect(slack()[0]).toContain("*TEST*");
    expect(calls.find((c) => c.url.includes("/opportunities"))!.body).toContain('"name":"TEST ');
    await send("associate=live&slug=test-person");
    PARTNERS.length = 0;
    expect((await view("test-person")).test).toBe(false);
  });
  it("needs the admin key", async () => {
    const r: any = await admin({ httpMethod: "POST", queryStringParameters: { k: "wrong" }, body: "associate=add&name=X+Y&email=x%40y.com" } as any, {} as any);
    expect(r.statusCode).toBe(403);
    expect([...mem.keys()].some((k) => k.includes("|p/"))).toBe(false);
  });
});

describe("visits (Sean, 29 Dec)", () => {
  const see = async (what: string, visit = "aaaaaaaa1", key = hubKey("jane-citizen")) => {
    const r: any = await hub({ httpMethod: "POST", body: JSON.stringify({ slug: "jane-citizen", key, seen: { visit, what } }) } as any, {} as any);
    return r.statusCode;
  };
  it("tells Sean once per visit, and when a script is copied, not every tab", async () => {
    await see("open"); await see("open"); await see("scripts"); await see("copy-message-1");
    expect(slack()).toHaveLength(2);
    expect(slack()[0]).toContain("Jane Citizen opened their associates page for the first time");
    expect(slack()[1]).toContain("copied Message 1");
    await see("open", "bbbbbbbb2");
    expect(slack()[2]).toContain("Visit 2.");
    const r: any = await admin({ httpMethod: "GET", queryStringParameters: { k: "s3cret" } } as any, {} as any);
    expect(r.body).toContain("Opened 2 times");
    expect(r.body).toContain("Looked at: Scripts. Copied: Message 1.");
    expect(r.body).toContain("Not opened yet.");
  });
  it("ignores anybody without the key, and anything it does not know", async () => {
    expect(await see("open", "aaaaaaaa1", "wrong")).toBe(403);
    expect(await see("copy-<b>")).toBe(400);
    expect(await see("toString")).toBe(400);
    expect(await see("open", "../x")).toBe(400);
    expect(slack()).toEqual([]);
  });
});

describe("cash or a credit (Sean, 29 Dec)", () => {
  const choose = async (id: string, choice: string, slug = "jane-citizen") => {
    const r: any = await hub({ httpMethod: "POST", body: JSON.stringify({ slug, key: hubKey(slug), reward: { id, choice } }) } as any, {} as any);
    return r.statusCode;
  };
  it("is cash unless they say otherwise", async () => {
    await post();
    expect((await view()).founders[0].reward).toBe("cash");
    expect(await hubReward({}, "c1")).toBe("cash");
    expect(await hubReward({}, "nobody")).toBe("cash");
  });
  it("can change until the founder pays, then it is locked", async () => {
    const { id } = await post();
    expect(await choose(id, "day", "bob-b")).toBe(400);
    expect(await choose(id, "both")).toBe(400);
    expect(await choose(id, "day")).toBe(200);
    expect(await choose(id, "cash")).toBe(200);
    await press("approved"); await hubPaid({}, "c1");
    expect(await choose(id, "day")).toBe(409);
    expect((await view()).totals).toMatchObject({ owedCents: 500000, credits: 0 });
  });
  it("banks a credit with no cash owed, and two earn the day", async () => {
    await post({ ...founder, reward: "day" });
    expect(slack()[0]).toContain("credit towards their own Strategy Day");
    await press("approved"); calls = [];
    expect(await hubPaid({}, "c1")).toContain("banked a credit");
    expect(mails()[0].body).toContain("One more founder who pays");
    expect(mails()[0].body).not.toContain("$5,000");
    expect((await view()).totals).toMatchObject({ paid: 1, owedCents: 0, commissionPaidCents: 0, credits: 1 });
    const second = await post({ ...founder, email: "b@lee.co", reward: "day" });
    mem.set("partner-hub|c/c2", JSON.stringify({ partner: "jane-citizen", id: second.id }));
    calls = [];
    expect(await hubPaid({}, "c2")).toContain("EARNED");
    expect(mails()[0].body).toContain("you've earned one private, in person Strategy Day");
    expect((await view()).totals.credits).toBe(2);
    calls = [];
    expect((await press("commission-paid")).body).toContain("Credit used on their Strategy Day");
    expect(mails()).toEqual([]);
    expect((await view()).totals).toMatchObject({ credits: 1, commissionPaidCents: 0 });
  });
});

describe("the founder's own form on the associate's page (Sean, 27 Dec)", () => {
  const go = async (f: Record<string, unknown> = {}, partner = "jane-citizen") => {
    const { why: _w, permission: _p, flags: _f, ...rest } = founder;
    const r: any = await apply({ httpMethod: "POST", body: JSON.stringify({ partner, founder: { ...rest, ...f } }) } as any, {} as any);
    return { status: r.statusCode, ...JSON.parse(r.body) };
  };
  it("lands on the associate's page and hands back the calendar", async () => {
    const d = await go();
    expect(d.link).toContain("calendly.com/sean-authorityengine/fit-call?name=Sam%20Lee&");
    expect((await view()).founders[0]).toMatchObject({ name: "Sam Lee", status: "Awaiting fit review" });
    expect(tags).toEqual(["partner-referral", "partner-jane-citizen"]);
    expect(mails().map((m) => m.to)).toEqual(["sam@lee.co", "jane@x.com"]);
    expect(mails()[0].body).toContain("$5,000 referral fee");
    expect(mails()[1].body).toContain("came through your link");
    expect(slack()[0]).toContain("came through Jane Citizen's page");
  });
  it("never hands a stranger the contact id or the associate's email", async () => {
    const d = await go();
    expect(d.link).not.toContain("c1");
    expect(d.link).not.toContain("jane%40x.com");
  });
  it("does not email anybody twice when the associate sent them in first", async () => {
    await post(); calls = [];
    expect((await go()).link).toContain("fit-call");
    expect(mails()).toEqual([]);
    expect((await view()).totals.submitted).toBe(1);
  });
  it("leaves it to Sean when we already know them, however often they try", async () => {
    tags = ["applied"];
    expect((await go()).link).toBeNull();
    expect((await go()).link).toBeNull();
    expect(mails().map((m) => m.to)).toEqual(["jane@x.com"]);
  });
  it("needs a real associate, every field, and a person", async () => {
    expect((await go({}, "nobody")).status).toBe(400);
    expect((await go({ revenue: "" })).status).toBe(400);
    expect((await go({ email: "nope" })).status).toBe(400);
    expect((await go({ extra: "spam" })).link).toBeNull();
    expect((await view()).founders).toEqual([]);
  });
});
