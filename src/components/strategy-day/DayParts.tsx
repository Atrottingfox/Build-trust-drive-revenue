import React from 'react';
import { Check } from 'lucide-react';
import { Section } from '../../pages/Founding';
import { AVATAR_PAGES, BRAND_PAGES, ConstraintScan, FillPage, PageDeck } from './DayVisuals';

/*
  What the two Strategy Day pages share: the look, the faces and the four steps
  of the day. Everything about how it is sold (price, buttons, next steps) lives
  on each page, never here: /brandday is direct, /partnerday is the associate one.
*/

/* The /founding look (OpenPage.tsx). */
export const Eyebrow = ({ children, dark = false, className = '' }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <p className={`text-[13px] font-semibold uppercase tracking-[0.18em] ${dark ? 'text-blue-400' : 'text-[#3B7DFF]'} ${className}`}>{children}</p>
);
export const H = ({ children, dark = false, className = '' }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <h2 className={`font-display text-[34px] md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] [text-wrap:balance] ${dark ? 'text-white' : 'text-zinc-900'} ${className}`}>{children}</h2>
);
export const Tick = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <li className={`flex items-start gap-2.5 text-[16px] leading-relaxed ${dark ? 'text-zinc-300' : 'text-zinc-600'}`}><Check className={`w-4 h-4 mt-1 shrink-0 ${dark ? 'text-blue-400' : 'text-[#3B7DFF]'}`} strokeWidth={3} />{children}</li>
);
export const Dark = ({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`bg-[#0B0D12] text-white py-16 md:py-28 ${className}`}>{children}</section>
);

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

export function FacesRow() {
  return (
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
  );
}

export function DaySteps() {
  return (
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
  );
}
