import type { Handler } from "@netlify/functions";
import { PARTNERS } from "./_partners";
import { CONTACT_ID, fitCallLink, openStore, type Founder } from "./_partnerHub";

/*
  GET ?c=<GHL contact id>. The founder page's one button (/partnerday). Sends
  them to the fit call calendar with their details filled in and the associate
  as a guest, the same link Sean's intro email carries. Without a submission to
  match, it is still the calendar, just blank.
*/
const handler: Handler = async (event) => {
  let to = "https://calendly.com/sean-authorityengine/fit-call";
  const c = String(event.queryStringParameters?.c || "");
  try {
    if (CONTACT_ID.test(c)) {
      const store = openStore(event);
      const ref = (await store.get(`c/${c}`, { type: "json" })) as { partner: string; id: string } | null;
      const f = ref && ((await store.get(`f/${ref.partner}/${ref.id}`, { type: "json" })) as Founder | null);
      const partner = ref && PARTNERS.find((p) => p.slug === ref.partner);
      if (f && partner) to = fitCallLink(f, partner, c);
    }
  } catch (err) {
    console.error("fit-call: opened without their details", err);
  }
  return { statusCode: 302, headers: { Location: to, "Cache-Control": "no-store" }, body: "" };
};

export { handler };
