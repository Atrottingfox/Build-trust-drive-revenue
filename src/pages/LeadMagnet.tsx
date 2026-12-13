import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, Lock, Play } from 'lucide-react';
import SEO from '../components/SEO';
import { trackCta } from '../lib/track';
import { markLeadMagnet, readAttribution } from '../lib/attribution';
import { leadMagnetBySlug, type LeadMagnet as LM } from '../content/lead-magnets';

/*
  One lead magnet page, driven by src/content/lead-magnets.ts (Sean, 12 Dec 2026: "we could
  build another page like this for each of our lead magnet ideas"). /hooks and
  /the-events-playbook so far.

  Tracking (Sean, 12 Dec: "complete and absolute tracking built out properly"):
    - first and last touch (utm, ad click ids, referrer, landing) from lib/attribution.ts,
      sent with the signup and written to a note on the GHL contact
    - netlify/functions/lead-magnet.ts: GHL contact tagged lead-magnet-<slug> and
      src-<utm_source>, Slack line in #applications
    - the video is hosted on the site, so the player reports how far each lead watched:
      <slug>-watched-25/50/75/100 tags in GHL and a Slack line when they leave
    - GA4: generate_lead, lead_magnet_play, lead_magnet_progress. Clarity: lead_magnet tag
    - the Apply button carries ?src=<slug>, and /builder sends the lead magnets this browser
      signed up for, so an application says it came through here
    - team browsers (/?team) send nothing
*/

const LEAD = 'ae_lead';
const unlockedKey = (slug: string) => `ae_lm_${slug}`;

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
const toSeconds = (t: string) => t.split(':').reduce((acc, n) => acc * 60 + Number(n), 0);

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

const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[12px] md:text-[13px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{children}</p>
);

/* ---------- the form ---------- */

function Form({ m, id, form, onDone, mountedAt }: { m: LM; id?: string; form: string; onDone: () => void; mountedAt: number }) {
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
    try {
      await fetch('/.netlify/functions/lead-magnet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'optin',
          slug: m.slug,
          name: name.trim(),
          email: clean,
          page: window.location.pathname,
          form,
          returning,
          secondsOnPage: Math.round((Date.now() - mountedAt) / 1000),
          attribution: readAttribution(),
          team: isTeam() || undefined,
        }),
      });
    } catch {
      /* the video still opens: they gave us their email */
    }
    try {
      localStorage.setItem(LEAD, JSON.stringify({ name: name.trim(), email: clean }));
      localStorage.setItem(unlockedKey(m.slug), '1');
    } catch { /* never load bearing */ }
    markLeadMagnet(m.slug, clean);
    const { last } = readAttribution();
    ga('generate_lead', { lead_magnet: m.slug, form_location: form, utm_source: last?.utm_source, utm_campaign: last?.utm_campaign });
    clarity('set', 'lead_magnet', m.slug);
    clarity('event', 'lead_magnet_signup');
    setBusy(false);
    onDone();
  };

  const input = 'w-full rounded-xl border border-zinc-700/80 bg-zinc-900/70 px-4 py-3.5 text-[16px] text-white placeholder:text-zinc-500 focus:border-zinc-300 focus:outline-none transition';
  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <input id={id} type="text" name="name" autoComplete="given-name" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
        <input type="email" name="email" autoComplete="email" inputMode="email" placeholder="Email" value={email} required onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }} className={input} />
      </div>
      {error && <p className="text-[14px] text-red-400">{error}</p>}
      <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200 disabled:opacity-60">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>{m.button} <ArrowRight className="h-4 w-4" /></>}
      </button>
    </form>
  );
}

/* ---------- the player, with watch tracking ---------- */

function Player({ m, returning, autoPlay, videoRef }: { m: LM; returning: boolean; autoPlay: boolean; videoRef: React.RefObject<HTMLVideoElement> }) {
  const sent = useRef(new Set<number>());
  const lastFinal = useRef(0);
  const started = useRef(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const lead = readLead();

    const stats = () => {
      let watched = 0;
      let furthest = 0;
      for (let i = 0; i < v.played.length; i++) {
        watched += v.played.end(i) - v.played.start(i);
        furthest = Math.max(furthest, v.played.end(i));
      }
      const duration = v.duration || 0;
      return { watched: Math.round(watched), furthest: Math.round(furthest), duration: Math.round(duration), percent: duration ? Math.round((furthest / duration) * 100) : 0 };
    };

    const send = (final: boolean) => {
      if (!lead?.email || isTeam()) return;
      const s = stats();
      const body = JSON.stringify({ kind: 'watch', slug: m.slug, name: lead.name, email: lead.email, final, returning, ended: sent.current.has(100), ...s });
      try {
        if (final && navigator.sendBeacon) navigator.sendBeacon('/.netlify/functions/lead-magnet', new Blob([body], { type: 'application/json' }));
        else fetch('/.netlify/functions/lead-magnet', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
      } catch { /* never load bearing */ }
    };

    const onPlay = () => {
      if (started.current) return;
      started.current = true;
      ga('lead_magnet_play', { lead_magnet: m.slug, video_title: m.name });
      clarity('event', 'lead_magnet_play');
    };
    const onTime = () => {
      const { percent } = stats();
      for (const mark of [25, 50, 75, 100]) {
        const hit = mark === 100 ? v.ended || percent >= 98 : percent >= mark;
        if (hit && !sent.current.has(mark)) {
          sent.current.add(mark);
          ga('lead_magnet_progress', { lead_magnet: m.slug, video_title: m.name, percent: mark });
          clarity('set', `lm_${m.slug}_progress`, String(mark));
          send(false);
        }
      }
    };
    /* On leave (and on hide, because iPhones rarely fire pagehide), one summary, only if
       they watched at least 20s more since the last one. */
    const onLeave = () => {
      const { watched } = stats();
      if (watched - lastFinal.current < 20) return;
      lastFinal.current = watched;
      send(true);
    };
    const onVis = () => { if (document.visibilityState === 'hidden') onLeave(); };

    v.addEventListener('play', onPlay);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onTime);
    window.addEventListener('pagehide', onLeave);
    document.addEventListener('visibilitychange', onVis);
    if (autoPlay) v.play().catch(() => { /* controls are there, one tap */ });
    return () => {
      v.removeEventListener('play', onPlay);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onTime);
      window.removeEventListener('pagehide', onLeave);
      document.removeEventListener('visibilitychange', onVis);
      onLeave();
    };
  }, [m, returning, autoPlay, videoRef]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800 bg-black shadow-[0_40px_120px_-40px_rgba(59,125,255,0.35)]">
      <video ref={videoRef} src={m.video.src} poster={m.video.poster} controls playsInline preload="metadata" className="absolute inset-0 h-full w-full object-contain" />
    </div>
  );
}

function LockedStill({ m, onClick }: { m: LM; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Enter your email to watch" className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800 bg-black shadow-[0_40px_120px_-40px_rgba(59,125,255,0.35)]">
      <img src={m.still} alt={m.name} width={1280} height={720} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-white/95 text-zinc-900 shadow-xl transition group-hover:scale-105">
          <Play className="ml-1 h-6 w-6 md:h-7 md:w-7" fill="currentColor" />
        </span>
      </span>
      <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[12px] font-semibold text-white/90">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur"><Lock className="h-3.5 w-3.5" /> Enter your email to watch</span>
        <span className="rounded-full bg-black/60 px-3 py-1.5 tabular-nums backdrop-blur">{m.video.length}</span>
      </span>
    </button>
  );
}

/* ---------- the page ---------- */

export default function LeadMagnet({ slug }: { slug: string }) {
  const m = leadMagnetBySlug(slug)!;
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem(unlockedKey(slug)) === '1'; } catch { return false; }
  });
  const [returning] = useState(open);
  const [autoPlay, setAutoPlay] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mountedAt] = useState(() => Date.now());
  const top = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    document.documentElement.style.backgroundColor = '#0B0D12';
    clarity('set', 'page_type', 'lead_magnet');
    return () => { document.documentElement.style.backgroundColor = ''; };
  }, []);

  /* Mobile bar shows once the hero form is off screen. */
  useEffect(() => {
    const el = hero.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toTop = () => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const toForm = (where: string) => {
    trackCta(`lm-${slug}-${where}`);
    toTop();
    window.setTimeout(() => document.getElementById('lm-name')?.focus({ preventScroll: true }), 500);
  };
  const unlock = () => {
    setAutoPlay(true);
    setOpen(true);
    window.setTimeout(toTop, 50);
  };
  /* What they click once unlocked becomes a GHL tag, interest-<slug>-<topic>. */
  const interest = (topic: string) => {
    const lead = readLead();
    if (!lead?.email || isTeam()) return;
    fetch('/.netlify/functions/lead-magnet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'interest', slug: m.slug, email: lead.email, topic: topic.replace(/["']/g, '') }),
      keepalive: true,
    }).catch(() => {});
    ga('lead_magnet_interest', { lead_magnet: m.slug, topic });
  };
  const seek = (t: string) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = toSeconds(t);
    v.play().catch(() => {});
    toTop();
  };
  const onCard = (t?: string, topic?: string) => {
    if (open && t) {
      if (topic) interest(topic);
      seek(t);
    } else toForm('card');
  };

  const cols = m.inside.cards.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      <SEO title={m.name} description={m.seo} path={m.path} image={`https://authorityengine.com.au${m.still}`} />

      {/* HERO */}
      <section ref={hero} className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#3B7DFF]/10 blur-[120px]" />
        <div ref={top} className="relative max-w-6xl mx-auto px-5 lg:px-8 scroll-mt-24">
          {open ? (
            <div>
              <div className="text-center">
                <Kicker>{m.kicker}</Kicker>
                <h1 className="font-display text-[36px] md:text-5xl font-extrabold tracking-[-0.04em] leading-[1.05] mt-3">{m.name}</h1>
              </div>
              <div className="mt-8 md:mt-10">
                <Player m={m} returning={returning} autoPlay={autoPlay} videoRef={video} />
              </div>
              {m.chapters && (
                <div className="mt-10">
                  <Kicker>Jump to</Kicker>
                  <div className="mt-3 grid gap-x-10 md:grid-cols-3">
                    {m.chapters.map(([t, label]) => (
                      <button key={t} type="button" onClick={() => { interest(label); seek(t); }} className="group flex gap-4 border-b border-zinc-800/80 py-3 text-left text-[15px]">
                        <span className="w-12 shrink-0 tabular-nums text-zinc-500 group-hover:text-[#3B7DFF]">{t}</span>
                        <span className="text-zinc-200 group-hover:text-white">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="grid items-center gap-10 md:gap-14 lg:grid-cols-[1fr_1.15fr]">
              <div className="order-2 lg:order-1">
                <Kicker>{m.kicker}</Kicker>
                <h1 className="font-display text-[42px] md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.02] mt-4">{m.name}</h1>
                <p className="text-zinc-100 text-xl md:text-2xl leading-snug mt-5 [text-wrap:balance]">{m.lead}</p>
                {m.sub && <p className="text-zinc-400 text-[16px] leading-relaxed mt-4">{m.sub}</p>}
                <div className="mt-8">
                  <Form m={m} id="lm-name" form="hero" onDone={unlock} mountedAt={mountedAt} />
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {FACES.slice(0, 5).map((p) => (
                      <img key={p.f} src={`/founding/faces/${p.f}.jpg`} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover ring-2 ring-[#0B0D12] grayscale" />
                    ))}
                  </div>
                  <p className="text-[14px] text-zinc-400">Who we've helped</p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <LockedStill m={m} onClick={() => toForm('still')} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* INSIDE: frames from the video, his lines */}
      <section className="border-t border-zinc-800/60 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="max-w-3xl">
            <Kicker>{m.inside.kicker}</Kicker>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] mt-3 [text-wrap:balance]">{m.inside.heading}</h2>
            {m.inside.sub && <p className="mt-5 text-lg md:text-xl text-zinc-400">"{m.inside.sub}"</p>}
          </div>
          {m.inside.cards.length > 0 && <div className={`mt-12 grid items-start gap-x-5 gap-y-10 sm:grid-cols-2 ${cols}`}>
            {m.inside.cards.map((c) => (
              <button key={c.img} type="button" onClick={() => onCard(c.time, c.label)} className="group flex w-full flex-col text-left">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-800 bg-black">
                  <img src={c.img} alt={c.label || m.name} loading="lazy" width={960} height={540} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
                  <span className="absolute left-2.5 top-2.5 flex gap-1.5">
                    {c.verdict && (
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${c.verdict === 'Good' ? 'bg-emerald-400 text-emerald-950' : 'bg-red-500 text-white'}`}>{c.verdict}</span>
                    )}
                  </span>
                  {c.time && <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white/90 backdrop-blur">{c.time}</span>}
                  {!open && (
                    <span className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-semibold text-zinc-900"><Lock className="h-3.5 w-3.5" /> Watch it</span>
                    </span>
                  )}
                </div>
                {c.label && <p className="mt-4 text-[16px] font-bold leading-snug text-white">{c.label}</p>}
                {c.line && <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{c.line}</p>}
              </button>
            ))}
          </div>}
        </div>
      </section>

      {/* STEPS */}
      {m.steps && (
        <section className="border-t border-zinc-800/60 py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-5 lg:px-8">
            <div className="max-w-3xl">
              <Kicker>{m.steps.kicker}</Kicker>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.12] mt-3 [text-wrap:balance]">{m.steps.heading}</h2>
            </div>
            <ol className={`mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 ${m.steps.items.length === 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-5'}`}>
              {m.steps.items.map((s, i) => (
                <li key={s} className="bg-[#0E1016] p-6 md:p-7">
                  <span className="font-display text-4xl md:text-5xl font-extrabold tabular-nums text-[#3B7DFF]">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-4 text-[16px] font-semibold leading-snug text-zinc-100">{s}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* HIS LINE */}
      {m.quote && (
        <section className="border-t border-zinc-800/60 py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
            <p className="font-display text-[26px] md:text-[40px] font-extrabold tracking-[-0.02em] leading-[1.2] [text-wrap:balance]">
              "{m.quote.text}{m.quote.rest && <> <span className="text-zinc-500">{m.quote.rest}</span></>}"
            </p>
            <p className="mt-6 text-zinc-500 text-[15px]">{m.quote.by}</p>
          </div>
        </section>
      )}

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
      <section className="border-t border-zinc-800/60 py-20 md:py-28 pb-32 md:pb-28">
        <div className="max-w-xl mx-auto px-5 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08]">{m.name}</h2>
          <p className="text-zinc-400 text-[17px] mt-4 [text-wrap:balance]">{m.close}</p>
          <div className="mt-8 text-left">
            {open ? (
              <div className="text-center">
                <a href={`/builder?src=${m.slug}`} onClick={() => trackCta(`lm-${m.slug}-apply`)} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-zinc-900 transition hover:bg-zinc-200">
                  Apply now <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <Form m={m} form="close" onDone={unlock} mountedAt={mountedAt} />
            )}
          </div>
        </div>
      </section>

      {/* Mobile: one tap back to the form once it's off screen */}
      {!open && (
        <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-zinc-800 bg-[#0B0D12]/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${pastHero ? 'translate-y-0' : 'translate-y-full'}`}>
          <button type="button" onClick={() => toForm('sticky')} className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-zinc-900">
            {m.button} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
