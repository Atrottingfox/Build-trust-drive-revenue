import { slack, stripe } from "./_founding";

/* Private 1:1 training, one month at a time (Sean, 2 Jan 2027). $4,000 + 10% GST
   on its own line, so checkout reads as $4,000 + GST. */
export const PRIVATE_KIND = "private-training";
export const PRIVATE_CENTS = 400000;
export const PRIVATE_GST_CENTS = 40000;
export const PRIVATE_NAME = "Private training with Sean Fox, one month";
export const PRIVATE_DESCRIPTION =
  "One month of private training. $4,000 + GST. One instalment until continuation confirmed by both parties on day 30.";

/* This page is for one person at a time. Their client slug on contentengine.live. */
export const PRIVATE_CLIENT = "lochie-taplin";

/* Their way into the portal, asked for only once the payment has been checked. */
export async function portalAccess(): Promise<string | null> {
  try {
    const r = await fetch("https://contentengine.live/.netlify/functions/training-access", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-call-context-key": process.env.CALL_CONTEXT_SECRET || "" },
      body: JSON.stringify({ slug: PRIVATE_CLIENT }),
      signal: AbortSignal.timeout(7000),
    });
    const url = r.ok ? String((await r.json())?.url || "") : "";
    if (!url.startsWith("https://contentengine.live/")) throw new Error(`training-access ${r.status}`);
    return url;
  } catch (err) {
    console.error("private-training: no portal link", String(err));
    return null;
  }
}

/* One Slack line per sale, from the page or the webhook, whichever is first. */
export async function handlePrivateSale(session: any): Promise<void> {
  const fresh = await stripe(`checkout/sessions/${session.id}`);
  if (!fresh.ok || fresh.data?.payment_status !== "paid" || fresh.data?.metadata?.alerted) return;
  await stripe(`checkout/sessions/${session.id}`, { method: "POST", form: new URLSearchParams({ "metadata[alerted]": "1" }) });
  const d = fresh.data.customer_details || {};
  await slack(`:moneybag: *${d.name || d.email || "Somebody"} paid for a month of private training.*\n$${((fresh.data.amount_total ?? 0) / 100).toLocaleString("en-AU")} received. ${d.email || ""}`);
}
