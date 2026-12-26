import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import PasswordGate from '../components/PasswordGate';
import LoopVideo from '../components/LoopVideo';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import VslPlayer from '../components/founding/VslPlayer';
import { DaySteps, Dark, Eyebrow, FacesRow, H, Tick } from '../components/strategy-day/DayParts';
import { OFFER, SUMMARY } from '../content/partner-hub';
import { trackCta } from '../lib/track';
import { Section } from './Founding';

/*
  /partnerday. The founder page of the ASSOCIATE sales cycle, and nothing else.

  Sean, 26 Dec: "there should be 2 separate sales cycles ... actual pages that
  are built separately for each part". The direct cycle is /brandday (apply,
  Invite, /lock-in, $5,000). This one has a single way forward, the fit call:
    associate submits them > Sean's email links here > fit call > Approve >
    /partnerday/secure ($10,000) > pick the day > prep call > the day.

  So there is no application on this page, no prep call refund (fit is decided
  before anybody pays) and no founding price. What the founder gets, and what is
  excluded, come from src/content/partner-hub.ts, so an associate and their
  founder always read the same list.

  Sean's email opens it with ?partner=<slug>&by=<name>&c=<contact id>, which skips
  the password and lets the button fill in the booking. The plain page still
  asks for Scale.
*/
const STORAGE_KEY = 'partnerday-unlocked';
const SLUG = /^[a-z0-9-]{2,40}$/;
const PRICE = '$10,000 AUD';
const TRAVEL = SUMMARY.find((x) => x.k === 'Travel')!.v;
const GETS = OFFER[0].lines;

const FOR = [
  'You already do $250K/month or more',
  'You have a proven offer and real expertise',
  'You already publish, and someone supports your content',
  'You want content to create qualified sales opportunities',
  'You want to become the obvious choice in your category',
];
const NOT_FOR = [
  'You want a done for you content agency',
  'You need a sales process built first',
  'Your offer or fulfilment is not working yet',
  'You only care about views',
];

const next = (first: string) => [
  ['Fit call', `A short call with Sean${first ? `. ${first} is invited too` : ''}. We work out whether the day is right, and either side may decline.`],
  ['Secure your day', 'If it is right for both of us, you sign, pay and pick your date.'],
  ['Prep call', 'I pull out the pages that are going to be most relevant.'],
  ['The day', 'We inject them into the day, and then we just go and smash it out.'],
];

function Book({ href, location, className = '' }: { href: string; location: string; className?: string }) {
  return (
    <a
      href={href}
      onClick={() => trackCta(`partnerday-${location}`)}
      className={`btn-shine inline-flex min-h-[56px] items-center justify-center rounded-full bg-[#3B7DFF] px-8 py-4 text-[16px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(59,125,255,0.7)] transition-colors hover:bg-[#2f6be6] ${className}`}
    >
      Book your fit call
    </a>
  );
}

export default function PartnerDay() {
  const { search } = useLocation();
  const [{ by, contact }] = useState(() => {
    const q = new URLSearchParams(search);
    if (!SLUG.test((q.get('partner') || '').toLowerCase())) return { by: '', contact: '' };
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      /* ignore */
    }
    return { by: (q.get('by') || '').trim().slice(0, 80), contact: (q.get('c') || '').slice(0, 40) };
  });
  const first = by.split(/\s+/)[0];
  const book = `/.netlify/functions/fit-call${contact ? `?c=${encodeURIComponent(contact)}` : ''}`;

  return (
    <PasswordGate password="Scale" ignoreCase storageKey={STORAGE_KEY}>
      <div className="min-h-screen bg-[#F7F6F3] text-zinc-900">
        <SEO title="Strategy Day" description="Compress six months into six hours." path="/partnerday" noIndex />

        <section className="pb-14 pt-28 md:pb-20 md:pt-36">
          <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
            <Section>
              {by && <p className="mx-auto mb-10 w-fit rounded-full bg-white px-6 py-3 text-[15px] text-zinc-600 ring-1 ring-zinc-200">Introduced by <span className="font-semibold text-zinc-900">{by}</span></p>}
              <Eyebrow>Strategy Day</Eyebrow>
              <h1 className="mx-auto mt-4 max-w-4xl font-display text-[38px] font-extrabold leading-[1.04] tracking-[-0.04em] [text-wrap:balance] md:text-6xl">Compress six months into six hours.</h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 md:text-xl">In one day, we identify and attack the exact constraint stopping viewers turning into buyers.</p>
              <div className="mt-9 flex flex-col items-center gap-3">
                <Book href={book} location="hero" />
                <p className="text-[15px] text-zinc-500">You only pay once we both agree the day is right.</p>
              </div>
              <div className="mt-12 text-left">
                <VslPlayer
                  src="/strategy-day/strategy-day-cc.mp4"
                  poster="/strategy-day/strategy-day.jpg"
                  loopSrc="/strategy-day/strategy-day-loop.mp4"
                  loopPoster="/strategy-day/strategy-day-loop.jpg"
                  length="5:51"
                  title="Strategy Day walkthrough"
                  labelTop
                />
              </div>
              <p className="mt-5 text-[16px] text-zinc-700">Watch the 6 minute walkthrough to see how the day runs.</p>
            </Section>
          </div>
        </section>

        <FacesRow />

        <Dark>
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <Section className="mx-auto max-w-3xl text-center">
              <Eyebrow dark>What happens next</Eyebrow>
              <H dark className="mt-4">One call first. Then we both decide.</H>
            </Section>
            <Section>
              <ol className="mt-12 grid gap-4 md:grid-cols-2">
                {next(first).map(([t, b], i) => (
                  <li key={t} className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 md:p-8">
                    <p className="font-display text-sm font-extrabold text-blue-400">{i + 1}</p>
                    <p className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em]">{t}</p>
                    <p className="mt-3 text-[16px] leading-relaxed text-zinc-300">{b}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-12 flex justify-center"><Book href={book} location="next" /></div>
            </Section>
          </div>
        </Dark>

        <section className="py-16 md:py-28">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <LoopVideo src="/founding/sd-reel9.mp4" alt="Clips from Strategy Days" className="aspect-video w-full rounded-3xl bg-black object-cover shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]" />
            <Section className="mt-16 text-center md:mt-24">
              <Eyebrow>Inside the day</Eyebrow>
              <H className="mt-4">How the Strategy Day works</H>
              <p className="mt-4 text-[15px] text-zinc-500">Real pages from the worksheets. Answers blurred.</p>
            </Section>
            <DaySteps />
          </div>
        </section>

        <Dark>
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <Section className="mx-auto max-w-3xl text-center">
              <Eyebrow dark>What you leave with</Eyebrow>
              <H dark className="mt-4">A documented brand your team executes from.</H>
            </Section>
            <Section className="mt-10 grid gap-3 md:grid-cols-2">
              {GETS.map((g, i) => (
                <div key={g} className="flex gap-4 rounded-2xl bg-white p-5 text-zinc-900 md:p-6">
                  <p className="font-display text-sm font-extrabold leading-6 text-[#3B7DFF]">{i + 1}</p>
                  <p className="text-[16px] font-semibold leading-snug">{g}</p>
                </div>
              ))}
            </Section>
          </div>
        </Dark>

        <section className="py-16 md:py-28">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <Section className="grid items-center gap-8 md:grid-cols-[280px_1fr] md:gap-14">
              <img src="/founding/sean.jpg" alt="Sean on set, mid explanation" width={440} height={550} loading="lazy" className="mx-auto aspect-[4/5] w-full max-w-[260px] rounded-2xl object-cover md:mx-0 md:max-w-none" />
              <div className="text-center md:text-left">
                <Eyebrow>Who you'll be working with</Eyebrow>
                <H className="mt-3">Sean Fox</H>
                <p className="mt-5 text-[17px] leading-relaxed text-zinc-600">For the past 3 years I've been behind the scenes with 8 figure B2B founders doing $1M+/month, creating content that consistently drives revenue.</p>
                <p className="mt-4 text-[17px] font-semibold leading-relaxed">Built from experience behind companies representing $100M+ in combined revenue per year.</p>
              </div>
            </Section>

            <Section className="mt-16 text-center md:mt-28"><H>Is this for you?</H></Section>
            <Section className="mt-10 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-8">
                <p className="font-display text-xl font-extrabold">This is for you if...</p>
                <ul className="mt-5 space-y-3">{FOR.map((t) => <Tick key={t}>{t}</Tick>)}</ul>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-8">
                <p className="font-display text-xl font-extrabold">This isn't for you if...</p>
                <ul className="mt-5 space-y-3">
                  {NOT_FOR.map((t) => <li key={t} className="flex items-start gap-2.5 text-[16px] leading-relaxed text-zinc-600"><X aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-zinc-400" strokeWidth={3} />{t}</li>)}
                </ul>
              </div>
            </Section>

            <Section className="mx-auto mt-16 max-w-3xl rounded-3xl border-2 border-[#3B7DFF] bg-white p-7 text-center shadow-[0_30px_80px_-40px_rgba(59,125,255,0.6)] md:mt-28 md:p-12">
              <Eyebrow>Strategy Day</Eyebrow>
              <p className="mt-4 font-display text-5xl font-extrabold tracking-[-0.05em] md:text-7xl">{PRICE}</p>
              <p className="mt-6 text-[17px] leading-relaxed text-zinc-700">Nothing to pay today. The fit call comes first, and you only pay once we both agree the day is right.</p>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-500">{TRAVEL}</p>
              <div className="mt-8"><Book href={book} location="price" /></div>
            </Section>
          </div>
        </section>

        <Footer />
      </div>
    </PasswordGate>
  );
}
