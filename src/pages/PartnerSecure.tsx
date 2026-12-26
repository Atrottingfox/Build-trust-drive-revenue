import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { Container } from '../components/ui/Container';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { SUMMARY } from '../content/partner-hub';

/*
  /partnerday/secure?c=<contact id>. The payment page of the ASSOCIATE sales
  cycle ($10,000), opened from the link Sean gets after pressing Approve.

  Apart from /lock-in (direct, $5,000) on purpose:
  - No $5,000 buy button behind it. If the checkout cannot load, or GoHighLevel
    cannot confirm Sean approved them, no payment is taken and the page says so.
  - No prep call refund: the fit call already decided it.
  - Payment and booking still carry the normal Strategy Day tags, so the portal,
    the calendar and the prep call work exactly as they do for everyone else.
*/

const STRIPE_PUBLISHABLE_KEY =
  'pk_live_51Rgusa2niRrgrA5O3atAmjSP7u0lCeWAi4YBCRTBvjAaykPtt7JrQnkoZnbQ4rrlC8fNyhblfzv9IMxXnmvJlngF00ZRz3IwsY';
const CALENDLY_URL = 'https://calendly.com/sean-authorityengine/vip-day';

const loadScript = (src: string, flag: string) =>
  new Promise<void>((resolve, reject) => {
    const existing = document.querySelector(`script[${flag}]`);
    if (existing) {
      if (existing.getAttribute('data-loaded') === 'true') return resolve();
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject());
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.setAttribute(flag, 'true');
    s.addEventListener('load', () => {
      s.setAttribute('data-loaded', 'true');
      resolve();
    });
    s.addEventListener('error', () => reject());
    document.body.appendChild(s);
  });

const TRAVEL = SUMMARY.find((x) => x.k === 'Travel')!.v;
const post = (fn: string, body: unknown) =>
  fetch(`/.netlify/functions/${fn}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

export default function PartnerSecure() {
  const [{ contactId, sessionId }] = useState(() => {
    const q = new URLSearchParams(window.location.search);
    return { contactId: q.get('c') || '', sessionId: q.get('session_id') || '' };
  });
  /* The tags say who has paid. A browser never gets a vote. */
  const [state, setState] = useState<'checking' | 'unpaid' | 'paid' | 'booked' | 'failed'>('checking');
  const [who, setWho] = useState({ name: '', email: '' });
  const [amount, setAmount] = useState<number | null>(null);
  const [portal, setPortal] = useState('');
  const [height, setHeight] = useState(720);

  useEffect(() => {
    let off = false;
    (async () => {
      try {
        const verified = sessionId ? await post('verify-payment', { sessionId }).then((r) => r.json()).catch(() => null) : null;
        const hub = contactId ? await post('track-hub', { contactId, page: 'associate secure' }).then((r) => r.json()).catch(() => null) : null;
        if (off) return;
        if (verified?.portalUrl) setPortal(verified.portalUrl);
        if (hub?.name || hub?.email) setWho({ name: hub.name || '', email: hub.email || '' });
        /* Back from Stripe but it could not be checked: never offer to charge them again. */
        const paid = hub?.brandDayPaid || verified?.paid || (sessionId && verified?.paid !== false);
        setState(paid ? (hub?.brandDayBooked ? 'booked' : 'paid') : hub?.ok ? 'unpaid' : 'failed');
      } catch {
        if (!off) setState('failed');
      }
    })();
    return () => { off = true; };
  }, [contactId, sessionId]);

  useEffect(() => {
    if (state !== 'unpaid') return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let checkout: any = null;
    let off = false;
    (async () => {
      try {
        const d = await post('create-checkout-session', { contactId, offer: 'partner' }).then((r) => r.json());
        if (!d?.configured || !d.clientSecret) throw new Error('no checkout');
        await loadScript('https://js.stripe.com/v3/', 'data-stripe-js');
        if (off) return;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const stripe = (window as any).Stripe?.(STRIPE_PUBLISHABLE_KEY);
        if (!stripe) throw new Error('stripe.js unavailable');
        checkout = await stripe.initEmbeddedCheckout({ clientSecret: d.clientSecret });
        if (off) return checkout?.destroy();
        setAmount(d.amountCents);
        checkout.mount('#stripe-checkout');
      } catch {
        if (!off) setState('failed');
      }
    })();
    return () => { off = true; try { checkout?.destroy(); } catch { /* already gone */ } };
  }, [state, contactId]);

  useEffect(() => {
    if (state !== 'paid') return;
    window.scrollTo({ top: 0 });
    loadScript('https://assets.calendly.com/assets/external/widget.js', 'data-calendly').catch(() => {});
    const onMessage = (e: MessageEvent) => {
      if (typeof e.origin !== 'string' || !e.origin.endsWith('calendly.com')) return;
      if (e.data?.event === 'calendly.page_height') {
        const h = parseInt(String(e.data?.payload?.height || ''), 10);
        if (h > 0) setHeight(h);
      }
      if (e.data?.event !== 'calendly.event_scheduled') return;
      setState('booked');
      /* Same belt and braces as /lock-in: Calendly's webhook records it too. */
      if (contactId) post('calendly-booked', { event: 'invitee.created', fromPage: true, payload: { tracking: { utm_content: contactId }, scheduled_event: { name: 'VIP Day' } } }).catch(() => {});
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [state, contactId]);

  const calendar = `${CALENDLY_URL}?${new URLSearchParams({
    hide_gdpr_banner: '1', hide_event_type_details: '1', hide_landing_page_details: '1',
    background_color: '0e0e11', text_color: 'e4e4e7', primary_color: '3b82f6',
    ...(contactId && { utm_content: contactId }), ...(who.name && { name: who.name }), ...(who.email && { email: who.email }),
  })}`;
  const h1 = 'font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl';
  const pill = 'inline-flex min-h-[52px] items-center justify-center rounded-full px-7 text-[16px] font-semibold transition-colors';

  return (
    <div className="min-h-screen bg-base">
      <SEO title="Secure your Strategy Day" description="Secure your Strategy Day." path="/partnerday/secure" noIndex />
      <Container className="pb-24 pt-32">
        <div className="mx-auto max-w-2xl">
          {state === 'checking' && <p className="py-24 text-center text-[17px] text-zinc-400" role="status">One moment.</p>}

          {state === 'failed' && (
            <div className="py-16 text-center" role="alert">
              <h1 className={h1}>This page could not load your payment.</h1>
              <p className="mt-5 text-[17px] leading-relaxed text-zinc-400">You have not been charged. Refresh to try again, or reply to Sean's email and he will sort it out.</p>
            </div>
          )}

          {state === 'unpaid' && (
            <>
              <h1 className={h1}>Secure your Strategy Day</h1>
              <p className="mt-5 text-[18px] leading-relaxed text-zinc-300">We agreed on the fit call that the day is right. Pay below and pick your date straight after.</p>
              <p className="mt-8 min-h-[2.5rem] font-display text-3xl font-bold text-white">{amount !== null && `$${(amount / 100).toLocaleString('en-AU')} AUD`}</p>
              <div id="stripe-checkout" className="-mx-4 mt-4 overflow-hidden rounded-xl sm:mx-0" />
              <div className="mt-8 space-y-3 text-[15px] leading-relaxed text-zinc-400">
                <p>{TRAVEL}</p>
                <p>Your card is stored securely with Stripe. Nothing else is ever charged without your go ahead.</p>
              </div>
            </>
          )}

          {state === 'paid' && (
            <>
              <p className="flex items-center gap-2 text-[16px] text-emerald-400"><Check aria-hidden="true" size={18} />Payment received</p>
              <h1 className={`mt-4 ${h1}`}>Pick your Strategy Day</h1>
              <div className="mt-8 overflow-hidden rounded-xl border border-zinc-800">
                <div className="calendly-inline-widget w-full" data-url={calendar} style={{ minWidth: 280, height }} />
              </div>
            </>
          )}

          {state === 'booked' && (
            <div className="text-center">
              <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400"><Check aria-hidden="true" size={24} /></div>
              <h1 className={h1}>You're locked in</h1>
              <p className="mt-5 text-[18px] leading-relaxed text-zinc-300">Your Strategy Day is paid for and booked. One thing left: a twenty minute prep call, so I turn up already knowing exactly what we need to attack.</p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href={`/prep?c=${encodeURIComponent(contactId)}`} className={`${pill} bg-white text-black hover:bg-zinc-200`}>Book your prep call</a>
                {portal && <a href={portal} className={`${pill} border border-zinc-700 text-white hover:border-zinc-500`}>Set up your portal</a>}
              </div>
              <p className="mt-10 text-[15px] text-zinc-400">Bring whoever owns your content to the day. It works far better with them in the room.</p>
            </div>
          )}
        </div>
      </Container>
      <Footer />
    </div>
  );
}
