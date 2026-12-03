import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Tabs } from '../components/undeniable/Bits';
import PasswordGate from '../components/PasswordGate';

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

/* ---------------- Tom's data (Sandcastles, 481 Instagram posts, 2 Dec 2025 to 30 Nov 2026).
   Each post is measured against the 30 posts around it (rolling baseline). ---------------- */

type Post = { x: number; views: number; date: string; topic: string; line: string; url: string };

const TIERS: { label: string; action: string; count: number; posts: Post[] }[] = [
  {
    label: '10 x above baseline',
    action: 'Repurpose first',
    count: 5,
    posts: [
      { x: 18.6, views: 296823, date: '27 Jul', topic: 'De-influencing the guru industry', line: "Don't feel bad if chasing your dreams actually requires work.", url: 'https://www.instagram.com/reel/DbSc8tGTSbo/' },
      { x: 14.0, views: 238912, date: '15 Mar', topic: 'Goal setting and focus', line: 'Where could you be six months from today?', url: 'https://www.instagram.com/reel/DV52N1JE4sb/' },
      { x: 12.0, views: 213844, date: '1 Jan', topic: 'Your journey and backstory', line: "If 2026 becomes the year you finally start chasing your own dream, trust me, it's worth it", url: 'https://www.instagram.com/reel/DS9kETbk1Pl/' },
      { x: 11.7, views: 194746, date: '13 Jan', topic: 'Packaging, production and writing', line: 'Packaging > everything.', url: 'https://www.instagram.com/reel/DTbtDNsk4YF/' },
      { x: 11.5, views: 166666, date: '30 Apr', topic: 'Audience targeting', line: 'Speak at the level of your audiences pain.', url: 'https://www.instagram.com/reel/DXwWNElzVaf/' },
    ],
  },
  {
    label: '5 x above baseline',
    action: 'Repurpose second',
    count: 10,
    posts: [
      { x: 9.7, views: 165834, date: '6 Apr', topic: 'Money mindset and ambition', line: 'I firmly believe there is a greater ROI in renting in a wealthy suburb vs buying a home in a shitty suburb.', url: 'https://www.instagram.com/reel/DWzkLpqkxoa/' },
      { x: 8.9, views: 99001, date: '23 Sep', topic: 'Low prep formats and systems', line: "It's 2.5 hours after lunch", url: 'https://www.instagram.com/reel/DdolTojhkoB/' },
      { x: 7.9, views: 130647, date: '29 Mar', topic: 'Revenue goal maths', line: "If you want to figure out your exact numbers, based on your exact offer, I've built a free tool...", url: 'https://www.instagram.com/reel/DWd2Arvk3rc/' },
      { x: 7.5, views: 126565, date: '15 Jun', topic: 'Milestones and life moments', line: 'In case any of you are looking to get yourselves something special', url: 'https://www.instagram.com/reel/DZmr8NhTKk4/' },
      { x: 7.1, views: 56658, date: '13 Oct', topic: 'Conversion psychology', line: 'I paid $20,000 for this photo', url: 'https://www.instagram.com/reel/Dec8HLShPod/' },
      { x: 6.1, views: 114453, date: '2 Dec 25', topic: 'Money mindset and ambition', line: 'Never settle.', url: 'https://www.instagram.com/reel/DRxhIG3k-T7/' },
      { x: 5.7, views: 109841, date: '10 Apr', topic: 'Packaging, production and writing', line: 'Prioritize the stuff that moved the needle', url: 'https://www.instagram.com/reel/DW7zkJoE1OS/' },
      { x: 5.4, views: 104348, date: '7 Mar', topic: 'Tracking your numbers', line: 'If you want our help using the system we and our students use to track, understand & utilize your numbers...', url: 'https://www.instagram.com/reel/DVlHB0SE5rJ/' },
      { x: 5.3, views: 41455, date: '11 Oct', topic: 'Money mindset and ambition', line: "Make sure you actually enjoy the journey whilst you're on the way there.", url: 'https://www.instagram.com/reel/DeWFnL8BX6S/' },
      { x: 5.0, views: 52551, date: '9 Nov', topic: 'Content to sales system', line: 'How to use your ig profile', url: 'https://www.instagram.com/reel/Dff_pPZBabw/' },
    ],
  },
  {
    label: '3 x above baseline',
    action: 'Repurpose third',
    count: 6,
    posts: [
      { x: 4.0, views: 38424, date: '15 Nov', topic: 'Personality over topic', line: 'Your unique advantage is you', url: 'https://www.instagram.com/reel/DfxfyZFqrii/' },
      { x: 3.9, views: 70152, date: '18 Apr', topic: 'Revenue goal maths', line: 'What is your idealistic hourly rate?', url: 'https://www.instagram.com/reel/DXRZEXGk7G2/' },
      { x: 3.5, views: 32190, date: '20 Nov', topic: 'Money mindset and ambition', line: "Not the advice I'd give everyone, but to some of you, it's definitely worth it.", url: 'https://www.instagram.com/reel/Df-kbEBz-i8/' },
      { x: 3.3, views: 57520, date: '19 Apr', topic: 'Coaching and workshop delivery', line: 'Comment "Build" if you want to join Time to Build', url: 'https://www.instagram.com/reel/DXUDAXZE9yS/' },
      { x: 3.2, views: 51361, date: '5 Apr', topic: 'Time, energy and team', line: "A part of me still doesn't believe in myself", url: 'https://www.instagram.com/reel/DWv7xMVE7gz/' },
      { x: 3.2, views: 44150, date: '1 Jul', topic: 'Long game patience', line: "You're on the right path, you just haven't been on it long enough yet", url: 'https://www.instagram.com/reel/DaPsy2yz3Hi/' },
    ],
  },
];

const TOPICS: [string, number, string][] = [
  ['Revenue goal maths', 9, '78%'],
  ['Packaging, production and writing', 10, '30%'],
  ['Money mindset and ambition', 31, '29%'],
  ['Milestones and life moments', 15, '27%'],
  ['Audience targeting', 9, '22%'],
  ['Your journey and backstory', 14, '21%'],
  ['Views vs revenue', 10, '20%'],
];

const TABS = [
  { id: 'youtube', label: 'YouTube' },
  { id: 'shortform', label: 'Short form' },
  { id: 'data', label: 'Your data' },
  { id: 'steps', label: 'Steps' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'vsl', label: 'VSL' },
];

export default function TomPlan() {
  const ids = TABS.map((t) => t.id);
  const fromHash = () => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return ids.includes(h) ? h : 'youtube';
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
  const change = (id: string) => {
    setTab(id);
    window.history.replaceState(null, '', `#${id}`);
    const el = barRef.current;
    if (el && el.getBoundingClientRect().top < 0) window.scrollTo({ top: el.offsetTop });
  };

  return (
    <PasswordGate storageKey="tom-unlocked">
    <div className="min-h-screen bg-base">
      <SEO title="Tom - YouTube, short form and VSL" description="YouTube, short form and VSL plan." path="/tom" noIndex />
      <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

      {/* HERO */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Section>
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">For Tom</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08] mb-2">
              YouTube, short form
              <br />
              <span className="text-zinc-500">and VSL.</span>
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

      {tab === 'youtube' && (
        <>
          {/* YOUTUBE */}
          <Wrap>
            <Kicker>YouTube</Kicker>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
              {['2 x Podcasts on one day', '2 x Client breakdowns / Masterclasses on one day'].map((t) => (
                <div key={t} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-7">
                  <p className="font-display text-2xl md:text-[1.7rem] font-extrabold text-white leading-tight">{t}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14">
              {[['Week 1', 'Masterclass'], ['Week 2', 'Podcast'], ['Week 3', 'Client breakdown'], ['Week 4', 'Podcast']].map(([w, t]) => (
                <div key={w} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 md:p-6">
                  <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-3">{w}</p>
                  <p className="font-display text-xl font-extrabold text-white leading-tight">{t}</p>
                </div>
              ))}
            </div>

            <p className="font-display text-2xl md:text-3xl font-extrabold text-white mb-6">Work required per format:</p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <Card title="For each podcast">
                <List items={['1 x core purpose', '1 x specific topic', "1 x named person you're speaking to", '1 x specific belief that you want to shift']} />
              </Card>
              <Card title="For each Masterclass">
                <List numbered items={['Current circumstance / frustration', "What they've been told", "Why it's wrong", 'What they need to do instead']} />
              </Card>
              <Card title="For each Client breakdown">
                <List items={['Specific frustration', 'Specific aspiration']} />
              </Card>
            </div>
          </Wrap>

        </>
      )}
      {tab === 'shortform' && (
        <>
          {/* SHORT FORM */}
          <Wrap>
            <Kicker>Short form</Kicker>
            <H2 className="mb-6">One week scripted. One week structured.</H2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
              <Card title="One week scripted">
                <P>Time in curating and crafting.</P>
              </Card>
              <Card title="One week structured">
                <P>Time capturing.</P>
              </Card>
            </div>

            <H3>Use data</H3>
            <P className="mb-6">Pull best performing topics specifically from content which has performed above baseline.</P>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-16">
              {([['10', 'Repurpose first', 5], ['5', 'Repurpose second', 10], ['3', 'Repurpose third', 6], ['1.5', '', 90]] as [string, string, number][]).map(([x, act, n]) => (
                <div key={x} className={`rounded-2xl border p-5 md:p-6 flex flex-col ${act ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-800/60 bg-transparent'}`}>
                  <p className={`font-display text-4xl md:text-5xl font-extrabold tracking-[-0.03em] leading-none ${act ? 'text-white' : 'text-zinc-500'}`}>
                    {x}<span className="text-blue-400">x</span>
                  </p>
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mt-3">above baseline</p>
                  <p className={`font-display text-base md:text-lg font-extrabold mt-5 min-h-[1.75rem] whitespace-nowrap ${act ? 'text-blue-400' : 'text-zinc-600'}`}>{act || '\u00a0'}</p>
                  <div className="mt-auto pt-4 border-t border-zinc-800">
                    {act ? (
                      <button type="button" onClick={() => change('data')} className="text-sm text-zinc-300 hover:text-white text-left">
                        <span className="font-semibold text-white">{n}</span> of your posts <span className="text-blue-400">&rarr;</span>
                      </button>
                    ) : (
                      <p className="text-sm text-zinc-500"><span className="font-semibold text-zinc-300">{n}</span> of your posts</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <H3>Anything above a 3 x - Repurpose as a testing ground</H3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {[
                ['Hook', 'Take the hook structure and try it again with a different topic.'],
                ['Topic', 'Take the topic and try it again with a different hook.'],
                ['Angle', 'Take the angle and try it with a different format (Story, belief, teach, demonstrate).'],
              ].map(([k, t], i) => (
                <div key={k} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-display text-sm font-extrabold text-blue-400">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">{k}</span>
                  </div>
                  <p className="text-zinc-200 text-[1rem] leading-relaxed">{t}</p>
                </div>
              ))}
            </div>
          </Wrap>

        </>
      )}
      {tab === 'data' && (
        <>
          {/* DATA */}
          <Wrap>
            <Kicker>Your data</Kicker>
            <H2 className="mb-4">Your posts above 3 x.</H2>
            <P className="mb-10 text-zinc-500 text-sm">
              481 Instagram posts, 2 Dec 2025 to 30 Nov 2026. Each post is measured against the 30 posts around it, so a quiet month or a big month doesn't skew it.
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
                <P className="mb-5">Your topics with the most posts above 2 x.</P>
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
                        <tr key={t}>
                          <td className="px-5 py-3 text-white font-medium">{t}</td>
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
                    <P>This will likely be signature series / Teach</P>
                  </Card>
                  <Card title="Two structure (Hook + dot points)">
                    <P>This will likely be story / belief</P>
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
                    <div key={a} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                      <p className="font-display text-lg font-extrabold text-white mb-1">{a}</p>
                      <p className="text-zinc-400 text-sm">{b}</p>
                    </div>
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
              <Card title="Signature series (Repeatable)">
                <List
                  numbered
                  items={['Hit a core frustration / common enemy', "Take common belief > why it's wrong", 'What to do instead (Validate)', 'Unique mechanism', 'Steps']}
                />
              </Card>
              <Card title="Belief">
                <List
                  numbered
                  items={[
                    'Frustration / Aspiration',
                    <>Current belief<span className="block text-zinc-500 text-sm mt-1">Cost</span></>,
                    <>New belief<span className="block text-zinc-500 text-sm mt-1">Benefit</span></>,
                    'Reinforcer (Analogy, story, real world example, metaphor, case study, data)',
                  ]}
                />
              </Card>
              <Card title="Story">
                <List numbered items={['Hook', 'Circumstance', 'Tension / conflict', 'Stakes / cost', 'Moment / realisation', 'Lesson', 'Payoff']} />
              </Card>
              <Card title="Teach">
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
              </Card>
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
      {tab === 'vsl' && (
        <>
          {/* VSL */}
          <Wrap>
            <Kicker>VSL</Kicker>
            <H2 className="mb-3">This is ripped straight from Jeremy Haynes video</H2>
            <P className="mb-10 text-zinc-500">Aim for 2 to 3 minutes. Hook and CTA 10 to 30 seconds each, every other step 20 to 50 seconds.</P>
            <div className="space-y-8">
              {[
                  ["Hook", "Hook them straight away, or the retention graph falls off a cliff. Tax example: CPAs and bookkeepers aren't what you need to lower your tax, a tax strategist is."],
                  ["Credibility", "Who you are, and why you're the person to help with the thing you just hooked them on. Show the proof if you've got it, he pulls up his Stripe on camera. Keep it short, then get straight past it."],
                  ["Big picture", "Sell them on the big picture. Something that feels like a third party fact everyone agrees with, a hidden fact they didn't know, so they go 'wow, that actually makes sense'. Tax example: the government taxes you less when your money goes where they want it to go, like charity, energy, real estate."],
                  ["How you help", "How you get them the help to actually take part in that big picture. Tax example: we look at this year and past years, every asset you've got or want to get, and find the legal loopholes."],
                  ["Reasons and justifications", "Turn them into a salesperson. Give them one liners they can take home to their wife or their business partner and win the argument with. Build them off the big picture, and skip the common ones everyone's heard. Tax example: you owe the IRS a million, put that million into tax strategies instead, and it goes into your net worth with some cash flow."],
                  ["Urgency", "Real urgency reasons, pulled from the real world the same way as the big picture. Tax example: the tax code changes with elections, the loopholes there now might be gone next year. Golf cart example: if it's in stock it ships in days, custom takes 6 to 12 weeks, plus customs delays."],
                  ["Who it's for", "Describe the ideal client, then who you don't want. A bit of qualifying for the people who stay to the end."],
                  ["CTA", "One final action. Fill out the application below. Give them a reason not to lie, it decides whether you'll work with them, so answer it accurately."],
                ].map(([t, d], i) => (
                <div key={t}>
                  <H3 n={String(i + 1).padStart(2, '0')}>{t}</H3>
                  <P>{d}</P>
                </div>
              ))}
            </div>
            <div className="mt-16"><H3>After it's live</H3></div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card title="Shooting it">
                <P>Your iPhone is fine. No need for multiple angles. If you struggle to flow through the 8 steps, use a deck or a teleprompter. Jump cuts and captions on it.</P>
              </Card>
              <Card title="The two numbers">
                <P>Play rate and engagement rate. Aim for about 50% each. Wait until you've got a couple hundred plays before you change anything.</P>
              </Card>
              <Card title="If they drop at the start">
                <P>If the graph drops hard at the start and the rest looks good, fix the opening only. Don't change everything after it.</P>
              </Card>
              <Card title="Low play rate">
                <P>The more info you put on the page around it, the lower the play rate. If you've tried everything, break the 8 steps out as sections on the page instead.</P>
              </Card>
              <Card title="Chapters">
                <P>Chapter the video. People scrub through anyway, so let them jump to the part they care about.</P>
              </Card>
            </div>
          </Wrap>

        </>
      )}

      <div className="gradient-line" />
      <Footer />
    </div>
    </PasswordGate>
  );
}
