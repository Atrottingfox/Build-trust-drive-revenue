import React from 'react';
import { Check, Copy } from 'lucide-react';
import { Tabs } from './undeniable/Bits';

/*
  The Positioning 10 (Sean, 15 Dec 2026), shared by /positioning and the client pages (/brandon).
  Moved here from pages/Positioning.tsx so both read the same pieces and example.
  The Example tab is Tom's positioning word for word as Sean wrote it on /tom (Sean, 16 Dec).
  Answers are kept in this browser only (localStorage, one key per page). Nothing is sent anywhere.
*/

export type Field = { id: string; n?: string; name: string; ask: string; rows?: number };

const FRAME: Field[] = [
  { id: 'category', name: 'Core category', ask: 'What is the category you want to own?' },
  { id: 'idea', name: 'Core idea', ask: 'What is the one big idea people need to buy into?' },
  { id: 'mechanism', name: 'Mechanism', ask: 'What makes your mechanism simpler, faster and more differentiated in the market?' },
];

const PIECES: Field[] = [
  {
    id: 'old', n: '01', name: 'Old way',
    ask: "What is your buyer doing right now that isn't working? Say it the way they would.",
  },
  {
    id: 'new', n: '02', name: 'New way',
    ask: 'What do they have once it is working? One sentence.',
  },
  {
    id: 'enemy', n: '03', name: 'Enemy',
    ask: "A what, not a specific person. Values, beliefs, enemies, groups, ideas.",
  },
  {
    id: 'core', n: '04', name: 'Core mechanism',
    ask: 'How does your method work, and what does it tell them to do first?',
  },
  {
    id: 'story', n: '05', name: 'Core metaphor / story',
    ask: "What is the core thing you can share that lets them understand it fast? Ideally both a metaphor and a story.",
    rows: 5,
  },
  {
    id: 'consequence', n: '06', name: 'Consequence',
    ask: 'What happens to them if nothing changes?',
  },
  {
    id: 'identity', n: '07', name: 'Identity shift',
    ask: "What does the buyer say about themselves afterwards? Make it an 'I am' or an 'I have'.",
  },
  {
    id: 'proof', n: '08', name: 'Objective reinforcer',
    ask: "Where in reality can we observe this? What factual, objective data shows that this is not an opinion, but that the big idea is actually something hidden in plain sight? It should obliterate objections, sell the big idea and show why now is the right time.",
  },
  {
    id: 'language', n: '09', name: 'Language',
    ask: "What are the three to five things you will say that become synonymous with your big idea?",
  },
  {
    id: 'action', n: '10', name: 'Immediate action',
    ask: 'What is the one thing they can do today?',
  },
];

/* Bonus pieces (Sean, 15 Dec). No example: Tom's page has none for these, and none is invented. */
const BONUS: Field[] = [
  { id: 'rituals', name: 'Daily rituals', ask: 'The daily rituals you preach.' },
  { id: 'hills', name: 'Core hills', ask: "The core hills you'll die on." },
  { id: 'mission', name: 'Core mission', ask: "The core mission you're out to achieve." },
];

/* Tom's positioning, word for word from the /tom Positioning tab (Sean, 16 Dec: "just like i had it written"). */
function TP({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-zinc-400 text-[1rem] leading-relaxed ${className}`}>{children}</p>;
}

function TList({ items, numbered = false }: { items: React.ReactNode[]; numbered?: boolean }) {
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

const TOM_FRAME: { id: string; name: string; title: string; text: string }[] = [
  { id: 'category', name: 'Category', title: 'Paid To Teach', text: 'Become the obvious solution to one valuable problem.' },
  { id: 'idea', name: 'Idea', title: 'The One Problem Business Model', text: '(Not sold on the name) but the idea is own a problem.' },
  { id: 'mechanism', name: 'Mechanism', title: 'The 100', text: 'One problem. One offer. 100 customers (Maybe in under 100 days)' },
];

const TOM_STEPS = [
  'Choose one specific problem.',
  'Create one offer that solves it.',
  'Use content to attract people with that problem.',
  'Sell and deliver the offer repeatedly.',
  'Reach 100 customers.',
  'Use what those customers teach you to improve and expand.',
];

const TOM: Record<string, React.ReactNode> = {
  old: <TP>Grow a big audience first, go viral, then build 1000 products and hope something eventually sells. (Your story fits into this)</TP>,
  new: <TP>Choose one valuable problem, create one clear offer and build the core business to solve it repeatedly.</TP>,
  enemy: <TP>The content trap. 10 posts per day just to get burned out and hate the things you've always loved.</TP>,
  core: (
    <>
      <TP className="mb-4">One problem &gt; one offer &gt; 100 customers. Reverse engineer the model based on their dream outcome.</TP>
      <TP className="mb-4">You together pick the goal, then reverse engineer what they need for 100 customers to get them there. With our Paid To Teach content model you'll attract people with the exact problem you solve, sell the offer, deliver the result, and improve it through repetition.</TP>
      <TP>Content has one job: attract people with the exact problem your offer solves.</TP>
    </>
  ),
  story: (
    <>
      <TP className="mb-4 text-zinc-500">(Build this as you wish just use this quick example as reference)</TP>
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-7 space-y-4">
        <TP>Think of building your business like building a home.</TP>
        <TP>Often people build the entire house so it looks impressive from the outside. Unknowingly, I did the exact same thing - I built a personal brand, grew a large audience, and created multiple offers.</TP>
        <TP>From the outside, it looked like a solid business, But every month I had to start again from scratch and hope the algorithm didn't shit the bed. I tried to create a new offer every week, on systems that weren't connected and growth turned me into a full time creator for 50 hours per week</TP>
        <TP>Finally I broke. Which was when I realised I needed a better foundation. I needed to build it one brick at a time. Which is why we now run the one problem business model. So if I started again now - this is what I'd do.</TP>
        <TP>I'd start with one painful problem. Build one offer around it. Sell it, deliver it, and prove it works.</TP>
        <TP>Then build on top of what is proven.</TP>
        <TP>That is how I went from being a creator, to a business owner.</TP>
        <TP>With something that didn't just look good from the outside but a business that was built by design to serve one clear person.</TP>
      </div>
    </>
  ),
  consequence: <TP>Or - if you do not own one valuable problem, your audience - content and offers will keep resetting around whatever the algorithm rewards next.</TP>,
  identity: <TP>From scattered creator to owner of a one problem business owner. Aka - 'I have a one problem business' / I am 'paid to teach'</TP>,
  proof: (
    <>
      <TP className="mb-4">Show evidence and point to authorities. Biggest creators in the world. "This is what everybody misses" Create Youtube videos explicitly to shift the beliefs of what everyone's missing from the biggest businesses in the world and borrow their authority. Case study up.</TP>
      <TP className="mb-6">Option - use Taki as an example and pair as friend.</TP>
      <p className="text-sm font-semibold text-zinc-300 uppercase tracking-widest mb-4">Objection breakers</p>
      <TList
        items={[
          'Do your maths live and tie into outcome',
          'Show supply/demand as to why we only want 100',
          'Positioning (this vs that benefits with examples everyone knows)',
          'Delivery simplicity (Lifestyle benefits)',
          'Pricing (Why it works + math)',
          'Objections (map all objections into core beliefs)',
          'Craft Testimonials around the one big idea',
          "Repeatability - it's bottomless. Reinforcers of your big idea are everywhere. You just have to own it.",
        ]}
      />
      <TP className="mt-6">Current students are just plucked to become proof of people turning specific expertise into paid offers, workshops, cohorts, and products.</TP>
    </>
  ),
  language: (
    <TList
      items={[
        "'What's your one problem?'",
        "'How many customers you at?'",
        "'Get to 100'",
        "'All you need is 100'",
        "'One problem. One offer. 100 customers'",
      ]}
    />
  ),
  action: <TP>Choose one problem, write one offer, and sell it to the first 10 customers before creating anything else.</TP>,
};

const TOP: Field[] = FRAME;
const ALL: Field[] = [...TOP, ...PIECES, ...BONUS];

const TABS = [
  { id: 'pieces', label: 'Foundation' },
  { id: 'tom', label: 'Example' },
  { id: 'yours', label: 'Write your own' },
];

type Answers = Record<string, string>;

function load(store: string): Answers {
  try {
    const raw = localStorage.getItem(store);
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

export function PositioningTen({
  store = 'ae_positioning_10',
  barClassName = 'border-y border-zinc-800',
}: {
  store?: string;
  barClassName?: string;
}) {
  const [tab, setTab] = React.useState('pieces');
  const [answers, setAnswers] = React.useState<Answers>(() => load(store));
  const [copied, setCopied] = React.useState(false);

  const set = (id: string, v: string) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: v };
      try { localStorage.setItem(store, JSON.stringify(next)); } catch { /* private mode: keep in memory */ }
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
    <>
      <div className={barClassName}>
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
            <TP className="mb-10 text-zinc-500">This was a worked example built live in 20 minutes. Use it simply as a reference for the principles of both anchoring a market position and to translate that into messaging.</TP>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {TOM_FRAME.map((f) => (
                <div key={f.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">{f.name}</p>
                  <p className="font-display text-xl font-extrabold text-white mb-2">{f.title}</p>
                  <TP>{f.text}</TP>
                </div>
              ))}
            </div>
            <div className="mb-14">
              <TList numbered items={TOM_STEPS} />
            </div>
            <ol className="divide-y divide-zinc-800">
              {PIECES.map((f) => (
                <li key={f.id} className="flex items-baseline gap-3 py-5">
                  <Num n={f.n} />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl font-extrabold text-white leading-tight mb-2">{f.name}</p>
                    {TOM[f.id]}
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

    </>
  );
}
