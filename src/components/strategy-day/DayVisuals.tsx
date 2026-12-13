import React, { useEffect, useState } from 'react';

/* The moving pictures for the Strategy Day steps: Audit, Brand, Avatar, Content
   (Sean, 11 Dec: "typically it's audit, brand, avatar, content"). Used on /strategyday and /brandday. */

/* Sean, 11 Dec: "dynamic ... flipping through pages". Real worksheet pages, answers blurred. */
export const BRAND_PAGES: [string, string][] = [
  ['/strategy-day/wb-cover.jpg', 'Brand'],
  ['/strategy-day/wb-voice.jpg', 'Your brand voice'],
  ['/strategy-day/wb-against.jpg', 'For and against'],
];
export const AVATAR_PAGES: [string, string][] = [
  ['/strategy-day/wb-avatar.jpg', 'Your avatar'],
  ['/strategy-day/wb-behave.jpg', 'How they behave'],
];

export function PageDeck({ pages }: { pages: [string, string][] }) {
  const DECK = pages;
  const [on, setOn] = useState(0);
  const [prev, setPrev] = useState(-1);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setOn((n) => { setPrev(n); return (n + 1) % DECK.length; }), 2400);
    return () => window.clearInterval(t);
  }, [DECK.length]);
  return (
    <div>
      <div className="relative aspect-[1800/1013] [perspective:1600px]">
        {DECK.map(([src, name], i) => {
          const d = (i - on + DECK.length) % DECK.length; /* 0 = front, then the pages behind */
          const leaving = i === prev && i !== on;
          const style: React.CSSProperties = leaving
            ? { transform: 'translateY(-14%) rotateX(18deg) rotate(-4deg) scale(0.96)', opacity: 0, zIndex: DECK.length + 1 }
            : { transform: `translateY(${d * -3.2}%) scale(${1 - d * 0.045})`, opacity: d > 2 ? 0 : 1 - d * 0.18, zIndex: DECK.length - d };
          return (
            <img
              key={src}
              src={src}
              alt={d === 0 ? `${name}, a worksheet page, answers blurred` : ''}
              width={1800}
              height={1013}
              loading="lazy"
              className="absolute inset-0 w-full rounded-2xl ring-1 ring-zinc-200 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] origin-top transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
              style={style}
            />
          );
        })}
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-[#3B7DFF] text-[12px] font-semibold uppercase tracking-[0.18em]">{DECK[on][1]}</p>
        <div className="flex gap-1.5">
          {DECK.map(([src], i) => (
            <button key={src} type="button" aria-label={`Show ${DECK[i][1]}`} onClick={() => { setPrev(on); setOn(i); }} className={`h-1.5 rounded-full transition-all ${i === on ? 'w-6 bg-[#3B7DFF]' : 'w-1.5 bg-zinc-300'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Step 3. Sean, 11 Dec: "more direct on what we do on the day". The two lanes get scanned
   and one point in each lights up as the constraint. Which one changes every pass: it is
   whichever is yours. */
const LANE_TILES = [
  ['Acquisition', ['Clarity', 'Visibility', 'Authority', 'Quality']],
  ['Operation', ['Ideation', 'Direction', 'Execution', 'Approval']],
] as const;
const PICKS = [[2, 1], [1, 3], [3, 0], [0, 2]];

export function ConstraintScan() {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setT(13); return; }
    const id = window.setInterval(() => setT((n) => n + 1), 380);
    return () => window.clearInterval(id);
  }, []);
  const STEPS_PER_PASS = 18; /* 4 scan + land, 4 scan + land, hold */
  const pass = Math.floor(t / STEPS_PER_PASS) % PICKS.length;
  const k = t % STEPS_PER_PASS;
  const pick = PICKS[pass];
  /* lane 0 scans on k 0..3, lands from 4. lane 1 scans on k 5..8, lands from 9. */
  const state = (lane: number, i: number) => {
    const start = lane ? 5 : 0;
    if (k < start) return 'idle';
    if (k < start + 4) return k - start === i ? 'scan' : 'idle';
    return i === pick[lane] ? 'hit' : 'dim';
  };
  return (
    <div className="rounded-2xl bg-[#0B0D12] p-5 md:p-7 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]">
      {LANE_TILES.map(([lane, items], l) => (
        <div key={lane} className={l ? 'mt-6' : ''}>
          <p className="text-zinc-400 text-[12px] font-semibold uppercase tracking-[0.18em]">{lane}</p>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {items.map((name, i) => {
              const st = state(l, i);
              return (
                <div
                  key={name}
                  className={`relative rounded-xl px-1 md:px-2.5 py-4 text-center transition-all duration-300 ${
                    st === 'hit' ? 'bg-[#3B7DFF] text-white scale-[1.04] shadow-[0_10px_30px_-8px_rgba(59,125,255,0.8)]'
                    : st === 'scan' ? 'bg-white/20 text-white'
                    : st === 'dim' ? 'bg-white/[0.04] text-zinc-600'
                    : 'bg-white/[0.07] text-zinc-300'
                  }`}
                >
                  <p className="font-semibold text-[13px] md:text-[15px]">{name}</p>
                  <p className={`text-[8px] md:text-[10px] font-semibold uppercase tracking-[0.04em] md:tracking-[0.14em] leading-tight mt-1 transition-opacity ${st === 'hit' ? 'opacity-100' : 'opacity-0'}`}>The constraint</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* Step 4. A real worksheet page filling in, box by box, column by column (answers blurred). */
const COLS = [74, 490, 906, 1322];
const ROWS = [352, 468, 582, 698, 812];
export function FillPage() {
  const [n, setN] = useState(0);
  const total = COLS.length * ROWS.length;
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(total); return; }
    const id = window.setInterval(() => setN((v) => (v >= total + 8 ? 0 : v + 1)), 260);
    return () => window.clearInterval(id);
  }, [total]);
  return (
    <div>
      <div className="relative rounded-2xl overflow-hidden ring-1 ring-zinc-200 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
        <img src="/strategy-day/wb-belief-blank.jpg" alt="The Audience Belief Map filling in during the day, answers blurred" width={1800} height={1013} loading="lazy" className="w-full block" />
        {COLS.map((x, c) => ROWS.map((y, r) => {
          const i = c * ROWS.length + r;
          const pct = (v: number, of: number) => `${(v / of) * 100}%`;
          return (
            <img
              key={`${c}-${r}`}
              src="/strategy-day/wb-belief.jpg"
              alt=""
              width={1800}
              height={1013}
              loading="lazy"
              className="absolute inset-0 w-full h-full transition-opacity duration-500"
              style={{
                opacity: n > i ? 1 : 0,
                clipPath: `inset(${pct(y, 1013)} ${pct(1800 - x - 404, 1800)} ${pct(1013 - y - 104, 1013)} ${pct(x, 1800)})`,
              }}
            />
          );
        }))}
      </div>
      <p className="mt-5 text-[#3B7DFF] text-[12px] font-semibold uppercase tracking-[0.18em]">Audience Belief Map</p>
    </div>
  );
}

