import type { Handler } from "@netlify/functions";
import { stripe, stripeKey } from "./_founding";
import { handlePrivateSale, portalAccess, PRIVATE_CENTS, PRIVATE_DESCRIPTION, PRIVATE_GST_CENTS, PRIVATE_KIND, PRIVATE_NAME } from "./_privateTraining";

/*
  /privatetraining-lochie
    POST { action: "checkout" }            -> a hosted Stripe Checkout URL
    POST { action: "confirm", sessionId }  -> { paid, access }, plus one Slack line per sale
  A one off payment. Nothing is saved for later and nothing renews.
*/
const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };
const json = (body: unknown, statusCode = 200) => ({ statusCode, headers, body: JSON.stringify(body) });

/* Back to the live page, or to this site's own preview. */
function pageUrl(host: string | undefined): string {
  return /^[a-z0-9-]+--eclectic-bunny-038834\.netlify\.app$/.test(host || "")
    ? `https://${host}/privatetraining-lochie`
    : "https://authorityengine.com.au/privatetraining-lochie";
}

const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") return json({ error: "POST only" }, 405);
  if (!stripeKey()) return json({ error: "not configured" }, 503);

  let body: any = {};
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return json({ error: "bad json" }, 400);
  }

  if (body.action === "checkout") {
    const page = pageUrl(event.headers.host);
    const r = await stripe("checkout/sessions", {
      method: "POST",
      form: new URLSearchParams({
        mode: "payment",
        success_url: `${page}?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: page,
        "line_items[0][quantity]": "1",
        "line_items[0][price_data][currency]": "aud",
        "line_items[0][price_data][unit_amount]": String(PRIVATE_CENTS),
        "line_items[0][price_data][product_data][name]": PRIVATE_NAME,
        "line_items[1][quantity]": "1",
        "line_items[1][price_data][currency]": "aud",
        "line_items[1][price_data][unit_amount]": String(PRIVATE_GST_CENTS),
        "line_items[1][price_data][product_data][name]": "GST (10%)",
        billing_address_collection: "required",
        customer_creation: "always",
        "invoice_creation[enabled]": "true",
        "invoice_creation[invoice_data][description]": PRIVATE_DESCRIPTION,
        "metadata[payment]": PRIVATE_KIND,
        "payment_intent_data[metadata][payment]": PRIVATE_KIND,
        "payment_intent_data[description]": PRIVATE_DESCRIPTION,
      }),
    });
    if (!r.ok) {
      console.error("private-training: session create failed", r.status, JSON.stringify(r.data?.error || {}));
      return json({ error: "checkout" }, 502);
    }
    return json({ url: r.data.url });
  }

  if (body.action === "confirm") {
    const id = String(body.sessionId || "");
    if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(id)) return json({ error: "bad session id" }, 400);
    const r = await stripe(`checkout/sessions/${id}`);
    const paid = r.ok && r.data?.metadata?.payment === PRIVATE_KIND && r.data?.payment_status === "paid";
    if (paid) await handlePrivateSale(r.data);
    return json({ paid, access: paid ? await portalAccess() : null });
  }

  return json({ error: "unknown action" }, 400);
};

export { handler };
