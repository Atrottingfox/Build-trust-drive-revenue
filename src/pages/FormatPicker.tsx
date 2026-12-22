import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2, Lock } from 'lucide-react';
import SEO from '../components/SEO';
import { Kicker, FacesMarquee, FacesRow, SeanBio } from '../components/lead/LeadBits';
import { trackCta } from '../lib/track';
import { markLeadMagnet, readAttribution } from '../lib/attribution';
import {
  FORMATS, JOBS, POSTS, RULES, SCORES, SOURCES, bottleneck, lineUp,
  type Format, type ScoreId, type SourceId,
} from '../lib/formatPicker';

/*
  /format-picker, a diagnostic lead magnet (Sean, 22 Dec 2026: "i like the format picker opton
  as a diagnostic").

  Seven screens, one question each: posts a week, the four CVAQ questions on 1 to 5, what
  already happens in their week, and whether they have a media day. Free: the bottleneck and
  the format line up. Behind the email: what each format is, what it's filmed from, an example,
  the next 30 days for that bottleneck, the checks and the review.

  Every rule and line comes from Sean's pages (src/lib/formatPicker.ts says which). Words that
  are mine are marked MINE below, for Sean to keep or change.

  Look: the lead magnet template, /the-events-playbook (src/pages/LeadMagnet.tsx). Sean, 22 Dec:
  "this doesn't look like the events playbook lead magent at all" ... "that's the style". Hero
  with a picture on the right, picture cards, the blue 01 to 05 grid, his line, faces, bio, close.
  Format pictures: the example thumbnail on each contentengine.live format card (index.json).

  His words from Training 07 Content Formats (src/content/lead-magnets.ts, content-formats):
  the hero lead, the Inside sub, the quote and the close.

  Tracking, same as /content-archetype: lead-magnet.ts kind optin, slug format-picker (GHL tags
  lead-magnet + lead-magnet-format-picker + src-<utm_source>, note, Slack), then kind interest,
  topic = the bottleneck (interest-format-picker-visibility etc). GA4 format_picker_start,
  format_picker_complete, generate_lead. Team browsers send nothing.
*/

const SLUG = 'format-picker';
const LEAD = 'ae_lead';
const UNLOCKED = `ae_lm_${SLUG}`;

const isTeam = () => { try { return localStorage.getItem('ae_team') === '1'; } catch { return false; } };
const readLead = (): { name: string; email: string } | null => { try { return JSON.parse(localStorage.getItem(LEAD) || 'null'); } catch { return null; } };
const ga = (event: string, params: Record<string, unknown>) => { try { window.gtag?.('event', event, params); } catch { /* never load bearing */ } };
const clarity = (...a: unknown[]) => { try { (window as unknown as { clarity?: (...x: unknown[]) => void }).clarity?.(...a); } catch { /* never load bearing */ } };
const post = (body: Record<string, unknown>) =>
  fetch('/.netlify/functions/lead-magnet', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true }).catch(() => {});

type Answers = { posts?: string; scores: Partial<Record<ScoreId, number>>; have: SourceId[]; media?: boolean };
type Stage = 'intro' | 'quiz' | 'result';

/* The screens. MINE: the posts, week and media day question lines, and the 1 to 5 labels. */
type Screen =
  | { kind: 'posts'; kicker: string; q: string }
  | { kind: 'score'; kicker: string; q: string; id: ScoreId }
  | { kind: 'week'; kicker: string; q: string }
  | { kind: 'media'; kicker: string; q: string };

const SCREENS: Screen[] = [
  { kind: 'posts', kicker: 'Your output', q: 'How many posts a week do you put out?' },
  ...SCORES.map((s) => ({ kind: 'score' as const, kicker: s.name, q: s.q, id: s.id })),
  { kind: 'week', kicker: 'Your week', q: 'What already happens in your week?' },
  { kind: 'media', kicker: 'Your media day', q: 'Do you have a set day to film, a media day?' },
];

/* His lines from Training 07 Content Formats (lead-magnets.ts, content-formats, with timestamps there). */
const T07 = {
  lead: 'There are four ways that we can educate our audience.',
  sick: "If you're just going to be teaching with education every single time, people are going to get pretty sick of it.",
  quote: "We've got ideation and we've got excavation. Excavation is where opportunity exists.",
  close: 'The best thing that we can do is find content to capture rather than create.',
};

const H2 = ({ children, size = 'md:text-5xl' }: { children: React.ReactNode; size?: string }) => (
  <h2 className={`font-display text-3xl ${size} font-extrabold tracking-[-0.03em] leading-[1.08] mt-3 [text-wrap:balance]`}>{children}</h2>
);
const WHITE_BTN = 'flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200';
const GLOW = 'shadow-[0_40px_120px_-40px_rgba(59,125,255,0.35)]';
const BLUE = 'text-[#3B7DFF]';
const views = (who: string) => who.split(' - ')[0];

/* A format card, the events playbook's picture card in portrait. */
function FormatCard({ f, job, onClick, locked, stack, children }: { f: Format; job?: string; onClick?: () => void; locked?: boolean; stack?: boolean; children?: React.ReactNode }) {
  const img = f.example?.img;
  const inner = (
    <>
      <div className={`relative ${stack ? 'aspect-[4/3] sm:aspect-[4/5]' : 'aspect-[4/5]'} overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900`}>
        {img && <img src={img} alt={f.name} loading="lazy" width={640} height={800} className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]" />}
        <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span className="absolute left-2.5 top-2.5">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${f.mode === 'Capture' ? 'bg-white text-zinc-900' : 'bg-[#3B7DFF] text-white'}`}>{f.mode}</span>
        </span>
        {f.example && <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white/90 backdrop-blur">{views(f.example.who)}</span>}
        {locked && (
          <span className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-semibold text-zinc-900"><Lock className="h-3.5 w-3.5" /> Full breakdown</span>
          </span>
        )}
      </div>
      {job && <p className={`mt-4 text-[12px] font-semibold uppercase tracking-[0.14em] ${BLUE}`}>{job}</p>}
      <p className={`${job ? 'mt-1.5' : 'mt-4'} text-[16px] font-bold leading-snug text-white`}>{f.name}</p>
      {children}
    </>
  );
  return onClick
    ? <button type="button" onClick={onClick} className="group flex w-full flex-col text-left">{inner}</button>
    : <div className="group flex w-full flex-col text-left">{inner}</div>;
}

/* The blue 01 to 05 grid from the events playbook. */
function Numbered({ items, cols }: { items: string[]; cols: string }) {
  return (
    <ol className={`mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 ${cols}`}>
      {items.map((s, i) => (
        <li key={s} className="bg-[#0E1016] p-6 md:p-7">
          <span className={`font-display text-4xl md:text-5xl font-extrabold tabular-nums ${BLUE}`}>{String(i + 1).padStart(2, '0')}</span>
          <p className="mt-4 text-[16px] font-semibold leading-snug text-zinc-100">{s}</p>
        </li>
      ))}
    </ol>
  );
}

const LATER_COLS: Record<number, string> = { 1: 'grid-cols-1 max-w-sm', 2: 'grid-cols-2 max-w-2xl', 3: 'grid-cols-3' };

const Section = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <section className={`border-t border-zinc-800/60 py-20 md:py-28 ${className}`}><div className="max-w-6xl mx-auto px-5 lg:px-8">{children}</div></section>
);
const Glow = () => <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#3B7DFF]/10 blur-[120px]" />;

/* ---------- the hero picture ----------
   Three options on the preview, switched with ?hero=a, b or c. Sean picks one, the rest go.
   a: Sean, Training 07 Content Formats at 0:28, the "Four ways to educate" card (Story, Belief, Teach, Show).
   b: two real phone screens of this tool, question 1 and the result.
   c: one example post per job, shown whole. */
const C_PICS = ['Clipped moments', 'Off the cuff', 'Question and answer', 'Client interview']
  .map((n) => FORMATS.find((f) => f.name === n)!)
  .map((f) => ({ f, job: JOBS.find((j) => j.id === f.job)! }));

function HeroPicture({ kind, onStart }: { kind: string; onStart: () => void }) {
  const box = `group relative block aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800 ${GLOW}`;
  const pills = (
    <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[12px] font-semibold">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-zinc-900 transition group-hover:bg-zinc-200">Start <ArrowRight className="h-3.5 w-3.5" /></span>
      <span className="rounded-full bg-black/60 px-3 py-1.5 tabular-nums text-white/90 backdrop-blur">{SCREENS.length} questions, 2 min</span>
    </span>
  );
  if (kind === 'b') return (
    <button type="button" onClick={onStart} aria-label="Pick my formats" className={`${box} bg-[#0E1016]`}>
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(59,125,255,0.22),transparent_60%)]" />
      <span className="absolute inset-x-0 top-[9%] flex justify-center gap-[5%]">
        <img src="/lm/format-picker/screen-q1.jpg" alt="Question 1 of the format picker" width={508} height={1100} className="w-[27%] rounded-[20px] border border-zinc-700 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] translate-y-[8%] transition duration-500 group-hover:translate-y-[4%]" />
        <img src="/lm/format-picker/screen-result.jpg" alt="A format picker result: the bottleneck and four scores" width={508} height={1100} className="w-[27%] rounded-[20px] border border-zinc-700 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] transition duration-500 group-hover:-translate-y-[3%]" />
      </span>
      <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0E1016] to-transparent" />
      {pills}
    </button>
  );
  if (kind === 'c') return (
    <button type="button" onClick={onStart} aria-label="Pick my formats" className={`${box} bg-[#0E1016]`}>
      <span className="absolute inset-0 flex items-start justify-center gap-[2.5%] px-[5%] pt-[6%]">
        {C_PICS.map(({ f, job }) => (
          <span key={f.name} className="w-[21%]">
            <span className="relative block aspect-[9/16] overflow-hidden rounded-lg border border-zinc-700 bg-zinc-900">
              <img src={f.example!.img} alt={f.name} width={450} height={800} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
            </span>
            <span className="mt-2 block text-center text-[10px] md:text-[12px] font-bold uppercase tracking-[0.12em] text-zinc-300">{job.type}</span>
          </span>
        ))}
      </span>
      {pills}
    </button>
  );
  return (
    <button type="button" onClick={onStart} aria-label="Pick my formats" className={`${box} bg-black`}>
      <img src="/lm/format-picker/hero-four-ways.jpg" alt="Sean Fox: four ways to educate. Story, belief, teach, show." width={1280} height={720} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
      <span className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/50 to-transparent" />
      {pills}
    </button>
  );
}

/* ---------- the quiz ---------- */

const LETTER = ['A', 'B', 'C', 'D', 'E', 'F'];
const Letter = ({ on, n }: { on: boolean; n: number }) => (
  <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${on ? 'bg-zinc-900 text-white' : 'bg-zinc-800 text-zinc-400'}`}>{LETTER[n]}</span>
);
const option = (on: boolean) =>
  `flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left text-[16px] md:text-[17px] transition ${on ? 'border-white bg-white text-zinc-900' : 'border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:border-zinc-500'}`;

function Quiz({ onFinish, onExit }: { onFinish: (a: Answers) => void; onExit: () => void }) {
  const [i, setI] = useState(0);
  const [a, setA] = useState<Answers>({ scores: {}, have: [] });
  const timer = useRef<number>();
  const s = SCREENS[i];
  const total = SCREENS.length;

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [i]);

  const advance = (next: Answers) => {
    setA(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => (i < total - 1 ? setI(i + 1) : onFinish(next)), 260);
  };
  const toggle = (id: SourceId) => setA((p) => ({ ...p, have: p.have.includes(id) ? p.have.filter((x) => x !== id) : [...p.have, id] }));

  return (
    <section className="relative overflow-hidden min-h-[100svh] pt-28 pb-20 md:pt-36">
      <Glow />
      <div className="relative max-w-2xl mx-auto px-5">
        <div className="flex items-center justify-between text-[14px] text-zinc-500">
          <button type="button" onClick={() => (i === 0 ? onExit() : setI(i - 1))} className="inline-flex items-center gap-1.5 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <span className="tabular-nums">{i + 1} of {total}</span>
        </div>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full rounded-full bg-[#3B7DFF] transition-all duration-300" style={{ width: `${((i + 1) / total) * 100}%` }} />
        </div>

        <div key={i} className="mt-14">
          <Kicker>{s.kicker}</Kicker>
          <h1 className="mt-3 font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] [text-wrap:balance]">{s.q}</h1>

          {s.kind === 'posts' && (
            <div className="mt-10 space-y-3">
              {POSTS.map((p, n) => (
                <button key={p.id} type="button" onClick={() => advance({ ...a, posts: p.id })} className={option(a.posts === p.id)}><Letter on={a.posts === p.id} n={n} />{p.label}</button>
              ))}
            </div>
          )}

          {s.kind === 'score' && (
            <>
              <div className="mt-10 grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((n) => {
                  const on = a.scores[s.id] === n;
                  return (
                    <button key={n} type="button" onClick={() => advance({ ...a, scores: { ...a.scores, [s.id]: n } })}
                      className={`h-16 md:h-20 rounded-xl border font-display text-[24px] font-extrabold tabular-nums transition ${on ? 'border-white bg-white text-zinc-900' : 'border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:border-zinc-500'}`}>{n}</button>
                  );
                })}
              </div>
              <div className="mt-3 flex justify-between text-[13px] text-zinc-500"><span>1 is no</span><span>5 is yes</span></div>
            </>
          )}

          {s.kind === 'week' && (
            <>
              <p className="mt-4 text-[16px] text-zinc-400">Tick every one. Each is a format ready to run.</p>
              <div className="mt-8 space-y-3">
                {SOURCES.map((src) => {
                  const on = a.have.includes(src.id);
                  return (
                    <button key={src.id} type="button" onClick={() => toggle(src.id)} aria-pressed={on}
                      className={`flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left text-[16px] md:text-[17px] transition ${on ? 'border-white bg-zinc-900 text-white' : 'border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-500'}`}>
                      <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border ${on ? 'border-white bg-white text-zinc-900' : 'border-zinc-600'}`}>{on && <Check className="h-4 w-4" strokeWidth={3} />}</span>
                      <span>{src.label}</span>
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => setI(i + 1)} className={`mt-8 ${WHITE_BTN}`}>
                {a.have.length ? 'Next' : 'None of these yet'} <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {s.kind === 'media' && (
            <div className="mt-10 space-y-3">
              <button type="button" onClick={() => advance({ ...a, media: true })} className={option(a.media === true)}><Letter on={a.media === true} n={0} />Yes</button>
              <button type="button" onClick={() => advance({ ...a, media: false })} className={option(a.media === false)}><Letter on={a.media === false} n={1} />Not yet</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- the unlock form, the events playbook's form ---------- */

function UnlockForm({ id, form, onDone, mountedAt, topic }: { id?: string; form: string; onDone: (name: string, email: string) => void; mountedAt: number; topic: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) { setError("That email doesn't look right."); return; }
    setBusy(true);
    setError('');
    await post({
      kind: 'optin', slug: SLUG, name: name.trim(), email: clean, page: window.location.pathname, form,
      returning: !!readLead(), secondsOnPage: Math.round((Date.now() - mountedAt) / 1000), attribution: readAttribution(), team: isTeam() || undefined,
    });
    if (!isTeam()) await post({ kind: 'interest', slug: SLUG, email: clean, topic });
    try { localStorage.setItem(LEAD, JSON.stringify({ name: name.trim(), email: clean })); localStorage.setItem(UNLOCKED, '1'); } catch { /* never load bearing */ }
    markLeadMagnet(SLUG, clean);
    const { last } = readAttribution();
    ga('generate_lead', { lead_magnet: SLUG, form_location: form, bottleneck: topic, utm_source: last?.utm_source, utm_campaign: last?.utm_campaign });
    clarity('set', 'lead_magnet', SLUG);
    clarity('event', 'lead_magnet_signup');
    setBusy(false);
    onDone(name.trim(), clean);
  };

  const input = 'w-full rounded-xl border border-zinc-700/80 bg-zinc-900/70 px-4 py-3.5 text-[16px] text-white placeholder:text-zinc-500 focus:border-zinc-300 focus:outline-none transition';
  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <input id={id} type="text" name="name" autoComplete="given-name" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
        <input type="email" name="email" autoComplete="email" inputMode="email" placeholder="Email" value={email} required onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }} className={input} />
      </div>
      {error && <p className="text-[14px] text-red-400">{error}</p>}
      <button type="submit" disabled={busy} className={`${WHITE_BTN} disabled:opacity-60`}>
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Get my full breakdown <ArrowRight className="h-4 w-4" /></>}
      </button>
    </form>
  );
}

/* ---------- the result ---------- */

function Result({ a, unlocked, onUnlock, mountedAt, onRetake }: { a: Answers; unlocked: boolean; onUnlock: (n: string, e: string) => void; mountedAt: number; onRetake: () => void }) {
  const count = POSTS.find((p) => p.id === a.posts)?.formats ?? 3;
  const scores = a.scores as Record<ScoreId, number>;
  const bn = bottleneck(scores);
  const b = SCORES.find((s) => s.id === bn.id)!;
  const picks = useMemo(() => lineUp(count, new Set(a.have), !!a.media), [count, a.have, a.media]);
  /* What they don't run yet. Over 4: the extra formats, added later. Under 15 posts: the job held back. */
  const later = count > picks.length
    ? Array.from({ length: count - picks.length }, (_, i) => ({ n: picks.length + i + 1, label: 'Picked by your scores' }))
    : JOBS.filter((j) => !picks.some((p) => p.job.id === j.id)).map((j, i) => ({ n: picks.length + i + 1, label: `${j.name} - ${j.type}, at 15 posts a week` }));
  const ready = [...new Set(picks.flatMap((p) => p.alsoReady.map((x) => x.name)))];
  useEffect(() => { window.scrollTo({ top: 0 }); }, []);
  const toForm = () => { document.getElementById('fp-unlock')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); window.setTimeout(() => document.getElementById('fp-name')?.focus({ preventScroll: true }), 500); };

  return (
    <>
      {/* HERO: the bottleneck, beside the four scores */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <Glow />
        <div className="relative max-w-6xl mx-auto px-5 lg:px-8 grid items-center gap-10 md:gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Kicker>Your bottleneck</Kicker>
            <h1 className="font-display text-[52px] md:text-7xl font-extrabold tracking-[-0.04em] leading-[1] mt-4">{b.name}.</h1>
            <p className="text-zinc-100 text-xl md:text-2xl leading-snug mt-5 [text-wrap:balance]">{bn.tie ? RULES.tie : b.q}</p>
            <p className="text-zinc-400 text-[16px] leading-relaxed mt-4">The next 30 days are about: {unlocked ? <span className="text-white font-semibold">{b.next.toLowerCase()}.</span> : <button type="button" onClick={toForm} className="inline-flex items-center gap-1 text-white underline underline-offset-4"><Lock className="h-3.5 w-3.5" /> in the full breakdown</button>}</p>
            <div className="mt-8"><FacesRow /></div>
          </div>
          <ol className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 ${GLOW}`}>
            {SCORES.map((s) => {
              const low = s.id === bn.id;
              return (
                <li key={s.id} className={`p-6 md:p-8 ${low ? 'bg-[#101a33]' : 'bg-[#0E1016]'}`}>
                  <span className={`font-display text-5xl md:text-6xl font-extrabold tabular-nums ${low ? BLUE : 'text-zinc-200'}`}>{scores[s.id]}</span>
                  <span className="ml-1 text-[15px] font-semibold text-zinc-600">of 5</span>
                  <p className={`mt-3 text-[16px] font-semibold ${low ? 'text-white' : 'text-zinc-400'}`}>{s.name}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* THE LINE UP: picture cards */}
      <Section>
        <div className="max-w-3xl">
          <Kicker>Your format line up</Kicker>
          <H2>{count > 4 ? `${count} formats. Start with these 4.` : `${count} formats.`}</H2>
          {count === 3 && <p className="mt-5 text-lg md:text-xl text-zinc-400">{RULES.howMany[0]}</p>}
        </div>
        <div className="mt-12 grid items-start gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((p) => p.format ? (
            <FormatCard key={p.job.id} f={p.format} job={`${p.job.name} - ${p.job.type}`} locked={!unlocked} stack onClick={unlocked ? undefined : toForm}>
              {unlocked ? (
                <div className="mt-2 space-y-2 text-[15px] leading-relaxed">
                  <p className="text-zinc-300">{p.format.what}</p>
                  <p className="text-zinc-500"><span className="font-semibold text-zinc-300">Filmed from:</span> {p.format.filmedFrom}</p>
                  {p.format.example && <a href={p.format.example.url} target="_blank" rel="noreferrer" onClick={() => trackCta(`lm-${SLUG}-example`)} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#3B7DFF]">Watch the example <ArrowRight className="h-4 w-4" /></a>}
                  {p.alsoReady.length > 0 && <p className="text-[14px] text-zinc-500">Also ready to run: {p.alsoReady.map((x) => x.name).join(', ')}.</p>}
                </div>
              ) : <p className="mt-2 text-[15px] text-zinc-500">{p.format.mode === 'Capture' ? 'Your week already feeds it.' : 'Made on your media day.'}</p>}
            </FormatCard>
          ) : (
            <div key={p.job.id} className="flex w-full flex-col">
              <div className="flex aspect-[4/3] sm:aspect-[4/5] items-center justify-center rounded-xl border border-dashed border-zinc-700 bg-zinc-900/40 p-5 text-center">
                <p className="text-[15px] font-semibold text-zinc-400">{/* MINE */}Nothing in your week feeds this yet</p>
              </div>
              <p className={`mt-4 text-[12px] font-semibold uppercase tracking-[0.14em] ${BLUE}`}>{p.job.name} - {p.job.type}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{RULES.nothing}</p>
              {unlocked && (
                <ul className="mt-4 divide-y divide-zinc-800/80 border-y border-zinc-800/80">
                  {p.feeds.filter((x) => x.mode === 'Capture').map((x) => (
                    <li key={x.name} className="py-3 text-[14px] leading-relaxed text-zinc-500"><span className="block font-semibold text-zinc-200">{x.name}</span>{x.filmedFrom}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* WHAT COMES NEXT: the formats they don't run yet, locked, with his rule */}
        {later.length > 0 && (
          <div className="mt-16">
            <Kicker>Then</Kicker>
            <div className={`mt-6 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 ${LATER_COLS[later.length] ?? 'grid-cols-2 sm:grid-cols-4'}`}>
              {later.map((l) => (
                <div key={l.n} className="flex min-h-[150px] flex-col justify-between bg-[#0E1016] p-6">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-4xl md:text-5xl font-extrabold tabular-nums text-zinc-700">{String(l.n).padStart(2, '0')}</span>
                    <Lock className="h-4 w-4 text-zinc-600" />
                  </div>
                  <p className="mt-6 text-[14px] font-semibold text-zinc-400">{l.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-zinc-400">{RULES.addMore}</p>
            {ready.length > 0 && <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-zinc-500">Ready to come in: {ready.join(', ')}.</p>}
          </div>
        )}
        <button type="button" onClick={onRetake} className="mt-12 text-[14px] text-zinc-500 underline underline-offset-4 hover:text-white">Take it again</button>
      </Section>

      {!unlocked ? (
        /* UNLOCK: the events playbook's close, with the form */
        <section className="border-t border-zinc-800/60 py-20 md:py-28">
          <div id="fp-unlock" className="max-w-xl mx-auto px-5 lg:px-8 text-center scroll-mt-24">
            <Kicker>The full breakdown</Kicker>
            <H2 size="md:text-5xl">What each one is, what it's filmed from, and an example done well.</H2>
            <p className="text-zinc-400 text-[17px] mt-4 [text-wrap:balance]">Plus what the next 30 days are about for {b.name}.</p>
            <div className="mt-8 text-left"><UnlockForm id="fp-name" form="result" onDone={onUnlock} mountedAt={mountedAt} topic={bn.id} /></div>
          </div>
        </section>
      ) : (
        <>
          {/* HIS LINE: the next 30 days */}
          <section className="border-t border-zinc-800/60 py-20 md:py-28">
            <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
              <Kicker>The next 30 days are about</Kicker>
              <p className="mt-5 font-display text-[30px] md:text-[48px] font-extrabold tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">{b.next}.</p>
              <p className="mt-6 text-zinc-500 text-[15px]">For {b.name}</p>
            </div>
          </section>
          <Section>
            <div className="max-w-3xl"><Kicker>Before you lock in a format</Kicker><H2 size="md:text-4xl">{RULES.capture}</H2></div>
            <Numbered items={RULES.checks} cols="lg:grid-cols-3" />
          </Section>
          <Section>
            <div className="max-w-3xl">
              <Kicker>In 4 weeks</Kicker>
              {/* MINE: the heading */}
              <H2 size="md:text-4xl">Score again. Which one will be lowest?</H2>
            </div>
            <ol className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 lg:grid-cols-4">
              {SCORES.map((s) => (
                <li key={s.id} className="bg-[#0E1016] p-6 md:p-7">
                  <p className={`text-[15px] font-semibold ${s.id === bn.id ? 'text-white' : 'text-zinc-400'}`}>{s.name}</p>
                  <p className="mt-3 flex items-baseline gap-3 font-display font-extrabold tabular-nums">
                    <span className={`text-4xl md:text-5xl ${s.id === bn.id ? BLUE : 'text-zinc-300'}`}>{scores[s.id]}</span>
                    <ArrowRight className="h-5 w-5 self-center text-zinc-600" />
                    <span className="text-4xl md:text-5xl text-zinc-700">?</span>
                  </p>
                </li>
              ))}
            </ol>
            <Numbered items={RULES.review} cols="lg:grid-cols-2" />
          </Section>
        </>
      )}
    </>
  );
}

/* ---------- the page ---------- */

export default function FormatPicker() {
  const [stage, setStage] = useState<Stage>('intro');
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const mountedAt = useMemo(() => Date.now(), []);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => { try { setUnlocked(localStorage.getItem(UNLOCKED) === '1'); } catch { /* never load bearing */ } }, []);
  useEffect(() => {
    document.documentElement.style.backgroundColor = '#0B0D12';
    clarity('set', 'page_type', 'lead_magnet');
    return () => { document.documentElement.style.backgroundColor = ''; };
  }, []);
  /* Mobile bar shows once the hero is off screen, as on the events playbook. */
  useEffect(() => {
    const el = hero.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [stage]);

  const start = (where = 'hero') => { setStage('quiz'); trackCta(`lm-${SLUG}-start-${where}`); ga('format_picker_start', { from: where }); };
  const finish = (a: Answers) => {
    setAnswers(a);
    setStage('result');
    const bn = bottleneck(a.scores as Record<ScoreId, number>).id;
    ga('format_picker_complete', { bottleneck: bn, posts: a.posts, media_day: a.media });
    clarity('set', 'bottleneck', bn);
    const lead = readLead();
    if (unlocked && lead?.email && !isTeam()) post({ kind: 'interest', slug: SLUG, email: lead.email, topic: bn });
  };

  const res = answers ? (() => { const bn = bottleneck(answers.scores as Record<ScoreId, number>); const b = SCORES.find((x) => x.id === bn.id)!; return { b, n: (answers.scores as Record<ScoreId, number>)[bn.id] }; })() : null;
  const closeQ = stage === 'result' && res ? `What moves ${res.b.name} from ${res.n} to 5?` : null;
  const closeLine = stage === 'result' && res && unlocked ? `The next 30 days are about: ${res.b.next.toLowerCase()}.` : null;
  const heroKind = useMemo(() => { try { return new URLSearchParams(window.location.search).get('hero') || 'a'; } catch { return 'a'; } }, []);

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      {/* MINE: title, description, kicker, headline, the line under his lead, the 01 to 05 lines,
          the Inside heading, unlock heading, button labels. His: T07 lines, RULES, SCORES, formats. */}
      <SEO
        title="Format Picker | The Authority Engine"
        description="Seven questions. Your bottleneck, how many formats to run, and which ones your week already feeds."
        path="/format-picker"
        image="https://authorityengine.com.au/lm/format-picker/event-clips.jpg"
      />

      {stage === 'quiz' && <Quiz onFinish={finish} onExit={() => setStage('intro')} />}
      {stage === 'result' && answers && <Result a={answers} unlocked={unlocked} onUnlock={() => setUnlocked(true)} mountedAt={mountedAt} onRetake={() => { setAnswers(null); setStage('quiz'); }} />}

      {stage === 'intro' && (
        <>
          {/* HERO */}
          <section ref={hero} className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
            <Glow />
            <div className="relative max-w-6xl mx-auto px-5 lg:px-8 grid items-center gap-10 md:gap-14 lg:grid-cols-[1fr_1.15fr]">
              <div className="order-2 lg:order-1">
                <Kicker>Free tool, {SCREENS.length} questions, 2 min</Kicker>
                <h1 className="font-display text-[42px] md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.02] mt-4">Which formats should you be running?</h1>
                <p className="text-zinc-100 text-xl md:text-2xl leading-snug mt-5 [text-wrap:balance]">{T07.lead}</p>
                <p className="text-zinc-400 text-[16px] leading-relaxed mt-4">Find your bottleneck, how many formats to run, and which ones your week already feeds.</p>
                <div className="mt-8">
                  <button type="button" onClick={() => start('hero')} className={WHITE_BTN}>Pick my formats <ArrowRight className="h-4 w-4" /></button>
                </div>
                <div className="mt-6"><FacesRow /></div>
              </div>
              <div className="order-1 lg:order-2">
                <HeroPicture kind={heroKind} onStart={() => start('still')} />
              </div>
            </div>
          </section>

          {/* INSIDE: every format, by job, with its picture */}
          <Section>
            <div className="max-w-3xl">
              <Kicker>Inside the picker</Kicker>
              <H2>{RULES.why.split('. ')[0]}.</H2>
              <p className="mt-5 text-lg md:text-xl text-zinc-400">"{T07.sick}"</p>
            </div>
            <div className="mt-14 space-y-16">
              {JOBS.map((j) => (
                <div key={j.id}>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-zinc-800/80 pb-4">
                    <p className={`text-[13px] font-semibold uppercase tracking-[0.16em] ${BLUE}`}>{j.name} - {j.type}</p>
                    <p className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em]">"{j.says}"</p>
                  </div>
                  <div className="mt-8 grid items-start gap-x-5 gap-y-10 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {FORMATS.filter((f) => f.job === j.id).map((f) => (
                      <FormatCard key={f.name} f={f} onClick={() => start('card')}>
                        <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{f.what}</p>
                      </FormatCard>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {/* MINE: the open question */}
            <div className="mt-16 flex flex-col gap-6 rounded-2xl border border-zinc-800 bg-[#0E1016] p-7 md:flex-row md:items-center md:justify-between md:p-10">
              <p className="font-display text-2xl md:text-[34px] font-extrabold tracking-[-0.02em] leading-[1.15] [text-wrap:balance]">{FORMATS.length} formats. Which ones does your week already feed?</p>
              <button type="button" onClick={() => start('inside')} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200">Find mine <ArrowRight className="h-4 w-4" /></button>
            </div>
          </Section>

          {/* WHAT YOU'LL HAVE AT THE END */}
          <Section>
            <div className="max-w-3xl">
              <Kicker>What you'll have at the end</Kicker>
              <H2 size="md:text-4xl">Your line up, built from the week you already have.</H2>
            </div>
            <Numbered cols="lg:grid-cols-5" items={[
              'Your bottleneck, from four questions you score 1 to 5',
              'How many formats to run, from how many posts you put out a week',
              'One format for each job, capture first',
              "What each one is, what it's filmed from, and an example done well",
              'What the next 30 days are about',
            ]} />
          </Section>

          {/* HIS LINE */}
          <section className="border-t border-zinc-800/60 py-20 md:py-28">
            <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
              <p className="font-display text-[26px] md:text-[40px] font-extrabold tracking-[-0.02em] leading-[1.2] [text-wrap:balance]">"{T07.quote}"</p>
              <p className="mt-6 text-zinc-500 text-[15px]">Sean Fox, Content Formats</p>
            </div>
          </section>
        </>
      )}

      <FacesMarquee />
      <SeanBio />

      {/* CLOSE */}
      <section className="border-t border-zinc-800/60 py-20 md:py-28 pb-32 md:pb-28">
        <div className="max-w-xl mx-auto px-5 lg:px-8 text-center">
          {/* MINE on the result: "What moves X from N to 5?" */}
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] [text-wrap:balance]">{closeQ ?? 'Which formats should you be running?'}</h2>
          <p className="text-zinc-400 text-[17px] mt-4 [text-wrap:balance]">{closeLine ?? T07.close}</p>
          <div className="mt-8">
            {stage === 'result' && unlocked ? (
              <a href={`/builder?src=${SLUG}`} onClick={() => trackCta(`lm-${SLUG}-apply`)} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                Apply now <ArrowRight className="h-4 w-4" />
              </a>
            ) : stage === 'result' ? (
              <button type="button" onClick={() => document.getElementById('fp-unlock')?.scrollIntoView({ behavior: 'smooth', block: 'center' })} className={WHITE_BTN}>Get my full breakdown <ArrowRight className="h-4 w-4" /></button>
            ) : (
              <button type="button" onClick={() => start('close')} className={WHITE_BTN}>Pick my formats <ArrowRight className="h-4 w-4" /></button>
            )}
          </div>
        </div>
      </section>

      {/* Mobile: one tap to start once the hero is off screen */}
      {stage === 'intro' && (
        <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-zinc-800 bg-[#0B0D12]/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${pastHero ? 'translate-y-0' : 'translate-y-full'}`}>
          <button type="button" onClick={() => start('sticky')} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-zinc-900">
            Pick my formats <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
