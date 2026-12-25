import React, { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import LoopVideo from '../components/LoopVideo';
import { Mark, VIDEO_TONE } from '../components/Opener';
import { CHECKS, HANDOFF, MESSAGE, OFFER, REPUTATION, ROLE } from '../content/partner-hub';
import { trackCta } from '../lib/track';

/*
  /partners/<slug>/<key>. One private link per partner.

  Sean, 25 Dec 2026: "Give them one link, one message, one form, and one call",
  "i'd want it to be premium, and have the intro branding in the page". Opens on
  the logo opener (PartnersOpener) and stays in its two colours. Sections are
  stacked, no cards. The checklist never blocks the form: "If they are unsure,
  they submit anyway and let you qualify."

  Words: src/content/partner-hub.ts. Data: netlify/functions/partner-hub.ts.
  /partners/example/demo shows sample founders and sends nothing.
*/

const { bg: INK, fg: BONE } = VIDEO_TONE.dark;
const SOFT = 'rgba(236,232,224,0.68)';
const LINE = 'rgba(236,232,224,0.18)';
const API = '/.netlify/functions/partner-hub';
const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ECE8E0]';

type FounderRow = { id: string; name: string; company: string; at: string; status: string; commission: 'owed' | 'paid' | null };
type Hub = {
  name: string;
  totals: { submitted: number; fitCalls: number; approved: number; paid: number; owedCents: number; commissionPaidCents: number };
  founders: FounderRow[];
};

const DEMO: Hub = {
  name: 'Example Partner',
  totals: { submitted: 3, fitCalls: 2, approved: 2, paid: 1, owedCents: 500000, commissionPaidCents: 0 },
  founders: [
    { id: '3', name: 'Example Founder C', company: 'Company C', at: '2026-12-22', status: 'Awaiting fit review', commission: null },
    { id: '2', name: 'Example Founder B', company: 'Company B', at: '2026-12-15', status: 'Approved', commission: null },
    { id: '1', name: 'Example Founder A', company: 'Company A', at: '2026-12-08', status: 'Paid', commission: 'owed' },
  ],
};

const money = (cents: number) => `$${(cents / 100).toLocaleString('en-AU')}`;
const day = (iso: string) => new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' });

function Block({ children, id }: { children: React.ReactNode; id?: string }) {
  const reduce = useReducedMotion();
  return (
    <section id={id} className="scroll-mt-6 px-6 py-16 md:py-28">
      <motion.div
        className="mx-auto max-w-[760px]"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}

const Lockup = ({ size = 38 }: { size?: number }) => (
  <div className="flex flex-col items-center gap-5">
    <Mark color={BONE} draw={false} size={size} />
    <span className="pl-[0.42em] text-[11px] font-medium uppercase tracking-[0.42em] md:text-[12px]">The Authority Engine</span>
  </div>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-[32px] font-light leading-[1.12] tracking-[-0.02em] [text-wrap:balance] md:text-[48px]">{children}</h2>
);
const P = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-[17px] font-light leading-[1.65] md:text-[19px] ${className}`} style={{ color: SOFT }}>{children}</p>
);
const solid = `inline-flex min-h-[56px] items-center justify-center px-9 text-[16px] font-medium transition-opacity duration-300 hover:opacity-85 disabled:opacity-50 ${ring}`;
const box = `h-6 w-6 shrink-0 accent-[#ECE8E0] [color-scheme:dark] ${ring}`;
const solidStyle = { background: BONE, color: INK };

function Copy({ text, label, name }: { text: string; label: string; name: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  const copy = async () => {
    trackCta(`partner-hub-copy-${name}`);
    try {
      await navigator.clipboard.writeText(text);
      setState('done');
    } catch {
      setState('failed');
    }
    window.setTimeout(() => setState('idle'), 2500);
  };
  return (
    <button type="button" onClick={copy} className={`${solid} mt-10 w-full sm:w-auto`} style={solidStyle}>
      <span aria-live="polite">{state === 'done' ? 'Copied' : state === 'failed' ? 'Select the text and copy it' : label}</span>
    </button>
  );
}

const Script = ({ text }: { text: string }) => (
  <div className="mt-8 space-y-5 md:mt-10">
    {text.split('\n\n').map((p) => <p key={p} className="text-[20px] font-light leading-[1.55] md:text-[25px]">{p}</p>)}
  </div>
);

/* ---------- submit ---------- */

const FIELDS = [
  { k: 'name', label: 'Founder name', type: 'text' },
  { k: 'company', label: 'Business', type: 'text' },
  { k: 'website', label: 'Website', type: 'text' },
  { k: 'email', label: 'Email', type: 'email' },
  { k: 'revenue', label: 'Estimated monthly revenue', type: 'text' },
  { k: 'dealSize', label: 'Average sale', type: 'text' },
] as const;
const EMPTY = { name: '', company: '', website: '', email: '', revenue: '', dealSize: '', why: '' };

function SubmitFounder({ slug, hubKey, demo, onSent }: { slug: string; hubKey: string; demo: boolean; onSent: (row: FounderRow) => void }) {
  const [form, setForm] = useState(EMPTY);
  const [yes, setYes] = useState<string[]>([]);
  const [permission, setPermission] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    const flags = CHECKS.filter((c) => !yes.includes(c));
    try {
      if (!demo) {
        const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug, key: hubKey, founder: { ...form, flags, permission } }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error || 'That did not go through. Try again.');
      }
      trackCta('partner-hub-submitted');
      onSent({ id: `new-${Date.now()}`, name: form.name, company: form.company, at: new Date().toISOString(), status: 'Awaiting fit review', commission: null });
      setSent(form.name);
      setForm(EMPTY);
      setYes([]);
      setPermission(false);
    } catch (err) {
      setError(err instanceof TypeError ? 'That did not go through. Check your connection and try again.' : (err as Error).message);
    }
    setBusy(false);
  };

  if (sent) {
    return (
      <div role="status" className="mt-10">
        <p className="text-[26px] font-light leading-[1.3] md:text-[34px]">Submitted. Awaiting fit review.</p>
        <P className="mt-4">You will get an email confirming we have {sent}.</P>
        <button type="button" onClick={() => setSent('')} className={`mt-8 min-h-[44px] text-[16px] underline underline-offset-8 ${ring}`}>Submit another founder</button>
      </div>
    );
  }

  const input = 'mt-1 w-full border-0 border-b bg-transparent px-0 py-3 text-[18px] font-light text-[#ECE8E0] outline-none transition-colors focus:border-[#ECE8E0] md:text-[20px]';
  return (
    <form onSubmit={submit} className="mt-10">
      <fieldset>
        <legend className="text-[17px] font-light leading-[1.65] md:text-[19px]" style={{ color: SOFT }}>
          Tick every yes. If you are unsure, submit anyway and let us qualify.
        </legend>
        <div className="mt-5">
          {CHECKS.map((c) => (
            <label key={c} className="flex min-h-[46px] cursor-pointer items-center gap-4 text-[17px] font-light md:text-[19px]">
              <input type="checkbox" checked={yes.includes(c)} onChange={(e) => setYes((y) => (e.target.checked ? [...y, c] : y.filter((x) => x !== c)))} className={box} />
              {c}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-12 space-y-7">
        {FIELDS.map((f) => (
          <label key={f.k} className="block text-[15px]" style={{ color: SOFT }}>
            {f.label}
            <input type={f.type} required autoComplete="off" maxLength={200} value={form[f.k]} onChange={(e) => setForm((s) => ({ ...s, [f.k]: e.target.value }))} className={input} style={{ borderColor: 'rgba(236,232,224,0.4)' }} />
          </label>
        ))}
        <label className="block text-[15px]" style={{ color: SOFT }}>
          Why they may be a fit
          <textarea required rows={3} maxLength={2000} value={form.why} onChange={(e) => setForm((s) => ({ ...s, why: e.target.value }))} className={`${input} resize-y`} style={{ borderColor: 'rgba(236,232,224,0.4)' }} />
        </label>
        <label className="flex cursor-pointer items-start gap-4 py-2 text-[17px] font-light leading-[1.5]">
          <input type="checkbox" required checked={permission} onChange={(e) => setPermission(e.target.checked)} className={`mt-0.5 ${box}`} />
          They have given permission for Authority Engine to contact them.
        </label>
      </div>
      {error && <p role="alert" className="mt-6 text-[17px] text-[#FF9C8F]">{error}</p>}
      <button type="submit" disabled={busy} className={`${solid} mt-8 w-full sm:w-auto`} style={solidStyle}>{busy ? 'Submitting' : 'Submit a founder'}</button>
    </form>
  );
}

/* ---------- status ---------- */

function Status({ hub }: { hub: Hub }) {
  const t = hub.totals;
  const rows: [string, string][] = [
    ['Founders submitted', String(t.submitted)],
    ['Fit calls completed', String(t.fitCalls)],
    ['Approved', String(t.approved)],
    ['Paid clients', String(t.paid)],
    ['Commission owed', money(t.owedCents)],
    ['Commission paid', money(t.commissionPaidCents)],
  ];
  return (
    <div data-clarity-mask="true">
      {hub.founders.length === 0 ? (
        <P className="mt-6">Nobody yet. The first founder you submit shows here.</P>
      ) : (
        <ul className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
          {hub.founders.map((f) => (
            <li key={f.id} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8" style={{ borderTop: `1px solid ${LINE}` }}>
              <div className="min-w-0">
                <p className="break-words text-[19px] font-normal md:text-[21px]">{f.name}</p>
                <p className="break-words text-[15px]" style={{ color: SOFT }}>{f.company}, submitted {day(f.at)}</p>
              </div>
              <p className="shrink-0 text-[17px]">{f.status}{f.commission && <span style={{ color: SOFT }}>, $5,000 {f.commission}</span>}</p>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-12">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-6 py-2.5 text-[17px] font-light md:text-[19px]">
            <dt style={{ color: SOFT }}>{k}</dt>
            <dd className="tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------- the page ---------- */

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen" style={{ background: INK, color: BONE }}>
    <SEO title="Partner Hub" description="Bring us a qualified founder. We deliver the Strategy Day. You earn $5,000." path="/partners" noIndex />
    {children}
  </div>
);

export default function PartnerHub() {
  const { slug = '', key = '' } = useParams();
  const demo = slug === 'example' && key === 'demo';
  const [hub, setHub] = useState<Hub | null>(demo ? DEMO : null);
  const [state, setState] = useState<'loading' | 'ready' | 'closed' | 'failed'>(demo ? 'ready' : slug && key ? 'loading' : 'closed');

  const load = useCallback(() => {
    if (demo || !slug || !key) return;
    setState('loading');
    fetch(`${API}?slug=${encodeURIComponent(slug)}&key=${encodeURIComponent(key)}`)
      .then(async (r) => {
        if (r.status === 403) return setState('closed');
        if (!r.ok) throw new Error(String(r.status));
        setHub(await r.json());
        setState('ready');
      })
      .catch(() => setState('failed'));
  }, [demo, slug, key]);
  useEffect(load, [load]);

  if (state !== 'ready' || !hub) {
    return (
      <Shell>
        <main className="flex min-h-[100svh] flex-col items-center justify-center gap-12 px-6 text-center" aria-busy={state === 'loading'}>
          <Lockup />
          {state === 'closed' && <P>Partners each have a private link. Use the one we sent you.</P>}
          {state === 'failed' && (
            <div>
              <P>Your hub did not load.</P>
              <button type="button" onClick={load} className={`${solid} mt-8`} style={solidStyle}>Try again</button>
            </div>
          )}
        </main>
      </Shell>
    );
  }

  /* Shown straight away. The server's own list can be a minute behind. */
  const added = (row: FounderRow) =>
    setHub((h) => h && { ...h, founders: [row, ...h.founders], totals: { ...h.totals, submitted: h.totals.submitted + 1 } });

  return (
    <Shell>
      <main>
        <section className="flex min-h-[92svh] flex-col items-center px-6 pb-14 pt-12 text-center md:pt-16">
          <Lockup />
          <div className="my-auto flex flex-col items-center py-12">
            <h1 className="max-w-[1000px] text-[7.5vw] font-light leading-[1.18] tracking-[-0.03em] sm:text-[48px] sm:leading-[1.1] md:text-[68px]">
              Bring us a qualified founder.<br />We deliver the Strategy Day.<br />You earn $5,000.
            </h1>
            <p className="mt-8 max-w-[600px] text-[18px] font-light leading-[1.6] md:text-[20px]" style={{ color: SOFT }}>{ROLE}</p>
            <a href="#submit" onClick={() => trackCta('partner-hub-hero')} className={`${solid} mt-11`} style={solidStyle}>Submit a founder</a>
            <a href="#founders" className={`mt-5 inline-flex min-h-[44px] items-center text-[16px] underline underline-offset-8 ${ring}`}>Your founders</a>
          </div>
        </section>

        <LoopVideo src="/founding/sd-reel9.mp4" alt="Sean running Strategy Days with founders and their teams" className="block aspect-[4/3] w-full object-cover contrast-[1.08] grayscale md:aspect-[21/9]" />

        <Block id="message">
          <H2>Send this to one founder</H2>
          <Script text={MESSAGE} />
          <Copy text={MESSAGE} label="Copy the message" name="message" />
          <p className="mt-14 text-[17px] font-normal md:text-[19px]">{REPUTATION}</p>
          <P className="mt-2">Only make an introduction if you genuinely believe the conversation could be useful.</P>
        </Block>

        <Block id="submit">
          <H2>Submit a founder</H2>
          <SubmitFounder slug={slug} hubKey={key} demo={demo} onSent={added} />
        </Block>

        <Block id="call">
          <H2>Say this on the fit call</H2>
          <Script text={HANDOFF} />
          <Copy text={HANDOFF} label="Copy the handoff" name="handoff" />
          <P className="mt-10">We explain the process, answer the questions and handle the payment.</P>
        </Block>

        <Block id="founders">
          <H2>Your founders</H2>
          <Status hub={hub} />
        </Block>

        <Block id="offer">
          <H2>The Strategy Day</H2>
          <P className="mt-6">The founder invests $10,000. Your commission is $5,000.</P>
          <div className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
            {OFFER.map((o) => {
              const List = o.numbered ? 'ol' : 'ul';
              return (
                <details key={o.title} className="group" style={{ borderTop: `1px solid ${LINE}` }}>
                  <summary className={`flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-light md:text-[22px] [&::-webkit-details-marker]:hidden ${ring}`}>
                    {o.title}
                    <span aria-hidden="true" className="text-[26px] font-light leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <List className={`space-y-3 pb-8 pl-5 text-[17px] font-light leading-[1.6] md:text-[18px] ${o.numbered ? 'list-decimal' : 'list-disc'}`} style={{ color: SOFT }}>
                    {o.lines.map((l) => <li key={l} className="pl-1">{l}</li>)}
                  </List>
                  {o.after && <P className="-mt-2 pb-8">{o.after}</P>}
                </details>
              );
            })}
          </div>
        </Block>

        <footer className="flex justify-center px-6 pb-24 pt-10 md:pb-32"><Lockup size={44} /></footer>
      </main>
    </Shell>
  );
}
