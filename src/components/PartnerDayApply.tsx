import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { trackCta } from '../lib/track';

/*
  The founder's way in on /partnerday (Sean, 27 Dec 2026: "a specific funnel that's
  explicitly for founders going through the associates path"). Six quick fields, then
  the fit call calendar on the same page. Never /builder, that is Sean's own path.

  netlify/functions/partnerday-apply.ts saves them to the associate's page. The
  example link (?partner=example) shows every step and sends nothing.
*/

/* The same bands, in the same order, as the revenue question on the fit call
   calendar, so their answer carries over by its number. */
const REVENUE = ['<$100,000', '$100,000 - $250,000', '$250,000 - $500,000', '$500,000 - $1,000,000', '$1,000,000 - $3,000,000', '$3,000,000 - $10,000,000', '$10,000,000 +'];
const FIELDS = [
  { k: 'name', label: 'Your name', type: 'text', auto: 'name' },
  { k: 'email', label: 'Email', type: 'email', auto: 'email' },
  { k: 'company', label: 'Business', type: 'text', auto: 'organization' },
  { k: 'website', label: 'Website', type: 'text', auto: 'url' },
] as const;
const EMPTY = { name: '', email: '', company: '', website: '', revenue: '', dealSize: '', extra: '' };
const EXAMPLE_LINK = 'https://calendly.com/sean-authorityengine/fit-call?name=Example%20Founder&email=example%40example.com';

const field = 'mt-2 min-h-[52px] w-full rounded-xl border border-zinc-300 bg-white px-4 text-[17px] font-normal text-zinc-900 outline-none focus:border-[#3B7DFF] focus:ring-2 focus:ring-[#3B7DFF]/30';

function Calendar({ link }: { link: string }) {
  const [height, setHeight] = useState(860);
  const [booked, setBooked] = useState(false);
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (typeof e.origin !== 'string' || !e.origin.endsWith('calendly.com')) return;
      if (e.data?.event === 'calendly.event_scheduled') {
        setBooked(true);
        trackCta('partnerday-fit-call-booked');
      }
      const h = parseInt(String(e.data?.payload?.height ?? ''), 10);
      if (h > 300) setHeight(h);
    };
    window.addEventListener('message', onMsg);
    /* Calendly fills the widget only when its script runs, so it is loaded after the widget exists. */
    const s = document.createElement('script');
    s.src = 'https://assets.calendly.com/assets/external/widget.js';
    s.async = true;
    document.body.appendChild(s);
    return () => {
      window.removeEventListener('message', onMsg);
      s.remove();
    };
  }, []);
  if (booked) {
    return (
      <div role="status" className="text-center">
        <p className="font-display text-[30px] font-extrabold tracking-[-0.03em] md:text-4xl">Your fit call is booked.</p>
        <p className="mt-4 text-[17px] leading-relaxed text-zinc-600">The details are in your inbox. If it's right, we email you the link to pay and choose your date.</p>
      </div>
    );
  }
  return (
    <>
      <p role="status" className="text-center font-display text-[30px] font-extrabold tracking-[-0.03em] md:text-4xl">Pick a time.</p>
      <div className="calendly-inline-widget -mx-4 mt-6 md:mx-0" data-url={`${link}&hide_gdpr_banner=1&hide_landing_page_details=1&hide_event_type_details=1&primary_color=3b7dff`} style={{ minWidth: 280, height }} />
      <p className="text-center text-[15px] text-zinc-600">Calendar not loading? <a href={link} target="_blank" rel="noreferrer" className="underline underline-offset-4">Open it here</a>.</p>
    </>
  );
}

export default function PartnerDayApply({ partner, by }: { partner: string; by: string }) {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  /* undefined: not sent. null: sent, and Sean will email them himself. */
  const [link, setLink] = useState<string | null | undefined>(undefined);
  const top = useRef<HTMLDivElement>(null);
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setForm((s) => ({ ...s, [k]: e.target.value }));
  const who = by || 'The person who introduced you';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      let next: string | null = EXAMPLE_LINK;
      if (partner !== 'example') {
        const r = await fetch('/.netlify/functions/partnerday-apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ partner, founder: form }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error || 'That did not go through. Try again.');
        next = d.link || null;
      }
      const band = REVENUE.indexOf(form.revenue) + 1;
      setLink(next && band ? `${next}&a4=${band}` : next);
      trackCta('partnerday-applied');
      requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }));
    } catch (err) {
      setError(err instanceof TypeError ? 'That did not go through. Check your connection and try again.' : (err as Error).message);
    }
    setBusy(false);
  };

  return (
    <div ref={top} className="scroll-mt-24">
      {!partner ? (
        <p className="text-center text-[17px] leading-relaxed text-zinc-600">To book, open this page from the link you were sent by the person who introduced you.</p>
      ) : link === null ? (
        <div role="status" className="text-center">
          <p className="font-display text-[30px] font-extrabold tracking-[-0.03em] md:text-4xl">We have your details.</p>
          <p className="mt-4 text-[17px] leading-relaxed text-zinc-600">Sean will email you about the next step.</p>
        </div>
      ) : link ? (
        <Calendar link={link} />
      ) : (
        <>
          <h2 className="text-center font-display text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] md:text-5xl">Book your fit call</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[17px] leading-relaxed text-zinc-600">A short call with you, Sean{by ? ` and ${by.split(/\s+/)[0]}` : ' and the person who introduced you'}. We decide together whether it makes sense, and either side may decline.</p>
          <form onSubmit={submit} className="mt-9 grid gap-5 md:grid-cols-2">
            {FIELDS.map((f) => (
              <label key={f.k} className="block text-[15px] font-semibold text-zinc-900">
                {f.label}
                <input required name={f.k} type={f.type} autoComplete={f.auto} maxLength={160} value={form[f.k]} onChange={set(f.k)} className={field} />
              </label>
            ))}
            <label className="block text-[15px] font-semibold text-zinc-900">
              Monthly revenue
              <span className="relative block">
                <select required name="revenue" value={form.revenue} onChange={set('revenue')} className={`${field} cursor-pointer appearance-none pr-11`}>
                  <option value="" disabled>Choose one</option>
                  {REVENUE.map((r) => <option key={r}>{r}</option>)}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 text-zinc-500" />
              </span>
            </label>
            <label className="block text-[15px] font-semibold text-zinc-900">
              Price of your main product or service
              <input required name="dealSize" type="text" autoComplete="off" maxLength={80} value={form.dealSize} onChange={set('dealSize')} className={field} />
            </label>
            <input type="text" name="extra" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.extra} onChange={set('extra')} className="absolute left-[-9999px] h-px w-px" />
            {error && <p role="alert" className="text-[16px] text-red-700 md:col-span-2">{error}</p>}
            <div className="text-center md:col-span-2">
              <button type="submit" disabled={busy} className="btn-shine inline-flex min-h-[56px] w-full items-center justify-center rounded-full bg-[#3B7DFF] px-8 text-[16px] font-semibold text-white transition-colors hover:bg-[#2f6be6] disabled:opacity-60 sm:w-auto">{busy ? 'Sending' : 'See available times'}</button>
              <p className="mt-5 text-[14px] leading-relaxed text-zinc-600">So you know, {by || who.replace(/^T/, 't')} receives a $5,000 referral fee, or credit towards a Strategy Day of their own, if you go ahead.</p>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
