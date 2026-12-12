import React, { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import SEO from '../components/SEO';
import { trackCta } from '../lib/track';

/*
  /hooks. Sean, 12 Dec 2026: "could you turn the hooks video in contentengine.live into a
  lead magnet". Training 05 Hooks That Convert, the same Drive file the portal plays.
  Name and email unlocks it (netlify/functions/hooks-optin.ts, GHL tag lead-magnet-hooks).
  Copy is his words from the training transcript. Chapters are the portal's "Jump to" list.
*/

const VIDEO = 'https://drive.google.com/file/d/1tbxUDzrBM1wpoC5byBmDMYMcBxXRcgEE/preview';
const KEY = 'ae_hooks_unlocked';

const CHAPTERS = [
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

const isTeam = () => {
  try { return localStorage.getItem('ae_team') === '1'; } catch { return false; }
};

export default function Hooks() {
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
  });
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
        body: JSON.stringify({ name, email, team: isTeam() || undefined }),
      });
    } catch {
      /* the video still opens: they gave us their email */
    }
    try {
      window.gtag?.('event', 'generate_lead', { lead_magnet: 'hooks' });
      localStorage.setItem(KEY, '1');
    } catch { /* never load bearing */ }
    setBusy(false);
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      <SEO
        title="Hooks That Convert"
        description="A good hook calls out one specific avatar. The 39 minute training on hooks that convert."
        path="/hooks"
      />

      <section className="pt-24 pb-16 md:pt-36 md:pb-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <a href="/" className="inline-flex items-center gap-2 text-zinc-400 text-[14px] font-semibold">
            <img src="/logo.svg" alt="" className="h-5 w-auto" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
            The Authority Engine
          </a>
          <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Free training, 39 min</p>
          <h1 className="font-display text-[38px] md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] mt-4 [text-wrap:balance]">Hooks That Convert</h1>
          <p className="text-zinc-300 text-lg md:text-xl leading-relaxed mt-6 max-w-2xl mx-auto">A good hook calls out one specific avatar.</p>
          <p className="text-zinc-400 text-[16px] leading-relaxed mt-3 max-w-2xl mx-auto">I'm not going to sit here and say, here's how you go viral, because that's not the point. We're creating hooks that convert.</p>

          {open ? (
            <div className="mt-12 text-left">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800 bg-black">
                <iframe src={VIDEO} title="Hooks That Convert" allow="autoplay; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full" />
              </div>
              <div className="mt-10 max-w-xl mx-auto">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Jump to</p>
                <ul className="mt-4 divide-y divide-zinc-800/80">
                  {CHAPTERS.map(([t, label]) => (
                    <li key={t} className="flex gap-5 py-2.5 text-[15px]">
                      <span className="w-12 shrink-0 tabular-nums text-zinc-500">{t}</span>
                      <span className="text-zinc-200">{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-14 text-center">
                <a
                  href="/builder?src=hooks"
                  onClick={() => trackCta('hooks-apply')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-zinc-900 transition hover:bg-zinc-200"
                >
                  Apply now <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-12 mx-auto max-w-md text-left space-y-3" noValidate>
              <input
                type="text" name="name" autoComplete="name" placeholder="Name" value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-900/60 px-4 py-3.5 text-[16px] text-white placeholder:text-zinc-500 focus:border-zinc-400 focus:outline-none"
              />
              <input
                type="email" name="email" autoComplete="email" placeholder="Email" value={email} required
                onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-900/60 px-4 py-3.5 text-[16px] text-white placeholder:text-zinc-500 focus:border-zinc-400 focus:outline-none"
              />
              {error && <p className="text-[14px] text-red-400">{error}</p>}
              <button
                type="submit" disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[16px] font-semibold text-zinc-900 transition hover:bg-zinc-200 disabled:opacity-60"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Watch the training <ArrowRight className="h-4 w-4" /></>}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
