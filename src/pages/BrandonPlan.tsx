import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Tabs } from '../components/undeniable/Bits';
import PasswordGate from '../components/PasswordGate';
import { PositioningTen } from '../components/PositioningTen';
import { TIERS, TOPICS, TOPIC_POSTS, TOTAL_POSTS } from './brandonData';

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={className}>{children}</section>;
}

function Wrap({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <Section>{children}</Section>
      </div>
    </section>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">{children}</p>;
}

function H2({ children, className = 'mb-8' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-3xl md:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08] ${className}`}>
      {children}
    </h2>
  );
}

function H3({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3 mb-4">
      {n && <span className="font-display text-xl font-extrabold text-blue-400">{n}</span>}
      <h3 className="font-display text-xl md:text-2xl font-extrabold text-white leading-tight">{children}</h3>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-7 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset]">
      <p className="font-display text-xl font-extrabold text-white mb-5 pb-4 border-b border-zinc-800">{title}</p>
      {children}
    </div>
  );
}

function List({ items, numbered = false }: { items: React.ReactNode[]; numbered?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-zinc-400 text-[1rem] leading-relaxed">
          <span className="text-blue-400 font-semibold min-w-[1.25rem] flex-shrink-0">{numbered ? `${i + 1}.` : '-'}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function P({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-zinc-400 text-[1rem] leading-relaxed ${className}`}>{children}</p>;
}

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const TABS = [
  { id: 'data', label: 'Your data' },
  { id: 'steps', label: 'Steps' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'positioning', label: 'Positioning' },
];

/*
  Brandon's page (Sean, 15 Dec 2026). Built from /tom without YouTube, Short form, VSL and Prompts.
  Data is his own pull (brandonData.ts). Positioning is the Positioning 10 from /positioning,
  with his answers kept in his browser only.
*/

export default function BrandonPlan() {
  const ids = TABS.map((t) => t.id);
  const fromHash = () => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return ids.includes(h) ? h : 'data';
  };
  const [tab, setTab] = React.useState<string>(fromHash);
  React.useEffect(() => {
    const on = () => setTab(fromHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const barRef = React.useRef<HTMLDivElement>(null);
  const [floating, setFloating] = React.useState(false);
  React.useEffect(() => {
    const on = () => {
      const el = barRef.current;
      setFloating(!!el && el.getBoundingClientRect().bottom < 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const [target, setTarget] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (!target) return;
    const el = document.getElementById(target);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
    setTarget(null);
  }, [target, tab]);
  const goTo = (id: string, anchor: string) => {
    setTab(id);
    window.history.replaceState(null, '', `#${id}`);
    setTarget(anchor);
  };
  const change = (id: string) => {
    setTab(id);
    window.history.replaceState(null, '', `#${id}`);
    const el = barRef.current;
    if (el && el.getBoundingClientRect().top < 0) window.scrollTo({ top: el.offsetTop });
  };

  return (
    <PasswordGate storageKey="brandon-unlocked">
    <div className="min-h-screen bg-base">
      <SEO title="Brandon - Brand, content & positioning" description="Brand, content & positioning plan." path="/brandon" noIndex />
      <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

      {/* HERO */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">For Brandon</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08] mb-2">
              Brand, content
              <br />
              <span className="text-zinc-500">&amp; positioning.</span>
            </h1>
          </Section>
        </div>
      </section>


      <div ref={barRef} className="border-y border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-5 pb-4 -mb-10">
          <Tabs tabs={TABS} active={tab} onChange={change} />
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 right-0 z-[70] border-b border-zinc-800 bg-base/95 backdrop-blur-md transition-transform duration-300 ${
          floating ? 'translate-y-0' : '-translate-y-full'
        }`}
        aria-hidden={!floating}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-3 pb-1 -mb-8 overflow-x-auto">
          <Tabs tabs={TABS} active={tab} onChange={change} />
        </div>
      </div>

      {tab === 'data' && (
        <>
          {/* DATA */}
          <Wrap>
            <Kicker>Your data</Kicker>
            <H2 className="mb-4">Your posts above 3 x.</H2>
            <P className="mb-10 text-zinc-500 text-sm">
              {TOTAL_POSTS} Instagram posts, 30 Nov 2025 to 13 Dec 2026. Each post is measured against the 30 posts around it, so a quiet month or a big month doesn't skew it.
            </P>

            <div className="space-y-12">
              {TIERS.map((tier) => (
                <div key={tier.label}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{tier.label}</h3>
                    <span className="text-sm font-medium text-blue-400">{tier.action} - {tier.count} posts</span>
                  </div>
                  <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                    {tier.posts.map((p) => (
                      <a
                        key={p.url}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors"
                      >
                        <span className="font-display text-lg font-extrabold text-white w-14 flex-shrink-0">{p.x.toFixed(1)}x</span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-zinc-200 leading-snug">"{p.line}"</span>
                          <span className="block text-xs text-zinc-500 mt-1">
                            {p.topic} - {p.views.toLocaleString('en-AU')} views - {p.date}
                          </span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 mt-1 flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>

          <div className="gradient-line" />
          {/* BY TOPIC */}
          <Wrap>
            <Kicker>By topic</Kicker>
            <H2 className="mb-4">Your core topics.</H2>
            <P className="mb-10 text-zinc-500 text-sm">Your 7 topics with the most posts above 2 x. The top 10 posts in each.</P>
            <div className="space-y-12">
              {TOPICS.map(([t, n, h]) => (
                <div key={t} id={`topic-${slug(t)}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-white">{t}</h3>
                    <span className="text-sm font-medium text-blue-400">{n} posts - {h} above 2 x</span>
                  </div>
                  <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
                    {(TOPIC_POSTS[t] || []).map((p) => (
                      <a
                        key={p.url}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 px-5 py-4 hover:bg-white/[0.03] transition-colors"
                      >
                        <span className={`font-display text-lg font-extrabold w-14 flex-shrink-0 ${p.x >= 2 ? 'text-white' : 'text-zinc-600'}`}>{p.x.toFixed(1)}x</span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-zinc-200 leading-snug">"{p.line}"</span>
                          <span className="block text-xs text-zinc-500 mt-1">
                            {p.views.toLocaleString('en-AU')} views - {p.date}
                          </span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 mt-1 flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>

        </>
      )}
      {tab === 'steps' && (
        <>
          {/* STEPS */}
          <Wrap>
            <Kicker>Steps</Kicker>
            <H2 className="mb-10">Step 1 to 5.</H2>

            <div className="space-y-12">
              <div>
                <H3 n="01">Pull core topics that have proven to perform.</H3>
                <P className="mb-5">Your topics with the most posts above 2 x. Click one to see its posts.</P>
                <div className="rounded-2xl border border-white/10 overflow-hidden">
                  <table className="w-full text-left text-[0.95rem]">
                    <thead className="bg-white/[0.03] text-zinc-500 text-xs uppercase tracking-widest">
                      <tr>
                        <th className="px-5 py-3 font-medium">Topic</th>
                        <th className="px-5 py-3 font-medium text-right">Posts</th>
                        <th className="px-5 py-3 font-medium text-right">Above 2 x</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-zinc-300">
                      {TOPICS.map(([t, n, h]) => (
                        <tr key={t} onClick={() => goTo('data', `topic-${slug(t)}`)} className="cursor-pointer hover:bg-white/[0.03] transition-colors">
                          <td className="px-5 py-3 text-white font-medium">
                            <span className="inline-flex items-center gap-2">{t}<ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" /></span>
                          </td>
                          <td className="px-5 py-3 text-right">{n}</td>
                          <td className="px-5 py-3 text-right font-semibold text-blue-400">{h}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <H3 n="02">Select 3-4 core buckets which are of interest.</H3>
              </div>

              <div>
                <H3 n="03">List the sub-topics inside each bucket.</H3>
                <P>This doesn't mean you can't steer outside of them, but they become your guard rails.</P>
              </div>

              <div>
                <H3 n="04">Allocate weeks to types of content.</H3>
                <div className="space-y-4">
                  <Card title="Two script (High effort + high leverage)">
                    <P>This will likely be <button type="button" onClick={() => goTo('frameworks', 'fw-signature-series')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">signature series</button> / <button type="button" onClick={() => goTo('frameworks', 'fw-teach')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">Teach</button></P>
                  </Card>
                  <Card title="Two structure (Hook + dot points)">
                    <P>This will likely be <button type="button" onClick={() => goTo('frameworks', 'fw-story')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">story</button> / <button type="button" onClick={() => goTo('frameworks', 'fw-belief')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">belief</button></P>
                  </Card>
                </div>
              </div>

              <div>
                <H3 n="05">Select core environments.</H3>
                <P className="mb-6">
                  These can change, and they don't need to be set, they simply give you a foundation to come back to. The point is we just want to ensure differentiation between environments to reduce creative fatigue.
                </P>
                <p className="text-sm text-zinc-500 mb-3">This could be:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[['Belief', 'Outdoors (These can be phone)'], ['Story', 'Loungeroom (These can be phone)'], ['Teach', 'Office'], ['Signature series', 'Separate area in house']].map(([a, b]) => (
                    <button
                      type="button"
                      key={a}
                      onClick={() => goTo('frameworks', `fw-${slug(a)}`)}
                      className="text-left rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:bg-white/[0.05] hover:border-white/20 transition-colors"
                    >
                      <p className="font-display text-lg font-extrabold text-white mb-1 flex items-center justify-between">{a}<ArrowUpRight className="w-4 h-4 text-zinc-500" /></p>
                      <p className="text-zinc-400 text-sm">{b}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Wrap>

        </>
      )}
      {tab === 'frameworks' && (
        <>
          {/* FRAMEWORKS */}
          <Wrap>
            <Kicker>Step 6</Kicker>
            <H2 className="mb-10">Frameworks.</H2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div id="fw-signature-series"><Card title="Signature series (Repeatable)">
                <List
                  numbered
                  items={['Hit a core frustration / common enemy', "Take common belief > why it's wrong", 'What to do instead (Validate)', 'Unique mechanism', 'Steps']}
                />
              </Card></div>
              <div id="fw-belief"><Card title="Belief">
                <List
                  numbered
                  items={[
                    'Frustration / Aspiration',
                    <>Current belief<span className="block text-zinc-500 text-sm mt-1">Cost</span></>,
                    <>New belief<span className="block text-zinc-500 text-sm mt-1">Benefit</span></>,
                    'Reinforcer (Analogy, story, real world example, metaphor, case study, data)',
                  ]}
                />
              </Card></div>
              <div id="fw-story"><Card title="Story">
                <List numbered items={['Hook', 'Circumstance', 'Tension / conflict', 'Stakes / cost', 'Moment / realisation', 'Lesson', 'Payoff']} />
              </Card></div>
              <div id="fw-teach"><Card title="Teach">
                <List
                  numbered
                  items={[
                    'Hook (Open loop)',
                    "Explain (Expand with context - why you're qualified)",
                    'Illustrate (Metaphor, story, analogy, historic example, a vs b, draw, show, visual, data, this vs that)',
                    <>
                      Teach (What to do with the information)
                      <span className="block text-zinc-500 text-sm mt-2">Option 1: Include a mechanism and named steps</span>
                      <span className="block text-zinc-500 text-sm">Option 2: Listicle</span>
                      <span className="block text-zinc-500 text-sm">Option 3: Principle</span>
                    </>,
                  ]}
                />
              </Card></div>
            </div>
          </Wrap>

          <div className="gradient-line" />
          {/* EXERCISES */}
          <Wrap>
            <Kicker>Helpful exercises</Kicker>
            <H2 className="mb-8">Buying beliefs.</H2>
            <List
              numbered
              items={['Current beliefs the audience holds', 'Required beliefs to make a purchase', 'Reinforcer (Case study, story, data, example)']}
            />
          </Wrap>

        </>
      )}
      {tab === 'positioning' && <PositioningTen store="ae_positioning_10_brandon" barClassName="" />}

      <div className="gradient-line" />
      <Footer />
    </div>
    </PasswordGate>
  );
}
