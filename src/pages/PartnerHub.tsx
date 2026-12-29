import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import ScrollLetter from '../components/ScrollLetter';
import LoopVideo from '../components/LoopVideo';
import { Mark, ROOM, VIDEO_TONE, usePartnersIntro } from '../components/Opener';
import { ArrowRight, Check as Tick, ChevronDown } from 'lucide-react';
import { Logo } from '../components/ui/Logo';
import { CHECKS, CONVERSATION, CONVERSATION_RULES, DAY, FAQ, FOLLOWUP, HANDOFF, HEADLINE, INTRO_METHODS, MEMO, NOTE, OFFER, OPENING, OPENING_HEAD, PROCESS, PROTECT, REPUTATION, REWARD, REWARD_LABEL, ROLE, type RewardChoice, SECTIONS, SELECTIVE, SUMMARY, WHAT_NEXT_VIDEO } from '../content/partner-hub';
import { trackCta } from '../lib/track';

/*
  /associates/<slug>/<key> (and the old /partners/<slug>/<key>). One private link per associate.

  Sean, 25 Dec 2026, later: renamed Associates, six pages as tabs in the order of
  his Hub brief: Start here, The offer, Qualification, Submit a founder, Scripts,
  Your introductions. His note, values, process and "How we protect your name"
  sit inside Start here and The offer rather than as pages of their own.

  Sean, 25 Dec 2026: "Give them one link, one message, one form, and one call",
  "i'd want it to be premium, and have the intro branding in the page". Opens on
  the logo opener (PartnersOpener). Sections are stacked, no cards. The checklist never blocks the form: "If they are unsure,
  they submit anyway and let you qualify."

  Look (Sean, 26 Dec): the first screen is one lit edge of the A with the
  Strategy Day room behind it, both founders in the frame. Everything under it
  follows the close of authorityengine.com.au ("it can look like this"): white
  headline fading to grey, bright lead word, quiet rest, white pill button. Blue
  is only ever the logo. Never tint his photos.

  Sean, 26 Dec, later: a taller picture and fewer
  words at the top on a phone, no sideways tabs on a phone (one menu instead),
  "What we stand for" out, and who we work with plus the home page $100M+ line
  in as the status play, in place of the Taki proof.

  Words: src/content/partner-hub.ts. Data: netlify/functions/partner-hub.ts.
  /partners/example/demo shows sample founders and sends nothing.
*/

const { fg: BONE } = VIDEO_TONE.dark;
const SOFT = '#a1a1aa';
const LINE = 'rgba(63,63,70,0.6)';
const API = '/.netlify/functions/partner-hub';
const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';

/* Tells Sean when an associate opens their page, and what they copy (29 Dec).
   One visit per browser tab, each thing once. Never gets in the page's way.
   ?preview on the link leaves his own looks out of the count. */
let seenBy: { slug: string; key: string } | null = null;
function seen(what: string) {
  if (!seenBy) return;
  try {
    const visit = sessionStorage.getItem('associates-visit') || Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) => n.toString(16).padStart(2, '0')).join('');
    sessionStorage.setItem('associates-visit', visit);
    const mark = `associates-seen-${seenBy.slug}-${what}`;
    if (sessionStorage.getItem(mark)) return;
    sessionStorage.setItem(mark, '1');
    fetch(API, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...seenBy, seen: { visit, what } }) }).catch(() => {});
  } catch {
    /* ignore */
  }
}

type FounderRow = { id: string; name: string; company: string; at: string; status: string; commission: 'owed' | 'paid' | null; reward?: RewardChoice };
type Hub = {
  name: string;
  line?: string;
  test?: boolean;
  totals: { submitted: number; fitCalls: number; approved: number; paid: number; owedCents: number; commissionPaidCents: number; credits?: number };
  founders: FounderRow[];
};

const DEMO: Hub = {
  name: 'Example Associate',
  line: '',
  totals: { submitted: 3, fitCalls: 2, approved: 2, paid: 1, owedCents: 500000, commissionPaidCents: 0, credits: 0 },
  founders: [
    { id: '3', name: 'Example Founder C', company: 'Company C', at: '2026-12-22', status: 'Awaiting fit review', commission: null },
    { id: '2', name: 'Example Founder B', company: 'Company B', at: '2026-12-15', status: 'Approved', commission: null, reward: 'day' },
    { id: '1', name: 'Example Founder A', company: 'Company A', at: '2026-12-08', status: 'Paid', commission: 'owed' },
  ],
};

const money = (cents: number) => `$${(cents / 100).toLocaleString('en-AU')}`;
const day = (iso: string) => new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' });

function Block({ children, id, first, side }: { children: React.ReactNode; id?: string; first?: boolean; side?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <section id={id} className={`scroll-mt-28 px-6 py-16 md:py-24 ${side ? 'lg:scroll-mt-[72px] lg:px-0 lg:py-20' : ''} ${first ? '' : 'border-t border-zinc-800/60'}`}>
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

/* The opening picture (Sean, 29 Dec: "the line down the middle slice in, with the
   photo and text float in separately but make it super subtle"). One file shown
   twice: once cut to the line, once to everything right of it. They overlap a
   little, and "lighten" makes the overlap invisible. Waits for the file, so a
   slow connection still sees it. Movement is in index.css. */
function RoomPicture({ phone, enter, clear }: { phone?: boolean; enter: boolean; clear: boolean }) {
  const [here, setHere] = useState(false);
  /* Arrived after the opener had gone: nothing left to wait for. */
  const [late, setLate] = useState(false);
  const pic = {
    src: phone ? ROOM.phone : ROOM.wide,
    width: phone ? 1600 : 3200,
    height: phone ? 1222 : 2000,
    onLoad: () => { if (!here) setLate(clear); setHere(true); },
    onError: () => setHere(true),
  };
  const at = phone ? { left: '12%', translate: '-12% 0' } : { right: 0 };
  /* The blend sits on the outside and the movement on the inside. Both on one
     element left a bright streak down the photo while it faded in. */
  const box = `absolute top-0 h-full mix-blend-lighten ${late ? '[--hold:0ms]' : ''} ${phone ? 'room-phone aspect-[1600/1222]' : 'room-wide aspect-[1.6]'}`;
  const img = `block h-full w-full ${enter ? (here ? 'is-in' : 'opacity-0') : ''}`;
  return (
    <>
      <div className={box} style={at}><img {...pic} alt="Sean at the blackboard on a Strategy Day, with two founders in the room" className={`${img} room-photo`} /></div>
      <div className={box} style={at} aria-hidden="true"><img {...pic} alt="" className={`${img} room-line`} /></div>
    </>
  );
}

/* Full width rows: the name large on the left, what it is on the right. */
function WideRows({ rows }: { rows: readonly (readonly string[])[] }) {
  return (
    <dl className="mt-6 md:mt-10">
      {rows.map(([k, v]) => (
        <div key={k} className="border-t border-zinc-700/70 py-6 md:py-7 lg:grid lg:grid-cols-[5fr_7fr] lg:items-baseline lg:gap-10">
          <dt className="font-display text-[24px] font-bold leading-[1.15] tracking-[-0.03em] text-white [text-wrap:balance] md:text-[28px]">{k}</dt>
          <dd className="mt-2 text-[17px] leading-[1.5] text-zinc-300 [text-wrap:pretty] first-letter:uppercase md:text-[18px] lg:mt-0">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* What the founder leaves with: the name, then what it is right under it. */
function DayGets({ className = '' }: { className?: string }) {
  return (
    <dl className={className}>
      {DAY.gets.map(([k, v], i) => (
        <div key={k} className="py-[18px] first:pt-0" style={i ? { borderTop: `1px solid ${LINE}` } : undefined}>
          <dt className="text-[18px] font-semibold leading-[1.4] text-white md:text-[21px]">{k}</dt>
          <dd className="mt-1 text-[16px] leading-[1.5] text-zinc-400 [text-wrap:pretty] first-letter:uppercase md:text-[18px]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* The offer page, broken down (Sean, 26 Dec: "a breakdown alongside it of each section so it's easy to jump to").
   Beside the page on a computer, a short list at the top on a phone. */
const OFFER_SECTIONS = [['offer', 'The Strategy Day'], ['gets', 'What the founder gets'], ['company', "Who we've helped"], ['faq', 'What founders ask'], ['process', 'How we work'], ['protect', 'How we protect your name'], ['terms', 'The terms']] as const;
function OnThisPage() {
  const [on, setOn] = useState<string>('offer');
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = OFFER_SECTIONS.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.35);
      setOn(end ? 'terms' : passed[passed.length - 1]?.[0] ?? 'offer');
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  const jump = (id: string) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setOpen(false);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }));
  };
  return (
    <nav aria-label="On this page" className="px-6 pt-6 lg:sticky lg:top-[72px] lg:self-start lg:px-0 lg:pt-20">
      <button type="button" aria-expanded={open} aria-controls="on-this-page" onClick={() => setOpen((o) => !o)} className={`flex min-h-[52px] w-full items-center justify-between border-b border-zinc-800/60 text-[17px] font-semibold lg:hidden ${ring}`}>
        On this page
        <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <ul id="on-this-page" className={`${open ? '' : 'hidden'} py-2 lg:block lg:py-0`}>
        {OFFER_SECTIONS.map(([id, label]) => (
          <li key={id}>
            <button type="button" aria-current={on === id ? 'location' : undefined} onClick={() => jump(id)}
              className={`flex min-h-[48px] w-full items-center text-left text-[17px] font-medium text-zinc-300 transition-colors hover:text-white lg:min-h-[44px] lg:text-[16px] ${on === id ? 'lg:text-white' : 'lg:text-zinc-400'} ${ring}`}>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const Lockup = ({ size = 38 }: { size?: number }) => (
  <div className="flex flex-col items-center gap-5">
    <Mark color={BONE} draw={false} size={size} />
    <span className="pl-[0.42em] text-[11px] font-medium uppercase tracking-[0.42em] md:text-[12px]">The Authority Engine</span>
  </div>
);
const FADE = 'bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent';
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className={`pb-2 font-display text-[38px] font-extrabold leading-[1.02] tracking-[-0.04em] [text-wrap:balance] md:text-[60px] ${FADE}`}>{children}</h2>
);
const H3 = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <h3 className={`font-display text-[24px] font-bold tracking-[-0.02em] text-white md:text-[30px] ${className}`}>{children}</h3>
);
const P = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-[17px] leading-[1.6] text-zinc-400 md:text-[19px] ${className}`}>{children}</p>
);
const solid = `btn-shine inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-white px-9 text-[16px] font-semibold text-black shadow-[0_0_40px_-5px_rgba(255,255,255,0.18)] transition-colors hover:bg-zinc-100 disabled:opacity-50 ${ring}`;

/* A real checkbox under a drawn one, so it looks the same on every phone. */
const box = `peer h-7 w-7 shrink-0 cursor-pointer appearance-none rounded-lg border border-zinc-600 bg-transparent transition-colors checked:border-white checked:bg-white ${ring}`;
const Box = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <span className="relative flex shrink-0">
    <input type="checkbox" {...props} className={box} />
    <Tick aria-hidden="true" strokeWidth={3} className="pointer-events-none absolute inset-0 m-auto h-4 w-4 text-black opacity-0 peer-checked:opacity-100" />
  </span>
);

/* The way on at the foot of a tab. */
const Next = ({ onClick, children }: { onClick: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={onClick} className={`${solid} mt-14 w-full sm:w-auto`}>{children}<ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
);

/* Sean's own list of who we have helped, in the home page order. 29 Dec: Brandon Willington (Where U) in, Morgan Nelson (Dream Out Loud) back in, Jack O'Brien (Clinic Mastery) in. */
const FACES = [['01', 'Alpha Tradie'], ['06', 'Million Dollar Coach'], ['02', 'Seven Figure Creators'], ['09', 'Laura Higgins'], ['03', 'Remote Sales Institute'], ['11', 'UpScale'], ['08', 'Dream Out Loud'], ['05', 'Geronimo'], ['13', 'Where U'], ['12', 'Undeniable'], ['10', 'CFS Health'], ['14', 'Clinic Mastery'], ['07', 'Ecommerce Equation']];
const FaceRow = ({ hidden = false }: { hidden?: boolean }) => (
  <ul className="flex shrink-0 items-start" aria-hidden={hidden || undefined}>
    {FACES.map(([f, brand]) => (
      <li key={f} className="group mx-4 w-[120px] text-center md:mx-6 md:w-[150px]">
        <img src={`/founding/faces/${f}.jpg`} alt="" width={144} height={144} loading="lazy" className="mx-auto h-[88px] w-[88px] rounded-full object-cover grayscale transition duration-300 group-hover:grayscale-0 md:h-[120px] md:w-[120px]" />
        <p className="mt-4 text-[14px] font-semibold leading-tight text-zinc-400 transition-colors duration-300 group-hover:text-white md:text-[15px]">{brand}</p>
      </li>
    ))}
  </ul>
);

/* Same logos and order as the home page. */
const LOGOS: [string, string, string, boolean?][] = [
  ['Million Dollar Coach', 'mdc.png', 'h-10 md:h-12'],
  ['Ecommerce Equation', 'ece.svg', 'h-7 md:h-8'],
  ['Seven Figure Creators', 'sfc.svg', 'h-11 md:h-12'],
  ['The Geronimo Academy', 'geronimo.png', 'h-12 md:h-14'],
  ['UpScale Business Coaching', 'upscale.png', 'h-8 md:h-9', true],
  ['Alpha Tradie', 'alpha.png', 'h-9 md:h-10'],
  ['Undeniable', 'undeniable.webp', 'h-5 md:h-6'],
  ['CFS Health', 'cfs.png', 'h-12 md:h-14'],
  ['Laura Higgins', 'laura.png', 'h-7 md:h-8'],
  ['Remote Sales Institute', 'rsi.svg', 'h-9 md:h-10'],
];
const LogoGrid = () => (
  <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-5">
    {LOGOS.map(([name, file, h, keep]) => (
      <li key={name} className="flex h-14 items-center">
        <img src={`/home/logos/${file}`} alt={name} loading="lazy" className={`${h} w-auto max-w-full object-contain object-left opacity-80 ${keep ? 'grayscale' : 'brightness-0 invert'}`} />
      </li>
    ))}
  </ul>
);

function Copy({ text, label, name }: { text: string; label: string; name: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  const copy = async () => {
    trackCta(`partner-hub-copy-${name}`);
    seen(`copy-${name}`);
    try {
      await navigator.clipboard.writeText(text);
      setState('done');
    } catch {
      setState('failed');
    }
    window.setTimeout(() => setState('idle'), 2500);
  };
  return (
    <button type="button" onClick={copy} className={`${solid} mt-10 w-full sm:w-auto`}>
      <span aria-live="polite">{state === 'done' ? 'Copied' : state === 'failed' ? 'Select the text and copy it' : label}</span>
    </button>
  );
}

const Script = ({ text }: { text: string }) => (
  <div className="mt-8 space-y-5 md:mt-10">
    {text.split('\n\n').map((p) => <p key={p} className="text-[20px] leading-[1.55] text-zinc-300 md:text-[24px]">{p.split(/(\([^)]+\))/).map((x, i) => (i % 2 ? <span key={x} className="font-semibold text-white">{x}</span> : x))}</p>)}
  </div>
);

/* ---------- submit ---------- */

const FIELDS = [
  { k: 'name', label: 'Founder name', type: 'text' },
  { k: 'company', label: 'Business', type: 'text' },
  { k: 'website', label: 'Website', type: 'text' },
  { k: 'email', label: 'Email', type: 'email' },
  { k: 'revenue', label: 'Estimated monthly revenue', type: 'text' },
  { k: 'dealSize', label: 'Price of their main product or service', type: 'text' },
] as const;
const EMPTY = { name: '', company: '', website: '', email: '', revenue: '', dealSize: '', why: '', content: '', publishing: '', introMethod: '', reward: '' as RewardChoice | '' };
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
      let id = `new-${Date.now()}`;
      if (!demo) {
        const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug, key: hubKey, founder: { ...form, flags, permission } }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error || 'That did not go through. Try again.');
        if (d.id) id = d.id;
      }
      trackCta('partner-hub-submitted');
      onSent({ id, reward: form.reward || 'cash', name: form.name, company: form.company, at: new Date().toISOString(), status: 'Awaiting fit review', commission: null });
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
        <p className="font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[36px]">Submitted. Awaiting fit review.</p>
        <P className="mt-4">You will get an email confirming we have {sent}.</P>
        <button type="button" onClick={() => setSent('')} className={`mt-8 min-h-[44px] text-[16px] underline underline-offset-8 ${ring}`}>Submit another founder</button>
      </div>
    );
  }

  const input = 'mt-1 w-full rounded-none border-0 border-b border-zinc-600 bg-transparent px-0 py-3 text-[18px] text-white outline-none transition-colors focus:border-white md:text-[20px]';
  return (
    <form onSubmit={submit} className="mt-10">
      <P>
        {yes.length} of {CHECKS.length} ticked on the{' '}
        <button type="button" onClick={toChecklist} className={`underline underline-offset-4 ${ring}`}>qualification checklist</button>.
        {yes.length < CHECKS.length && " If you're not sure, submit them and we will get in touch if we have any more questions."}
      </P>

      <div className="mt-12 space-y-7">
        {FIELDS.map((f) => (
          <label key={f.k} className="block text-[15px]" style={{ color: SOFT }}>
            {f.label}
            <input type={f.type} required autoComplete="off" maxLength={200} value={form[f.k]} onChange={(e) => setForm((s) => ({ ...s, [f.k]: e.target.value }))} className={input} />
          </label>
        ))}
        <label className="block text-[15px]" style={{ color: SOFT }}>
          Why they may be a fit
          <textarea required rows={3} maxLength={2000} value={form.why} onChange={(e) => setForm((s) => ({ ...s, why: e.target.value }))} className={`${input} resize-y`} />
        </label>
        {OPTIONAL_FIELDS.map((f) => (
          <label key={f.k} className="block text-[15px]" style={{ color: SOFT }}>
            {f.label}
            <input type="text" autoComplete="off" maxLength={f.k === 'content' ? 300 : 80} value={form[f.k]} onChange={(e) => setForm((s) => ({ ...s, [f.k]: e.target.value }))} className={input} />
          </label>
        ))}
        <fieldset>
          <legend className="text-[15px]" style={{ color: SOFT }}>How you will introduce them (optional)</legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {INTRO_METHODS.map((m) => (
              <label key={m} className="flex min-h-[44px] cursor-pointer items-center gap-3 pr-4 text-[17px] font-normal">
                <input type="radio" name="introMethod" value={m} checked={form.introMethod === m} onChange={() => setForm((s) => ({ ...s, introMethod: m }))} className={`h-6 w-6 shrink-0 accent-white [color-scheme:dark] ${ring}`} />
                {m}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-[15px]" style={{ color: SOFT }}>If they go ahead, you would like</legend>
          <div className="mt-3 flex flex-col">
            {(['cash', 'day'] as const).map((r) => (
              <label key={r} className="flex min-h-[48px] cursor-pointer items-center gap-3 text-[17px] font-normal">
                <input type="radio" required name="reward" value={r} checked={form.reward === r} onChange={() => setForm((s) => ({ ...s, reward: r }))} className={`h-6 w-6 shrink-0 accent-white [color-scheme:dark] ${ring}`} />
                {REWARD_LABEL[r]}
              </label>
            ))}
          </div>
          <p className="mt-2 text-[15px]" style={{ color: SOFT }}>You can change this until they pay.</p>
        </fieldset>
        <label className="flex cursor-pointer items-start gap-4 py-2 text-[17px] font-normal leading-[1.5]">
          <Box required checked={permission} onChange={(e) => setPermission(e.target.checked)} />
          They have given permission for Authority Engine to contact them.
        </label>
      </div>
      {error && <p role="alert" className="mt-6 text-[17px] text-[#FF9C8F]">{error}</p>}
      <button type="submit" disabled={busy} className={`${solid} mt-8 w-full sm:w-auto`}>{busy ? 'Sending' : 'Send us their details'}</button>
    </form>
  );
}

/* ---------- status ---------- */

/* What they get for this founder, and the switch until the founder pays. */
function RewardLine({ f, choose }: { f: FounderRow; choose: (id: string, choice: RewardChoice) => Promise<string> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (f.status === 'Not a fit') return null;
  const day = f.reward === 'day';
  if (f.commission) return <p className="text-[15px]" style={{ color: SOFT }}>{day ? (f.commission === 'paid' ? 'Credit used' : 'Credit banked') : `$5,000 ${f.commission}`}</p>;
  const swap = async () => {
    setBusy(true);
    setError(await choose(f.id, day ? 'cash' : 'day'));
    setBusy(false);
  };
  return (
    <div className="flex flex-wrap items-center gap-x-3 text-[15px]" style={{ color: SOFT }}>
      <span aria-live="polite">{day ? 'You chose a Strategy Day credit' : 'You chose $5,000 cash'}</span>
      <button type="button" disabled={busy} onClick={swap} aria-label={`${f.name}: change to ${day ? '$5,000 cash' : 'a Strategy Day credit'}`} className={`inline-flex min-h-[44px] items-center text-white underline underline-offset-4 disabled:opacity-50 ${ring}`}>{busy ? 'Saving' : day ? 'Change to $5,000' : 'Change to a credit'}</button>
      {error && <p role="alert" className="w-full text-[#FF9C8F]">{error}</p>}
    </div>
  );
}

function Status({ hub, choose }: { hub: Hub; choose: (id: string, choice: RewardChoice) => Promise<string> }) {
  const t = hub.totals;
  const credits = t.credits || 0;
  const rows: [string, string][] = [
    ['Founders submitted', String(t.submitted)],
    ['Fit calls completed', String(t.fitCalls)],
    ['Approved', String(t.approved)],
    ['Paid clients', String(t.paid)],
    ['Commission owed', money(t.owedCents)],
    ['Commission paid', money(t.commissionPaidCents)],
    ['Credits towards your own Strategy Day', `${credits % 2} of 2`],
    ...(credits >= 2 ? [['Strategy Days you have earned', String(Math.floor(credits / 2))] as [string, string]] : []),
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
                <p className="break-words text-[19px] font-semibold md:text-[21px]">{f.name}</p>
                <p className="break-words text-[15px]" style={{ color: SOFT }}>{f.company}, submitted {day(f.at)}</p>
                <RewardLine f={f} choose={choose} />
              </div>
              <p className="shrink-0 text-[17px]">{f.status}</p>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-12">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-6 py-2.5 text-[17px] font-normal md:text-[19px]">
            <dt style={{ color: SOFT }}>{k}</dt>
            <dd className="whitespace-nowrap tabular-nums">{v}</dd>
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
  ['scripts', 'Scripts'],
  ['submit', 'Submit a founder'],
  ['introductions', 'Your introductions'],
] as const;
type Tab = (typeof TABS)[number][0];

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen" style={{ background: '#09090b', color: '#fff' }}>
    <SEO title="Associates" description="Bring us a qualified founder. Make $5,000." path="/associates" noIndex />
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
  /* The opening moves once a visit, not every time they come back to Start here. */
  const [enter, setEnter] = useState(true);
  /* If the logo opener is over the page, wait for it, then for its blur to clear. */
  const intro = usePartnersIntro();
  const [held] = useState(intro);
  const [clear, setClear] = useState(!intro);
  useEffect(() => {
    if (intro) return;
    const t = setTimeout(() => setClear(true), 800);
    return () => clearTimeout(t);
  }, [intro]);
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
  useEffect(() => {
    if (demo || state !== 'ready') return;
    seenBy = new URLSearchParams(window.location.search).has('preview') ? null : { slug, key };
    seen('open');
    seen(tab);
  }, [demo, state, slug, key, tab]);

  /* The phone menu. Six tabs do not fit a phone, and nobody scrolls sideways. */
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenu(false);
      menuButton.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const close = () => setMenu(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', esc);
    wide.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
      wide.removeEventListener('change', close);
    };
  }, [menu]);

  if (state !== 'ready' || !hub) {
    return (
      <Shell>
        <main className="flex min-h-[100svh] flex-col items-center justify-center gap-12 px-6 text-center" aria-busy={state === 'loading'}>
          <Lockup />
          {state === 'closed' && <P>Each associate has a private link. Use the one we sent you.</P>}
          {state === 'failed' && (
            <div>
              <P>Your page did not load.</P>
              <button type="button" onClick={load} className={`${solid} mt-8`}>Try again</button>
            </div>
          )}
        </main>
      </Shell>
    );
  }

  /* Shown straight away. The server's own list can be a minute behind. */
  const added = (row: FounderRow) =>
    setHub((h) => h && { ...h, founders: [row, ...h.founders], totals: { ...h.totals, submitted: h.totals.submitted + 1 } });

  /* Cash or a credit for one founder. Returns what went wrong, or ''. */
  const choose = async (id: string, choice: RewardChoice) => {
    try {
      if (!demo) {
        const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug, key, reward: { id, choice } }) });
        if (!r.ok) return (await r.json().catch(() => ({}))).error || 'That did not save. Try again.';
      }
    } catch {
      return 'That did not save. Check your connection and try again.';
    }
    setHub((h) => h && { ...h, founders: h.founders.map((x) => (x.id === id ? { ...x, reward: choice } : x)) });
    return '';
  };

  const go = (t: Tab) => {
    setTab(t);
    if (t !== 'start') setEnter(false);
    setMenu(false);
    window.history.replaceState(null, '', `#${t}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    trackCta(`associates-tab-${t}`);
  };
  const first = hub.name.trim().split(/\s+/)[0];
  const founderPage = `${window.location.origin}/partnerday?partner=${encodeURIComponent(slug)}&by=${encodeURIComponent(hub.name)}`;

  return (
    <Shell>
      <header className="sticky top-0 z-20 border-b border-zinc-800/60 bg-[#09090b]">
        <div className="mx-auto flex h-16 max-w-[1312px] items-center justify-between pl-6 pr-3 lg:h-[72px] lg:px-8">
          <button type="button" onClick={() => go('start')} aria-label="The Authority Engine, start here" className={`flex min-h-[48px] items-center gap-2.5 text-[15px] font-semibold ${ring}`}>
            <Logo className="h-6 w-6 lg:h-5 lg:w-5" />
            <span className="hidden lg:inline">The Authority Engine</span>
          </button>
          <button ref={menuButton} type="button" aria-expanded={menu} aria-controls="associates-menu" onClick={() => setMenu((m) => !m)} className={`flex min-h-[48px] items-center gap-2 px-3 text-[16px] font-semibold lg:hidden ${ring}`}>
            <span className="sr-only">Menu, now on </span>{TABS.find(([t]) => t === tab)![1]}
            <ChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform duration-300 ${menu ? 'rotate-180' : ''}`} />
          </button>
          <nav aria-label="Associates" className="hidden lg:block">
            <div className="flex">
              {TABS.map(([t, label]) => (
                <button key={t} aria-current={tab === t ? 'page' : undefined} type="button" onClick={() => go(t)}
                  className={`h-[72px] whitespace-nowrap border-b-2 px-4 text-[15px] font-medium transition-colors hover:text-white ${tab === t ? 'border-white text-white' : 'border-transparent text-zinc-400'} ${ring}`}>
                  {label}
                </button>
              ))}
            </div>
          </nav>
        </div>
        {menu && (
          <nav id="associates-menu" aria-label="Associates menu" className="absolute inset-x-0 top-full h-[calc(100dvh-64px)] overflow-y-auto bg-[#09090b] px-6 pb-10 pt-4 lg:hidden">
            {TABS.map(([t, label]) => (
              <button key={t} type="button" aria-current={tab === t ? 'page' : undefined} onClick={() => go(t)}
                className={`flex min-h-[72px] w-full items-center justify-between border-b border-zinc-800/60 text-left font-display text-[26px] font-bold tracking-[-0.02em] ${tab === t ? 'text-white' : 'text-zinc-400'} ${ring}`}>
                {label}
                {tab === t && <Tick aria-hidden="true" className="h-5 w-5" />}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main>
        {hub.test && (
          <p role="note" className="border-b border-zinc-800/60 bg-white px-6 py-3 text-center text-[16px] font-semibold leading-[1.45] text-zinc-950">
            This is a test, {first}. Use a made up founder, with an email address you can open.
          </p>
        )}
        {tab === 'start' && (
          <>
            {/* The picture is black where there is no room, so "lighten" lets the page colour through. */}
            <section className={`relative overflow-hidden lg:h-[min(calc(100svh-72px),64vw)] lg:min-h-[600px] ${intro ? 'hero-wait' : ''} ${held ? '[--hold:800ms]' : ''}`}>
              <div className="relative aspect-[4/5] max-h-[72svh] w-full overflow-hidden lg:hidden">
                <RoomPicture phone enter={enter} clear={clear} />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-55% to-[#09090b]" />
              </div>
              <div className="absolute inset-0 hidden lg:block"><RoomPicture enter={enter} clear={clear} /></div>
              <div className="relative mx-auto flex h-full max-w-[1312px] -mt-24 flex-col justify-center px-6 pb-16 lg:mt-0 lg:px-8 lg:pb-[13vh] lg:pt-0">
                <h1 className={`${enter ? 'hero-text' : ''} font-display text-[11.4vw] font-extrabold leading-[1] tracking-[-0.045em] sm:text-[60px] lg:text-[clamp(42px,4.3vw,72px)]`}>
                  {HEADLINE.map((l) => <span key={l} className="-mb-[0.12em] block max-w-[9.5em] pb-[0.12em] text-white [text-wrap:balance]">{l}</span>)}
                </h1>
                <P className={`${enter ? 'hero-text [--late:120ms]' : ''} mt-5 hidden max-w-[380px] lg:block`}>{ROLE}</P>
                <div className={`${enter ? 'hero-text [--late:240ms]' : ''} mt-7 lg:mt-9`}>
                  <button type="button" onClick={() => go('qualify')} className={`${solid} w-full sm:w-auto`}>I have a founder in mind<ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
                </div>
              </div>
            </section>

            <section className="border-t border-zinc-800/60 px-6 py-16 md:py-28 lg:px-8" aria-label="What this is">
              <div className="mx-auto max-w-[980px]">
                <h2 className={`pb-3 font-display text-[44px] font-extrabold leading-[0.98] tracking-[-0.045em] [text-wrap:balance] md:text-7xl ${FADE}`}>{OPENING_HEAD}</h2>
                <p className="mt-6 max-w-[860px] text-[20px] font-medium leading-[1.45] text-white [text-wrap:pretty] md:mt-8 md:text-[26px]">{OPENING}</p>
                <P className="mt-6 max-w-[860px] md:mt-8">{SELECTIVE}</P>
              </div>
            </section>

            <section className="border-t border-zinc-800/60 py-16 md:py-24" aria-label="Who we work with">
              <h2 className="px-6 text-center font-display text-[30px] font-extrabold tracking-[-0.03em] md:text-[42px]">Trusted by</h2>
              <div className="trusted-marquee mt-8 md:mt-10 overflow-hidden py-4">
                <div className="trusted-track faces-track flex w-max"><FaceRow /><FaceRow hidden /></div>
              </div>
            </section>

            <section id="note" className="border-t border-zinc-800/60" aria-label="A note from Sean">
              <ScrollLetter name={hub.name}>
                <p>Hey {first},</p>
                <p>{NOTE.open}{hub.line ? ` ${hub.line}` : ''}</p>
                {NOTE.body.map((l) => <p key={l} className="whitespace-pre-line">{l}</p>)}
                <p className="w-fit -rotate-3 pt-2 text-[58px] leading-none md:text-[84px]">
                  Sean
                  <svg aria-hidden="true" viewBox="0 0 150 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="-mt-1 w-[1.9em]"><path d="M3 9 C40 3 92 2 146 5 C112 6 78 8 52 12" /></svg>
                </p>
              </ScrollLetter>
            </section>

            {/* The montage earns its place: what they are recommending, next to the day itself. */}
            <section className="border-t border-zinc-800/60 px-6 py-16 md:py-24 lg:px-8" aria-labelledby="the-day">
              <div className="mx-auto grid max-w-[1248px] items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
                <LoopVideo src="/associates/day-reel.mp4" alt="Sean running Strategy Days with founders and their teams" className="block aspect-video w-full rounded-2xl object-cover object-[50%_30%] lg:aspect-[2.39/1]" />
                <div>
                  <h2 id="the-day" className={`pb-2 font-display text-[38px] font-extrabold leading-[1.02] tracking-[-0.04em] [text-wrap:balance] md:text-[48px] ${FADE}`}>What you're introducing them to</h2>
                  <p className="mt-6 text-[20px] font-semibold leading-[1.4] text-white [text-wrap:balance] md:text-[24px]">{DAY.head}</p>
                  <P className="mt-3">{DAY.line}</P>
                </div>
              </div>
              {/* Sean, 29 Dec: his home page line, under the video and what they are being introduced to. */}
              <p className="mx-auto mt-16 max-w-3xl text-center font-display text-[24px] font-extrabold leading-[1.15] tracking-[-0.02em] text-zinc-400 [text-wrap:balance] md:mt-24 md:text-4xl">Built from experience behind companies representing <span className="text-white">$100M+</span> in combined revenue per year.</p>
              <div className="mx-auto mt-20 max-w-[1248px] md:mt-28">
                <h3 className={`pb-3 font-display text-[44px] font-extrabold leading-[0.98] tracking-[-0.045em] md:text-7xl ${FADE}`}>They leave with</h3>
                <WideRows rows={DAY.gets} />
              </div>
            </section>

            <section className="border-t border-zinc-800/60 px-6 py-16 md:py-24 lg:px-8" aria-labelledby="reward">
              <div className="mx-auto max-w-[1248px]">
                <h2 id="reward" className={`pb-3 font-display text-[44px] font-extrabold leading-[0.98] tracking-[-0.045em] [text-wrap:balance] md:text-7xl ${FADE}`}>{REWARD.head}</h2>
                <WideRows rows={REWARD.options} />
                <p className="border-t border-zinc-700/70 pt-6 text-[17px] font-semibold leading-[1.5] text-white md:pt-7 md:text-[18px]">{REWARD.note}</p>
              </div>
            </section>

            {/* The hub: every section one tap away, as blocks (Sean, 26 Dec). */}
            <nav id="hub" aria-label="Sections" className="border-t border-zinc-800/60 px-6 py-16 md:py-24 lg:px-8">
              <ul className="mx-auto grid max-w-[1248px] gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-6">
                {SECTIONS.map((x, i) => (
                  <li key={x.tab} className={i < 2 ? 'lg:col-span-3' : i === 4 ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-2'}>
                    <button type="button" onClick={() => go(x.tab)} className={`group flex h-full min-h-[132px] w-full cursor-pointer items-end justify-between gap-5 rounded-2xl bg-gradient-to-b from-white to-[#dcdce0] p-6 text-left text-black shadow-[inset_0_1px_0_#fff,0_6px_0_#8b8b92,0_26px_44px_-14px_rgba(0,0,0,0.9)] transition duration-200 hover:-translate-y-1 hover:shadow-[inset_0_1px_0_#fff,0_10px_0_#8b8b92,0_34px_54px_-14px_rgba(0,0,0,0.9)] active:translate-y-1 active:shadow-[inset_0_1px_0_#fff,0_2px_0_#8b8b92] motion-reduce:transform-none md:min-h-[210px] md:p-8 ${ring}`}>
                      <span className="self-start">
                        <span className="block font-display text-[26px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[34px]">{x.title}</span>
                        <span className="mt-2 block text-[16px] leading-[1.45] text-zinc-700 md:text-[18px]">{x.line}</span>
                      </span>
                      <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black text-white md:h-14 md:w-14"><ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 md:h-6 md:w-6" /></span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {WHAT_NEXT_VIDEO && (
              <Block id="what-next">
                <H2>What happens next</H2>
                <video src={WHAT_NEXT_VIDEO} controls playsInline preload="metadata" className="mt-10 block aspect-video w-full bg-black" />
              </Block>
            )}

            {/* The home page close, with his associate words. */}
            <section className="border-t border-zinc-800/60 px-6 py-24 text-center md:py-32">
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-zinc-400">The Authority Engine</p>
              <h2 className={`mx-auto mt-8 max-w-[980px] pb-3 font-display text-[42px] font-extrabold leading-[0.98] tracking-[-0.045em] [text-wrap:balance] md:text-7xl ${FADE}`}>{REPUTATION}</h2>
              <div className="mt-10 space-y-1.5 text-base font-medium leading-snug tracking-[-0.01em] text-zinc-400 md:mt-12 md:text-lg">
                {[['You', 'bring us a qualified founder.'], ['We', 'deliver the Strategy Day.'], ['You', 'earn $5,000.']].map(([w, rest]) => <p key={rest}><span className="text-white">{w}</span> {rest}</p>)}
              </div>
              <button type="button" onClick={() => go('qualify')} className={`${solid} mt-14`}>I have a founder in mind<ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
            </section>
          </>
        )}

        {tab === 'offer' && (
          <>
            <div className="mx-auto max-w-[1312px] lg:grid lg:grid-cols-[230px_minmax(0,760px)] lg:gap-24 lg:px-8">
              <OnThisPage />
              <div>
            <Block id="offer" first side>
              <H2>The Strategy Day</H2>
              <p className="mt-6 text-[20px] font-semibold leading-[1.4] text-white [text-wrap:balance] md:text-[24px]">{DAY.head}</p>
              <P className="mt-3">{DAY.line}</P>
              <dl className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {SUMMARY.map((r) => (
                  <div key={r.k} className="grid gap-2 py-6 md:grid-cols-[220px_1fr] md:gap-8" style={{ borderTop: `1px solid ${LINE}` }}>
                    <dt className="text-[17px] font-semibold md:text-[19px]">{r.k}</dt>
                    <dd><P>{r.v}</P></dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block id="gets" side>
              <H2>What the founder gets</H2>
              <DayGets className="mt-8" />
            </Block>

            <Block id="company" side>
              <H2>Who we've helped</H2>
              <div className="mt-12 md:mt-14"><LogoGrid /></div>
            </Block>

            <Block id="faq" side>
              <H2>What founders ask</H2>
              <P className="mt-6">So you never have to improvise an answer.</P>
              <div className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {FAQ.map((x) => (
                  <details key={x.q} className="group" style={{ borderTop: `1px solid ${LINE}` }}>
                    <summary className={`flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-normal md:text-[22px] [&::-webkit-details-marker]:hidden ${ring}`}>
                      {x.q}
                      <span aria-hidden="true" className="text-[26px] font-normal leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <P className="pb-8">{x.a}</P>
                  </details>
                ))}
              </div>
            </Block>

            <Block id="process" side>
              <H2>How we work</H2>
              <p className="mt-8 text-[20px] font-normal leading-[1.55] md:text-[24px]">Hey {first}, {MEMO}</p>
              <ol className="mt-12" style={{ borderBottom: `1px solid ${LINE}` }}>
                {PROCESS.map((s, i) => (
                  <li key={s.step} className="flex gap-6 py-6" style={{ borderTop: `1px solid ${LINE}` }}>
                    <span className="w-6 shrink-0 text-[17px] tabular-nums" style={{ color: SOFT }}>{i + 1}</span>
                    <p className="text-[18px] font-normal leading-[1.55] md:text-[20px]"><span className="font-semibold">{s.step}</span>{s.line && <span className="text-zinc-400"> {s.line}</span>}</p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="protect" side>
              <H2>How we protect your name</H2>
              <p className="mt-8 text-[20px] font-semibold md:text-[24px]">{REPUTATION} Everything here is built around that.</p>
              <ul className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {PROTECT.map((x) => (
                  <li key={x.head} className="py-6" style={{ borderTop: `1px solid ${LINE}` }}>
                    <p className="text-[18px] font-semibold md:text-[20px]">{x.head}</p>
                    <P className="mt-1">{x.line}</P>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="terms" side>
              <H2>The terms</H2>
              <div className="mt-10" style={{ borderBottom: `1px solid ${LINE}` }}>
                {OFFER.map((o) => {
                  const List = o.numbered ? 'ol' : 'ul';
                  return (
                    <details key={o.title} className="group" style={{ borderTop: `1px solid ${LINE}` }}>
                      <summary className={`flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-normal md:text-[22px] [&::-webkit-details-marker]:hidden ${ring}`}>
                        {o.title}
                        <span aria-hidden="true" className="text-[26px] font-normal leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                      </summary>
                      <List className={`space-y-3 pb-8 pl-5 text-[17px] font-normal leading-[1.6] md:text-[18px] ${o.numbered ? 'list-decimal' : 'list-disc'}`} style={{ color: SOFT }}>
                        {o.lines.map((l) => <li key={l} className="pl-1">{l}</li>)}
                      </List>
                      {o.after && <P className="-mt-2 pb-8">{o.after}</P>}
                    </details>
                  );
                })}
              </div>
              <Next onClick={() => go('qualify')}>I have a founder in mind</Next>
            </Block>
              </div>
            </div>
          </>
        )}

        {tab === 'qualify' && (
          <Block id="qualify" first>
            <H2>Are they a fit?</H2>
            <P className="mt-6">Tick every yes. If you're not sure, submit them and we will get in touch if we have any more questions.</P>
            <div className="mt-8">
              {CHECKS.map((c) => (
                <label key={c} className="flex min-h-[64px] cursor-pointer items-center gap-5 border-t border-zinc-800/60 text-[18px] font-medium transition-colors last:border-b md:text-[20px]">
                  <Box checked={yes.includes(c)} onChange={(e) => setYes((y) => (e.target.checked ? [...y, c] : y.filter((x) => x !== c)))} />
                  {c}
                </label>
              ))}
            </div>
            <Next onClick={() => go('scripts')}>Start the conversation</Next>
          </Block>
        )}

        {tab === 'submit' && (
          <>
            <Block id="submit" first>
              <H2>Submit a founder</H2>
              <P className="mt-6">
                Send this once they have said yes. If you haven't asked them yet,{' '}
                <button type="button" onClick={() => go('scripts')} className={`inline underline underline-offset-4 ${ring}`}>start with the conversation</button>.
              </P>
              <SubmitFounder slug={slug} hubKey={key} demo={demo} onSent={added} yes={yes} clearYes={() => setYes([])} toChecklist={() => go('qualify')} />
            </Block>
          </>
        )}

        {tab === 'scripts' && (
          <>
            <Block id="conversation" first>
              <H2>The conversation</H2>
              <P className="mt-6">You are not selling the Strategy Day. You are opening a relevant conversation with someone you already know. Fill in the gaps, send one message, then wait for the reply.</P>
              {CONVERSATION.map((m) => (
                <section key={m.id} id={m.id} className="mt-14 border-t border-zinc-800/60 pt-10 md:mt-16 md:pt-12">
                  <H3>{m.title}</H3>
                  <P className="mt-2">{m.when}</P>
                  <Script text={m.text} />
                  <Copy text={m.text} label="Copy" name={m.id} />
                </section>
              ))}
            </Block>
            <Block id="rules">
              <H2>Keep it human</H2>
              <ul className="mt-10 border-b border-zinc-800/60">
                {CONVERSATION_RULES.map((x) => <li key={x} className="border-t border-zinc-800/60 py-5 text-[17px] leading-[1.55] text-zinc-300 md:text-[19px]">{x}</li>)}
              </ul>
              <H3 className="mt-16">If they ask to read more first</H3>
              <P className="mt-4">This opens the Strategy Day page, with your name at the top. They can book the fit call from there, and they show on your page. You don't need to submit them as well.</P>
              <p className="mt-6 break-all text-[16px] font-normal md:text-[18px]">{founderPage}</p>
              <Copy text={founderPage} label="Copy the link" name="founder-page" />
              <p className="mt-14 text-[17px] font-semibold md:text-[19px]">{REPUTATION}</p>
              <P className="mt-2">Only make an introduction if you genuinely believe the conversation could be useful.</P>
            </Block>
            {([['Handoff, on the fit call', HANDOFF, 'handoff'], ['Follow up, after the call', FOLLOWUP, 'followup']] as const).map(([title, text, name]) => (
              <Block key={name} id={name}>
                <H2>{title}</H2>
                <Script text={text} />
                <Copy text={text} label="Copy" name={name} />
              </Block>
            ))}
            <Block id="call-note">
              <P>We explain the process, answer the questions and handle the payment.</P>
              <Next onClick={() => go('submit')}>Submit a founder</Next>
            </Block>
          </>
        )}

        {tab === 'introductions' && (
          <Block id="introductions" first>
            <H2>Your introductions</H2>
            <Status hub={hub} choose={choose} />
            <Next onClick={() => go('submit')}>Submit a founder</Next>
          </Block>
        )}

        <footer className="flex items-center justify-center gap-2.5 border-t border-zinc-800/60 px-6 py-12 text-[15px] font-medium text-zinc-400"><Logo className="h-5 w-5" />The Authority Engine</footer>
      </main>
    </Shell>
  );
}
