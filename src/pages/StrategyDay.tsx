import React, { useEffect, useState } from 'react';
import { CalendarDays, Check, CreditCard, FolderOpen, MessageCircle, ShieldCheck, X } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import VslPlayer from '../components/founding/VslPlayer';
import TrustedBy from '../components/founding/TrustedBy';
import ClientFaces from '../components/founding/ClientFaces';
import { Section } from './Founding';
import { trackCta } from '../lib/track';

/*
  /strategyday. Sean, 11 Dec 2026: "another version which is a duplicate of founding,
  at a different page named just /strategyday and it's focused more on just the day itself."

  Same sections and look as /founding (OpenPage.tsx), in the same order, with the 90 day
  parts swapped for the day. Pays direct on the $5,000 Stripe link, same as /brandday.
  Copy is his: /founding word for word where it fits the day, the Strategy Day video,
  and his 11 Dec lines. Worksheet page names are the real ones from brand.contentengine.live.
*/

const STRIPE_LINK = 'https://buy.stripe.com/14A3co6uA0Vi5Swfdh0000h';
const CTA = 'Book your Strategy Day';
const PRICE = '$5,000';

/* The founding price count, from GHL (same endpoint as /lock-in). Shows nothing rather than a guess. */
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

const Media = ({ src, alt = '', className }: { src: string; alt?: string; className: string }) =>
  src.endsWith('.mp4') ? (
    <video src={src} poster={src.replace('.mp4', '.jpg')} autoPlay muted loop playsInline preload="metadata" aria-label={alt} className={className} />
  ) : (
    <img src={src} alt={alt} loading="lazy" className={className} />
  );

const Eyebrow = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <p className={`text-[13px] font-semibold uppercase tracking-[0.18em] ${dark ? 'text-blue-400' : 'text-[#3B7DFF]'}`}>{children}</p>
);
const H = ({ children, dark = false, className = '' }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <h2 className={`font-display text-[34px] md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] ${dark ? 'text-white' : 'text-zinc-900'} ${className}`}>{children}</h2>
);
const Tick = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <li className={`flex items-start gap-2.5 text-[16px] leading-relaxed ${dark ? 'text-zinc-300' : 'text-zinc-600'}`}><Check className={`w-4 h-4 mt-1 shrink-0 ${dark ? 'text-blue-400' : 'text-[#3B7DFF]'}`} strokeWidth={3} />{children}</li>
);

/* Every button is the same pay link. White on dark, blue on light. */
const Book = ({ location, dark = false, className = '' }: { location: string; dark?: boolean; className?: string }) => (
  <a
    href={STRIPE_LINK}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackCta(location)}
    className={`btn-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-semibold transition-colors ${
      dark ? 'bg-white text-black hover:bg-zinc-100 shadow-[0_0_30px_-5px_rgba(255,255,255,0.12)]' : 'bg-[#3B7DFF] text-white hover:bg-[#2f6be6]'
    } ${className}`}
  >
    {CTA}
  </a>
);

/* His /founding trust gap and Strategy Day card, word for word. */
const GAP = [
  "Getting attention that doesn't convert to sales",
  "Teaching killer ideas that don't connect with your sales process",
  'Produced by a team that still needs you to decide what to say',
  'Reaching people interested but unlikely to buy',
  'Sending people into calls where they have to explain everything from scratch',
];
const MAP = ['Your positioning', 'Your ideal buyer', 'What they need to believe before buying', 'Why common solutions fail', 'What makes your approach different', 'The content that moves a stranger to a buyer'];

/* How the day works, in the /founding step layout. His words from the walkthrough video. */
const STEPS = [
  {
    tag: 'Today', title: 'Book your day',
    body: ['Book your Strategy Day on the Stripe checkout.'],
    img: '/strategy-day/strategy-day-loop.mp4', alt: 'Sean walking through the Strategy Day',
  },
  {
    tag: 'Before the day', title: 'Prep call',
    body: ["Once we've had our prep call, I pull out the pages that are going to be most relevant."],
    img: '/strategy-day/wb-voice.jpg', alt: 'Your Brand Voice, a worksheet page, answers blurred',
  },
  {
    tag: 'On the day', title: 'We identify the constraint',
    body: ['We get super clear on the exact bottleneck that is holding you back from building an acquisition pipeline that cracks.'],
    img: '/founding/step2-build-l.mp4', alt: 'Sean running a Strategy Day',
  },
  {
    tag: 'On the day', title: 'We attack it',
    body: ['In that one day we do everything we can to break it.', 'We inject them into the day, and then we just go and smash it out.'],
    img: '/founding/sd-reel7.mp4', alt: 'Clips from Strategy Days',
  },
];

/* Sean, 11 Dec: "one of 4 things holding you back across each lane". */
const LANES = [
  ['Acquisition', ['Clarity', 'Visibility', 'Authority', 'Quality']],
  ['Operation', ['Ideation', 'Direction', 'Execution', 'Approval']],
] as const;

/* What we work through, the /founding What you get cards. Lists are the real worksheet pages. */
const GROUPS = [
  {
    name: 'Brand', colour: '#3B7DFF', img: '/strategy-day/wb-against.jpg', sub: 'Who you are',
    line: 'We run through personality, perspective, positioning and narrative.',
    items: ['Brand voice', 'Your archetype', 'Belief map', 'Mission and vision', 'For and against', 'Own your category'],
  },
  {
    name: 'Avatar', colour: '#8B7CFF', img: '/strategy-day/wb-behave.jpg', sub: 'Who you speak to',
    line: 'The avatar page is the foundation of everything that we build.',
    items: ['Avatar identity', 'Avatar behaviour', 'Fears, frustrations, wants and aspirations', 'What they have tried', 'Why they now buy'],
  },
  {
    name: 'Content', colour: '#14B8A6', img: '/strategy-day/wb-belief.jpg', sub: 'Beliefs are a part of content',
    line: 'When we know what their current beliefs are and what their required beliefs are in order to make a purchase, you can bridge that gap in your content with specific reinforcers, case studies, data and your own stories.',
    items: ['Audience Belief Map', 'Bottleneck analysis', 'Audience sophistication', 'The 5 As', 'Demand buckets', 'Lead magnet factory', 'Channel strategy'],
  },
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

const NEXT = [
  [CreditCard, 'Book your Strategy Day on the Stripe checkout.'],
  [MessageCircle, "Once we've had our prep call, I pull out the pages that are going to be most relevant."],
  [CalendarDays, 'We inject them into the day, and then we just go and smash it out.'],
  [FolderOpen, 'You leave with a documented brand your team executes from.'],
] as const;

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
          <p className="text-white text-[15px] font-semibold">Strategy Day <span className="text-zinc-400 font-normal">&nbsp; {PRICE} AUD</span></p>
          <Book dark location="strategyday-sticky" className="!px-5 !py-2.5 !text-[14px]" />
        </div>
      </div>
    </div>
  );
}

export default function StrategyDay() {
  const left = useRemaining();
  return (
    <div className="min-h-screen bg-[#F7F6F3] text-zinc-900">
      <SEO
        title="Strategy Day"
        description="Compress six months into six hours. In one day, we identify and attack the exact constraint stopping viewers turning into buyers. $5,000 AUD."
        path="/strategyday"
      />

      {/* HERO */}
      <section className="pt-28 pb-14 md:pt-40 md:pb-20">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <Section>
            <Eyebrow>Strategy Day</Eyebrow>
            <h1 className="font-display text-[38px] md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] text-zinc-900 max-w-4xl mx-auto mt-3">Compress six months into six hours.</h1>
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
          </Section>
        </div>
      </section>

      <ClientFaces />

      {/* THE TRUST GAP, dark band */}
      <section className="bg-[#0B0D12] text-white py-16 md:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center max-w-3xl mx-auto">
            <Eyebrow dark>The trust gap</Eyebrow>
            <H dark className="mt-4">Your sales team is doing the work your content already should have.</H>
            <p className="text-zinc-300 text-lg leading-relaxed mt-6">You've got the expertise, your offer's dialled and unlike most - you're actually legit.</p>
            <p className="text-zinc-400 text-[17px] mt-6">So why is your content still -</p>
          </Section>
          <Section className="max-w-xl mx-auto mt-5">
            <ul className="space-y-3">
              {GAP.map((t) => <li key={t} className="flex items-start gap-3 text-zinc-200 text-[17px] leading-relaxed"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />{t}</li>)}
            </ul>
          </Section>

          {/* The /founding Strategy Day card */}
          <Section className="mt-14 md:mt-20 rounded-3xl bg-white text-zinc-900 p-7 md:p-12 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <Eyebrow>The day</Eyebrow>
              <p className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] mt-3">The Strategy Day</p>
              <p className="text-zinc-700 text-[17px] leading-relaxed mt-4">We compress your brand, content and revenue strategy into one day.</p>
              <p className="text-zinc-600 text-[17px] mt-5">We map:</p>
              <ul className="mt-4 space-y-2.5">{MAP.map((t) => <Tick key={t}>{t}</Tick>)}</ul>
            </div>
            <div>
              <video src="/founding/sd-reel7.mp4" poster="/founding/sd-reel7.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Clips from Strategy Days" className="w-full aspect-video object-cover rounded-2xl bg-black shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]" />
              <div className="mt-8 flex justify-center"><Book location="strategyday-card" /></div>
            </div>
          </Section>
          <Section className="max-w-xl mx-auto text-center mt-20 md:mt-28">
            <H dark>Content should do more than get attention.</H>
            <p className="text-zinc-400 text-[17px] mt-6">It should help the right people:</p>
          </Section>
          <Section className="max-w-xl mx-auto mt-5">
            <ul className="space-y-3">
              {['Recognise the problem they actually have', 'Understand why common solutions fail', 'See why your approach is different', 'Trust your brand, your expertise and unique method before the sale', 'Arrive presold and ready to buy', 'Know what to do next'].map((t) => <Tick key={t} dark>{t}</Tick>)}
            </ul>
            <p className="text-white text-lg font-semibold leading-relaxed mt-8 text-center">All you need is one clear path from stranger to buyer.</p>
          </Section>
        </div>
      </section>

      {/* HOW THE DAY WORKS, alternating steps */}
      <section className="py-16 md:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center">
            <H>How the Strategy Day works</H>
          </Section>
          <div className="mt-12 md:mt-16 space-y-12 md:space-y-20">
            {STEPS.map((s, i) => (
              <Section key={s.title} className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
                <div className={i % 2 ? 'md:order-2' : ''}>
                  <p aria-hidden="true" className="font-display text-[72px] md:text-[96px] font-extrabold leading-none tracking-[-0.05em] text-[#3B7DFF]/15 select-none">{String(i + 1).padStart(2, '0')}</p>
                  <p className="text-[#3B7DFF] text-[13px] font-semibold uppercase tracking-[0.18em] mt-2">Step {i + 1} | {s.tag}</p>
                  <h3 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] mt-3">{s.title}</h3>
                  {s.body.map((b) => <p key={b} className="text-zinc-600 text-[17px] leading-relaxed mt-4">{b}</p>)}
                </div>
                <div className={i % 2 ? 'md:order-1' : ''}>
                  <Media src={s.img} alt={s.alt} className={`w-full rounded-2xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] ${s.img.endsWith('.jpg') ? 'ring-1 ring-zinc-200' : 'aspect-video object-cover'}`} />
                </div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* YOUR EXACT BOTTLENECK, dark band, the /founding question cards */}
      <section className="bg-[#0B0D12] text-white py-16 md:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center max-w-3xl mx-auto">
            <Eyebrow dark>Your exact bottleneck</Eyebrow>
            <H dark className="mt-4">Every single piece of content needs to have a job.</H>
            <p className="text-zinc-300 text-lg leading-relaxed mt-6">Right now, there's one of 4 things holding you back across each lane.</p>
          </Section>
          {LANES.map(([lane, items]) => (
            <Section key={lane} className="mt-10">
              <p className="text-zinc-400 text-[13px] font-semibold uppercase tracking-[0.18em] text-center">{lane}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                {items.map((q, i) => (
                  <div key={q} className="rounded-2xl bg-white text-zinc-900 p-5">
                    <p className="font-display text-sm font-extrabold text-[#3B7DFF]">{`0${i + 1}`}</p>
                    <p className="font-semibold text-[18px] leading-snug mt-2">{q}</p>
                  </div>
                ))}
              </div>
            </Section>
          ))}
          <Section className="text-center max-w-2xl mx-auto mt-10">
            <p className="text-zinc-300 text-lg leading-relaxed">First step: We identify the constraint.</p>
            <p className="text-zinc-300 text-lg leading-relaxed mt-2">Second. We attack it.</p>
          </Section>
          <div className="mt-10 md:mt-12 flex justify-center"><Book dark location="strategyday-bottleneck" /></div>
        </div>
      </section>

      {/* WHAT WE WORK THROUGH, the /founding What you get cards */}
      <section className="py-16 md:py-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <Section className="text-center">
            <Eyebrow>Inside the day</Eyebrow>
            <H className="mt-4 [text-wrap:balance]">The brand worksheet and the content worksheet.</H>
            <p className="text-zinc-600 text-lg leading-relaxed mt-5 max-w-2xl mx-auto">We've got the brand worksheet, we've also got the content worksheet, which is what we do as soon as we've done the brand piece.</p>
          </Section>
          <div className="grid md:grid-cols-2 gap-5 mt-14 max-w-5xl mx-auto">
            {GROUPS.map((g, i) => (
              <Section key={g.name} className={`${i === 2 ? 'md:col-span-2 md:flex-row' : ''} group rounded-3xl bg-white overflow-hidden shadow-[0_1px_0_rgba(0,0,0,0.04),0_24px_60px_-30px_rgba(15,23,42,0.35)] ring-1 ring-zinc-200/70 flex flex-col`}>
                <div className={`bg-[#EEF1F6] p-4 md:p-5 ${i === 2 ? 'md:w-1/2 md:shrink-0 md:flex md:items-center' : ''}`}>
                  <img src={g.img} alt={`A ${g.name} worksheet page, answers blurred`} width={1800} height={1013} loading="lazy" className="w-full rounded-lg ring-1 ring-zinc-200 shadow-[0_12px_30px_-16px_rgba(15,23,42,0.35)] transition-transform duration-700 group-hover:scale-[1.02]" />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-extrabold" style={{ color: g.colour }}>{`0${i + 1}`}</span>
                    <p className="font-display text-2xl font-extrabold tracking-[-0.02em]">{g.name}</p>
                  </div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.18em] mt-3" style={{ color: g.colour }}>{g.sub}</p>
                  <p className="text-zinc-900 text-[17px] font-semibold leading-snug mt-2">{g.line}</p>
                  <ul className="mt-5 divide-y divide-zinc-100 border-t border-zinc-100">
                    {g.items.map((t) => (
                      <li key={t} className="flex items-start gap-3 py-3 text-zinc-600 text-[15px] leading-relaxed">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: `${g.colour}1f` }}>
                          <Check className="w-3 h-3" style={{ color: g.colour }} strokeWidth={3.5} />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Section>
            ))}
          </div>
          <p className="text-center text-zinc-500 text-[14px] mt-6">Real pages from the worksheets. Answers blurred.</p>
        </div>
      </section>

      {/* WHAT YOU WALK OUT WITH, dark band */}
      <section className="bg-[#0B0D12] text-white py-16 md:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center max-w-3xl mx-auto">
            <H dark>A documented brand your team executes from.</H>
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
          <Section className="mt-10 grid md:grid-cols-[1fr_2fr] gap-6 md:gap-10 items-center rounded-3xl border border-white/15 p-7 md:p-10">
            <div>
              <Eyebrow dark>The one I ran last week</Eyebrow>
              <p className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] mt-3">Hiring a media operator.</p>
            </div>
            <p className="text-zinc-300 text-[17px] leading-relaxed">So I went through and built out every single asset that was required in order for that to get the outcome that they need. We built the JD based on the template that I already had and just flicked it out so they could get it done.</p>
          </Section>
          <div className="mt-10 md:mt-12 flex justify-center"><Book dark location="strategyday-leave" /></div>
        </div>
      </section>

      {/* SEAN */}
      <section className="py-16 md:py-28">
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

      {/* FIT */}
      <section className="pb-16 md:pb-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <Section className="text-center">
            <H>This is for you if...</H>
          </Section>
          <Section className="grid md:grid-cols-2 gap-4 mt-10">
            <div className="rounded-2xl bg-white border border-zinc-200 p-6 md:p-8">
              <p className="font-display text-xl font-extrabold">For you</p>
              <ul className="mt-4 space-y-3">
                {['You already do $200K/month or more', 'You have a proven offer and real expertise', 'You already create some content', 'You want content to create qualified sales opportunities', 'You want to become the obvious choice in your category'].map((t) => <Tick key={t}>{t}</Tick>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-white border border-zinc-200 p-6 md:p-8">
              <p className="font-display text-xl font-extrabold">This isn't for you if...</p>
              <ul className="mt-4 space-y-3">
                {['You want a done for you content agency', 'You are starting from zero', 'You are looking for random content ideas', 'You only care about views'].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-zinc-600 text-[16px] leading-relaxed"><X className="w-4 h-4 mt-1 shrink-0 text-zinc-400" strokeWidth={3} />{t}</li>
                ))}
              </ul>
            </div>
          </Section>
        </div>
      </section>

      {/* PRICE */}
      <section id="price" className="pb-16 md:pb-28 scroll-mt-16">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <Section className="rounded-3xl bg-white border-2 border-[#3B7DFF] p-7 md:p-12 text-center shadow-[0_30px_80px_-40px_rgba(59,125,255,0.6)]">
            <p className="text-zinc-900 text-[17px] font-semibold">Strategy Day, paid in full</p>
            <p className="font-display text-5xl md:text-7xl font-extrabold tracking-[-0.03em] mt-3 whitespace-nowrap">{PRICE} <span className="text-zinc-400 text-[0.3em] font-semibold tracking-normal">AUD</span></p>
            <p className="text-zinc-500 text-[16px] leading-relaxed mt-4">
              {left !== null ? <>There are {left} Strategy Days remaining at the founding price. </> : null}Once those are filled, the price increases to <span className="text-zinc-900 font-semibold">$10,000 AUD</span>.
            </p>
            <div className="flex justify-center"><Book location="strategyday-price" className="mt-7" /></div>
          </Section>
          <Section className="mt-8 flex gap-4 max-w-2xl mx-auto">
            <ShieldCheck className="w-6 h-6 shrink-0 text-[#3B7DFF] mt-0.5" strokeWidth={1.75} />
            <div>
              <p className="text-zinc-900 text-lg font-semibold">Refund</p>
              <p className="text-zinc-600 text-[17px] leading-relaxed mt-1">If, on the prep call, either of us decides it's not a fit, you'll be fully refunded.</p>
            </div>
          </Section>
          <Section className="mt-6 max-w-2xl mx-auto">
            <p className="text-zinc-600 text-[17px] leading-relaxed">The Strategy Day stands alone. You leave with the strategy and can implement it with your existing team or partners.</p>
          </Section>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="py-16 md:py-24 border-t border-zinc-200/70">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <Section>
            <Eyebrow>What happens next</Eyebrow>
            <ol className="grid gap-3 mt-6">
              {NEXT.map(([Icon, t], i) => (
                <li key={i} className="rounded-2xl bg-white border border-zinc-200 flex items-center gap-4 md:gap-5 px-5 py-4 md:px-6 md:py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B7DFF]/10"><Icon className="w-5 h-5 text-[#3B7DFF]" strokeWidth={1.75} /></span>
                  <div className="min-w-0">
                    <p className="text-[#3B7DFF] text-[12px] uppercase tracking-widest font-semibold">Step {i + 1}</p>
                    <p className="text-zinc-900 text-lg leading-snug mt-0.5">{t}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        </div>
      </section>

      <TrustedBy />

      {/* CLOSE, the /founding close */}
      <section className="relative overflow-hidden bg-[#0B0D12] text-white py-16 md:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,rgba(59,125,255,0.16),transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <Section>
            <div className="accent-line mx-auto mb-10" />
            <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.05]">The Authority Engine</h2>
            <p className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] text-zinc-200 leading-[1.15] mt-4">Turn your content team into a sales asset.</p>
            <div className="flex justify-center"><Book dark location="strategyday-close" className="mt-10" /></div>
          </Section>
        </div>
      </section>

      <StickyBook />
      <Footer />
    </div>
  );
}
