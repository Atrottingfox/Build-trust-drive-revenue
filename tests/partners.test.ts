import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { PARTNERS, cleanSlug, findPartner, partnerFromTags, partnerDayFromTags, PARTNER_SEAT_CENTS } from "../netlify/functions/_partners";
import { partnerLine } from "../netlify/functions/builder-application";
import { handler as checkout } from "../netlify/functions/create-checkout-session";

/*
  Sean, 22 Dec 2026: a partner sells the Strategy Day at $10k, the founder pays
  Sean $10,000 on /lock-in, Sean pays the partner $5,000. "The partner offer day
  needs to be separate": only an application from /partnerday (tag partner-day)
  pays $10,000. Everybody else still pays $5,000, whatever link they came from.
*/

const list = [{ slug: "jane-citizen", name: "Jane Citizen" }];

describe("partner slugs and tags", () => {
  it("cleans and finds only listed partners", () => {
    expect(cleanSlug(" Jane-Citizen ")).toBe("jane-citizen");
    expect(cleanSlug("bad slug!")).toBeNull();
    expect(findPartner("jane-citizen", list)?.name).toBe("Jane Citizen");
    expect(findPartner("someone-else", list)).toBeNull();
  });

  it("reads the partner from GHL tags, never from founder-partner", () => {
    expect(partnerFromTags(["applied", "partner-jane-citizen"], list)?.slug).toBe("jane-citizen");
    expect(partnerFromTags(["founder-partner", "partner-offer"], list)).toBeNull();
    expect(partnerFromTags(undefined, list)).toBeNull();
  });

  it("a partner day is the partner-day tag, never a partner tag on its own", () => {
    expect(partnerDayFromTags(["partner-day", "partner-jane-citizen"], list)).toEqual({ partnerDay: true, partner: list[0] });
    expect(partnerDayFromTags(["partner-day"], list)).toEqual({ partnerDay: true, partner: null });
    expect(partnerDayFromTags(["partner-jane-citizen"], list).partnerDay).toBe(false);
  });

  it("tells Sean when a partner's founder applied on a direct page", () => {
    expect(partnerLine("brandday", "someone")).toContain("they pay $5,000");
    expect(partnerLine("partnerday", undefined)).toContain("no partner named");
    expect(partnerLine("strategyday", undefined)).toBeNull();
  });
});

describe("/lock-in checkout price", () => {
  const sent: string[] = [];
  let tags: string[] = [];

  beforeEach(() => {
    sent.length = 0;
    PARTNERS.push(...list);
    process.env.STRIPE_SECRET_KEY = "sk_test_x";
    process.env.GHL_TOKEN = "ghl_x";
    process.env.STRIPE_PRICE_ID = "price_catalogue";
    delete process.env.CHECKOUT_AMOUNT_CENTS;
    vi.stubGlobal("fetch", vi.fn(async (url: string, init?: any) => {
      if (String(url).includes("api.stripe.com")) {
        sent.push(String(init?.body || ""));
        return new Response(JSON.stringify({ client_secret: "cs_x" }), { status: 200 });
      }
      return new Response(JSON.stringify({ contact: { id: "c1", tags, firstName: "Test" } }), { status: 200 });
    }));
  });

  afterEach(() => {
    PARTNERS.length = 0;
    vi.unstubAllGlobals();
  });

  const run = async (offer?: string) => {
    const res: any = await checkout({ httpMethod: "POST", body: JSON.stringify({ contactId: "c1", offer }) } as any, {} as any);
    return JSON.parse(res.body);
  };

  it("charges a partner day $10,000 and names the partner for the payout", async () => {
    tags = ["partner-day", "partner-jane-citizen"];
    const out = await run("partner");
    expect(out.amountCents).toBe(PARTNER_SEAT_CENTS);
    expect(out.partner).toBe("Jane Citizen");
    const body = new URLSearchParams(sent[0]);
    expect(body.get("line_items[0][price_data][unit_amount]")).toBe("1000000");
    expect(body.get("line_items[0][price]")).toBeNull();
    expect(body.get("metadata[partner]")).toBe("jane-citizen");
    expect(body.get("metadata[partner_day]")).toBe("1");
    expect(body.get("metadata[partner_payout_cents]")).toBe("500000");
    expect(body.get("return_url")).toContain("/partnerday/secure?paid=1");
    expect(body.get("invoice_creation[invoice_data][description]")).not.toMatch(/shoot|Brand/);
  });

  it("charges a partner day $10,000 even with no partner named", async () => {
    tags = ["partner-day"];
    const out = await run("partner");
    expect(out.amountCents).toBe(PARTNER_SEAT_CENTS);
    expect(out.partner).toBeNull();
    expect(new URLSearchParams(sent[0]).get("metadata[partner_day]")).toBe("1");
  });

  it("leaves everybody else on the $5,000 catalogue price", async () => {
    tags = ["applied"];
    const out = await run();
    expect(out.amountCents).toBe(500000);
    expect(out.partner).toBeNull();
    const body = new URLSearchParams(sent[0]);
    expect(body.get("line_items[0][price]")).toBe("price_catalogue");
    expect(body.get("metadata[partner]")).toBeNull();
  });

  it("never mixes the two sales cycles, and takes no money when it cannot tell", async () => {
    tags = ["applied", "partner-day"];
    expect(await run()).toEqual({ configured: false, partnerDay: true });
    tags = ["applied"];
    expect(await run("partner")).toEqual({ configured: false, partnerDay: false });
    vi.stubGlobal("fetch", vi.fn(async (u: string, i?: any) => {
      if (String(u).includes("stripe")) sent.push(String(i?.body));
      return new Response("down", { status: 500 });
    }));
    expect((await run("partner")).configured).toBe(false);
    expect(sent).toEqual([]);
  });

  it("keeps a partner's founder who applied on a direct page at $5,000", async () => {
    tags = ["applied", "partner-jane-citizen"];
    const out = await run();
    expect(out.amountCents).toBe(500000);
  });
});
