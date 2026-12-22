import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2, Lock } from 'lucide-react';
import SEO from '../components/SEO';
import { Kicker, FacesMarquee, FacesRow, SeanBio } from '../components/lead/LeadBits';
import { trackCta } from '../lib/track';
import { markLeadMagnet, readAttribution } from '../lib/attribution';
import {
  FORMATS, JOBS, POSTS, RULES, SCORES, SOURCES, bottleneck, lineUp,
  type Pick, type ScoreId, type SourceId,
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

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] mt-3 [text-wrap:balance]">{children}</h2>
);
const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{children}</p>
);
function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-zinc-300">
          <Check className="mt-1 h-4 w-4 flex-shrink-0 text-zinc-500" /><span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const option = (on: boolean) =>
  `flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left text-[16px] md:text-[17px] transition ${on ? 'border-white bg-white text-zinc-900' : 'border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:border-zinc-500'}`;

/* ---------- the quiz ---------- */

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
    <section className="min-h-[100svh] pt-28 pb-20 md:pt-36">
      <div className="max-w-2xl mx-auto px-5">
        <div className="flex items-center justify-between text-[14px] text-zinc-500">
          <button type="button" onClick={() => (i === 0 ? onExit() : setI(i - 1))} className="inline-flex items-center gap-1.5 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <span className="tabular-nums">{i + 1} of {total}</span>
        </div>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full rounded-full bg-white transition-all duration-300" style={{ width: `${((i + 1) / total) * 100}%` }} />
        </div>

        <div key={i} className="mt-14">
          <Kicker>{s.kicker}</Kicker>
          <h1 className="mt-3 font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] [text-wrap:balance]">{s.q}</h1>

          {s.kind === 'posts' && (
            <div className="mt-10 space-y-3">
              {POSTS.map((p) => (
                <button key={p.id} type="button" onClick={() => advance({ ...a, posts: p.id })} className={option(a.posts === p.id)}>{p.label}</button>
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
                      className={`h-16 rounded-xl border text-[20px] font-bold tabular-nums transition ${on ? 'border-white bg-white text-zinc-900' : 'border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:border-zinc-500'}`}>{n}</button>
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
                      className={`flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left text-[16px] md:text-[17px] ${on ? 'border-white bg-zinc-900 text-white' : 'border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-500'}`}>
                      <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border ${on ? 'border-white bg-white text-zinc-900' : 'border-zinc-600'}`}>{on && <Check className="h-4 w-4" strokeWidth={3} />}</span>
                      <span>{src.label}</span>
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => setI(i + 1)} className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                {a.have.length ? 'Next' : 'None of these yet'} <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {s.kind === 'media' && (
            <div className="mt-10 space-y-3">
              <button type="button" onClick={() => advance({ ...a, media: true })} className={option(a.media === true)}>Yes</button>
              <button type="button" onClick={() => advance({ ...a, media: false })} className={option(a.media === false)}>Not yet</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- the unlock form ---------- */

function UnlockForm({ onDone, mountedAt, topic }: { onDone: (name: string, email: string) => void; mountedAt: number; topic: string }) {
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
      kind: 'optin', slug: SLUG, name: name.trim(), email: clean, page: window.location.pathname, form: 'result',
      returning: !!readLead(), secondsOnPage: Math.round((Date.now() - mountedAt) / 1000), attribution: readAttribution(), team: isTeam() || undefined,
    });
    if (!isTeam()) await post({ kind: 'interest', slug: SLUG, email: clean, topic });
    try { localStorage.setItem(LEAD, JSON.stringify({ name: name.trim(), email: clean })); localStorage.setItem(UNLOCKED, '1'); } catch { /* never load bearing */ }
    markLeadMagnet(SLUG, clean);
    const { last } = readAttribution();
    ga('generate_lead', { lead_magnet: SLUG, form_location: 'result', bottleneck: topic, utm_source: last?.utm_source, utm_campaign: last?.utm_campaign });
    clarity('set', 'lead_magnet', SLUG);
    clarity('event', 'lead_magnet_signup');
    setBusy(false);
    onDone(name.trim(), clean);
  };

  const input = 'w-full rounded-xl border border-zinc-700/80 bg-zinc-900/70 px-4 py-3.5 text-[16px] text-white placeholder:text-zinc-500 focus:border-zinc-300 focus:outline-none transition';
  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <input type="text" name="name" autoComplete="given-name" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
      <input type="email" name="email" autoComplete="email" inputMode="email" placeholder="Email" value={email} required onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }} className={input} />
      {error && <p className="text-[14px] text-red-400">{error}</p>}
      <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200 disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Show me how to run them <ArrowRight className="h-4 w-4" /></>}
      </button>
    </form>
  );
}

/* ---------- the result ---------- */

function Row({ p, open }: { p: Pick; open: boolean }) {
  const f = p.format;
  return (
    <div className="border-t border-zinc-800/70 py-8">
      <Label>{p.job.name} - {p.job.type}. "{p.job.says}"</Label>
      {f ? (
        <>
          <p className="mt-3 font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em]">{f.name}</p>
          <p className="mt-1.5 text-[15px] text-zinc-500">{f.mode}</p>
          {open && (
            <div className="mt-5 space-y-3 text-[16px] leading-relaxed">
              <p className="text-zinc-200">{f.what}</p>
              <p className="text-zinc-400"><span className="font-semibold text-zinc-200">Filmed from:</span> {f.filmedFrom}</p>
              {f.example && (
                <a href={f.example.url} target="_blank" rel="noreferrer" onClick={() => trackCta(`lm-${SLUG}-example`)} className="group mt-2 flex items-start justify-between gap-4 rounded-xl border border-zinc-800 px-5 py-4 hover:border-zinc-600 transition">
                  <span><span className="block text-[15px] font-semibold text-white">{f.example.title}</span><span className="mt-1 block text-[13px] text-zinc-500">{f.example.who}</span></span>
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-zinc-500 group-hover:text-white" />
                </a>
              )}
              {p.alsoReady.length > 0 && <p className="text-[14px] text-zinc-500">Also ready to run: {p.alsoReady.map((x) => x.name).join(', ')}.</p>}
            </div>
          )}
        </>
      ) : (
        <>
          {/* MINE: the empty job line. The rule under it is his. */}
          <p className="mt-3 font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] text-zinc-500">Nothing in your week feeds this yet</p>
          <p className="mt-2 text-[15px] text-zinc-500">{RULES.nothing}</p>
          {open && (
            <div className="mt-5 space-y-2 text-[15px] leading-relaxed text-zinc-400">
              {p.feeds.map((x) => <p key={x.name}><span className="font-semibold text-zinc-200">{x.name}</span> ({x.mode.toLowerCase()}) is filmed from {x.filmedFrom}</p>)}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Result({ a, unlocked, onUnlock, mountedAt, onRetake }: { a: Answers; unlocked: boolean; onUnlock: (n: string, e: string) => void; mountedAt: number; onRetake: () => void }) {
  const count = POSTS.find((p) => p.id === a.posts)?.formats ?? 3;
  const scores = a.scores as Record<ScoreId, number>;
  const bn = bottleneck(scores);
  const b = SCORES.find((s) => s.id === bn.id)!;
  const picks = useMemo(() => lineUp(count, new Set(a.have), !!a.media), [count, a.have, a.media]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  const section = 'border-t border-zinc-800/60 py-16 md:py-20';
  return (
    <>
      <section className="pt-28 pb-12 md:pt-36">
        <div className="max-w-3xl mx-auto px-5">
          <Kicker>Your bottleneck</Kicker>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-extrabold tracking-[-0.04em] leading-[0.98]">{b.name}.</h1>
          <p className="mt-5 text-[17px] leading-relaxed text-zinc-400">{bn.tie ? RULES.tie : b.q}</p>
          <div className="mt-10 space-y-4">
            {SCORES.map((s) => (
              <div key={s.id}>
                <div className="flex items-baseline justify-between text-[15px]">
                  <span className={s.id === bn.id ? 'font-semibold text-white' : 'text-zinc-400'}>{s.name}</span>
                  <span className="tabular-nums text-zinc-500">{scores[s.id]} of 5</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-800">
                  <div className={`h-full rounded-full ${s.id === bn.id ? 'bg-white' : 'bg-zinc-600'}`} style={{ width: `${(scores[s.id] / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="max-w-3xl mx-auto px-5">
          <Kicker>Your format line up</Kicker>
          <H2>{count > 4 ? `${count} formats. Start with these 4.` : `${count} formats.`}</H2>
          <p className="mt-5 text-[16px] leading-relaxed text-zinc-400">{count === 3 ? RULES.howMany[0] : RULES.howMany[1]}</p>
          <div className="mt-10">{picks.map((p) => <Row key={p.job.id} p={p} open={unlocked} />)}</div>
        </div>
      </section>

      {!unlocked ? (
        <section className={section}>
          <div className="max-w-3xl mx-auto px-5">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-zinc-300"><Lock className="h-4 w-4" /> Behind your email</div>
            <H2>What each one is, what it's filmed from, and an example of it done well.</H2>
            <p className="mt-5 text-[16px] text-zinc-400">Plus what the next 30 days are about for {b.name}.</p>
            <div className="mt-8"><UnlockForm onDone={onUnlock} mountedAt={mountedAt} topic={bn.id} /></div>
          </div>
        </section>
      ) : (
        <>
          <section className={section}>
            <div className="max-w-3xl mx-auto px-5">
              <Kicker>The next 30 days are about</Kicker>
              <H2>{b.next}.</H2>
            </div>
          </section>
          <section className={section}>
            <div className="max-w-3xl mx-auto px-5 space-y-12">
              <div><Label>Before you lock in a format</Label><div className="mt-5"><List items={RULES.checks} /></div></div>
              <div><Label>Capture or create</Label><p className="mt-4 text-[16px] leading-relaxed text-zinc-300">{RULES.capture}</p></div>
              <div><Label>Review and change</Label><div className="mt-5"><List items={[...RULES.review, RULES.addMore]} /></div></div>
              <button type="button" onClick={onRetake} className="text-[14px] text-zinc-500 underline underline-offset-4 hover:text-white">Take it again</button>
            </div>
          </section>
          <section className="border-t border-zinc-800/60 py-20 md:py-28 text-center">
            <div className="max-w-3xl mx-auto px-5">
              <a href={`/builder?src=${SLUG}`} onClick={() => trackCta(`lm-${SLUG}-apply`)} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                Apply now <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>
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
  const mountedAt = useMemo(() => Date.now(), []);

  useEffect(() => { try { setUnlocked(localStorage.getItem(UNLOCKED) === '1'); } catch { /* never load bearing */ } }, []);

  const start = () => { setStage('quiz'); trackCta('format-picker-start'); ga('format_picker_start', {}); };
  const finish = (a: Answers) => {
    setAnswers(a);
    setStage('result');
    const bn = bottleneck(a.scores as Record<ScoreId, number>).id;
    ga('format_picker_complete', { bottleneck: bn, posts: a.posts, media_day: a.media });
    clarity('set', 'bottleneck', bn);
    const lead = readLead();
    if (unlocked && lead?.email && !isTeam()) post({ kind: 'interest', slug: SLUG, email: lead.email, topic: bn });
  };

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      {/* MINE: the title, description, kicker and headline. The line under the headline is his. */}
      <SEO
        title="Format Picker | The Authority Engine"
        description="Seven questions. Your bottleneck, how many formats to run, and which ones your week already feeds."
        path="/format-picker"
      />

      {stage === 'quiz' && <Quiz onFinish={finish} onExit={() => setStage('intro')} />}
      {stage === 'result' && answers && <Result a={answers} unlocked={unlocked} onUnlock={() => setUnlocked(true)} mountedAt={mountedAt} onRetake={() => { setAnswers(null); setStage('quiz'); }} />}

      {stage === 'intro' && (
        <>
          <section className="pt-28 pb-16 md:pt-36 md:pb-24">
            <div className="max-w-3xl mx-auto px-5">
              <Kicker>Free tool, {SCREENS.length} questions, about 2 minutes</Kicker>
              <h1 className="mt-4 font-display text-4xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.02] [text-wrap:balance]">Which formats should you be running?</h1>
              <p className="mt-6 text-lg md:text-xl leading-relaxed text-zinc-400">{RULES.why}</p>
              <button type="button" onClick={start} className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                Pick my formats <ArrowRight className="h-4 w-4" />
              </button>
              <div className="mt-8"><FacesRow /></div>
            </div>
          </section>

          <section className="border-t border-zinc-800/60 py-20 md:py-28">
            <div className="max-w-3xl mx-auto px-5">
              <Kicker>The four jobs</Kicker>
              <H2>Pick the job first, then the format inside it.</H2>
              <div className="mt-12">
                {JOBS.map((j) => (
                  <div key={j.id} className="border-t border-zinc-800/70 py-6">
                    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{j.name} - {j.type}</p>
                    <p className="mt-2 font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em]">"{j.says}"</p>
                    <p className="mt-2 text-[15px] text-zinc-500">{FORMATS.filter((f) => f.job === j.id).map((f) => f.name).join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <FacesMarquee />
          <SeanBio />

          <section className="border-t border-zinc-800/60 py-20 md:py-28 text-center">
            <div className="max-w-3xl mx-auto px-5">
              <button type="button" onClick={start} className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                Pick my formats <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
