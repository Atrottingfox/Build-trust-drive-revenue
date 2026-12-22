import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Crown, Eye, Lightbulb, Loader2, Mail, Megaphone, Target, TrendingUp, Users, AlertTriangle } from 'lucide-react';
import SEO from '../components/SEO';
import Footer from '../components/Footer';
import { Container } from '../components/ui/Container';
import { GradientText } from '../components/ui/GradientText';
import { trackCta } from '../lib/track';
import { markLeadMagnet, readAttribution } from '../lib/attribution';
import {
  FORMATS, JOBS, POSTS, RULES, SCORES, SOURCES, bottleneck, lineUp,
  type JobId, type Pick, type ScoreId, type SourceId,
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

  Look: the free tool style the live tools share (/quiz, /diagnostic-tool, /congruence,
  /belief-bridge): pill badge, centred headline with the second line in blue, stat boxes, blue
  glowing start button, #111113 cards, gradient progress bar, the Apply / Explore more tools close.
  Sean, 22 Dec: "this is not using the style we have defined."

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

/* ---------- the free tool parts (same classes as /quiz and /diagnostic-tool) ---------- */

const CARD = 'bg-[#111113] border border-white/[0.06] rounded-2xl';
const BLUE_BTN = 'inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-full hover:brightness-110 shadow-[0_0_30px_-5px_rgba(59,130,246,0.4)] transition-all';
const SMALL = 'text-[11px] font-bold text-zinc-400 uppercase tracking-widest';
const INPUT = 'w-full bg-white/[0.05] border border-white/[0.06] rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 focus:outline-none transition-all';

type Look = { icon: React.ElementType; text: string; bg: string; border: string; glow: string };
const JOB_LOOK: Record<JobId, Look> = {
  attention: { icon: Eye, text: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20', glow: 'rgba(96,165,250,0.35)' },
  alignment: { icon: Users, text: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-400/20', glow: 'rgba(129,140,248,0.35)' },
  authorship: { icon: Lightbulb, text: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', glow: 'rgba(251,191,36,0.3)' },
  achievability: { icon: TrendingUp, text: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', glow: 'rgba(52,211,153,0.3)' },
};
const SCORE_ICON: Record<ScoreId, React.ElementType> = { clarity: Target, visibility: Megaphone, authority: Crown, quality: Users };
const Tile = ({ look, size = 'w-10 h-10' }: { look: Look; size?: string }) => {
  const I = look.icon;
  return <div className={`${size} rounded-xl ${look.bg} ${look.border} border flex items-center justify-center flex-shrink-0`}><I className={`w-5 h-5 ${look.text}`} /></div>;
};

const Rule = () => <div className="w-10 h-[3px] bg-gradient-to-r from-blue-500 to-blue-400 rounded-full mx-auto mb-6" />;

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5 text-sm text-zinc-300 leading-relaxed">
          <Check className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" /><span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const choice = (on: boolean) =>
  `w-full text-left p-5 rounded-2xl border transition-all group ${on ? 'border-blue-500/30 bg-blue-500/[0.06]' : 'border-white/[0.06] bg-[#111113] hover:border-white/[0.12] hover:bg-white/[0.02]'}`;
const Radio = ({ on }: { on: boolean }) => (
  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${on ? 'border-blue-500 bg-blue-500' : 'border-zinc-600 group-hover:border-zinc-400'}`}>
    {on && <Check className="w-3 h-3 text-white" />}
  </div>
);
const Box = ({ on }: { on: boolean }) => (
  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${on ? 'border-blue-500 bg-blue-500' : 'border-zinc-600 group-hover:border-zinc-400'}`}>
    {on && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
  </div>
);

/* ---------- the quiz ---------- */

function Quiz({ onFinish, onExit }: { onFinish: (a: Answers) => void; onExit: () => void }) {
  const [i, setI] = useState(0);
  const [a, setA] = useState<Answers>({ scores: {}, have: [] });
  const timer = useRef<number>();
  const s = SCREENS[i];
  const total = SCREENS.length;
  const pct = ((i + 1) / total) * 100;

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [i]);

  const advance = (next: Answers) => {
    setA(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => (i < total - 1 ? setI(i + 1) : onFinish(next)), 260);
  };
  const toggle = (id: SourceId) => setA((p) => ({ ...p, have: p.have.includes(id) ? p.have.filter((x) => x !== id) : [...p.have, id] }));

  return (
    <>
      <div className="pb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Question {i + 1} of {total}</span>
          <span className="text-[11px] font-semibold text-zinc-600">{Math.round(pct)}%</span>
        </div>
        <div className="h-1 bg-white/[0.04] rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full" initial={false} animate={{ width: `${pct}%` }} transition={{ duration: 0.4 }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }} className="pt-4">
          <div className="mb-8">
            {s.kind === 'score' ? (
              <div className="flex items-center gap-3 mb-4">
                <Tile look={{ ...JOB_LOOK.attention, icon: SCORE_ICON[s.id] }} />
                <span className="text-sm font-bold tracking-widest uppercase text-blue-400">{s.kicker}</span>
              </div>
            ) : <p className="text-sm font-bold tracking-widest uppercase text-blue-400 mb-3">{s.kicker}</p>}
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">{s.q}</h2>
            {s.kind === 'week' && <p className="text-sm text-zinc-500 mt-2">Tick every one. Each is a format ready to run.</p>}
          </div>

          {s.kind === 'posts' && (
            <div className="space-y-3">
              {POSTS.map((p) => (
                <button key={p.id} type="button" onClick={() => advance({ ...a, posts: p.id })} className={choice(a.posts === p.id)}>
                  <div className="flex items-center gap-4"><Radio on={a.posts === p.id} /><p className="text-[15px] font-semibold text-white">{p.label}</p></div>
                </button>
              ))}
            </div>
          )}

          {s.kind === 'score' && (
            <>
              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {[1, 2, 3, 4, 5].map((n) => {
                  const on = a.scores[s.id] === n;
                  return (
                    <button key={n} type="button" onClick={() => advance({ ...a, scores: { ...a.scores, [s.id]: n } })}
                      className={`h-16 sm:h-20 rounded-2xl border text-2xl font-bold tabular-nums transition-all ${on ? 'border-blue-500/40 bg-blue-500/[0.12] text-white shadow-[0_0_30px_-8px_rgba(59,130,246,0.5)]' : 'border-white/[0.06] bg-[#111113] text-zinc-300 hover:border-white/[0.12] hover:text-white'}`}>{n}</button>
                  );
                })}
              </div>
              <div className="mt-3 flex justify-between text-xs text-zinc-500"><span>1 is no</span><span>5 is yes</span></div>
            </>
          )}

          {s.kind === 'week' && (
            <>
              <div className="space-y-3">
                {SOURCES.map((src) => {
                  const on = a.have.includes(src.id);
                  return (
                    <button key={src.id} type="button" onClick={() => toggle(src.id)} aria-pressed={on} className={choice(on)}>
                      <div className="flex items-center gap-4"><Box on={on} /><p className="text-[15px] font-semibold text-white">{src.label}</p></div>
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => setI(i + 1)} className={`${BLUE_BTN} w-full mt-8 px-6 py-4 text-base`}>
                {a.have.length ? 'Next' : 'None of these yet'} <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {s.kind === 'media' && (
            <div className="space-y-3">
              {([[true, 'Yes'], [false, 'Not yet']] as const).map(([v, label]) => (
                <button key={label} type="button" onClick={() => advance({ ...a, media: v })} className={choice(a.media === v)}>
                  <div className="flex items-center gap-4"><Radio on={a.media === v} /><p className="text-[15px] font-semibold text-white">{label}</p></div>
                </button>
              ))}
            </div>
          )}

          <button type="button" onClick={() => (i === 0 ? onExit() : setI(i - 1))} className="mt-6 text-sm text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
        </motion.div>
      </AnimatePresence>
    </>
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

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <input type="text" name="name" autoComplete="given-name" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} className={INPUT} />
        <input type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@company.com" value={email} required onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }} className={INPUT} />
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button type="submit" disabled={busy} className={`${BLUE_BTN} w-full px-6 py-3.5 disabled:opacity-60`}>
        {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Get my full breakdown <ArrowRight className="w-4 h-4" /></>}
      </button>
      <p className="text-xs text-zinc-600 text-center">No spam. Just your breakdown.</p>
    </form>
  );
}

/* ---------- the result ---------- */

function Row({ p, open }: { p: Pick; open: boolean }) {
  const f = p.format;
  const look = JOB_LOOK[p.job.id];
  return (
    <div className={`${CARD} p-5 sm:p-6 ${f ? '' : 'border-dashed !border-amber-500/20'}`} style={f ? { boxShadow: `0 0 50px -28px ${look.glow}` } : undefined}>
      <div className="flex items-start gap-4">
        <Tile look={look} size="w-11 h-11" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <p className={`text-[11px] font-bold uppercase tracking-widest ${look.text}`}>{p.job.name} - {p.job.type}</p>
            {f ? (
              <span className={`ml-auto text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full ${look.bg} ${look.text} border ${look.border}`}>{f.mode}</span>
            ) : (
              <span className="ml-auto text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Gap</span>
            )}
          </div>
          <p className="text-xs text-zinc-500 mt-1">"{p.job.says}"</p>
          {f ? (
            <>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-3">{f.name}</h3>
              {open && (
                <div className="mt-4 space-y-3">
                  <p className="text-sm text-zinc-300 leading-relaxed">{f.what}</p>
                  <p className="text-sm text-zinc-400 leading-relaxed"><span className="font-semibold text-zinc-200">Filmed from:</span> {f.filmedFrom}</p>
                  {f.example && (
                    <a href={f.example.url} target="_blank" rel="noreferrer" onClick={() => trackCta(`lm-${SLUG}-example`)} className="group flex items-start justify-between gap-4 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 hover:border-blue-500/30 transition-all">
                      <span><span className="block text-sm font-semibold text-white">{f.example.title}</span><span className="mt-0.5 block text-xs text-zinc-500">{f.example.who}</span></span>
                      <ArrowRight className="mt-1 w-4 h-4 flex-shrink-0 text-zinc-500 group-hover:text-blue-400" />
                    </a>
                  )}
                  {p.alsoReady.length > 0 && <p className="text-xs text-zinc-500">Also ready to run: {p.alsoReady.map((x) => x.name).join(', ')}.</p>}
                </div>
              )}
            </>
          ) : (
            <>
              {/* MINE: the empty job line. The rule under it is his. */}
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-300 mt-3">Nothing in your week feeds this yet</h3>
              <div className="mt-3 flex items-start gap-2 bg-amber-500/[0.05] border border-amber-500/10 rounded-xl px-3.5 py-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-zinc-400">{RULES.nothing}</p>
              </div>
              {open && (
                <div className="mt-3 space-y-1.5 text-sm text-zinc-400 leading-relaxed">
                  {p.feeds.map((x) => <p key={x.name}><span className="font-semibold text-zinc-200">{x.name}</span> ({x.mode.toLowerCase()}) is filmed from {x.filmedFrom}</p>)}
                </div>
              )}
            </>
          )}
        </div>
      </div>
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

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[0.95] mb-4">
          <span className="text-white">Your bottleneck is</span><br />
          <GradientText>{b.name}.</GradientText>
        </h1>
        <p className="text-base text-zinc-400 max-w-lg mx-auto leading-relaxed">{bn.tie ? RULES.tie : b.q}</p>
      </div>

      {/* The four scores, as the tool's stat boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12">
        {SCORES.map((s, n) => {
          const I = SCORE_ICON[s.id];
          const low = s.id === bn.id;
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.1 + n * 0.06 }}
              className={`rounded-2xl border p-5 text-center ${low ? 'bg-blue-500/[0.08] border-blue-500/40' : 'bg-[#111113] border-white/[0.06]'}`}
              style={low ? { boxShadow: '0 0 40px -12px rgba(59,130,246,0.55)' } : undefined}>
              <I className={`w-5 h-5 mx-auto mb-3 ${low ? 'text-blue-400' : 'text-zinc-600'}`} />
              <p className={`text-3xl sm:text-4xl font-black tabular-nums ${low ? 'text-white' : 'text-zinc-300'}`}>{scores[s.id]}<span className="text-base font-bold text-zinc-600">/5</span></p>
              <p className={`text-xs mt-1 ${low ? 'text-blue-300 font-semibold' : 'text-zinc-500'}`}>{s.name}</p>
            </motion.div>
          );
        })}
      </div>

      {/* The line up */}
      <div className="text-center mb-6">
        <Rule />
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">{count > 4 ? `${count} formats. Start with these 4.` : `${count} formats.`}</h2>
        <p className="text-sm text-zinc-500 max-w-lg mx-auto mt-2 leading-relaxed">{count === 3 ? RULES.howMany[0] : RULES.howMany[1]}</p>
      </div>
      <div className="space-y-3">
        {picks.map((p, n) => (
          <motion.div key={p.job.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.3 + n * 0.08 }}>
            <Row p={p} open={unlocked} />
          </motion.div>
        ))}
      </div>

      {!unlocked ? (
        <div className="bg-[#111113] border border-blue-500/20 rounded-2xl p-6 sm:p-8 mt-8 relative overflow-hidden" style={{ boxShadow: '0 0 60px -20px rgba(59,130,246,0.35)' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.04] to-transparent pointer-events-none" />
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/[0.08] border border-blue-500/[0.15] flex items-center justify-center mx-auto mb-4">
              <Mail className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white text-center mb-2">Get the full breakdown</h3>
            <p className="text-sm text-zinc-400 text-center max-w-md mx-auto leading-relaxed mb-6">What each format is, what it's filmed from, and an example done well. Plus what the next 30 days are about for {b.name}.</p>
            <UnlockForm onDone={onUnlock} mountedAt={mountedAt} topic={bn.id} />
          </div>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mt-8 space-y-3">
          <div className="bg-blue-500/[0.06] border border-blue-500/20 rounded-2xl p-6" style={{ boxShadow: '0 0 50px -20px rgba(59,130,246,0.35)' }}>
            <p className="text-[11px] font-bold tracking-widest uppercase text-blue-300/80 mb-2">The next 30 days are about</p>
            <p className="text-lg text-white font-semibold leading-snug">{b.next}.</p>
          </div>
          <div className={`${CARD} p-6`}><h4 className={`${SMALL} mb-3`}>Before you lock in a format</h4><Ticks items={RULES.checks} /></div>
          <div className={`${CARD} p-6`}><h4 className={`${SMALL} mb-2`}>Capture or create</h4><p className="text-sm text-zinc-400 leading-relaxed">{RULES.capture}</p></div>
          <div className={`${CARD} p-6`}><h4 className={`${SMALL} mb-3`}>Review and change</h4><Ticks items={[...RULES.review, RULES.addMore]} /></div>
        </motion.div>
      )}

      <div className="text-center mt-8">
        <button type="button" onClick={onRetake} className="text-sm text-zinc-600 hover:text-zinc-400 transition-colors">Retake the format picker</button>
      </div>
    </motion.div>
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
    <div className="min-h-screen bg-base text-white">
      {/* MINE: the title, description, pill, stat labels, "Your bottleneck is", the gate line and
          the close heading. Headline is mine too. The line under the headline is his (RULES.why). */}
      <SEO
        title="Format Picker | The Authority Engine"
        description="Seven questions. Your bottleneck, how many formats to run, and which ones your week already feeds."
        path="/format-picker"
      />
      <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

      {/* Header: the pill */}
      <section className="pt-32 pb-4 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(59,130,246,0.08)_0%,rgba(99,102,241,0.03)_40%,transparent_70%)] pointer-events-none" />
        <Container className="relative">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/[0.06] mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-sm text-blue-300/90 font-medium">Format Picker</span>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="px-4 pb-16">
        <Container>
          <div className="max-w-2xl mx-auto">
            {stage === 'intro' && (
              <div className="text-center">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[0.95] mb-6">
                    <span className="text-white">Which formats</span><br />
                    <GradientText>should you be running?</GradientText>
                  </h1>
                  <p className="text-base text-zinc-400 max-w-lg mx-auto leading-relaxed mb-10">{RULES.why}</p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }} className="grid grid-cols-3 gap-3 sm:gap-4 mb-10">
                  {[
                    { value: String(SCREENS.length), label: 'Questions' },
                    { value: String(JOBS.length), label: 'Content jobs' },
                    { value: '~2m', label: 'To complete' },
                  ].map((st) => (
                    <div key={st.label} className={`${CARD} p-4 sm:p-6`}>
                      <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{st.value}</p>
                      <p className="text-xs sm:text-sm text-zinc-500">{st.label}</p>
                    </div>
                  ))}
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                  <button type="button" onClick={start} className={`${BLUE_BTN} px-8 py-4 text-lg`}>
                    Pick my formats <ArrowRight className="w-5 h-5" />
                  </button>
                  <p className="text-xs text-zinc-600 mt-6">No email required to start.</p>
                </motion.div>
              </div>
            )}

            {stage === 'quiz' && <Quiz onFinish={finish} onExit={() => setStage('intro')} />}
            {stage === 'result' && answers && <Result a={answers} unlocked={unlocked} onUnlock={() => setUnlocked(true)} mountedAt={mountedAt} onRetake={() => { setAnswers(null); setStage('quiz'); }} />}
          </div>
        </Container>
      </section>

      {/* The four jobs, under the start */}
      {stage === 'intro' && (
        <section className="py-20 border-t border-zinc-800/60 px-4">
          <Container>
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-10">
                <Rule />
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">The four jobs</h2>
              </div>
              <div className="space-y-3">
                {JOBS.map((j) => (
                  <div key={j.id} className={`${CARD} p-5 flex items-start gap-4`}>
                    <Tile look={JOB_LOOK[j.id]} size="w-11 h-11" />
                    <div>
                      <p className={`text-[11px] font-bold uppercase tracking-widest ${JOB_LOOK[j.id].text}`}>{j.name} - {j.type}</p>
                      <p className="text-lg font-bold text-white mt-1">"{j.says}"</p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {FORMATS.filter((f) => f.job === j.id).map((f) => (
                          <span key={f.name} className="text-xs font-medium text-zinc-400 bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 rounded-lg">{f.name}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Close, same block as /quiz and /congruence */}
      <section className="py-20 border-t border-zinc-800/60 px-4">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Rule />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Want help running yours?</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              The Authority Engine is a consulting partnership that turns your expertise into a content system. Brand, positioning, strategy, and the frameworks to ship consistently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`/builder?src=${SLUG}`} onClick={() => trackCta(`lm-${SLUG}-apply`)}
                className="inline-flex items-center justify-center gap-2 bg-white text-black font-semibold px-8 py-3.5 rounded-full hover:bg-zinc-100 shadow-[0_0_30px_-5px_rgba(255,255,255,0.12)] transition-all">
                Apply to work together <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/resources" className="inline-flex items-center justify-center gap-2 border border-zinc-800 text-zinc-400 font-medium px-8 py-3.5 rounded-full hover:border-zinc-600 hover:text-white transition-all">
                Explore more tools
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  );
}
