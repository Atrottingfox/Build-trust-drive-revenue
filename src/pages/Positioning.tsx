import React from 'react';
import { Check, Copy } from 'lucide-react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import PasswordGate from '../components/PasswordGate';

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
  { id: 'category', name: 'Category', ask: 'What is the category you want to own? Two to five words.', example: "Paid To Teach. Become the obvious solution to one valuable problem." },
  { id: 'idea', name: 'Idea', ask: 'What is the one idea you want a buyer to repeat?', example: "The One Problem Business Model. Own a problem." },
  { id: 'mechanism', name: 'Mechanism', ask: 'What is the name of your method?', example: "The 100. One problem. One offer. 100 customers." },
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
    ask: 'What one belief or habit do you stand against? A what, never a who.',
    example: "The content trap. 10 posts per day just to get burned out and hate the things you've always loved.",
  },
  {
    id: 'core', n: '04', name: 'Core mechanism',
    ask: 'How does your method work, and what does it tell them to do first?',
    example: "One problem > one offer > 100 customers. Reverse engineer the model based on their dream outcome. Content has one job: attract people with the exact problem your offer solves.",
  },
  {
    id: 'story', n: '05', name: 'Core metaphor / story',
    ask: 'What one picture or real moment makes the method obvious? Keep it short. Only details you can confirm.',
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
    ask: "What does the buyer say about themselves afterwards? Start with 'I have' or 'I am'.",
    example: "From scattered creator to owner of a one problem business. 'I have a one problem business.' 'I am paid to teach.'",
  },
  {
    id: 'proof', n: '08', name: 'Proof',
    ask: 'What backs all of this? Only claims you can point to a source for.',
    example: "Current students become proof of people turning specific expertise into paid offers, workshops, cohorts, and products.",
  },
  {
    id: 'language', n: '09', name: 'Language',
    ask: 'Which three to five phrases do you repeat everywhere?',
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
  ask: "You don't need [the old way]. You need [your mechanism].",
  example: "You don't need a bigger audience. You need one problem, one offer, and your first 100 customers.",
  rows: 4,
};

const ALL: Field[] = [...FRAME, ...PIECES, STATEMENT];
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
    <section className="py-14 md:py-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">{children}</div>
    </section>
  );
}

function Piece({ f, value, onChange }: { f: Field; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <div className="flex items-baseline gap-3 mb-2">
        {f.n && <span className="font-display text-xl font-extrabold text-blue-400">{f.n}</span>}
        <h3 className="font-display text-xl md:text-2xl font-extrabold text-white leading-tight">{f.name}</h3>
      </div>
      <p className="text-zinc-300 text-[1rem] leading-relaxed mb-4">{f.ask}</p>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-5 py-4 mb-3">
        <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-1.5">Tom's example</p>
        <p className="text-zinc-400 text-[1rem] leading-relaxed">{f.example}</p>
      </div>
      <label className="block">
        <span className="sr-only">Your {f.name.toLowerCase()}</span>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={f.rows ?? 3}
          placeholder="Yours"
          className="w-full px-4 py-3 bg-elevated border border-zinc-800 rounded-lg text-white text-[16px] leading-relaxed placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors resize-y"
        />
      </label>
    </div>
  );
}

export default function Positioning() {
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

  const clear = () => {
    setAnswers({});
    try { localStorage.removeItem(STORE); } catch { /* nothing stored */ }
  };

  return (
    <PasswordGate password="scale" ignoreCase storageKey="positioning-unlocked">
      <div className="min-h-screen bg-base">
        <SEO title="The Positioning 10" description="Ten pieces of positioning, with an example and a place to write your own." path="/positioning" noIndex />
        <div className="fixed top-0 left-0 right-0 z-[60] gradient-border-top" />

        <section className="pt-32 pb-10 md:pt-40 md:pb-14">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="accent-line mb-8" />
            <p className="text-sm font-medium text-zinc-500 uppercase tracking-widest mb-5">The Authority Engine</p>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-white leading-[1.08] mb-6">
              Positioning.
              <br />
              <span className="text-zinc-500">The 10 pieces.</span>
            </h1>
            <p className="text-zinc-400 text-[1.05rem] leading-relaxed max-w-xl">
              One or two sentences each, in your own words. The example throughout is Tom's. Read it, then write yours underneath. If you can't back it, leave it blank.
            </p>
          </div>
        </section>

        <div className="gradient-line" />
        <Wrap>
          <Kicker>Start here</Kicker>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08] mb-10">Name it first.</h2>
          <div className="space-y-10">
            {FRAME.map((f) => (
              <Piece key={f.id} f={{ ...f, rows: 2 }} value={answers[f.id] ?? ''} onChange={(v) => set(f.id, v)} />
            ))}
          </div>
        </Wrap>

        <div className="gradient-line" />
        <Wrap>
          <Kicker>The 10 pieces</Kicker>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08] mb-10">Work through them in order.</h2>
          <div className="space-y-12">
            {PIECES.map((f) => (
              <Piece key={f.id} f={f} value={answers[f.id] ?? ''} onChange={(v) => set(f.id, v)} />
            ))}
          </div>
        </Wrap>

        <div className="gradient-line" />
        <Wrap>
          <Kicker>Finish here</Kicker>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-[-0.025em] text-white leading-[1.08] mb-10">Say it in one breath.</h2>
          <Piece f={STATEMENT} value={answers[STATEMENT.id] ?? ''} onChange={(v) => set(STATEMENT.id, v)} />

          <div className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-7">
            <p className="font-display text-xl font-extrabold text-white mb-1">{filled} of {ALL.length} filled.</p>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">Your answers are saved in this browser only. Copy them to send or paste somewhere you keep.</p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copy}
                className="btn-shine inline-flex items-center justify-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-[15px] font-semibold hover:bg-zinc-100 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy my answers'}
              </button>
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-full text-[15px] font-semibold text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-600 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        </Wrap>

        <div className="gradient-line" />
        <Footer />
      </div>
    </PasswordGate>
  );
}
