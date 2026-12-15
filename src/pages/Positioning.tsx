import React from 'react';
import { Check, Copy } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import PasswordGate from '../components/PasswordGate';
import { Tabs } from '../components/undeniable/Bits';

/*
  The Positioning 10 (Sean, 15 Dec 2026). The positioning tab of /tom, pulled out as an
  exercise anyone can run: the same frame (category, idea, mechanism), the same ten pieces,
  the same core statement shape, with a short example and a box to fill in your own.

  The example throughout is Tom's positioning, in the words on /tom (Sean, 15 Dec: use Tom
  as the example). The story example is a short cut of his, on purpose.

  Answers are kept in this browser only (localStorage). Nothing is sent anywhere.
*/

type Field = { id: string; n?: string; name: string; ask: string; example: string; rows?: number };

const FRAME: Field[] = [
  { id: 'category', name: 'Core category', ask: 'What is the category you want to own? Two to five words.', example: "Paid To Teach. Become the obvious solution to one valuable problem." },
  { id: 'idea', name: 'Core idea', ask: 'What is the one idea you want a buyer to repeat?', example: "The One Problem Business Model. Own a problem." },
  { id: 'mechanism', name: 'Mechanism', ask: 'What is the name of your method, in a few words?', example: "The 100. One problem. One offer. 100 customers." },
];

const PIECES: Field[] = [
  {
    id: 'old', n: '01', name: 'Old way',
    ask: "What is your buyer doing right now that isn't working? Say it the way they would.",
    example: "Grow a big audience first, go viral, then build 1000 products and hope something eventually sells.",
  },
  {
    id: 'new', n: '02', name: 'New way',
    ask: 'What do they have once it is working? One sentence.',
    example: "Choose one valuable problem, create one clear offer and build the core business to solve it repeatedly.",
  },
  {
    id: 'enemy', n: '03', name: 'Enemy',
    ask: "A what, not a specific person. Values, beliefs, enemies, groups, ideas.",
    example: "The content trap. 10 posts per day just to get burned out and hate the things you've always loved.",
  },
  {
    id: 'core', n: '04', name: 'Core mechanism',
    ask: 'How does your method work, and what does it tell them to do first?',
    example: "One problem > one offer > 100 customers. Reverse engineer the model based on their dream outcome. Content has one job: attract people with the exact problem your offer solves.",
  },
  {
    id: 'story', n: '05', name: 'Core metaphor / story',
    ask: "What is the core thing you can share that lets them understand it fast? Ideally both a metaphor and a story.",
    example: "Think of building your business like building a home. Often people build the entire house so it looks impressive from the outside. I needed to build it one brick at a time. I'd start with one painful problem. Build one offer around it. Sell it, deliver it, and prove it works. Then build on top of what is proven.",
    rows: 5,
  },
  {
    id: 'consequence', n: '06', name: 'Consequence',
    ask: 'What happens to them if nothing changes?',
    example: "If you do not own one valuable problem, your audience, content and offers will keep resetting around whatever the algorithm rewards next.",
  },
  {
    id: 'identity', n: '07', name: 'Identity shift',
    ask: "What does the buyer say about themselves afterwards? Make it an 'I am' or an 'I have'.",
    example: "From scattered creator to owner of a one problem business. 'I have a one problem business.' 'I am paid to teach.'",
  },
  {
    id: 'proof', n: '08', name: 'Proof',
    ask: "Where in reality can we observe this? What factual, objective data shows that this is not an opinion, but something hidden in plain sight?",
    example: "Current students become proof of people turning specific expertise into paid offers, workshops, cohorts, and products.",
  },
  {
    id: 'language', n: '09', name: 'Language',
    ask: "What are the three to five things you will say that become synonymous with your big idea?",
    example: "'What's your one problem?' 'How many customers you at?' 'Get to 100.' 'One problem. One offer. 100 customers.'",
  },
  {
    id: 'action', n: '10', name: 'Immediate action',
    ask: 'What is the one thing they can do today?',
    example: "Choose one problem, write one offer, and sell it to the first 10 customers before creating anything else.",
  },
];

const STATEMENT: Field = {
  id: 'statement',
  name: 'Core statement',
  ask: "One sentence that says it all: You don't need [the old way]. You need [your mechanism].",
  example: "You don't need a bigger audience. You need one problem, one offer, and your first 100 customers.",
  rows: 4,
};

/* Bonus pieces (Sean, 15 Dec). No example yet: Tom's page has none for these, and none is invented. */
const BONUS: Field[] = [
  { id: 'rituals', name: 'Daily rituals', ask: 'The daily rituals you preach.', example: '' },
  { id: 'hills', name: 'Core hills', ask: "The core hills you'll die on.", example: '' },
  { id: 'mission', name: 'Core mission', ask: "The core mission you're out to achieve.", example: '' },
];

const TOP: Field[] = [...FRAME, STATEMENT];
const ALL: Field[] = [...TOP, ...PIECES, ...BONUS];

const TABS = [
  { id: 'pieces', label: 'The 10 pieces' },
  { id: 'tom', label: 'Example' },
  { id: 'yours', label: 'Write your own' },
];
const STORE = 'ae_positioning_10';

type Answers = Record<string, string>;

function load(): Answers {
  try {
    const raw = localStorage.getItem(STORE);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? (parsed as Answers) : {};
  } catch {
    return {};
  }
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-blue-400 uppercase tracking-widest mb-4">{children}</p>;
}

function Wrap({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">{children}</div>
    </section>
  );
}

function Num({ n }: { n?: string }) {
  return <span className="font-display text-xl font-extrabold text-blue-400 min-w-[2rem] flex-shrink-0">{n}</span>;
}

export default function Positioning() {
  const [tab, setTab] = React.useState('pieces');
  const [answers, setAnswers] = React.useState<Answers>(load);
  const [copied, setCopied] = React.useState(false);

  const set = (id: string, v: string) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: v };
      try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* private mode: keep in memory */ }
      return next;
    });
  };

  const filled = ALL.filter((f) => (answers[f.id] ?? '').trim()).length;

  const copy = async () => {
    const text = ALL.map((f) => `${f.n ? `${f.n} ` : ''}${f.name}\n${(answers[f.id] ?? '').trim() || '(blank)'}`).join('\n\n');
    try {
      await navigator.clipboard.writeText(`My positioning\n\n${text}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: nothing to do */ }
  };

  return (
    <PasswordGate password="scale" ignoreCase storageKey="positioning-unlocked">
      <div className="min-h-screen bg-base">
        <SEO title="The Positioning 10" description="The ten pieces of positioning." path="/positioning" noIndex />
        <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

        <section className="pt-32 pb-10 md:pt-40 md:pb-12">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">The Authority Engine</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08]">
              Positioning.
              <br />
              <span className="text-zinc-500">The 10 pieces.</span>
            </h1>
          </div>
        </section>

        <div className="border-y border-zinc-800">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 pt-5 pb-4 -mb-10">
            <Tabs tabs={TABS} active={tab} onChange={setTab} />
          </div>
        </div>

        {tab === 'pieces' && (
          <Wrap>
            <Kicker>Start here</Kicker>
            <ul className="divide-y divide-zinc-800 border-b border-zinc-800 mb-12">
              {TOP.map((f) => (
                <li key={f.id} className="py-5">
                  <p className="font-display text-xl font-extrabold text-white leading-tight mb-1">{f.name}</p>
                  <p className="text-zinc-400 text-[1rem] leading-relaxed">{f.ask}</p>
                </li>
              ))}
            </ul>
            <Kicker>The 10 pieces</Kicker>
            <ol className="divide-y divide-zinc-800">
              {PIECES.map((f) => (
                <li key={f.id} className="flex items-baseline gap-3 py-5">
                  <Num n={f.n} />
                  <div>
                    <p className="font-display text-xl font-extrabold text-white leading-tight mb-1">{f.name}</p>
                    <p className="text-zinc-400 text-[1rem] leading-relaxed">{f.ask}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-12">
              <Kicker>Bonus</Kicker>
              <ul className="divide-y divide-zinc-800 border-t border-zinc-800">
                {BONUS.map((f) => (
                  <li key={f.id} className="py-5">
                    <p className="font-display text-xl font-extrabold text-white leading-tight mb-1">{f.name}</p>
                    <p className="text-zinc-400 text-[1rem] leading-relaxed">{f.ask}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Wrap>
        )}

        {tab === 'tom' && (
          <Wrap>
            <Kicker>Example</Kicker>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.1] mb-10">{STATEMENT.example}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {FRAME.map((f) => (
                <div key={f.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">{f.name}</p>
                  <p className="text-zinc-300 text-[1rem] leading-relaxed">{f.example}</p>
                </div>
              ))}
            </div>
            <ol className="divide-y divide-zinc-800">
              {PIECES.map((f) => (
                <li key={f.id} className="flex items-baseline gap-3 py-5">
                  <Num n={f.n} />
                  <div>
                    <p className="font-display text-xl font-extrabold text-white leading-tight mb-1">{f.name}</p>
                    <p className="text-zinc-400 text-[1rem] leading-relaxed">{f.example}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Wrap>
        )}

        {tab === 'yours' && (
          <Wrap>
            <div className="space-y-8">
              {ALL.map((f) => (
                <label key={f.id} className="block">
                  <span className="flex items-baseline gap-3 mb-1">
                    {f.n && <Num n={f.n} />}
                    <span className="font-display text-xl font-extrabold text-white leading-tight">{f.name}</span>
                  </span>
                  <span className="block text-zinc-500 text-sm leading-relaxed mb-3">{f.ask}</span>
                  <textarea
                    value={answers[f.id] ?? ''}
                    onChange={(e) => set(f.id, e.target.value)}
                    rows={f.rows ?? 3}
                    className="w-full px-4 py-3 bg-elevated border border-zinc-800 rounded-lg text-white text-[16px] leading-relaxed focus:outline-none focus:border-zinc-600 transition-colors resize-y"
                  />
                </label>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={copy}
                className="btn-shine inline-flex items-center justify-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-[15px] font-semibold hover:bg-zinc-100 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy my answers'}
              </button>
              <p className="text-zinc-500 text-sm">{filled} of {ALL.length} filled. Saved in this browser only.</p>
            </div>
          </Wrap>
        )}

        <div className="gradient-line" />
        <Footer />
      </div>
    </PasswordGate>
  );
}
