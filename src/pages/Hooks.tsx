import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, Lock, Play } from 'lucide-react';
import SEO from '../components/SEO';
import { trackCta } from '../lib/track';

/*
  /hooks. Sean, 12 Dec 2026: "could you turn the hooks video in contentengine.live into a
  lead magnet", then "let's make this 10 x better".
  Training 05 Hooks That Convert, the same Drive file the portal plays.
  Name and email unlocks it (netlify/functions/hooks-optin.ts, GHL tag lead-magnet-hooks).

  Every line on this page is his, word for word from the training transcript
  (Drive doc 1fwWJhRXfdcIWeTKIkQscL8F8xu6EBWxwnu3RDVuI8aA) or his home page bio.
  Chapter names are the portal's "Jump to" list. The still is the portal's thumbnail for
  the training. Faces are the home page faces.
*/

const VIDEO = 'https://drive.google.com/file/d/1tbxUDzrBM1wpoC5byBmDMYMcBxXRcgEE/preview';
const STILL = '/hooks/hooks.jpg';
const KEY = 'ae_hooks_unlocked';

const CHAPTERS: [string, string][] = [
  ['0:00', 'Why skip rate matters'],
  ['0:41', 'Calling out one avatar'],
  ['3:11', 'A hook is an offer'],
  ['5:28', 'Frustration to aspiration'],
  ['10:47', 'The 6 steps'],
  ['14:36', 'Teardowns: text hooks'],
  ['19:05', 'The 5 layers of relatability'],
  ['21:46', 'Teardown: Matt Peterson'],
  ['25:43', 'Teardowns: visual hooks'],
  ['29:14', 'Teardowns: verbal hooks'],
  ['31:47', 'Bad example: wrong avatar'],
  ['33:13', 'Visual plus verbal hooks'],
  ['34:30', 'Bad example: scammer video'],
  ['36:01', 'Stacking all three hooks'],
  ['37:32', 'Which hook matters most'],
];

/* What's inside. Titles are the chapter names, the lines under them are his, from the transcript. */
const INSIDE: { t: string; title: string; line: string; list?: string[] }[] = [
  {
    t: '0:00',
    title: 'Why skip rate matters',
    line: "If a piece of content doesn't get a low skip rate, it doesn't matter how many saves it gets, it doesn't matter how many shares it gets, it doesn't matter how many comments it gets.",
  },
  {
    t: '3:11',
    title: 'A hook is an offer',
    line: 'A good hook sells the first 10 seconds. The first 10 seconds sells the next 30.',
  },
  {
    t: '5:28',
    title: 'Frustration to aspiration',
    line: "Every single time you are magnetised by a hook it's because it is pulling you in with your frustration and giving you a journey toward the aspiration.",
  },
  {
    t: '10:47',
    title: 'The 6 steps',
    line: 'These are the steps for a good hook.',
    list: [
      'Start with an idea that already has demand',
      'Identify what they already think about it',
      'Find their burning questions',
      'Open a loop',
      "Add a why us and a why now",
      'Open a new loop',
    ],
  },
  {
    t: '19:05',
    title: 'The 5 layers of relatability',
    line: 'Identity is immensely more valuable for relatability than anything else.',
    list: ['Experience', 'Interest', 'Values', 'Beliefs', 'Identity'],
  },
  {
    t: '14:36',
    title: 'Teardowns, good and bad',
    line: "When you see them, you can't unsee them. Sorry to ruin your experience.",
    list: ['Text hooks', 'Visual hooks', 'Verbal hooks', 'All three stacked'],
  },
];

const FACES = [
  { f: '01', brand: 'Alpha Tradie' },
  { f: '06', brand: 'Million Dollar Coach' },
  { f: '02', brand: 'Seven Figure Creators' },
  { f: '09', brand: 'Laura Higgins' },
  { f: '03', brand: 'Remote Sales Institute' },
  { f: '11', brand: 'UpScale' },
  { f: '05', brand: 'Geronimo' },
  { f: '12', brand: 'Undeniable' },
  { f: '10', brand: 'CFS Health' },
  { f: '07', brand: 'Ecommerce Equation' },
];

const isTeam = () => {
  try { return localStorage.getItem('ae_team') === '1'; } catch { return false; }
};

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{children}</p>
);

function Form({ onDone, id, location }: { onDone: () => void; id?: string; location: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("That email doesn't look right.");
      return;
    }
    setBusy(true);
    setError('');
    try {
      await fetch('/.netlify/functions/hooks-optin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, location, team: isTeam() || undefined }),
      });
    } catch {
      /* the video still opens: they gave us their email */
    }
    try {
      window.gtag?.('event', 'generate_lead', { lead_magnet: 'hooks', form_location: location });
      localStorage.setItem(KEY, '1');
    } catch { /* never load bearing */ }
    setBusy(false);
    onDone();
  };

  const input = 'w-full rounded-xl border border-zinc-700/80 bg-zinc-900/70 px-4 py-3.5 text-[16px] text-white placeholder:text-zinc-500 focus:border-zinc-300 focus:outline-none transition';
  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <input id={id} type="text" name="name" autoComplete="given-name" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
        <input type="email" name="email" autoComplete="email" placeholder="Email" value={email} required onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }} className={input} />
      </div>
      {error && <p className="text-[14px] text-red-400">{error}</p>}
      <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200 disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Watch the training now <ArrowRight className="h-4 w-4" /></>}
      </button>
    </form>
  );
}

/* The still, locked. A tap takes them to the form. */
function LockedStill({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Enter your email to watch" className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800 bg-black shadow-[0_40px_120px_-40px_rgba(59,125,255,0.35)]">
      <img src={STILL} alt="Sean teaching Hooks That Convert" width={1280} height={720} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-white/95 text-zinc-900 shadow-xl transition group-hover:scale-105">
          <Play className="ml-1 h-6 w-6 md:h-7 md:w-7" fill="currentColor" />
        </span>
      </span>
      <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[12px] font-semibold text-white/90">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur"><Lock className="h-3.5 w-3.5" /> Enter your email to watch</span>
        <span className="rounded-full bg-black/60 px-3 py-1.5 tabular-nums backdrop-blur">39:06</span>
      </span>
    </button>
  );
}

export default function Hooks() {
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
  });
  const top = useRef<HTMLDivElement>(null);

  const toForm = () => {
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => document.getElementById('hooks-name')?.focus({ preventScroll: true }), 500);
  };
  const unlock = () => {
    setOpen(true);
    window.setTimeout(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  useEffect(() => {
    document.documentElement.style.backgroundColor = '#0B0D12';
    return () => { document.documentElement.style.backgroundColor = ''; };
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      <SEO
        title="Hooks That Convert"
        description="A good hook sells the first 10 seconds. The first 10 seconds sells the next 30. The 39 minute training on hooks that convert."
        path="/hooks"
        image="https://authorityengine.com.au/hooks/hooks.jpg"
      />

      {/* HERO */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#3B7DFF]/10 blur-[120px]" />
        <div ref={top} className="relative max-w-6xl mx-auto px-5 lg:px-8 scroll-mt-24">
          {open ? (
            <div>
              <div className="text-center">
                <Kicker>Free training, 39 min</Kicker>
                <h1 className="font-display text-[36px] md:text-5xl font-extrabold tracking-[-0.04em] leading-[1.05] mt-3">Hooks That Convert</h1>
              </div>
              <div className="relative mt-8 md:mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800 bg-black">
                <iframe src={VIDEO} title="Hooks That Convert" allow="autoplay; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full" />
              </div>
              <div className="mt-10 grid gap-x-10 md:grid-cols-3">
                {CHAPTERS.map(([t, label]) => (
                  <div key={t} className="flex gap-4 border-b border-zinc-800/80 py-3 text-[15px]">
                    <span className="w-12 shrink-0 tabular-nums text-zinc-500">{t}</span>
                    <span className="text-zinc-200">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid items-center gap-10 md:gap-14 lg:grid-cols-[1fr_1.15fr]">
              <div className="order-2 lg:order-1">
                <Kicker>Free training, 39 min</Kicker>
                <h1 className="font-display text-[42px] md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.02] mt-4">Hooks That Convert</h1>
                <p className="text-zinc-200 text-xl md:text-2xl leading-snug mt-5 [text-wrap:balance]">A good hook sells the first 10 seconds. The first 10 seconds sells the next 30.</p>
                <p className="text-zinc-400 text-[16px] leading-relaxed mt-4">I'm not going to sit here and say, here's how you go viral, because that's not the point. We're creating hooks that convert.</p>
                <div className="mt-8">
                  <Form id="hooks-name" onDone={unlock} location="hooks-hero" />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <LockedStill onClick={toForm} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section className="border-t border-zinc-800/60 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="max-w-2xl">
            <Kicker>What's inside</Kicker>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] mt-3">Now we know how to build a killer hook.</h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {INSIDE.map((c) => (
              <div key={c.title} className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[18px] font-bold text-white">{c.title}</h3>
                  <span className="text-[13px] tabular-nums text-zinc-500">{c.t}</span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">"{c.line}"</p>
                {c.list && (
                  <ol className="mt-5 space-y-2">
                    {c.list.map((l, i) => (
                      <li key={l} className="flex gap-3 text-[15px] text-zinc-200">
                        <span className="w-5 shrink-0 tabular-nums text-[#3B7DFF] font-semibold">{i + 1}</span>{l}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HIS LINE */}
      <section className="border-t border-zinc-800/60 py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <p className="font-display text-[26px] md:text-[40px] font-extrabold tracking-[-0.02em] leading-[1.2] [text-wrap:balance]">
            "Almost everything in marketing is easy as fuck when you know what you're talking about, <span className="text-zinc-500">all you need to do is spend more time with an ideal customer.</span>"
          </p>
          <p className="mt-6 text-zinc-500 text-[15px]">Sean Fox, 8:25</p>
        </div>
      </section>

      {/* WHO WE'VE HELPED */}
      <section className="border-t border-zinc-800/60 py-20 md:py-24" aria-label="Founders we have worked with">
        <h2 className="px-6 text-center font-display text-2xl md:text-4xl font-extrabold tracking-[-0.02em] leading-[1.15]">Who we've helped</h2>
        <div className="trusted-marquee mt-10 overflow-hidden py-4">
          <div className="trusted-track faces-track flex w-max">
            {[false, true].map((hidden) => (
              <ul key={String(hidden)} className="flex shrink-0 items-start" aria-hidden={hidden || undefined}>
                {FACES.map((p) => (
                  <li key={p.f} className="group mx-4 md:mx-6 w-[120px] md:w-[150px] text-center">
                    <img src={`/founding/faces/${p.f}.jpg`} alt={hidden ? '' : p.brand} width={144} height={144} loading="lazy" className="mx-auto h-[88px] w-[88px] md:h-[120px] md:w-[120px] rounded-full object-cover ring-4 ring-zinc-900 grayscale opacity-70 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100" />
                    <p className="mt-4 text-zinc-500 text-[14px] md:text-[15px] font-semibold leading-tight transition-colors duration-300 group-hover:text-white">{p.brand}</p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* SEAN */}
      <section className="border-t border-zinc-800/60 py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 grid md:grid-cols-[280px_1fr] gap-10 md:gap-14 items-center">
          <img src="/founding/sean.jpg" alt="Sean Fox" loading="lazy" className="w-full max-w-[260px] md:max-w-none mx-auto aspect-[4/5] object-cover rounded-2xl border border-zinc-800/60 bg-black" />
          <div>
            <Kicker>Who you'll be learning from</Kicker>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] mt-3">Sean Fox</h2>
            <p className="text-zinc-400 text-[16px] leading-relaxed mt-5">For the past 3 years I've been behind the scenes with 8 figure B2B founders doing $1M+/month, creating content that consistently drives revenue.</p>
            <p className="text-white text-[16px] font-semibold leading-relaxed mt-4">Business is a vehicle for impact, content is the engine that drives it, and revenue is the fuel.</p>
          </div>
        </div>
      </section>

      {/* CLOSE */}
      <section className="border-t border-zinc-800/60 py-20 md:py-28">
        <div className="max-w-xl mx-auto px-5 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08]">Hooks That Convert</h2>
          <p className="text-zinc-400 text-[17px] mt-4">It's over to you.</p>
          <div className="mt-8">
            {open ? (
              <a href="/builder?src=hooks" onClick={() => trackCta('hooks-apply')} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                Apply now <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <button type="button" onClick={toForm} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                Watch the training now <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
