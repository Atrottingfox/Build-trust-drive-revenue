import React, { useContext, useEffect, useState } from 'react';
import { DAY_GETS, nextSlot } from '../content/day-gets';
import LoopVideo from '../components/LoopVideo';
import { Check, Plus, X } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import VslPlayer from '../components/founding/VslPlayer';
import { Section } from './Founding';
import { trackCta } from '../lib/track';
import { AVATAR_PAGES, BRAND_PAGES, ConstraintScan, FillPage, PageDeck } from '../components/strategy-day/DayVisuals';

/* The founding price count, from GHL (same endpoint as /lock-in). Shows nothing
   rather than a number that might be wrong. */
function useRemaining(enabled = true) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    if (!enabled) return;
    fetch('/.netlify/functions/days-remaining')
      .then((r) => r.json())
      .then((d) => { if (d?.counted && typeof d.remaining === 'number') setN(d.remaining); })
      .catch(() => {});
  }, [enabled]);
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
  The same page serves the partner day at /partnerday (PartnerDay.tsx). Sean, 22 Dec:
  "the partner offer day needs to be separate", "it should be password locked too
  with Scale". Its own address, application source and price ($10,000, partner
  sells at $10k), no founding count. /brandday renders exactly as before.
*/
export type Offer = { applyLink: string; price: string; tag: string; founding: boolean; path: string; line: string };
/* Straight to /builder, as /strategyday does (/apply redirects there). */
const DIRECT: Offer = { applyLink: '/builder?src=brandday', price: '$5,000 AUD', tag: 'brandday', founding: true, path: '/brandday', line: 'In one day, we identify and attack the exact constraint stopping viewers turning into buyers.' };
/* Sean, 29 Dec: his subhead, on the associates path only for now. */
export const PARTNER_DAY: Offer = { applyLink: '#fit-call', price: '$10,000 AUD + GST', tag: 'partnerday', founding: false, path: '/partnerday', line: 'Find the constraint blocking your next $100K in profit from content.' };
const OfferCtx = React.createContext<Offer>(DIRECT);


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

/* Every button is the same application link. `location` names the block for GA4. */
const Book = ({ location, className = '' }: { location: string; className?: string }) => {
  const offer = useContext(OfferCtx);
  return (
  <a
    href={offer.applyLink}
    onClick={() => trackCta(location.replace('brandday', offer.tag))}
    className={`btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#3B7DFF] hover:bg-[#2f6be6] text-white px-8 py-4 text-[16px] font-semibold transition-colors shadow-[0_18px_40px_-16px_rgba(59,125,255,0.7)] ${className}`}
  >
    {offer.founding ? CTA : 'Book your fit call'}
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

/* Sean, 11 Dec: "typically it's audit, brand, avatar, content". Each step has its own
   moving picture (components/strategy-day/DayVisuals), same as /strategyday. */
const STEPS: { title: string; body: string[]; visual: React.ReactNode }[] = [
  {
    title: 'Audit',
    body: ['We get super clear on the exact bottleneck that is holding you back from building an acquisition pipeline that cracks.', "Right now, there's one of 4 things holding you back across each lane.", 'First step: We identify the constraint. Second. We attack it.'],
    visual: <ConstraintScan />,
  },
  {
    title: 'Brand',
    body: ['We run through personality, perspective, positioning and narrative.'],
    visual: <PageDeck pages={BRAND_PAGES} />,
  },
  {
    title: 'Avatar',
    body: [
      'The avatar page is the foundation of everything that we build.',
      'The fears, frustrations, wants and aspirations that become the foundation of every single templatised hook and ad structure that you run.',
    ],
    visual: <PageDeck pages={AVATAR_PAGES} />,
  },
  {
    /* Sean, 11 Dec: beliefs are a part of content. */
    title: 'Content',
    body: [
      'When we know what their current beliefs are and what their required beliefs are in order to make a purchase, you can bridge that gap in your content with specific reinforcers, case studies, data and your own stories.',
      "This is then paired with the exact content that we're going to put into our asset bank that begins to feed every single lead that you have coming through your acquisition pipeline.",
    ],
    visual: <FillPage />,
  },
];

/* The day, start to finish, in his words from the walkthrough video. */
const OUTCOME_FLOW: [string, string][] = [
  ['Before', "We start with a prep call. Then I pull out the pages that are most relevant to you, so we go straight into the work."],
  ['On the day', "We find the exact bottleneck that is holding you back. Then we do everything we can to break it, in that one day."],
  ['After', 'You leave with a documented brand your team executes from, and 30 days of content direction.'],
];

/* Sean, 26 Dec: "on this page we need more questions answered". Every answer is his: /founding FAQ,
   the price card, the refund line, the offer ladder and the associates offer. */
const questions = (offer: Offer): [string, string][] => [
  ['Is it in person?', 'Yes. One day, in person, 1:1 with you and whoever owns your content.'],
  ['How long does it take?', 'Six hours. We compress what could be six months into that one day.'],
  ...(offer.founding ? [] : ([
    ['Is GST included?', 'No. It is $10,000 plus GST, so $11,000 in total.'],
    ['Do I pay for anything else?', 'No. We pay all costs, including travel, venue and filming.'],
    ['How soon can I book my day?', nextSlot('You')],
  ] as [string, string][])),
  ...((offer.founding ? [
    ['Do I pay when I apply?', "No. Apply first. If it looks like a fit, we email you the link to pay."],
    ["What if it's not a fit?", "If, on the prep call, either of us decides it's not a fit, you'll be fully refunded."],
  ] : [
    ['When do I pay?', "After the fit call. If it's right, we email you the link to pay."],
    ["What if it's not a fit?", 'We decide that together on the fit call, before you pay anything. Either side may decline.'],
  ]) as [string, string][]),
  ['Do you make the content for us?', 'No. The day is strategy. Your existing team, agency or freelancer makes the content from it.'],
  ['Why not just hire an agency?', 'An agency makes the content, and has one core goal - take as much as they can, for as little as possible. This gives you the strategy, so whoever makes your content knows exactly what to make and why.'],
  ['Do we need more reach first?', 'A high ticket buyer needs the right attention, paired with authority. Nobody buys a high ticket service from attention alone.'],
  ['Do you guarantee revenue?', 'No. The day finds the exact constraint and gives you a clear plan to attack it.'],
  ['What happens after the day?', 'The Strategy Day stands alone. You leave with the strategy and can implement it with your existing team or partners.'],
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

/* The associates path (Sean, 27 Dec): the fit call decides it, before anybody pays. */
const PARTNER_PROCESS = [
  ['Fit call', 'We decide together whether it makes sense.'],
  ['Pay and choose your date', "If it's right, we email you the link to pay. You choose your date straight after."],
  ['Prep call', "Once we've had our prep call, I pull out the pages that are going to be most relevant."],
  ['The day', 'We inject them into the day, and then we just go and smash it out.'],
];

/* Shows after the hero, hides once the offer is on screen. */
function StickyBook() {
  const offer = useContext(OfferCtx);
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
          <p className="text-white text-[15px] font-semibold">Strategy Day <span className="text-zinc-400 font-normal">&nbsp; {offer.price}</span></p>
          <Book location="brandday-sticky" className="!px-5 !py-2.5 !text-[14px] !shadow-none" />
        </div>
      </div>
    </div>
  );
}

export default function BrandDayOffer({ offer = DIRECT, apply }: { offer?: Offer; apply?: React.ReactNode }) {
  const left = useRemaining(offer.founding);
  return (
    <OfferCtx.Provider value={offer}>
    <div className="min-h-screen bg-[#F7F6F3] text-zinc-900">
      <SEO
        title="Strategy Day"
        description={`Compress six months into six hours. ${offer.line} ${offer.price}.`}
        path={offer.path}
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
            <p className="text-zinc-600 text-lg md:text-xl leading-relaxed mt-6 max-w-2xl mx-auto [text-wrap:balance]">{offer.line}</p>
            <div className="mt-10 text-left">
              <VslPlayer
                src="/strategy-day/walkthrough.mp4"
                poster="/strategy-day/strategy-day.jpg"
                loopSrc="/strategy-day/strategy-day-loop.mp4"
                loopPoster="/strategy-day/strategy-day-loop.jpg"
                length="5:35"
                title="Strategy Day walkthrough"
                labelTop
              />
            </div>
            <p className="text-zinc-700 text-[16px] mt-5">Watch the 6 minute walkthrough to see how the day runs.</p>
            <p className="text-zinc-500 text-[15px] mt-1">Rather read it? The page below covers everything in the video.</p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <Book location="brandday-hero" />
              <p className="text-zinc-500 text-[14px]">{offer.price}{offer.founding && left !== null && <> &nbsp;|&nbsp; {left} remaining at the founding price</>}</p>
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

          <div className="mt-12 flex justify-center"><Book location="brandday-bottleneck" /></div>
        </div>
      </Dark>

      {/* THE DAY: the /founding Strategy Day card, built around the outcome */}
      <section id="the-day" className="py-16 md:py-28">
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
                  {s.visual}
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
          {offer.founding ? (
          <Section className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
            {LEAVE.map((q, i) => (
              <div key={q} className="rounded-2xl bg-white text-zinc-900 p-5">
                <p className="font-display text-sm font-extrabold text-[#3B7DFF]">{`0${i + 1}`}</p>
                <p className="font-semibold text-[16px] leading-snug mt-2">{q}</p>
              </div>
            ))}
          </Section>
          ) : (
          <Section className="mx-auto mt-10 max-w-3xl md:mt-14">
            <dl>
              {DAY_GETS.map(([k, v], i) => (
                <div key={k} className={`py-5 ${i ? 'border-t border-white/15' : ''}`}>
                  <dt className="text-[19px] font-semibold leading-snug text-white md:text-[22px]">{k}</dt>
                  <dd className="mt-1 text-[17px] leading-relaxed text-zinc-300 first-letter:uppercase">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>
          )}
          <div className="mt-12 flex justify-center"><Book location="brandday-leave" /></div>
        </div>
      </Dark>

      {/* RESULTS. Off the partner page (Sean, 26 Dec, on /partnerday: "REMOVE this"). */}
      {offer.founding && (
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
      )}

      {/* SEAN: word for word from /founding */}
      <section className={`pb-16 md:pb-28 ${offer.founding ? '' : 'pt-16 md:pt-28'}`}>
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
              <ul className="mt-5 space-y-3">{[`You already do ${offer.founding ? '$200K' : '$250K'}/month or more`, ...FOR].map((t) => <Tick key={t}>{t}</Tick>)}</ul>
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
            <p className="font-display text-6xl md:text-7xl font-extrabold tracking-[-0.05em] mt-4">{offer.price.replace(' + GST', '')}{offer.price.endsWith('+ GST') && <span className="mt-2 block text-[0.4em] tracking-normal text-zinc-600">+ GST</span>}</p>
            {offer.founding && <p className="text-zinc-700 text-[17px] leading-relaxed mt-6">
              {left !== null ? <>There are {left} Strategy Days remaining at the founding price. </> : null}Once those are filled, the price increases to $10,000 AUD.
            </p>}
            <p className="text-zinc-600 text-[16px] leading-relaxed mt-4">The Strategy Day stands alone. You leave with the strategy and can implement it with your existing team or partners.</p>
            {offer.founding && <p className="text-zinc-600 text-[16px] leading-relaxed mt-4">If, on the prep call, either of us decides it's not a fit, you'll be fully refunded.</p>}
            <div className="mt-8"><Book location="brandday-price" /></div>
          </Section>

          {/* What happens next: /founding numbered rows */}
          <Section className="mt-10">
            <p className="text-center text-[#3B7DFF] text-[13px] font-semibold uppercase tracking-[0.18em]">What happens next</p>
            <ol className="mt-5 space-y-3">
              {(offer.founding ? PROCESS : PARTNER_PROCESS).map(([t, b], i) => (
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

      {/* The founder's own way in, on the associates path only */}
      {apply && (
        <section id="fit-call" className="scroll-mt-24 pb-16 md:pb-28">
          <div className="mx-auto max-w-3xl px-5 lg:px-8">
            <div className="relative rounded-3xl border border-zinc-200 bg-white p-6 md:p-12">{apply}</div>
          </div>
        </section>
      )}

      {/* QUESTIONS */}
      <section id="questions" className="pb-16 md:pb-28">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <Section className="text-center"><H>Questions founders ask</H></Section>
          <Section className="mt-10 space-y-3">
            {questions(offer).map(([q, a], i) => (
              <details key={q} open={i === 0} className="group rounded-2xl bg-white border border-zinc-200">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-[17px] md:text-[19px] font-semibold text-zinc-900 md:px-6 [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-[#3B7DFF] transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="px-5 pb-6 text-[17px] leading-relaxed text-zinc-600 md:px-6 md:pr-14">{a}</p>
              </details>
            ))}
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
    </OfferCtx.Provider>
  );
}
