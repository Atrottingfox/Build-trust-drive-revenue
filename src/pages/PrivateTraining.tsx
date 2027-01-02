import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarPlus, Check } from 'lucide-react';
import SEO from '../components/SEO';
import { Mark, VIDEO_TONE } from '../components/Opener';

/*
  /privatetraining-lochie - unlisted, for Lochie. Sean, 2 Jan 2027: "a simple page that opens with
  what he needs". Pay, get into the portal, watch the one training, turn up to the first call.
  Plan and call lines are from his own message. Payment: functions/private-training.ts.
*/

const LOGIN = 'https://contentengine.live/login';
/* Get access opens once Stripe says they have paid (functions/private-training.ts).
   The payment is remembered on their device, so the plain page link keeps
   working. A #portal=<code> link, as first sent, still works too. */
const PAID_KEY = 'private-training-paid';
function paidSession(fromUrl: string | null): string | null {
  try {
    return fromUrl || localStorage.getItem(PAID_KEY);
  } catch {
    return fromUrl;
  }
}
const ACCESS_KEY = 'private-training-portal';
function portalLink(): string | null {
  const from = /^#portal=([A-Za-z0-9_-]{16,80})$/.exec(window.location.hash)?.[1];
  try {
    if (from) {
      localStorage.setItem(ACCESS_KEY, from);
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    const code = from || localStorage.getItem(ACCESS_KEY);
    return code ? `https://contentengine.live/claim/${code}` : null;
  } catch {
    return from ? `https://contentengine.live/claim/${from}` : null;
  }
}
const TRAINING = 'https://contentengine.live/training/training-01-authority-engine-fundamentals';
/* Opens the call in his Google Calendar with Sean as a guest, so saving it puts
   it in both calendars. 11am NSW, which is 10am Queensland. */
const CALENDAR = `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: 'TEMPLATE',
  text: 'Private training - Lochie x Sean',
  dates: '20270106T000000Z/20270106T010000Z',
  ctz: 'Australia/Sydney',
  details: "60 minutes to get clear on where you're currently at and what the biggest gaps are, then we rip in.",
  location: 'https://us06web.zoom.us/j/87871843698?pwd=xC3xVB4AVwY04XvxlkKaKzDY00PQCM.1',
  add: 'sean@authorityengine.com.au',
})}`;
const button =
  'inline-flex w-full md:w-auto items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-black transition-colors hover:bg-zinc-200 disabled:opacity-60';

const PLAN = [
  ['First month', 'Brand & positioning.'],
  ['Second month', 'Content.'],
  ['Third month', 'We can decide between either conversion assets to increase sales, longform content or turning content into a proper acquisition system.'],
  ['Between calls', "Async q's and a shared doc with relevant frameworks etc built in."],
  ['Price', '$4,000 + GST, month to month.'],
  ['Continuing', 'We run one month, then we decide on day 30 if we continue. Both of us confirm before the next instalment.'],
];

const post = (body: unknown) =>
  fetch('/.netlify/functions/private-training', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then((r) => r.json());

function Step({ n, done, title, children, action }: { n: number; done?: boolean; title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <li className="grid gap-6 border-t border-zinc-800 py-9 md:grid-cols-[48px_1fr_auto] md:items-center md:gap-8 md:py-11">
      <span className={`grid h-10 w-10 place-items-center rounded-full border text-[15px] font-semibold ${done ? 'border-white bg-white text-black' : 'border-zinc-700 text-zinc-300'}`}>
        {done ? <Check className="h-5 w-5" strokeWidth={3} aria-label="Done" /> : n}
      </span>
      <div>
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-white md:text-[28px]">{title}</h2>
        <div className="mt-2 max-w-xl text-[16px] leading-relaxed text-zinc-400">{children}</div>
      </div>
      {action}
    </li>
  );
}

export default function PrivateTraining() {
  const [params] = useSearchParams();
  const [access, setAccess] = useState(portalLink);
  const [sessionId] = useState(() => paidSession(params.get('session_id')));
  const [paid, setPaid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    post({ action: 'confirm', sessionId })
      .then((r) => {
        if (!r.paid) return;
        setPaid(true);
        if (r.access) setAccess(r.access);
        try {
          localStorage.setItem(PAID_KEY, sessionId);
        } catch {
          /* private browsing: the link Stripe sent them back on still works */
        }
      })
      .catch(() => {});
  }, [sessionId]);

  const pay = async () => {
    setBusy(true);
    setFailed(false);
    try {
      const r = await post({ action: 'checkout' });
      if (!r.url) throw new Error('no url');
      window.location.href = r.url;
    } catch {
      setFailed(true);
      setBusy(false);
    }
  };

  return (
    <main className="fixed inset-0 z-[100] overflow-y-auto antialiased" style={{ background: VIDEO_TONE.dark.bg, color: VIDEO_TONE.dark.fg }}>
      <SEO title="Private training" description="Private training with Sean Fox." path="/privatetraining-lochie" noIndex />
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-10 md:pb-32 md:pt-14">
        <div className="flex items-center gap-3">
          <Mark color={VIDEO_TONE.dark.fg} draw={false} size={18} />
          <span className="text-[11px] font-medium uppercase tracking-[0.32em]">The Authority Engine</span>
        </div>

        <h1 className="mt-16 font-display text-5xl font-extrabold leading-[1] tracking-[-0.04em] text-white md:mt-24 md:text-7xl">Private training</h1>
        <p className="mt-5 text-lg text-zinc-400 md:text-xl">Lochie, four steps to get started.</p>

        <ol className="mt-12 border-b border-zinc-800 md:mt-16">
          <Step
            n={1}
            done={paid}
            title={paid ? 'Month one is paid' : 'Lock in month one'}
            action={!paid && <button type="button" onClick={pay} disabled={busy} className={button}>{busy ? 'Opening checkout' : 'Pay $4,000 + GST'}{!busy && <ArrowRight className="h-4 w-4" />}</button>}
          >
            {paid ? 'Your receipt is in your email.' : '$4,000 + GST. One instalment until continuation confirmed by both parties on day 30.'}
            {failed && <p role="alert" className="mt-2 text-white">That didn't open. Try again, or message me.</p>}
          </Step>
          <Step
            n={2}
            title="Get access to your portal"
            action={(access || paid) && <a href={access || LOGIN} target="_blank" rel="noreferrer" className={button}>Get access<ArrowRight className="h-4 w-4" /></a>}
          >
            {access || paid ? "Set your password and you're in." : <>Opens as soon as month one is locked in. Already set your password? <a href={LOGIN} target="_blank" rel="noreferrer" className="text-zinc-200 underline underline-offset-4">Log in</a></>}
          </Step>
          <Step
            n={3}
            title="Watch Authority Engine Fundamentals"
            action={
              <a href={TRAINING} className={button}>Watch it<ArrowRight className="h-4 w-4" /></a>
            }
          >
            The fundamentals of what the Authority Engine is and why it's important.
          </Step>
          <Step
            n={4}
            title="Wednesday 6 January, 11am"
            action={
              <a href={CALENDAR} target="_blank" rel="noreferrer" className={button}><CalendarPlus className="h-4 w-4" />Add to calendar</a>
            }
          >
            A 60 minute call to get clear on where you're currently at and what the biggest gaps are, then we rip in. 11am NSW time. Press save, then send, so it goes in my calendar too. The Zoom link is in it.
          </Step>
        </ol>

        <section className="mt-20 md:mt-28">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-white md:text-[28px]">How we'll run it</h2>
          <dl className="mt-8">
            {PLAN.map(([when, what]) => (
              <div key={when} className="grid gap-1 border-t border-zinc-800 py-5 md:grid-cols-[180px_1fr] md:gap-8">
                <dt className="text-[16px] text-zinc-500">{when}</dt>
                <dd className="text-[17px] leading-relaxed text-zinc-200">{what}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 border-t border-zinc-800 pt-6 text-[16px] leading-relaxed text-zinc-400">I'll be in your corner to make sure you continue to win.</p>
        </section>
      </div>
    </main>
  );
}
