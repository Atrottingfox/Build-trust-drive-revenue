import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import LoopVideo from '../components/LoopVideo';
import { Mark, VIDEO_TONE } from '../components/Opener';
import { CHECKS, FAQ, FOLLOWUP, HANDOFF, HEADLINE, INTRO_METHODS, MEMO, MESSAGE, NOTE, OFFER, PROCESS, PROTECT, REPUTATION, ROLE, PROOF, SUMMARY, VALUES, WHAT_NEXT_VIDEO } from '../content/partner-hub';
import { trackCta } from '../lib/track';

/*
  /associates/<slug>/<key> (and the old /partners/<slug>/<key>). One private link per associate.

  Sean, 25 Dec 2026, later: renamed Associates, six pages as tabs in the order of
  his Hub brief: Start here, The offer, Qualification, Submit a founder, Scripts,
  Your introductions. His note, values, process and "How we protect your name"
  sit inside Start here and The offer rather than as pages of their own.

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
  line?: string;
  totals: { submitted: number; fitCalls: number; approved: number; paid: number; owedCents: number; commissionPaidCents: number };
  founders: FounderRow[];
};

const DEMO: Hub = {
  name: 'Example Associate',
  line: 'Every founder I have met through you has been the real deal.',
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
const EMPTY = { name: '', company: '', website: '', email: '', revenue: '', dealSize: '', why: '', content: '', publishing: '', introMethod: '' };
const OPTIONAL_FIELDS = [
  { k: 'content', label: 'Current content support (optional)' },
  { k: 'publishing', label: 'How often they publish (optional)' },
] as const;

function SubmitFounder({ slug, hubKey, demo, onSent, yes, clearYes, toChecklist }: { slug: string; hubKey: string; demo: boolean; onSent: (row: FounderRow) => void; yes: string[]; clearYes: () => void; toChecklist: () => void }) {
  const [form, setForm] = useState(EMPTY);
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
      clearYes();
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
      <P>
        {yes.length} of {CHECKS.length} ticked on the{' '}
        <button type="button" onClick={toChecklist} className={`underline underline-offset-4 ${ring}`}>qualification checklist</button>.
        {yes.length < CHECKS.length && ' If you are unsure, submit anyway and let us qualify.'}
      </P>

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
        {OPTIONAL_FIELDS.map((f) => (
          <label key={f.k} className="block text-[15px]" style={{ color: SOFT }}>
            {f.label}
            <input type="text" autoComplete="off" maxLength={f.k === 'content' ? 300 : 80} value={form[f.k]} onChange={(e) => setForm((s) => ({ ...s, [f.k]: e.target.value }))} className={input} style={{ borderColor: 'rgba(236,232,224,0.4)' }} />
          </label>
        ))}
        <fieldset>
          <legend className="text-[15px]" style={{ color: SOFT }}>How you will introduce them (optional)</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {INTRO_METHODS.map((m) => (
              <label key={m} className="flex min-h-[44px] cursor-pointer items-center gap-3 pr-4 text-[17px] font-light">
                <input type="radio" name="introMethod" value={m} checked={form.introMethod === m} onChange={() => setForm((s) => ({ ...s, introMethod: m }))} className={box} />
                {m}
              </label>
            ))}
          </div>
        </fieldset>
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

const TABS = [
  ['start', 'Start here'],
  ['offer', 'The offer'],
  ['qualify', 'Qualification'],
  ['submit', 'Submit a founder'],
  ['scripts', 'Scripts'],
  ['introductions', 'Your introductions'],
] as const;
type Tab = (typeof TABS)[number][0];

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen" style={{ background: INK, color: BONE }}>
    <SEO title="Associates" description="Bring us a qualified founder. We deliver the Strategy Day. You earn $5,000." path="/associates" noIndex />
    {children}
  </div>
);

export default function PartnerHub() {
  const { slug = '', key = '' } = useParams();
  const demo = slug === 'example' && key === 'demo';
  const [hub, setHub] = useState<Hub | null>(demo ? DEMO : null);
  const [state, setState] = useState<'loading' | 'ready' | 'closed' | 'failed'>(demo ? 'ready' : slug && key ? 'loading' : 'closed');
  const [tab, setTab] = useState<Tab>(() => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return (TABS.find(([t]) => t === h)?.[0] as Tab) || 'start';
  });
  const [yes, setYes] = useState<string[]>([]);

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

  /* Six tabs do not fit a phone: keep the open one in view. */
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = nav.current;
    const on = el?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (el && on) el.scrollLeft = on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2;
  }, [tab, state]);

  if (state !== 'ready' || !hub) {
    return (
      <Shell>
        <main className="flex min-h-[100svh] flex-col items-center justify-center gap-12 px-6 text-center" aria-busy={state === 'loading'}>
          <Lockup />
          {state === 'closed' && <P>Each associate has a private link. Use the one we sent you.</P>}
          {state === 'failed' && (
            <div>
              <P>Your page did not load.</P>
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

  const go = (t: Tab) => {
    setTab(t);
    window.history.replaceState(null, '', `#${t}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    trackCta(`associates-tab-${t}`);
  };
  const first = hub.name.trim().split(/\s+/)[0];
  const founderPage = `${window.location.origin}/partnerday?partner=${encodeURIComponent(slug)}&by=${encodeURIComponent(hub.name)}`;

  return (
    <Shell>
      <nav ref={nav} aria-label="Associates" className="sticky top-0 z-20 overflow-x-auto" style={{ background: INK, borderBottom: `1px solid ${LINE}` }}>
        <div role="tablist" className="mx-auto flex max-w-[1100px] gap-1 px-4 md:justify-center">
          {TABS.map(([t, label]) => (
            <button key={t} role="tab" aria-selected={tab === t} type="button" onClick={() => go(t)}
              className={`min-h-[52px] shrink-0 whitespace-nowrap px-4 text-[14px] tracking-[0.02em] transition-opacity md:text-[15px] ${ring}`}
              style={{ opacity: tab === t ? 1 : 0.55, borderBottom: tab === t ? `2px solid ${BONE}` : '2px solid transparent' }}>
              {label}
            </button>
          ))}
        </div>
      </nav>

      <main>
        {tab === 'start' && (
          <>
            <section className="flex min-h-[86svh] flex-col items-center px-6 pb-14 pt-12 text-center md:pt-16">
              <Lockup />
              <div className="my-auto flex flex-col items-center py-12">
                <h1 className="max-w-[1000px] text-[7vw] font-light leading-[1.18] tracking-[-0.03em] sm:text-[48px] sm:leading-[1.1] md:text-[68px]">
                  {HEADLINE.map((l, i) => <React.Fragment key={l}>{i > 0 && <br />}{l}</React.Fragment>)}
                </h1>
                <p className="mt-8 max-w-[600px] text-[18px] font-light leading-[1.6] md:text-[20px]" style={{ color: SOFT }}>{ROLE}</p>
                <button type="button" onClick={() => go('qualify')} className={`${solid} mt-11`} style={solidStyle}>I have a founder in mind</button>
              </div>
            </section>

            <LoopVideo src="/founding/sd-reel9.mp4" alt="Sean running Strategy Days with founders and their teams" className="block aspect-[4/3] w-full object-cover contrast-[1.08] grayscale md:aspect-[21/9]" />

            <Block id="note">
              <p className="text-[22px] font-normal md:text-[26px]">{first},</p>
              <div className="mt-8 space-y-6 text-[20px] font-light leading-[1.55] md:text-[25px]">
                <p>{NOTE.open}{hub.line ? ` ${hub.line}` : ''}</p>
                <p>{NOTE.body}</p>
                <p>{NOTE.close}</p>
              </div>
              <p className="mt-10 text-[22px] font-normal md:text-[26px]">Sean</p>
            </Block>

            {WHAT_NEXT_VIDEO && (
              <Block id="what-next">
                <H2>What happens next</H2>
                <video src={WHAT_NEXT_VIDEO} controls playsInline preload="metadata" className="mt-10 block aspect-video w-full bg-black" />
              </Block>
            )}

            <Block id="values">
              <H2>What we stand for</H2>
              <dl className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {VALUES.map((v) => (
                  <div key={v.name} className="py-7" style={{ borderTop: `1px solid ${LINE}` }}>
                    <dt className="text-[22px] font-light md:text-[28px]">{v.name}</dt>
                    <dd className="mt-2"><P>{v.line}</P></dd>
                  </div>
                ))}
              </dl>
              <button type="button" onClick={() => go('offer')} className={`${solid} mt-14 w-full sm:w-auto`} style={solidStyle}>See the offer</button>
            </Block>
          </>
        )}

        {tab === 'offer' && (
          <>
            <Block id="offer">
              <H2>The Strategy Day</H2>
              <P className="mt-6">Compress six months into six hours. In one day, we identify and attack the exact constraint stopping viewers turning into buyers.</P>
              <dl className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {SUMMARY.map((r) => (
                  <div key={r.k} className="grid gap-2 py-6 md:grid-cols-[220px_1fr] md:gap-8" style={{ borderTop: `1px solid ${LINE}` }}>
                    <dt className="text-[17px] font-normal md:text-[19px]">{r.k}</dt>
                    <dd><P>{r.v}</P></dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-16 text-[22px] font-light md:text-[28px]">{OFFER[0].title}</h3>
              <ul className="mt-6 list-disc space-y-3 pl-5 text-[17px] font-light leading-[1.6] md:text-[19px]" style={{ color: SOFT }}>
                {OFFER[0].lines.map((l) => <li key={l} className="pl-1">{l}</li>)}
              </ul>
            </Block>

            <Block id="proof">
              <p className="text-[13px] uppercase tracking-[0.28em]" style={{ color: SOFT }}>Proof</p>
              <p className="mt-6 text-[32px] font-light md:text-[44px]">{PROOF.name}</p>
              <ul className="mt-6 space-y-2 text-[20px] font-light md:text-[25px]">
                {PROOF.lines.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </Block>

            <Block id="faq">
              <H2>What founders ask</H2>
              <P className="mt-6">So you never have to improvise an answer.</P>
              <div className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {FAQ.map((x) => (
                  <details key={x.q} className="group" style={{ borderTop: `1px solid ${LINE}` }}>
                    <summary className={`flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-light md:text-[22px] [&::-webkit-details-marker]:hidden ${ring}`}>
                      {x.q}
                      <span aria-hidden="true" className="text-[26px] font-light leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <P className="pb-8">{x.a}</P>
                  </details>
                ))}
              </div>
            </Block>

            <Block id="process">
              <H2>How we work</H2>
              <p className="mt-8 text-[20px] font-light leading-[1.55] md:text-[24px]">Hey {first}, {MEMO}</p>
              <ol className="mt-12" style={{ borderBottom: `1px solid ${LINE}` }}>
                {PROCESS.map((s, i) => (
                  <li key={s.step} className="flex gap-6 py-6" style={{ borderTop: `1px solid ${LINE}` }}>
                    <span className="w-6 shrink-0 text-[17px] tabular-nums" style={{ color: SOFT }}>{i + 1}</span>
                    <p className="text-[18px] font-light leading-[1.55] md:text-[20px]"><span className="font-normal">{s.step}</span>{s.line && ` ${s.line}`}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="protect">
              <H2>How we protect your name</H2>
              <p className="mt-8 text-[20px] font-normal md:text-[24px]">{REPUTATION} Everything here is built around that.</p>
              <ul className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {PROTECT.map((x) => (
                  <li key={x.head} className="py-6" style={{ borderTop: `1px solid ${LINE}` }}>
                    <p className="text-[18px] font-normal md:text-[20px]">{x.head}</p>
                    <P className="mt-1">{x.line}</P>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="terms">
              <H2>The terms</H2>
              <div className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {OFFER.slice(1).map((o) => {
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
          </>
        )}

        {tab === 'qualify' && (
          <Block id="qualify">
            <H2>Who we take</H2>
            <P className="mt-6">Tick every yes. If you are unsure, submit anyway and let us qualify.</P>
            <div className="mt-8">
              {CHECKS.map((c) => (
                <label key={c} className="flex min-h-[50px] cursor-pointer items-center gap-4 text-[18px] font-light md:text-[20px]">
                  <input type="checkbox" checked={yes.includes(c)} onChange={(e) => setYes((y) => (e.target.checked ? [...y, c] : y.filter((x) => x !== c)))} className={box} />
                  {c}
                </label>
              ))}
            </div>
            <button type="button" onClick={() => go('submit')} className={`${solid} mt-12 w-full sm:w-auto`} style={solidStyle}>Submit this founder</button>
          </Block>
        )}

        {tab === 'submit' && (
          <>
            <Block id="message">
              <H2>Send this to them</H2>
              <Script text={MESSAGE} />
              <Copy text={MESSAGE} label="Copy the message" name="message" />
              <h3 className="mt-16 text-[22px] font-light md:text-[28px]">Their founder page</h3>
              <P className="mt-4">Send this link with the message. It opens the Strategy Day page with your name on it.</P>
              <p className="mt-6 break-all text-[16px] font-light md:text-[18px]">{founderPage}</p>
              <Copy text={founderPage} label="Copy the link" name="founder-page" />
              <p className="mt-14 text-[17px] font-normal md:text-[19px]">{REPUTATION}</p>
              <P className="mt-2">Only make an introduction if you genuinely believe the conversation could be useful.</P>
            </Block>
            <Block id="submit">
              <H2>Submit a founder</H2>
              <SubmitFounder slug={slug} hubKey={key} demo={demo} onSent={added} yes={yes} clearYes={() => setYes([])} toChecklist={() => go('qualify')} />
            </Block>
          </>
        )}

        {tab === 'scripts' && (
          <>
            {([['Introduction', MESSAGE, 'message'], ['Handoff, on the fit call', HANDOFF, 'handoff'], ['Follow up, after the call', FOLLOWUP, 'followup']] as const).map(([title, text, name]) => (
              <Block key={name} id={name}>
                <H2>{title}</H2>
                <Script text={text} />
                <Copy text={text} label="Copy" name={name} />
              </Block>
            ))}
            <Block id="call-note">
              <P>We explain the process, answer the questions and handle the payment.</P>
            </Block>
          </>
        )}

        {tab === 'introductions' && (
          <Block id="introductions">
            <H2>Your introductions</H2>
            <Status hub={hub} />
          </Block>
        )}

        <footer className="flex justify-center px-6 pb-24 pt-10 md:pb-32"><Lockup size={44} /></footer>
      </main>
    </Shell>
  );
}
