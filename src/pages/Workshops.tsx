import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Check, X, Target, Map, Layers, Magnet, Video, Repeat, MapPin, Shield, Gift } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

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

const Crosses = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((t, i) => (
      <li key={i} className="flex items-start gap-3">
        <X className="w-4 h-4 text-zinc-600 mt-1 flex-shrink-0" />
        <span className="text-zinc-400 text-[15px] leading-relaxed">{t}</span>
      </li>
    ))}
  </ul>
);

const CTA = ({ href = '/apply', children, center = false }: { href?: string; children: React.ReactNode; center?: boolean }) => (
  <a
    href={href}
    className={`btn-shine inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-[15px] font-semibold hover:bg-zinc-100 transition-colors shadow-[0_0_30px_-5px_rgba(255,255,255,0.12)] ${center ? 'justify-center' : ''}`}
  >
    {children}
    <ArrowRight className="w-4 h-4" />
  </a>
);

const path = [
  { axis: 'Clarity', now: 'Scattered messaging. Unclear category.', after: 'A documented brand. Personality, positioning, perspective, messaging and voice.' },
  { axis: 'Visibility', now: 'Posting when you remember. No rhythm.', after: 'A repeatable demand cycle your team runs without you.' },
  { axis: 'Authority', now: 'Known, not yet trusted at scale.', after: 'A core trust asset that turns a cold viewer into your person.' },
  { axis: 'Quality', now: 'Random outputs. No standard.', after: 'Named, outcome led assets that qualify and convert.' },
];

const days = [
  {
    num: '01', tag: 'Day one · Extract and map', title: 'Get the brand and the path on paper.',
    items: [
      'Brand extraction. Personality, positioning, perspective, messaging and voice.',
      'The CVAQ Bottleneck Scorecard. Your single biggest constraint, named.',
      'The Customer Journey Map. Cold to warm to buyer to advocate.',
      'The Content Awareness Ladder. What to post to pull cold, what to post to close.',
    ],
  },
  {
    num: '02', tag: 'Day two · Build and wire', title: 'Turn the map into a working system.',
    items: [
      'Your Core Trust Asset, mapped. The long form piece that carries your trust.',
      'The Lead Magnet Suite. Your best IP as named, outcome led assets.',
      'One Demand Cycle your team can run on repeat.',
      'Your 90 day plan and agreed success metrics.',
    ],
  },
];

const deliverables = [
  { icon: Target, name: 'Bottleneck Scorecard', body: 'We score your business on the four things that move a stranger to a sale: Clarity, Visibility, Authority, Quality. You leave knowing your single biggest constraint.' },
  { icon: Map, name: 'Customer Journey Map', body: 'The full path from unaware to advocate, mapped out. Where leads enter, what they see, where they fall out. Your funnel as one ecosystem.' },
  { icon: Layers, name: 'Content Awareness Ladder', body: 'Your content sorted by how warm the viewer is. What to post to pull cold strangers in, and what to post to close the ones already ready.' },
  { icon: Magnet, name: 'Lead Magnet Suite', body: 'Your best IP turned into named, outcome led assets that qualify and convert. Named for the result they deliver, not what they are.' },
  { icon: Video, name: 'Core Trust Asset', body: 'The long form video that carries your trust: the path, personal story and case studies it needs, so a stranger watches once and thinks this is my person.' },
  { icon: Repeat, name: 'One Demand Cycle', body: 'One repeatable content cycle your team runs without you. A rhythm that compounds demand, not a scramble every week.' },
];

const cases = [
  { name: 'Jay Wright', result: 'Doubled following and revenue', detail: 'Twelve months. The engine running behind e-commerce brands like LSKD and Tiger Lily.' },
  { name: 'Taki Moore', result: '+$5M from content in 6 months', detail: 'Doubled his following, grew the business 80 percent, with a team of eight running the system.' },
  { name: 'Mitch Revs', result: '19k to 50k followers in 2 months', detail: '1.4 million organic impressions, three months straight.' },
];

const included = [
  'Two full days in a five founder room',
  'Brand extraction and your documented brand',
  'The CVAQ Bottleneck Scorecard',
  'The Customer Journey Map',
  'The Content Awareness Ladder',
  'Your Core Trust Asset, mapped',
  'The Lead Magnet Suite',
  'One repeatable Demand Cycle',
  'Your 90 day plan and agreed success metrics',
];

const steps = [
  { n: '1', t: 'Apply for a seat', d: 'Tell me about your business and which city works. Two minutes.' },
  { n: '2', t: 'Quick fit call', d: 'We make sure it is a hell yes for both of us before you commit.' },
  { n: '3', t: 'Lock your city', d: 'Choose your date, secure one of the five seats in the room.' },
  { n: '4', t: 'Two days, in the room', d: 'We extract the brand, map the path, and build the engine live.' },
  { n: '5', t: 'Roll into the build', d: 'If it is a fit, your $5,000 credits toward the 90 day Authority Engine build.' },
];

const faqs = [
  { q: 'Who do I bring?', a: 'You and the person who owns your content. Two days, the two of you in the room. If you do not have that person yet, come anyway and we map who it needs to be.' },
  { q: 'What if my city date does not work?', a: 'Apply anyway and tell me your preferred city. Seats move fast, so the earlier you apply the more choice you have across Sydney, Melbourne and Gold Coast.' },
  { q: 'How is this different to the Brand Day?', a: 'Same engine, small group format. Two days instead of one, five founders in the room, and more comprehensive. You build alongside other founders at your level.' },
  { q: 'What happens after the two days?', a: 'You leave with the documented engine. If it is a fit for both of us, your $5,000 credits toward the 90 day Authority Engine build where your team installs it with me advising.' },
  { q: 'Do I need to be all over camera or tech?', a: 'No. You show up with your business and your content person. We do the extraction and the build live. Your team owns execution.' },
  { q: 'What do I need to prepare?', a: 'Nothing to prepare. Come with your business, your content person, and your real questions. We build from what is already there.' },
];

const cities = [
  { city: 'Sydney', when: 'Date to be confirmed' },
  { city: 'Melbourne', when: 'Date to be confirmed' },
  { city: 'Gold Coast', when: 'Date to be confirmed' },
];

export default function Workshops() {
  return (
    <div className="min-h-screen bg-base">
      <SEO
        title="The Authority Engine Workshop"
        description="A two day, in person workshop to build your Authority Engine. Five founders per room, across Sydney, Melbourne and Gold Coast. You leave with a documented brand and a content system your team can run. $5,000 per seat."
        path="/workshops"
      />
      <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

      {/* HERO */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">In person workshop &middot; Sydney &middot; Melbourne &middot; Gold Coast</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-white leading-[1.04] mb-5">
              Leave with the engine built.
            </h1>
            <p className="text-zinc-300 text-lg leading-relaxed mb-3">
              A two day working session to build your Authority Engine. We extract the brand, map the path, and wire up the system your team runs.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-8">
              You leave with a documented brand and a clear path from where you are now to where you want to be.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="glow-card px-4 py-2.5 text-sm text-zinc-300"><span className="text-white font-semibold">$5,000</span> per founder</div>
              <div className="glow-card px-4 py-2.5 text-sm text-zinc-300"><span className="text-white font-semibold">5 seats</span> per city</div>
              <div className="glow-card px-4 py-2.5 text-sm text-zinc-300"><span className="text-white font-semibold">2 full days</span>, in the room</div>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <CTA href="#dates">See the dates</CTA>
              <p className="text-zinc-500 text-sm">Fifteen seats total. Five per city.</p>
            </div>
          </Section>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="border-y border-zinc-900/80 bg-zinc-950/40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-center">
            <p className="text-zinc-500 text-[13px] uppercase tracking-widest font-semibold">$10M+ created for clients</p>
            <span className="hidden md:block w-1 h-1 rounded-full bg-zinc-700" />
            <p className="text-zinc-500 text-[13px] uppercase tracking-widest font-semibold">24 months inside 7 and 8 figure brands</p>
            <span className="hidden md:block w-1 h-1 rounded-full bg-zinc-700" />
            <p className="text-zinc-500 text-[13px] uppercase tracking-widest font-semibold">One client past $2M a month</p>
          </div>
        </div>
      </div>

      {/* WHERE YOU ARE */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">Where most founders are stuck</p>
            <H2>Right now, your content depends on you.</H2>
            <p className="text-zinc-400 leading-relaxed mt-6 mb-8">
              You have the expertise and the audience. What you do not have is a system. So output is reactive, the brand blurs, and everything routes back through you.
            </p>
            <Crosses items={[
              'Brand dilution. The market still sees the old you.',
              'Reactive output. When you get busy, the content stops.',
              'Operational drag. Nothing runs without you in the room.',
            ]} />
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* THE DIFFERENCE — FOR & AGAINST */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>The difference</Label>
            <H2>This is not a brand workshop.</H2>
            <p className="text-zinc-400 leading-relaxed mt-6">
              Most people sell you a brand. Ambiguous, fluffy, no outcome. We build you a product. A documented engine with an agreed outcome, wired to Clarity, Visibility, Authority and Quality.
            </p>
          </Section>
        </div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-12">
          <Section>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glow-card p-8">
                <p className="text-zinc-500 text-xs uppercase tracking-widest font-semibold mb-6">A brand workshop</p>
                <Crosses items={[
                  'Sells you a brand. Ambiguous, fluffy, no outcome.',
                  'Fills seats. The product ends when the day ends.',
                  'You leave with a document and a mood board. Nothing runs.',
                  'Run by people with big audiences who have never run the operation.',
                  'Measured by how good the day felt.',
                  'You are still the bottleneck.',
                ]} />
              </div>
              <div className="glow-card border-blue-500/20 p-8">
                <p className="text-blue-400 text-xs uppercase tracking-widest font-semibold mb-6">The Authority Engine</p>
                <Ticks items={[
                  'Builds you a product. A documented engine with an agreed outcome.',
                  'Builds the backend. The engine keeps producing after the day ends.',
                  'Short form, long form, lead magnets and the system get built live.',
                  'Run by someone who has worked inside the team that builds this, with the brands who create the content.',
                  'Measured on Clarity, Visibility, Authority, Quality and revenue.',
                  'Your operator runs it. You approve and show up.',
                ]} />
              </div>
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* THE PATH — CVAQ A TO B */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>The path</Label>
            <H2>From where you are to where you want to be.</H2>
            <p className="text-zinc-400 leading-relaxed mt-6">
              We score you on the four things that move a stranger to a sale, then close the gap on each one across the two days.
            </p>
          </Section>
        </div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-12">
          <Section>
            <div className="space-y-4">
              {path.map((p, i) => (
                <div key={i} className="glow-card p-6 md:p-8 grid md:grid-cols-[160px_1fr_1fr] gap-4 md:gap-8 md:items-center">
                  <p className="text-blue-400 font-semibold text-lg">{p.axis}</p>
                  <div>
                    <p className="text-zinc-600 text-[11px] uppercase tracking-widest font-semibold mb-2">Where you are now</p>
                    <p className="text-zinc-500 text-[15px] leading-relaxed">{p.now}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-[11px] uppercase tracking-widest font-semibold mb-2">Where you leave</p>
                    <p className="text-zinc-200 text-[15px] leading-relaxed">{p.after}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* WHAT WE BUILD — 2 DAYS */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">What we build, in the room</p>
            <H2>Two days. Six deliverables. One engine.</H2>
            <p className="text-zinc-400 leading-relaxed mt-6">
              Everything gets built and documented live. You do not leave with notes to action later. You leave with the engine.
            </p>
          </Section>
        </div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-12">
          <Section>
            <div className="grid md:grid-cols-2 gap-6">
              {days.map((d, i) => (
                <div key={i} className="glow-card p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-6">
                    <p className="font-display text-4xl md:text-5xl font-extrabold text-zinc-800 tracking-tight">{d.num}</p>
                    <div>
                      <p className="text-zinc-600 text-xs uppercase tracking-widest">{d.tag}</p>
                      <h3 className="font-display text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-white leading-[1.1]">{d.title}</h3>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {d.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                        <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* WHAT YOU WALK AWAY WITH */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <Section>
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-12">What you walk away with</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {deliverables.map((d, i) => (
                <motion.div
                  key={i}
                  className="glow-card p-8"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <d.icon className="w-[18px] h-[18px] text-blue-400 mb-4" />
                  <h3 className="text-white font-semibold mb-2">{d.name}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{d.body}</p>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* CASE STUDIES / PROOF */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>Proof</Label>
            <H2>The system has a track record.</H2>
            <p className="text-zinc-400 leading-relaxed mt-6">
              The same engine, run behind founders you may already follow. Here is what it did.
            </p>
          </Section>
        </div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-12">
          <Section>
            <div className="grid md:grid-cols-3 gap-6">
              {cases.map((c, i) => (
                <div key={i} className="glow-card p-8">
                  <p className="font-display text-2xl font-extrabold text-white tracking-tight leading-tight">{c.result}</p>
                  <p className="text-blue-400 text-sm font-semibold mt-3">{c.name}</p>
                  <p className="text-zinc-500 text-sm leading-relaxed mt-4">{c.detail}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* YOUR HOST */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>Who runs the room</Label>
            <H2>Sean Fox. The accelerant, not the fire starter.</H2>
            <div className="space-y-4 text-zinc-400 leading-relaxed mt-6">
              <p>
                I have spent the last 24 months behind the scenes with 7 and 8 figure coaches and B2B founders, turning content into an engine that consistently drives revenue. One client recently crossed $2M a month.
              </p>
              <p>
                I do not just talk about brand. I have worked inside the teams that run this, with the personal brands who actually create the content. I know what it takes to get a system running once the founder is out of the room.
              </p>
              <p>
                I amplify what already works. That is the whole job. You bring the expertise and the audience. In two days, we turn it into an engine your team can run.
              </p>
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* WHO IT IS FOR */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>Who this is for</Label>
            <H2>Built for founders with something to amplify.</H2>
            <div className="mt-8">
              <Ticks items={[
                'You are a 7 or 8 figure founder, coach or consultant',
                'You already have real expertise and an audience',
                'You are bottlenecked on content and want a system, not another tactic',
                'You have a person who can run it once it is built',
              ]} />
            </div>
            <p className="text-zinc-500 text-[15px] leading-relaxed mt-8">
              This is not for founders starting from zero. It is for amplifying what already works.
            </p>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* HOW IT WORKS */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>How it works</Label>
            <H2>Five steps from apply to engine built.</H2>
          </Section>
        </div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-12">
          <Section>
            <div className="space-y-4">
              {steps.map((s, i) => (
                <div key={i} className="glow-card p-6 md:p-7 flex items-start gap-5">
                  <p className="font-display text-3xl md:text-4xl font-extrabold text-zinc-800 tracking-tight flex-shrink-0 w-10">{s.n}</p>
                  <div>
                    <h3 className="text-white font-semibold text-base mb-1">{s.t}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* DATES */}
      <section id="dates" className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>Three rooms. Five seats each.</Label>
            <H2>Pick your city.</H2>
            <p className="text-zinc-400 leading-relaxed mt-6">
              Five founders per room. Once the seats are gone, they are gone. Choose the date that works and apply for a seat.
            </p>
          </Section>
        </div>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-12">
          <Section>
            <div className="grid md:grid-cols-3 gap-6">
              {cities.map((c, i) => (
                <div key={i} className="glow-card p-8 flex flex-col">
                  <MapPin className="w-5 h-5 text-blue-400 mb-4" />
                  <h3 className="font-display text-2xl font-extrabold text-white">{c.city}</h3>
                  <p className="text-blue-400 text-sm font-semibold mt-1">{c.when}</p>
                  <div className="space-y-3 my-6 text-sm">
                    <div className="flex justify-between border-b border-zinc-800 pb-3"><span className="text-zinc-400">Format</span><span className="text-white font-medium">2 days, in person</span></div>
                    <div className="flex justify-between border-b border-zinc-800 pb-3"><span className="text-zinc-400">Room size</span><span className="text-white font-medium">5 founders</span></div>
                    <div className="flex justify-between border-b border-zinc-800 pb-3"><span className="text-zinc-400">Investment</span><span className="text-white font-medium">$5,000</span></div>
                  </div>
                  <a
                    href="/apply"
                    className="btn-shine inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-full text-[15px] font-semibold hover:bg-zinc-100 transition-colors mt-auto"
                  >
                    Apply for a seat
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <p className="text-zinc-600 text-xs text-center mt-3">5 of 5 seats available</p>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* WHAT IS INCLUDED + PRICE */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>What is included</Label>
            <H2>Everything you build in the two days.</H2>
            <div className="glow-card p-8 md:p-10 mt-8">
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-8">
                {included.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                    <span className="text-zinc-300 text-[15px] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 pt-8 border-t border-zinc-800">
                <div>
                  <p className="text-zinc-400 text-sm mb-1">Your investment</p>
                  <p className="font-display text-4xl font-extrabold text-white">$5,000</p>
                </div>
                <div className="flex items-center gap-3 text-zinc-400 text-sm">
                  <Gift className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span>Credits in full toward the 90 day build, if you continue.</span>
                </div>
              </div>
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* GUARANTEE */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="glow-card border-blue-500/20 p-8 md:p-10">
              <Shield className="w-6 h-6 text-blue-400 mb-5" />
              <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] text-white leading-[1.1] mb-4">
                You leave with the engine, or we keep going.
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                If by the end of day two you do not have a documented brand and a content system your team can run, we keep working until you do. The standard is the deliverable, not how good the two days felt.
              </p>
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* FAQ */}
      <section className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Section>
            <Label>Questions</Label>
            <H2>Before you apply.</H2>
            <div className="space-y-4 mt-10">
              {faqs.map((f, i) => (
                <div key={i} className="glow-card p-7">
                  <h3 className="text-white font-semibold text-base mb-2">{f.q}</h3>
                  <p className="text-zinc-400 text-[15px] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      <div className="gradient-line" />

      {/* NEXT STEP */}
      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <Section>
            <div className="accent-line mx-auto mb-10" />
            <H2>Two days. Five founders. One room.</H2>
            <p className="text-zinc-400 leading-relaxed mt-6 mb-10 max-w-xl mx-auto">
              Two days in the room. Five founders. A documented brand and a system your team can run. Fifteen seats across the three cities, and once they are gone they are gone.
            </p>
            <CTA href="/apply">Apply for a seat</CTA>
            <p className="text-zinc-600 text-sm mt-8">Sydney &middot; Melbourne &middot; Gold Coast</p>
          </Section>
        </div>
      </section>

      <Footer />
    </div>
  );
}
