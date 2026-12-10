import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Check } from 'lucide-react';
import VslPlayer from '../components/founding/VslPlayer';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { trackCta } from '../lib/track';

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm font-medium text-blue-400 uppercase tracking-widest mb-5">{children}</p>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.02em] text-white leading-[1.1]">{children}</h2>
);

const Ticks = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((t, i) => (
      <li key={i} className="flex items-start gap-3">
        <Check className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
        <span className="text-zinc-300 text-[15px] leading-relaxed">{t}</span>
      </li>
    ))}
  </ul>
);

/*
  Pay direct (Sean, 10 Dec 2026): every CTA goes to the $5,000 Strategy Day
  Stripe link, the same one /lock-in and /geronimo used. `location` still names
  the block that did the convincing so it shows up in GA4.
*/
const STRIPE_LINK = 'https://buy.stripe.com/14A3co6uA0Vi5Swfdh0000h';

const Cta = ({
  label = 'Book the Strategy Day',
  location,
  note,
  className = '',
}: { label?: string; location: string; note?: string; className?: string }) => (
  <div className={className}>
    <a
      href={STRIPE_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCta(location)}
      className="btn-shine inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-[15px] font-semibold hover:bg-zinc-100 transition-colors shadow-[0_0_30px_-5px_rgba(255,255,255,0.12)]"
    >
      {label}
      <ArrowRight className="w-4 h-4" />
    </a>
    {note && <p className="text-zinc-500 text-sm mt-4">{note}</p>}
  </div>
);

/*
  Rebuilt around the Strategy Day walkthrough video (Sean, 10 Dec 2026): video
  up top, then a simple structure that follows the video. Every line on the
  page is Sean's own words from that video. Pay direct, same $5,000 link.
*/
const Step = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
  <div className="glow-card p-7 md:p-8">
    <p className="font-display text-sm font-extrabold text-blue-400 mb-3">{n}</p>
    <p className="text-white text-lg font-semibold mb-3">{title}</p>
    <div className="text-zinc-400 text-[15px] leading-relaxed space-y-3">{children}</div>
  </div>
);

export default function BrandDayOffer() {
  return (
    <div className="min-h-screen bg-base">
      <SEO
        title="Strategy Day"
        description="Compress what could be six months into six hours. One day to find the exact bottleneck holding back your acquisition pipeline, and break it. $5,000 AUD."
        path="/brandday"
      />
      <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

      {/* HERO: the video does the explaining */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Section>
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">The Authority Engine - Strategy Day</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-white leading-[1.04] mb-6">
              Compress what could be six months into six hours.
            </h1>
            <p className="text-zinc-300 text-lg leading-relaxed mb-10 max-w-3xl">
              We get super clear on the exact bottleneck that is holding you back from building an acquisition pipeline that cracks.
            </p>
            <div className="mb-10">
              <VslPlayer
                src="/strategy-day/strategy-day-cc.mp4"
                poster="/strategy-day/strategy-day.jpg"
                loopSrc="/strategy-day/strategy-day-loop.mp4"
                loopPoster="/strategy-day/strategy-day-loop.jpg"
                length="5:51"
                title="Strategy Day walkthrough"
              />
            </div>
            <Cta location="brandday-hero" note="$5,000 AUD" />
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* THE DAY: the three things the video walks through */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>The day</Label>
            <H2>Every single piece of content needs to have a job.</H2>
            <div className="grid gap-5 mt-10">
              <Step n="01" title="Brand">
                <p>We run through personality, perspective, positioning and narrative.</p>
              </Step>
              <Step n="02" title="Avatar">
                <p>The avatar page is the foundation of everything that we build.</p>
                <p>The fears, frustrations, wants and aspirations that become the foundation of every single templatised hook and ad structure that you run.</p>
              </Step>
              <Step n="03" title="Beliefs">
                <p>When we know what their current beliefs are and what their required beliefs are in order to make a purchase, you can bridge that gap in your content with specific reinforcers, case studies, data and your own stories.</p>
              </Step>
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* THE TWO BOTTLENECKS */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>The bottleneck</Label>
            <H2>We've got the acquisition and we've got the operation.</H2>
            <div className="grid md:grid-cols-2 gap-6 mt-10">
              <div className="glow-card p-8">
                <p className="text-white text-sm font-semibold mb-5">Acquisition</p>
                <Ticks items={['Clarity', 'Visibility', 'Authority', 'Quality']} />
              </div>
              <div className="glow-card p-8">
                <p className="text-white text-sm font-semibold mb-5">Operation</p>
                <Ticks items={['Ideation', 'Direction', 'Execution', 'Approval']} />
              </div>
            </div>
            <p className="text-zinc-300 leading-relaxed mt-10">
              We understand which is currently holding us back, we break that and then we move into the content.
            </p>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* WHAT YOU LEAVE WITH */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>What you leave with</Label>
            <H2>The brand worksheet and the content worksheet.</H2>
            <p className="text-zinc-400 leading-relaxed mt-6">
              Once we've had our prep call, I pull out the pages that are going to be most relevant, we inject them into the day, and then we just go and smash it out.
            </p>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* BOOK */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="glow-card border-blue-500/20 p-8 md:p-10">
              <p className="text-zinc-400 text-[14px] mb-1">Strategy Day</p>
              <p className="font-display text-5xl font-extrabold text-white">$5,000 AUD</p>
              <p className="text-zinc-300 leading-relaxed mt-6">
                There are <span className="text-white font-semibold">11 Strategy Days remaining</span> at the founding price. Once those are filled, the price increases to <span className="text-white font-semibold">$10,000 AUD</span>.
              </p>
              <p className="text-zinc-500 text-[15px] leading-relaxed mt-5">
                The Strategy Day stands alone. You leave with the strategy and can implement it with your existing team or partners.
              </p>
              <Cta location="brandday-book" className="mt-8" />
            </div>
          </Section>
        </div>
      </section>

      <Footer />
    </div>
  );
}
