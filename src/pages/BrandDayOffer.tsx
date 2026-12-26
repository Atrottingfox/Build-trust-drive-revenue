import { useEffect, useState } from 'react';
import LoopVideo from '../components/LoopVideo';
import { X } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import VslPlayer from '../components/founding/VslPlayer';
import { Section } from './Founding';
import { trackCta } from '../lib/track';
import { DaySteps, Dark, Eyebrow, FacesRow, H, Tick } from '../components/strategy-day/DayParts';

/* The founding price count, from GHL (same endpoint as /lock-in). Shows nothing
   rather than a number that might be wrong. */
function useRemaining() {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    fetch('/.netlify/functions/days-remaining')
      .then((r) => r.json())
      .then((d) => { if (d?.counted && typeof d.remaining === 'number') setN(d.remaining); })
      .catch(() => {});
  }, []);
  return n;
}

/*
  /brandday and /brand-day. The Strategy Day on its own.

  Sean, 10 Dec 2026:
  - Same day as the Strategy Day, keep the name Strategy Day. No 90 days on the page.
  - Pay direct on the $5,000 Stripe link (the one /lock-in and /geronimo used).
    22 Dec: replaced. "there is no obligation but they must be approved and first apply.
    we only work with specifictypes of peope". Every button now goes to the application,
    same as /strategyday. The Invite tap emails the approved founder the pay link.
  - Walkthrough video up top, captions burned in.
  - Round 3: "the exact structure of a killer landing page". Hero, proof, problem,
    the shift, the day, what you leave with, results, fit, process, offer, close.
  - 11 Dec: "turn the aesthetics back to include what we almost have for founding
    with the visuals". The /founding look: warm paper, dark bands, white cards,
    blue eyebrows, rounded media. The pipeline paragraph is out ("i don't understand this").

  Round 5 (11 Dec): "the same language" as his other pages. Hero line, We map list,
  trust gap, fit lists, next steps and close come from /founding and the home page.

  Every line is Sean's: the Strategy Day video, the earlier /brandday copy
  (f0951e7), the /founding and /founding-test proof, the /lock-in refund line.
  Workbook images are The Authority Engine's own, filled from his IP bank.
  Earlier versions in git: f0951e7, f75b248.
*/

const CTA = 'Apply for your Strategy Day'; /* his /strategyday wording, 11 Dec */

/*
  The direct sales cycle only: apply, Invite, /lock-in, $5,000 (Sean, 26 Dec:
  "there should be 2 separate sales cycles"). The associate cycle has its own
  page, PartnerDay.tsx, which reuses the pictures and day steps from
  components/strategy-day/DayParts.
*/
/* Straight to /builder, as /strategyday does (/apply redirects there). */
const APPLY = '/builder?src=brandday';
const PRICE = '$5,000 AUD';


/* Every button is the same application link. `location` names the block for GA4. */
const Book = ({ location, className = '' }: { location: string; className?: string }) => {
  return (
  <a
    href={APPLY}
    onClick={() => trackCta(location)}
    className={`btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#3B7DFF] hover:bg-[#2f6be6] text-white px-8 py-4 text-[16px] font-semibold transition-colors shadow-[0_18px_40px_-16px_rgba(59,125,255,0.7)] ${className}`}
  >
    {CTA}
  </a>
  );
};

/* His /founding trust gap, word for word (22 Nov). */
const PROBLEMS = [
  "Getting attention that doesn't convert to sales",
  "Teaching killer ideas that don't connect with your sales process",
  'Produced by a team that still needs you to decide what to say',
  'Reaching people interested but unlikely to buy',
  'Sending people into calls where they have to explain everything from scratch',
];

/* The day, start to finish, in his words from the walkthrough video. */
const OUTCOME_FLOW: [string, string][] = [
  ['Before', "Once we've had our prep call, I pull out the pages that are going to be most relevant."],
  ['On the day', 'We get super clear on the exact bottleneck that is holding you back from building an acquisition pipeline that cracks. In that one day we do everything we can to break it.'],
  ['After', 'All these core things, the exact bottleneck that we have right now just need to be smashed. Then we can move into the fun stuff.'],
];

const LEAVE = [
  'Content to revenue client journey',
  'Exact avatar',
  'Positioning and category map',
  'Buying Belief Map',
  'Authority and proof architecture',
  'Required content pillars and narratives',
  '30 day content direction',
  'Commercial priorities',
];

const RESULTS = [
  { stat: '+$5M', when: '12 months', name: 'Taki Moore', head: 'Every prospect arrived presold.', body: 'It completely transformed how he sold, how he showed up, and how the market saw him.' },
  { stat: '46k to 90k', when: '10 months', name: 'Jay Wright', head: 'Optimised exclusively for trust.', body: 'Content attributed to many millions in additional revenue and a PE acquisition.' },
];

/* Direct address only (his rule): "you", never "founders who". */
/* His /founding fit lists, plus the Strategy Day lines from the old /brandday. */
const FOR = [
  'You already do $200K/month or more',
  'You have a proven offer and real expertise',
  'You already create some content',
  'You want content to create qualified sales opportunities',
  'You want to become the obvious choice in your category',
];
const NOT_FOR = [
  'You want a done for you content agency',
  'You are starting from zero',
  'You are looking for random content ideas',
  'You only care about views',
];

const PROCESS = [
  ['Apply', 'Apply for your Strategy Day.'],
  ['Prep call', "Once we've had our prep call, I pull out the pages that are going to be most relevant."],
  ['The day', 'We inject them into the day, and then we just go and smash it out.'],
];

/* Shows after the hero, hides once the offer is on screen. */
function StickyBook() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const price = document.getElementById('price');
      const atPrice = price ? price.getBoundingClientRect().top < window.innerHeight : false;
      setShow(window.scrollY > 900 && !atPrice);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`fixed bottom-0 inset-x-0 z-40 transition-transform duration-500 ${show ? 'translate-y-0' : 'translate-y-full'}`} aria-hidden={!show}>
      <div className="bg-[#0B0D12]/95 backdrop-blur border-t border-white/10">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
          <p className="text-white text-[15px] font-semibold">Strategy Day <span className="text-zinc-400 font-normal">&nbsp; {PRICE}</span></p>
          <Book location="brandday-sticky" className="!px-5 !py-2.5 !text-[14px] !shadow-none" />
        </div>
      </div>
    </div>
  );
}

export default function BrandDayOffer() {
  const left = useRemaining();
  return (
    <div className="min-h-screen bg-[#F7F6F3] text-zinc-900">
      <SEO
        title="Strategy Day"
        description={`Compress six months into six hours. In one day, we identify and attack the exact constraint stopping viewers turning into buyers. ${PRICE}.`}
        path="/brandday"
        noIndex
      />

      {/* HERO */}
      <section className="pt-28 pb-14 md:pt-40 md:pb-20">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <Section>
            <Eyebrow>Strategy Day</Eyebrow>
            {/* Sean, 11 Dec: "just say compress six months into six hours". */}
            <h1 className="font-display text-[38px] md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] text-zinc-900 max-w-4xl mx-auto mt-4 [text-wrap:balance]">Compress six months into six hours.</h1>
            {/* Sean, 11 Dec, his line. */}
            <p className="text-zinc-600 text-lg md:text-xl leading-relaxed mt-6 max-w-2xl mx-auto">In one day, we identify and attack the exact constraint stopping viewers turning into buyers.</p>
            <div className="mt-10 text-left">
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
            <p className="text-zinc-700 text-[16px] mt-5">Watch the 6 minute walkthrough to see how the day runs.</p>
            <p className="text-zinc-500 text-[15px] mt-1">Rather read it? The page below covers everything in the video.</p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <Book location="brandday-hero" />
              <p className="text-zinc-500 text-[14px]">{PRICE}{left !== null && <> &nbsp;|&nbsp; {left} remaining at the founding price</>}</p>
            </div>
          </Section>
        </div>
      </section>

      {/* FACES: the home page founders, black and white until hover (Sean, 11 Dec) */}
      <FacesRow />

      {/* THE TRUST GAP + YOUR EXACT BOTTLENECK, dark band */}
      <Dark>
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center max-w-3xl mx-auto">
            <Eyebrow dark>The trust gap</Eyebrow>
            <H dark className="mt-4">Your sales team is doing the work your content already should have.</H>
            <p className="text-zinc-300 text-lg leading-relaxed mt-6">You've got the expertise, your offer's dialled and unlike most - you're actually legit.</p>
            <p className="text-white font-display text-2xl font-bold tracking-[-0.02em] mt-10">So why is your content still -</p>
          </Section>
          <Section className="max-w-xl mx-auto mt-6">
            <ul className="space-y-3">
              {PROBLEMS.map((t) => <li key={t} className="flex items-start gap-3 text-zinc-200 text-[17px] leading-relaxed"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />{t}</li>)}
            </ul>
          </Section>

          <div className="mt-12 flex justify-center"><Book location="brandday-bottleneck" /></div>
        </div>
      </Dark>

      {/* THE DAY: the /founding Strategy Day card, built around the outcome */}
      <section className="py-16 md:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="rounded-3xl bg-white ring-1 ring-zinc-200/70 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] p-7 md:p-12 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <Eyebrow>How we start</Eyebrow>
              <p className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] mt-3">The Strategy Day</p>
              <p className="text-zinc-700 text-[17px] leading-relaxed mt-4">We compress your brand, content and revenue strategy into one day.</p>
              <p className="text-zinc-600 text-[17px] leading-relaxed mt-4">Our whole goal is focus on acquisition, build out short form, long form lead magnets, and make sure that people see exactly what they need from you in order to make a purchase.</p>
            </div>
            <LoopVideo src="/founding/sd-reel9.mp4" alt="Clips from Strategy Days" className="w-full aspect-video object-cover rounded-2xl bg-black shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]" />
          </Section>

          {/* Sean, 11 Dec: "the day to be hyper specific to the outcome". */}
          <Section className="grid md:grid-cols-3 gap-5 mt-5">
            {OUTCOME_FLOW.map(([t, b], i) => (
              <div key={t} className="rounded-3xl bg-white ring-1 ring-zinc-200/70 p-6 md:p-7">
                <p className="font-display text-sm font-extrabold text-[#3B7DFF]">{`0${i + 1}`}</p>
                <p className="font-display text-2xl font-extrabold tracking-[-0.02em] mt-1">{t}</p>
                <p className="text-zinc-600 text-[16px] leading-relaxed mt-3">{b}</p>
              </div>
            ))}
          </Section>

          <Section className="mt-5 rounded-3xl bg-[#0B0D12] text-white p-7 md:p-10 grid md:grid-cols-[1fr_2fr] gap-6 md:gap-10">
            <div>
              <Eyebrow dark>The one I ran last week</Eyebrow>
              <p className="text-zinc-400 text-[13px] font-semibold uppercase tracking-[0.18em] mt-6">The outcome</p>
              <p className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] mt-2">Hiring a media operator.</p>
            </div>
            <div>
              <p className="text-zinc-400 text-[13px] font-semibold uppercase tracking-[0.18em]">Built that day</p>
              <p className="text-zinc-200 text-[17px] leading-relaxed mt-3">Every single asset that was required in order for that to get the outcome that they need. We built the JD based on the template that I already had and just flicked it out so they could get it done.</p>
            </div>
          </Section>
        </div>
      </section>

      {/* THE WORKSHEETS: alternating steps, the /founding step layout */}
      <section className="pb-16 md:pb-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center">
            <Eyebrow>Inside the day</Eyebrow>
            <H className="mt-4">How the Strategy Day works</H>
            <p className="text-zinc-500 text-[15px] mt-4">Real pages from the worksheets. Answers blurred.</p>
          </Section>
          <DaySteps />
        </div>
      </section>

      {/* WHAT YOU LEAVE WITH, dark band, /founding question cards */}
      <Dark>
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center max-w-3xl mx-auto">
            <Eyebrow dark>What you leave with</Eyebrow>
            <H dark className="mt-4">A documented brand your team executes from.</H>
            <p className="text-zinc-300 text-lg leading-relaxed mt-6">You leave with a clear content to revenue strategy: what to say, who it is for, what belief it changes, and how it supports the path to money.</p>
          </Section>
          <Section className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
            {LEAVE.map((q, i) => (
              <div key={q} className="rounded-2xl bg-white text-zinc-900 p-5">
                <p className="font-display text-sm font-extrabold text-[#3B7DFF]">{`0${i + 1}`}</p>
                <p className="font-semibold text-[16px] leading-snug mt-2">{q}</p>
              </div>
            ))}
          </Section>
          <div className="mt-12 flex justify-center"><Book location="brandday-leave" /></div>
        </div>
      </Dark>

      {/* RESULTS */}
      <section className="py-16 md:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center">
            <Eyebrow>Client results</Eyebrow>
            <H className="mt-4">$10M+ created for clients in the past 24 months.</H>
          </Section>
          <div className="grid md:grid-cols-2 gap-5 mt-12">
            {RESULTS.map((r) => (
              <Section key={r.name} className="rounded-3xl bg-white ring-1 ring-zinc-200/70 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.25)] p-7 md:p-9">
                <p className="font-display text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-[#3B7DFF]">{r.stat}</p>
                <p className="text-zinc-500 text-[13px] font-semibold uppercase tracking-[0.18em] mt-3">{r.name} | {r.when}</p>
                <p className="font-display text-2xl font-extrabold tracking-[-0.02em] mt-6">{r.head}</p>
                <p className="text-zinc-600 text-[17px] leading-relaxed mt-2">{r.body}</p>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* SEAN: word for word from /founding */}
      <section className="pb-16 md:pb-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="grid md:grid-cols-[280px_1fr] gap-8 md:gap-14 items-center">
            <img src="/founding/sean.jpg" alt="Sean on set, mid explanation" width={440} height={550} loading="lazy" className="w-full max-w-[260px] md:max-w-none mx-auto aspect-[4/5] object-cover rounded-2xl" />
            <div className="text-center md:text-left">
              <Eyebrow>Who you'll be working with</Eyebrow>
              <H className="mt-3">Sean Fox</H>
              <p className="text-zinc-600 text-[17px] leading-relaxed mt-5">I cut my teeth door knocking as a 17 year old kid trying to sell my art to businesses.</p>
              <p className="text-zinc-600 text-[17px] leading-relaxed mt-4">Then spent the next 10 years transitioning from photographer, to videographer, creative director, strategist and advisor, now for the past 3 years I've been behind the scenes with 8 figure B2B founders doing $1M+/month, creating content that consistently drives revenue.</p>
              <p className="text-zinc-600 text-[17px] leading-relaxed mt-4">We work with the top 1% as an accelerant where our sole job is to get them seen by the right people to expand impact, and increase their commercial output.</p>
              <p className="text-zinc-900 text-[17px] font-semibold leading-relaxed mt-4">Here's my take: Business is a vehicle for impact, content is the engine that drives it, and revenue is the fuel.</p>
            </div>
          </Section>
        </div>
      </section>

      {/* FIT: /founding cards */}
      <section className="pb-16 md:pb-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center">
            <H>Is this for you?</H>
          </Section>
          <Section className="grid md:grid-cols-2 gap-5 mt-10">
            <div className="rounded-2xl bg-white border border-zinc-200 p-6 md:p-8">
              <p className="font-display text-xl font-extrabold">This is for you if...</p>
              <ul className="mt-5 space-y-3">{FOR.map((t) => <Tick key={t}>{t}</Tick>)}</ul>
            </div>
            <div className="rounded-2xl bg-white border border-zinc-200 p-6 md:p-8">
              <p className="font-display text-xl font-extrabold">This isn't for you if...</p>
              <ul className="mt-5 space-y-3">
                {NOT_FOR.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[16px] leading-relaxed text-zinc-600"><X className="w-4 h-4 mt-1 shrink-0 text-zinc-400" strokeWidth={3} />{t}</li>
                ))}
              </ul>
            </div>
          </Section>
        </div>
      </section>

      {/* PRICE: the /founding price card */}
      <section id="price" className="pb-16 md:pb-28 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <Section className="rounded-3xl bg-white border-2 border-[#3B7DFF] p-7 md:p-12 text-center shadow-[0_30px_80px_-40px_rgba(59,125,255,0.6)]">
            <Eyebrow>Strategy Day</Eyebrow>
            <p className="font-display text-6xl md:text-7xl font-extrabold tracking-[-0.05em] mt-4">{PRICE}</p>
            <p className="text-zinc-700 text-[17px] leading-relaxed mt-6">
              {left !== null ? <>There are {left} Strategy Days remaining at the founding price. </> : null}Once those are filled, the price increases to $10,000 AUD.
            </p>
            <p className="text-zinc-600 text-[16px] leading-relaxed mt-4">The Strategy Day stands alone. You leave with the strategy and can implement it with your existing team or partners.</p>
            <p className="text-zinc-600 text-[16px] leading-relaxed mt-4">If, on the prep call, either of us decides it's not a fit, you'll be fully refunded.</p>
            <div className="mt-8"><Book location="brandday-price" /></div>
          </Section>

          {/* What happens next: /founding numbered rows */}
          <Section className="mt-10">
            <p className="text-center text-[#3B7DFF] text-[13px] font-semibold uppercase tracking-[0.18em]">What happens next</p>
            <ol className="mt-5 space-y-3">
              {PROCESS.map(([t, b], i) => (
                <li key={t} className="rounded-2xl bg-white border border-zinc-200 px-5 py-4 md:px-6 md:py-5">
                  <p className="text-[#3B7DFF] text-[12px] uppercase tracking-widest font-semibold">Step {i + 1}</p>
                  <p className="text-zinc-900 text-[17px] font-semibold mt-1">{t}</p>
                  <p className="text-zinc-600 text-[15px] leading-relaxed mt-1">{b}</p>
                </li>
              ))}
            </ol>
          </Section>
        </div>
      </section>

      {/* CLOSE */}
      <Dark>
        <div className="max-w-3xl mx-auto px-5 lg:px-8 text-center">
          <Section>
            <H dark>The Authority Engine</H>
            <p className="text-zinc-300 font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] mt-4">Own your category.</p>
            <div className="mt-10"><Book location="brandday-close" /></div>
          </Section>
        </div>
      </Dark>

      <StickyBook />
      <Footer />
    </div>
  );
}
