import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2, Lock } from 'lucide-react';
import SEO from '../components/SEO';
import { Kicker, FacesMarquee, FacesRow, SeanBio } from '../components/lead/LeadBits';
import { trackCta } from '../lib/track';
import { markLeadMagnet, readAttribution } from '../lib/attribution';
import { contentQuestions } from '../lib/contentQuestions';
import { contentArchetypes } from '../lib/contentArchetypes';
import { calculateArchetypeScores, saveContentAssessment } from '../lib/contentAssessment';
import { determinePersona } from '../lib/contentPersonas';
import { getRecommendedFormats } from '../lib/contentFormats';
import { saveUserFeedback } from '../lib/supabase';

/*
  /content-archetype, rebuilt 14 Dec 2026 on the lead magnet layout (Sean: "rebuild the
  entirety of the content archetype with our new layout and design principles").

  A tool, the way Sean's list has it: do it on the page, see the archetype free, the full
  breakdown sits behind the email. Questions, scoring and archetype content are unchanged
  (src/lib/contentQuestions.ts, contentArchetypes.ts, contentPersonas.ts).

  Copy: Sean asked for it written to sell (14 Dec: "copy must be visceral", then "no no make
  the copy better"), so the hero, unlock and close lines are written, in his voice rules. The
  archetypes section quote is his, from the IP bank.

  Tracking, same as the lead magnet pages:
    - netlify/functions/lead-magnet.ts kind optin, slug content-archetype: GHL contact tagged
      lead-magnet + lead-magnet-content-archetype + src-<utm_source>, attribution note, Slack
    - kind interest, topic <archetype>: tag interest-content-archetype-<archetype>, so GHL
      knows which archetype each lead got
    - the assessment row still goes to Supabase content_assessments
    - GA4 archetype_start / archetype_complete / generate_lead; team browsers send nothing
*/

const SLUG = 'content-archetype';
const LEAD = 'ae_lead';
const UNLOCKED = `ae_lm_${SLUG}`;

const isTeam = () => {
  try { return localStorage.getItem('ae_team') === '1'; } catch { return false; }
};
const readLead = (): { name: string; email: string } | null => {
  try { return JSON.parse(localStorage.getItem(LEAD) || 'null'); } catch { return null; }
};
const ga = (event: string, params: Record<string, unknown>) => {
  try { window.gtag?.('event', event, params); } catch { /* never load bearing */ }
};
const clarity = (...a: unknown[]) => {
  try { (window as unknown as { clarity?: (...x: unknown[]) => void }).clarity?.(...a); } catch { /* never load bearing */ }
};
const post = (body: Record<string, unknown>) =>
  fetch('/.netlify/functions/lead-magnet', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => {});

const ARCHETYPE_KEYS = Object.keys(contentArchetypes);
const QUESTIONS = contentQuestions;
const LETTER = ['A', 'B', 'C', 'D', 'E'];

type Results = ReturnType<typeof calculateArchetypeScores>;
type Stage = 'intro' | 'quiz' | 'result';

/* ---------- small pieces ---------- */

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] mt-3 [text-wrap:balance]">{children}</h2>
);

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-zinc-300">
          <Check className="mt-1 h-4 w-4 flex-shrink-0 text-zinc-500" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Bars({ scores, limit }: { scores: Record<string, number>; limit?: number }) {
  const sorted = Object.entries(scores).sort(([, a], [, b]) => b - a).slice(0, limit ?? 99);
  const max = Math.max(...Object.values(scores), 0.0001);
  return (
    <div className="space-y-4">
      {sorted.map(([k, v], i) => (
        <div key={k}>
          <div className="flex items-baseline justify-between text-[15px]">
            <span className={i === 0 ? 'font-semibold text-white' : 'text-zinc-400'}>{contentArchetypes[k]?.title ?? k}</span>
            <span className="tabular-nums text-zinc-500">{Math.round((v / max) * 100)}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-800">
            <div className={`h-full rounded-full ${i === 0 ? 'bg-white' : 'bg-zinc-500'}`} style={{ width: `${(v / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- the unlock form ---------- */

function UnlockForm({ onDone, mountedAt, archetype }: { onDone: (name: string, email: string) => void; mountedAt: number; archetype: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setError("That email doesn't look right.");
      return;
    }
    setBusy(true);
    setError('');
    const returning = !!readLead();
    await post({
      kind: 'optin',
      slug: SLUG,
      name: name.trim(),
      email: clean,
      page: window.location.pathname,
      form: 'result',
      returning,
      secondsOnPage: Math.round((Date.now() - mountedAt) / 1000),
      attribution: readAttribution(),
      team: isTeam() || undefined,
    });
    if (!isTeam()) await post({ kind: 'interest', slug: SLUG, email: clean, topic: archetype.toLowerCase() });
    try {
      localStorage.setItem(LEAD, JSON.stringify({ name: name.trim(), email: clean }));
      localStorage.setItem(UNLOCKED, '1');
    } catch { /* never load bearing */ }
    markLeadMagnet(SLUG, clean);
    const { last } = readAttribution();
    ga('generate_lead', { lead_magnet: SLUG, form_location: 'result', archetype, utm_source: last?.utm_source, utm_campaign: last?.utm_campaign });
    clarity('set', 'lead_magnet', SLUG);
    clarity('event', 'lead_magnet_signup');
    setBusy(false);
    onDone(name.trim(), clean);
  };

  const input = 'w-full rounded-xl border border-zinc-700/80 bg-zinc-900/70 px-4 py-3.5 text-[16px] text-white placeholder:text-zinc-500 focus:border-zinc-300 focus:outline-none transition';
  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <input type="text" name="name" autoComplete="given-name" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
        <input type="email" name="email" autoComplete="email" inputMode="email" placeholder="Email" value={email} required onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }} className={input} />
      </div>
      {error && <p className="text-[14px] text-red-400">{error}</p>}
      <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200 disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Show me what to post <ArrowRight className="h-4 w-4" /></>}
      </button>
    </form>
  );
}

/* ---------- the quiz ---------- */

function Quiz({ onFinish, onExit }: { onFinish: (answers: Record<string, string>) => void; onExit: () => void }) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const timer = useRef<number>();
  const q = QUESTIONS[i];
  const total = QUESTIONS.length;

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [i]);

  const pick = (value: string) => {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (i < total - 1) setI(i + 1);
      else onFinish(next);
    }, 260);
  };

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

        <div key={q.id} className="mt-14">
          <Kicker>{q.section}</Kicker>
          <h1 className="mt-3 font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] [text-wrap:balance]">{q.text}</h1>
          <div className="mt-10 space-y-3">
            {q.options.map((o, n) => {
              const on = answers[q.id] === o.value;
              return (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => pick(o.value)}
                  className={`flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left text-[16px] md:text-[17px] transition ${
                    on ? 'border-white bg-white text-zinc-900' : 'border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:border-zinc-500'
                  }`}
                >
                  <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${on ? 'bg-zinc-900 text-white' : 'bg-zinc-800 text-zinc-400'}`}>{LETTER[n] ?? o.value}</span>
                  <span>{o.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- the result ---------- */

function Result({ results, unlocked, onUnlock, mountedAt, assessmentId, onRetake }: {
  results: Results;
  unlocked: boolean;
  onUnlock: (name: string, email: string) => void;
  mountedAt: number;
  assessmentId: string | null;
  onRetake: () => void;
}) {
  const key = results.dominantArchetype;
  const a = contentArchetypes[key];
  const persona = determinePersona(key, results.archetypeScores, results.traitScores);
  const formats = getRecommendedFormats([persona.primary, persona.secondary, persona.modifier]);
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);

  useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  const giveFeedback = (yes: boolean) => {
    setFeedback(yes ? 'yes' : 'no');
    if (assessmentId) saveUserFeedback(assessmentId, yes).catch(() => {});
    ga('archetype_feedback', { archetype: key, accurate: yes });
  };

  const section = 'border-t border-zinc-800/60 py-16 md:py-20';
  return (
    <>
      {/* FREE: the archetype */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 items-start">
          <div>
            <Kicker>Your content archetype</Kicker>
            <h1 className="mt-4 font-display text-5xl md:text-7xl font-extrabold tracking-[-0.04em] leading-[0.98]">You're {a.title}.</h1>
            <p className="mt-5 text-xl md:text-2xl font-semibold text-zinc-300">{a.subtitle}</p>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-400">{a.description}</p>
            <p className="mt-6 text-[15px] text-zinc-500">How you build trust: <span className="text-zinc-300">{a.trustBuildingStyle}</span></p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 md:p-8">
            <Kicker>Your top three</Kicker>
            <div className="mt-6"><Bars scores={results.archetypeScores} limit={3} /></div>
          </div>
        </div>
      </section>

      {!unlocked ? (
        /* LOCKED: what the email opens */
        <section className={section}>
          <div className="max-w-6xl mx-auto px-5 lg:px-8 grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative select-none" aria-hidden>
              <div className="space-y-4 blur-[6px] opacity-60">
                {[persona.name, 'Your content playbook', 'Strengths and blind spots', 'Formats that suit you', 'Your weekly rhythm', 'Where to start'].map((t) => (
                  <div key={t} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
                    <p className="font-semibold text-white">{t}</p>
                    <div className="mt-3 h-2 w-3/4 rounded bg-zinc-800" />
                    <div className="mt-2 h-2 w-1/2 rounded bg-zinc-800" />
                  </div>
                ))}
              </div>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-zinc-900"><Lock className="h-4 w-4" /> Full breakdown</span>
              </span>
            </div>
            <div>
              <Kicker>The full breakdown</Kicker>
              <H2>What to post as {a.title}, and how it should sound.</H2>
              <div className="mt-8"><UnlockForm onDone={onUnlock} mountedAt={mountedAt} archetype={key} /></div>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* PROFILE */}
          <section className={section}>
            <div className="max-w-6xl mx-auto px-5 lg:px-8">
              <Kicker>Your content profile</Kicker>
              <H2>{persona.name}</H2>
              <div className="mt-10 grid gap-10 md:grid-cols-3">
                {[['Primary', persona.primary], ['Secondary', persona.secondary], ['Modifier', persona.modifier]].map(([l, v]) => (
                  <div key={l}>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{l}</p>
                    <p className="mt-2 text-2xl font-bold">{contentArchetypes[v]?.title ?? v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-2">
                {persona.traitBlend.map((t) => <span key={t} className="rounded-full border border-zinc-700 px-3.5 py-1.5 text-[14px] text-zinc-300">{t}</span>)}
              </div>
              <div className="mt-12 grid gap-10 md:grid-cols-2">
                <div><p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Tone</p><p className="mt-3 text-[17px] leading-relaxed text-zinc-300">{persona.tacticalPrescription.toneGuide}</p></div>
                <div><p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">How to run it</p><p className="mt-3 text-[17px] leading-relaxed text-zinc-300">{persona.tacticalPrescription.executionStrategy}</p></div>
                <div><p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Repurposing</p><p className="mt-3 text-[17px] leading-relaxed text-zinc-300">{persona.tacticalPrescription.repurposingPlay}</p></div>
                <div><p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">What drives you</p><div className="mt-3"><List items={a.psychologicalDrivers} /></div></div>
              </div>
            </div>
          </section>

          {/* PLAYBOOK */}
          <section className={section}>
            <div className="max-w-6xl mx-auto px-5 lg:px-8">
              <Kicker>Your content playbook</Kicker>
              <div className="mt-10 grid gap-12 md:grid-cols-2">
                {([['Tone', a.contentRecommendations.tone], ['Style', a.contentRecommendations.style], ['Formats', a.contentRecommendations.formats], ['Positioning', a.contentRecommendations.positioning]] as [string, string[]][]).map(([l, items]) => (
                  <div key={l}>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{l}</p>
                    <div className="mt-4"><List items={items} /></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* STRENGTHS / BLIND SPOTS */}
          <section className={section}>
            <div className="max-w-6xl mx-auto px-5 lg:px-8 grid gap-12 md:grid-cols-2">
              <div><Kicker>Strengths</Kicker><div className="mt-6"><List items={persona.contentStrengths} /></div></div>
              <div><Kicker>Blind spots</Kicker><div className="mt-6"><List items={[...persona.blindSpots, ...a.pitfallsToAvoid.filter((p) => !persona.blindSpots.includes(p))].slice(0, 6)} /></div></div>
            </div>
          </section>

          {/* FORMATS */}
          {formats.length > 0 && (
            <section className={section}>
              <div className="max-w-6xl mx-auto px-5 lg:px-8">
                <Kicker>Formats that suit you</Kicker>
                <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {formats.map((f) => (
                    <div key={f.id}>
                      <p className="text-[17px] font-bold">{f.name}</p>
                      <p className="mt-1 text-[13px] uppercase tracking-[0.12em] text-zinc-500">{f.type}</p>
                      <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{f.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* RHYTHM + START HERE */}
          <section className={section}>
            <div className="max-w-6xl mx-auto px-5 lg:px-8 grid gap-12 md:grid-cols-2">
              <div><Kicker>Your weekly rhythm</Kicker><div className="mt-6"><List items={persona.weeklyRhythm} /></div></div>
              <div><Kicker>Where to start</Kicker><div className="mt-6"><List items={a.tacticalStrategy.startHereMap} /></div></div>
            </div>
          </section>

          {/* HOOKS */}
          <section className={section}>
            <div className="max-w-6xl mx-auto px-5 lg:px-8">
              <Kicker>Ideas to start with</Kicker>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {a.shortFormPrompts.map((p) => (
                  <p key={p} className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-5 py-4 text-[16px] text-zinc-200">"{p}"</p>
                ))}
              </div>
            </div>
          </section>

          {/* ALL SCORES + FEEDBACK */}
          <section className={section}>
            <div className="max-w-6xl mx-auto px-5 lg:px-8 grid gap-12 lg:grid-cols-2">
              <div><Kicker>All ten archetypes</Kicker><div className="mt-6"><Bars scores={results.archetypeScores} /></div></div>
              <div>
                <Kicker>Does this sound like you?</Kicker>
                {feedback ? (
                  <p className="mt-6 text-[17px] text-zinc-300">Thanks.</p>
                ) : (
                  <div className="mt-6 flex gap-3">
                    <button type="button" onClick={() => giveFeedback(true)} className="rounded-full border border-zinc-700 px-6 py-3 text-[15px] font-semibold hover:border-white transition">Yes</button>
                    <button type="button" onClick={() => giveFeedback(false)} className="rounded-full border border-zinc-700 px-6 py-3 text-[15px] font-semibold hover:border-white transition">Not really</button>
                  </div>
                )}
                <button type="button" onClick={onRetake} className="mt-10 text-[14px] text-zinc-500 underline underline-offset-4 hover:text-white">Take it again</button>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}

/* ---------- the page ---------- */

export default function ContentArchetypeAssessment() {
  const [stage, setStage] = useState<Stage>('intro');
  const [results, setResults] = useState<Results | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [unlocked, setUnlocked] = useState(false);
  const [assessmentId, setAssessmentId] = useState<string | null>(null);
  const mountedAt = useMemo(() => Date.now(), []);

  useEffect(() => {
    try { setUnlocked(localStorage.getItem(UNLOCKED) === '1'); } catch { /* never load bearing */ }
  }, []);

  const save = async (r: Results, a: Record<string, string>, name: string, email: string) => {
    const key = r.dominantArchetype;
    const persona = determinePersona(key, r.archetypeScores, r.traitScores);
    try {
      const row = await saveContentAssessment({
        name,
        email,
        answers: a,
        traitScores: r.traitScores,
        archetypeScores: r.archetypeScores,
        dominantArchetype: key,
        personaProfile: persona,
        outcomeData: {
          persona: persona.name,
          strategicAdvantages: persona.contentStrengths,
          blindSpots: persona.blindSpots,
          tacticalPrescription: persona.tacticalPrescription,
          weeklyRhythm: persona.weeklyRhythm,
        },
      });
      setAssessmentId(row.id);
    } catch (err) {
      console.error('content_assessments save failed', err);
    }
  };

  const start = () => {
    setStage('quiz');
    trackCta('archetype-start');
    ga('archetype_start', {});
  };

  const finish = (a: Record<string, string>) => {
    const r = calculateArchetypeScores(a, QUESTIONS);
    setAnswers(a);
    setResults(r);
    setStage('result');
    ga('archetype_complete', { archetype: r.dominantArchetype });
    clarity('set', 'archetype', r.dominantArchetype);
    const lead = readLead();
    if (unlocked && lead?.email) {
      if (!isTeam()) post({ kind: 'interest', slug: SLUG, email: lead.email, topic: r.dominantArchetype.toLowerCase() });
      save(r, a, lead.name || '', lead.email);
    }
  };

  const unlock = (name: string, email: string) => {
    setUnlocked(true);
    if (results) save(results, answers, name, email);
  };

  const retake = () => {
    setResults(null);
    setAnswers({});
    setAssessmentId(null);
    setStage('quiz');
  };

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      <SEO
        title="Content Archetype | The Authority Engine"
        description="You're sharp on every sales call. Then you hit record and sound like everyone else. 18 questions to find the content that sounds like you."
        path="/content-archetype"
      />

      {stage === 'quiz' && <Quiz onFinish={finish} onExit={() => setStage('intro')} />}

      {stage === 'result' && results && (
        <Result results={results} unlocked={unlocked} onUnlock={unlock} mountedAt={mountedAt} assessmentId={assessmentId} onRetake={retake} />
      )}

      {stage === 'intro' && (
        <>
          {/* HERO */}
          <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
            <div className="max-w-6xl mx-auto px-5 lg:px-8 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 items-center">
              <div>
                <Kicker>Free tool, {QUESTIONS.length} questions, about 4 minutes</Kicker>
                <h1 className="mt-4 font-display text-4xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.02] [text-wrap:balance]">You're sharp on every sales call. Then you hit record and sound like every other founder on your feed.</h1>
                <p className="mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-zinc-400">Find out which of the ten content archetypes you are, and the content that'll actually sound like you.</p>
                <button type="button" onClick={start} className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                  Find your content archetype <ArrowRight className="h-4 w-4" />
                </button>
                <div className="mt-8"><FacesRow /></div>
              </div>
              <button type="button" onClick={start} className="group text-left rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 md:p-8 transition hover:border-zinc-600">
                <Kicker>Question 1 of {QUESTIONS.length}</Kicker>
                <p className="mt-3 font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] leading-tight">{QUESTIONS[0].text}</p>
                <div className="mt-6 space-y-3">
                  {QUESTIONS[0].options.map((o, n) => (
                    <span key={o.value} className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 px-5 py-4 text-[16px] text-zinc-200 transition group-hover:border-zinc-600">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[13px] font-bold text-zinc-400">{LETTER[n]}</span>
                      {o.text}
                    </span>
                  ))}
                </div>
              </button>
            </div>
          </section>

          {/* THE TEN */}
          <section className="border-t border-zinc-800/60 py-20 md:py-28">
            <div className="max-w-6xl mx-auto px-5 lg:px-8">
              <div className="max-w-3xl">
                <Kicker>The ten archetypes</Kicker>
                <H2>Which one are you?</H2>
                <p className="mt-5 text-lg md:text-xl text-zinc-400">"These are the personality traits. These are things that so many people love about them, but they are uncertain of how to represent online."</p>
              </div>
              <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-5">
                {ARCHETYPE_KEYS.map((k) => (
                  <div key={k} className="bg-[#0B0D12] p-5 md:p-6">
                    <p className="text-[17px] font-bold">{contentArchetypes[k].title}</p>
                    <p className="mt-2 text-[14px] leading-snug text-zinc-500">{contentArchetypes[k].subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <FacesMarquee />
          <SeanBio />

          {/* CLOSE */}
          <section className="border-t border-zinc-800/60 py-20 md:py-28 text-center">
            <div className="max-w-3xl mx-auto px-5">
              <H2>Stop posting like someone else.</H2>
              <button type="button" onClick={start} className="mt-10 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                Find your content archetype <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        </>
      )}

      {stage === 'result' && results && unlocked && (
        <section className="border-t border-zinc-800/60 py-20 md:py-28 text-center">
          <div className="max-w-3xl mx-auto px-5">
            <a href={`/builder?src=${SLUG}`} onClick={() => trackCta(`lm-${SLUG}-apply`)} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
              Apply now <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
