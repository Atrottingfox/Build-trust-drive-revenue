import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Logo } from './ui/Logo';

/*
  Sean's note on /associates (26 Dec 2026): "you scroll down ... it goes from
  being a letter with a stamp to opening as you scroll. It should show your name."

  In order: the front with their name and the stamp, it turns over, the sealed
  flap opens, the letter slides out, the envelope drops away.

  The letter is ordinary page content between two sticky layers. Behind it: the
  inside of the envelope and the open flap. In front: the pocket, with a page
  coloured block under it that hides the letter until it has come out of the top.
  The flap is drawn twice, in front of the letter until it is edge on, behind it
  after that. With reduced motion on, the letter is simply there.
*/

const INK = '#141418';
const FLAP = 'M0 0 H100 L54 33.4 Q50 36.4 46 33.4 Z';

const Postmark = () => (
  <svg aria-hidden="true" viewBox="0 0 210 100" fill="none" stroke={INK} strokeOpacity="0.5" strokeWidth="1.5" className="absolute right-[15%] top-[7%] w-[34%] -rotate-6">
    <defs><path id="pm" d="M50 50 m-33 0 a33 33 0 1 1 66 0 a33 33 0 1 1 -66 0" /></defs>
    <circle cx="50" cy="50" r="46" /><circle cx="50" cy="50" r="27" />
    <text fill={INK} fillOpacity="0.55" stroke="none" fontSize="10.5" fontWeight="600" letterSpacing="1.15"><textPath href="#pm">THE AUTHORITY ENGINE</textPath></text>
    {[24, 37, 50, 63, 76].map((y) => <path key={y} d={`M98 ${y} q14 -8 28 0 t28 0 t28 0 t28 0`} />)}
  </svg>
);

const Stamp = () => (
  <span aria-hidden="true" className="absolute right-[4.5%] top-[7%] w-[17%] rotate-[1.5deg] drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]">
    <span className="stamp flex aspect-[5/6] w-full items-center justify-center bg-white p-[11%]">
      <span className="flex h-full w-full items-center justify-center bg-[#0b0b0d]"><Logo className="h-[46%] w-[46%]" /></span>
    </span>
  </span>
);

const Seal = () => (
  <span aria-hidden="true" className="absolute left-1/2 top-[86%] flex aspect-square w-[13%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_34%_28%,#4a4a52,#17171b_55%,#050506)] shadow-[0_5px_12px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.35)]">
    <span className="flex h-[74%] w-[74%] items-center justify-center rounded-full shadow-[inset_0_2px_5px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.14)]"><Logo className="h-[52%] w-[52%]" /></span>
  </span>
);

/* The back of the envelope: two sides and the bottom folded in. The V at the top is where the letter comes out. */
const Pocket = () => (
  <svg aria-hidden="true" viewBox="0 0 100 62.5" className="absolute inset-0 h-full w-full overflow-visible">
    <defs>
      <linearGradient id="sideL" x1="0" x2="1"><stop stopColor="#efece5" /><stop offset="1" stopColor="#dedad1" /></linearGradient>
      <linearGradient id="sideR" x1="1" x2="0"><stop stopColor="#ece9e2" /><stop offset="1" stopColor="#dbd7ce" /></linearGradient>
      <linearGradient id="bottom" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#f6f4ee" /><stop offset="1" stopColor="#e6e3db" /></linearGradient>
      <filter id="fold" x="-10%" y="-20%" width="120%" height="140%"><feDropShadow dx="0" dy="-0.5" stdDeviation="0.9" floodOpacity="0.3" /></filter>
    </defs>
    <path d="M0 1 Q0 0 .8 .5 L52 34 L52 62.5 H1 Q0 62.5 0 61.5Z" fill="url(#sideL)" />
    <path d="M100 1 Q100 0 99.2 .5 L48 34 L48 62.5 H99 Q100 62.5 100 61.5Z" fill="url(#sideR)" />
    <path d="M.6 62.2 L46 30.6 Q50 27.9 54 30.6 L99.4 62.2 Q99 62.5 98.5 62.5 H1.5 Q1 62.5 .6 62.2Z" fill="url(#bottom)" filter="url(#fold)" />
  </svg>
);

export default function ScrollLetter({ name, children }: { name: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  /* How far the section has been scrolled, in screens. */
  const s = useMotionValue(0);

  useEffect(() => {
    if (reduce) return;
    const read = () => {
      if (wrap.current) s.set(-wrap.current.getBoundingClientRect().top / window.innerHeight);
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
    };
  }, [reduce, s]);

  const frontTurn = useTransform(s, [0.05, 0.19], [0, 90]);
  const frontOn = useTransform(s, (v) => (v < 0.19 ? 1 : 0));
  const backTurn = useTransform(s, [0.19, 0.33], [-90, 0]);
  const backOn = useTransform(s, (v) => (v < 0.19 ? 0 : 1));
  /* The letter and the inside only exist once the envelope has finished turning. */
  const insideOn = useTransform(s, (v) => (v < 0.34 ? 0 : 1));
  const flap = useTransform(s, [0.38, 0.66], [0, 180]);
  const flapFront = useTransform(flap, (v) => (v < 90 ? 1 : 0));
  const flapBack = useTransform(flap, (v) => (v < 90 ? 0 : 1));
  const drop = useTransform(s, [0.92, 1.6], ['0vh', '110vh']);
  const hint = useTransform(s, [0, 0.08], [1, 0]);

  const letter = (
    <div className="note-hand letter-paper relative space-y-6 rounded-[2px] px-7 py-12 text-[30px] leading-[1.16] md:space-y-8 md:px-[72px] md:py-20 md:text-[41px]" style={{ color: INK }}>
      {children}
    </div>
  );

  if (reduce) return <div className="mx-auto max-w-[760px] px-5 py-16 md:py-24">{letter}</div>;

  const place = { top: 'var(--m)', height: 'var(--h)', y: drop, x: '-50%' };
  /* The envelope sits low on the screen so the flap has room to open. --gap is the space
     above it: the section is pulled up over the one before, so there is no empty screen
     (Sean, 29 Dec). It lets clicks and hovers through to what is under it. */
  return (
    <div ref={wrap} className="scroll-letter pointer-events-none relative [--gap:64px] md:[--gap:96px]" style={{ marginTop: 'calc(var(--gap) - var(--m))', ['--w' as string]: 'min(760px, 92vw, 74vh)', ['--h' as string]: 'calc(var(--w) * 0.625)', ['--m' as string]: 'calc(60vh - var(--h) / 2)' }}>
      <div aria-hidden="true" className="pointer-events-none sticky top-0 z-0 h-screen overflow-hidden">
        <motion.div className="absolute left-1/2 w-[var(--w)]" style={{ ...place, opacity: insideOn }}>
          <div className="absolute inset-0 rounded-[5px] bg-gradient-to-b from-[#26262b] to-[#111114]" />
          <motion.div className="absolute inset-x-0 top-0 h-[58.4%] origin-top" style={{ rotateX: flap, opacity: flapBack, transformPerspective: 1500 }}>
            <svg viewBox="0 0 100 36.5" className="h-full w-full overflow-visible">
              <path d={FLAP} fill="#e9e6de" />
              <path d="M5.5 0 H94.5 L53.2 30.4 Q50 32.6 46.8 30.4 Z" fill="#1d1d21" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none sticky top-0 z-20 -mt-[100vh] h-screen overflow-hidden">
        <motion.div className="absolute left-1/2 w-[var(--w)]" style={place}>
          <div className="absolute left-1/2 top-[calc(100%-6px)] h-screen w-screen -translate-x-1/2 bg-[#09090b]" />

          <motion.div className="absolute inset-0" style={{ rotateY: backTurn, opacity: backOn, transformPerspective: 1500, transformStyle: 'preserve-3d' }}>
            <Pocket />
            <motion.div className="absolute inset-x-0 top-0 h-[58.4%] origin-top" style={{ rotateX: flap, opacity: flapFront }}>
              <svg aria-hidden="true" viewBox="0 0 100 36.5" className="h-full w-full overflow-visible">
                <defs>
                  <linearGradient id="flapFace" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#eeebe4" /><stop offset="1" stopColor="#fbfaf6" /></linearGradient>
                  <filter id="flapShadow" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="0.7" stdDeviation="1" floodOpacity="0.38" /></filter>
                </defs>
                <path d={FLAP} fill="url(#flapFace)" filter="url(#flapShadow)" />
              </svg>
              <Seal />
            </motion.div>
          </motion.div>

          <motion.div className="absolute inset-0 rounded-[5px] bg-gradient-to-br from-[#fbfaf6] via-[#f3f1ea] to-[#e2dfd6] shadow-[inset_0_1px_0_#fff,inset_0_-1px_0_rgba(0,0,0,0.18)]" style={{ rotateY: frontTurn, opacity: frontOn, transformPerspective: 1500 }}>
            <Stamp />
            <Postmark />
            <p className="note-hand absolute inset-x-[7%] top-[50%] -rotate-2 text-center text-[calc(var(--w)*0.125)] leading-none" style={{ color: INK }}>{name}</p>
          </motion.div>
          <motion.p className="absolute inset-x-0 top-full mt-8 text-center text-[16px] font-medium text-zinc-300" style={{ opacity: hint }}>Scroll to open</motion.p>
        </motion.div>
      </div>

      <motion.div className="pointer-events-auto relative z-10 mx-auto w-[calc(var(--w)*0.94)] pb-16 md:pb-24" style={{ marginTop: 'calc(-100vh + var(--m) + 74vh)', opacity: insideOn }}>{letter}</motion.div>
    </div>
  );
}
