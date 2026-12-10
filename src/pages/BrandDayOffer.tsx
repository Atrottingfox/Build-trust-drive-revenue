import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import VslPlayer from '../components/founding/VslPlayer';
import { Section } from './Founding';
import { trackCta } from '../lib/track';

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

const STRIPE_LINK = 'https://buy.stripe.com/14A3co6uA0Vi5Swfdh0000h';
const CTA = 'Book your Strategy Day'; /* his /founding next steps wording */
const PRICE = '$5,000 AUD';


/* The /founding look (OpenPage.tsx). */
const BLUE = '#3B7DFF';
const Eyebrow = ({ children, dark = false, className = '' }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <p className={`text-[13px] font-semibold uppercase tracking-[0.18em] ${dark ? 'text-blue-400' : 'text-[#3B7DFF]'} ${className}`}>{children}</p>
);
const H = ({ children, dark = false, className = '' }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <h2 className={`font-display text-[34px] md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] [text-wrap:balance] ${dark ? 'text-white' : 'text-zinc-900'} ${className}`}>{children}</h2>
);
const Tick = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <li className={`flex items-start gap-2.5 text-[16px] leading-relaxed ${dark ? 'text-zinc-300' : 'text-zinc-600'}`}><Check className={`w-4 h-4 mt-1 shrink-0 ${dark ? 'text-blue-400' : 'text-[#3B7DFF]'}`} strokeWidth={3} />{children}</li>
);
const Dark = ({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`bg-[#0B0D12] text-white py-16 md:py-28 ${className}`}>{children}</section>
);

/* Every button is the same pay link. `location` names the block for GA4. */
const Book = ({ location, className = '' }: { location: string; className?: string }) => (
  <a
    href={STRIPE_LINK}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackCta(location)}
    className={`btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#3B7DFF] hover:bg-[#2f6be6] text-white px-8 py-4 text-[16px] font-semibold transition-colors shadow-[0_18px_40px_-16px_rgba(59,125,255,0.7)] ${className}`}
  >
    {CTA}
  </a>
);

/* His /founding trust gap, word for word (22 Nov). */
const PROBLEMS = [
  "Getting attention that doesn't convert to sales",
  "Teaching killer ideas that don't connect with your sales process",
  'Produced by a team that still needs you to decide what to say',
  'Reaching people interested but unlikely to buy',
  'Sending people into calls where they have to explain everything from scratch',
];

/* The steps follow the video. Each shows the real worksheet pages from
   brand.contentengine.live, filled as The Authority Engine's own example
   (his ICP, IP bank and proof stack). Click a small page to open it. */
const STEPS = [
  {
    title: 'Brand',
    body: ['We run through personality, perspective, positioning and narrative.'],
    pages: [
      { img: '/strategy-day/wb-voice.jpg', name: 'Your brand voice' },
    ],
  },
  {
    title: 'Avatar',
    body: [
      'The avatar page is the foundation of everything that we build.',
      'The fears, frustrations, wants and aspirations that become the foundation of every single templatised hook and ad structure that you run.',
    ],
    pages: [
      { img: '/strategy-day/wb-avatar.jpg', name: 'Your avatar' },
    ],
  },
  {
    /* Sean, 11 Dec: step 3 is Content, beliefs are a part of content. */
    title: 'Content',
    body: [
      'When we know what their current beliefs are and what their required beliefs are in order to make a purchase, you can bridge that gap in your content with specific reinforcers, case studies, data and your own stories.',
      "This is then paired with the exact content that we're going to put into our asset bank that begins to feed every single lead that you have coming through your acquisition pipeline.",
    ],
    pages: [
      { img: '/strategy-day/wb-belief.jpg', name: 'Buying Belief Map' },
    ],
  },
  {
    title: 'What you walk out with',
    body: [
      "We've got the brand worksheet, we've also got the content worksheet, which is what we do as soon as we've done the brand piece.",
    ],
    pages: [{ img: '/strategy-day/wb-walkout.jpg', name: 'What you walk out with' }],
  },
];

/* Sean, 11 Dec: one smaller sheet per step, as in the earlier versions. */
function Pages({ pages }: { pages: { img: string; name: string }[] }) {
  return (
    <img
      src={pages[0].img}
      alt={`${pages[0].name}, a filled page from the Strategy Day worksheet`}
      width={1800}
      height={1013}
      loading="lazy"
      className="w-full rounded-2xl ring-1 ring-zinc-200/70 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]"
    />
  );
}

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

/* The home page faces and brands (Sean, 27 Nov). Black and white until hover (Sean, 11 Dec). */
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
  ['Book', 'Book your Strategy Day on the Stripe checkout.'],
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
        description="Compress six months into six hours. In one day, we identify and attack the exact constraint stopping viewers turning into buyers. $5,000 AUD."
        path="/brandday"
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
      <section className="pb-14 md:pb-20" aria-label="Founders we have worked with">
        <p className="text-center text-[13px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Trusted by</p>
        <div className="trusted-marquee mt-5 overflow-hidden py-6">
          <div className="trusted-track faces-track flex w-max">
            {[false, true].map((hidden) => (
              <ul key={String(hidden)} className="flex shrink-0 items-start" aria-hidden={hidden || undefined}>
                {FACES.map((p) => (
                  <li key={p.f} className="group mx-3 md:mx-5 w-[110px] md:w-[140px] text-center">
                    <img
                      src={`/founding/faces/${p.f}.jpg`}
                      alt={hidden ? '' : p.brand}
                      width={144}
                      height={144}
                      loading="lazy"
                      className="mx-auto h-[88px] w-[88px] md:h-[120px] md:w-[120px] rounded-full object-cover ring-4 ring-white shadow-[0_14px_34px_-14px_rgba(15,23,42,0.45)] grayscale transition duration-500 group-hover:grayscale-0"
                    />
                    <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400 transition-colors duration-500 group-hover:text-zinc-900">{p.brand}</p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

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

          <Section className="text-center max-w-3xl mx-auto mt-20 md:mt-28">
            <Eyebrow dark>Your exact bottleneck</Eyebrow>
            <H dark className="mt-4">Every single piece of content needs to have a job.</H>
            {/* Sean, 11 Dec: "needs to be more direct". */}
            <p className="text-zinc-300 text-lg leading-relaxed mt-6">Right now, there's one of 4 things holding you back across each lane.</p>
          </Section>
          <Section className="grid md:grid-cols-2 gap-5 mt-10">
            {[
              ['Acquisition', ['Clarity', 'Visibility', 'Authority', 'Quality']],
              ['Operation', ['Ideation', 'Direction', 'Execution', 'Approval']],
            ].map(([name, items]) => (
              <div key={name as string} className="rounded-3xl bg-white text-zinc-900 p-6 md:p-8">
                <Eyebrow>{name as string}</Eyebrow>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  {(items as string[]).map((t, i) => (
                    <div key={t} className="rounded-2xl bg-[#F7F6F3] p-4">
                      <p className="font-display text-sm font-extrabold text-[#3B7DFF]">{`0${i + 1}`}</p>
                      <p className="font-display text-xl md:text-2xl font-extrabold tracking-[-0.02em] mt-1">{t}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Section>
          {/* Sean, 11 Dec: in place of "We understand which is currently holding us back...". */}
          <Section className="grid sm:grid-cols-2 gap-5 mt-5">
            {[['First step', 'We identify the constraint.'], ['Second', 'We attack it.']].map(([k, v]) => (
              <div key={k} className="rounded-3xl border border-white/15 p-6 md:p-8">
                <p className="text-blue-400 text-[13px] font-semibold uppercase tracking-[0.18em]">{k}</p>
                <p className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] mt-2">{v}</p>
              </div>
            ))}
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
            <video src="/founding/sd-reel7.mp4" poster="/founding/sd-reel7.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Clips from Strategy Days" className="w-full aspect-video object-cover rounded-2xl bg-black shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]" />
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
            <H className="mt-4">The worksheets we run</H>
            <p className="text-zinc-500 text-[15px] mt-4">Real pages from the worksheets. Answers blurred.</p>
          </Section>
          <div className="mt-12 md:mt-16 space-y-14 md:space-y-24">
            {STEPS.map((s, i) => (
              <Section key={s.title} className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
                <div className={i % 2 ? 'md:order-2' : ''}>
                  <p aria-hidden="true" className="font-display text-[72px] md:text-[96px] font-extrabold leading-none tracking-[-0.05em] text-[#3B7DFF]/15 select-none">{String(i + 1).padStart(2, '0')}</p>
                  <p className="text-[#3B7DFF] text-[13px] font-semibold uppercase tracking-[0.18em] mt-2">Step {i + 1}</p>
                  <h3 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] mt-3">{s.title}</h3>
                  {s.body.map((b) => <p key={b} className="text-zinc-600 text-[17px] leading-relaxed mt-4">{b}</p>)}
                </div>
                <div className={i % 2 ? 'md:order-1' : ''}>
                  <Pages pages={s.pages} />
                </div>
              </Section>
            ))}
          </div>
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
