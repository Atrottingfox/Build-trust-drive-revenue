import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Logo } from './ui/Logo';

/*
  Sean's note on /associates (26 Dec 2026): "you scroll down ... it goes from
  being a letter with a stamp to opening as you scroll. It should show your name."

  The letter is ordinary page content, so it is read by scrolling as normal. Two
  sticky layers sit around it: the back of the envelope with its flap (behind),
  and the front with the name and stamp (in front). The front carries a page
  coloured block under it, which is what hides the letter until it has risen out
  of the top. Once the letter is clear, the envelope drops away.
  With reduced motion on, the letter is simply there.
*/

const PAPER = '#f7f5f0';
const INK = '#17171a';

const Stamp = () => (
  <span aria-hidden="true" className="stamp flex aspect-[5/6] w-[17%] items-center justify-center bg-white p-[1.6%]">
    <span className="flex h-full w-full items-center justify-center bg-[#0b0b0d]"><Logo className="h-1/2 w-1/2" /></span>
  </span>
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

  const flap = useTransform(s, [0.04, 0.38], [180, 0]);
  const flapShade = useTransform(s, [0.04, 0.38], [0.55, 0]);
  const drop = useTransform(s, [0.5, 1.15], ['0vh', '105vh']);
  const hint = useTransform(s, [0, 0.12], [1, 0]);

  const letter = (
    <div className="note-hand space-y-6 rounded-[3px] px-6 py-10 text-[29px] leading-[1.18] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] md:space-y-8 md:px-16 md:py-16 md:text-[39px]" style={{ background: PAPER, color: INK }}>
      {children}
    </div>
  );

  if (reduce) return <div className="mx-auto max-w-[760px] px-5 py-16 md:py-24">{letter}</div>;

  return (
    <div ref={wrap} className="scroll-letter relative" style={{ ['--w' as string]: 'min(760px, 90vw, 84vh)', ['--h' as string]: 'calc(var(--w) / 1.6)', ['--m' as string]: 'calc(58vh - var(--h) / 2)' }}>
      <div aria-hidden="true" className="pointer-events-none sticky top-0 z-0 h-screen overflow-hidden">
        <motion.div className="absolute left-1/2 w-[var(--w)] -translate-x-1/2" style={{ top: 'var(--m)', height: 'var(--h)', y: drop, x: '-50%', perspective: 1400 }}>
          <div className="absolute inset-0 rounded-[6px] bg-[#cfccc4]" />
          <motion.div className="absolute inset-x-0 bottom-full h-[46%] origin-bottom" style={{ rotateX: flap }}>
            <svg viewBox="0 0 100 46" preserveAspectRatio="none" className="h-full w-full"><path d="M0 46 L46 3 Q50 0 54 3 L100 46 Z" fill="#dcd9d1" /></svg>
            <motion.svg viewBox="0 0 100 46" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={{ opacity: flapShade }}><path d="M0 46 L46 3 Q50 0 54 3 L100 46 Z" fill="#000" /></motion.svg>
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none sticky top-0 z-20 -mt-[100vh] h-screen overflow-hidden">
        <motion.div className="absolute left-1/2 w-[var(--w)]" style={{ top: 'var(--m)', height: 'var(--h)', y: drop, x: '-50%' }}>
          <div className="absolute inset-x-0 top-full h-screen w-screen -translate-x-1/2 bg-[#09090b]" style={{ left: '50%' }} />
          <div className="absolute inset-0 rounded-[6px] bg-gradient-to-b from-[#f4f2ec] to-[#e4e1d9] shadow-[0_-10px_30px_-12px_rgba(0,0,0,0.35)]" />
          <div className="absolute inset-0 flex items-start justify-end p-[4.5%]">
            <svg aria-hidden="true" viewBox="0 0 120 60" fill="none" stroke="#17171a" strokeOpacity="0.45" strokeWidth="1.6" className="-mr-[7%] mt-[4%] w-[22%]">
              {[10, 20, 30, 40, 50].map((y) => <path key={y} d={`M0 ${y} q15 -9 30 0 t30 0 t30 0 t30 0`} />)}
            </svg>
            <Stamp />
          </div>
          <p className="note-hand absolute left-[9%] right-[9%] top-[50%] text-[calc(var(--w)*0.1)] leading-none" style={{ color: INK }}>{name}</p>
          <motion.p className="absolute inset-x-0 top-full mt-8 text-center text-[15px] font-medium text-zinc-400" style={{ opacity: hint }}>Scroll to open</motion.p>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto w-[calc(var(--w)-28px)] pb-16 md:pb-24" style={{ marginTop: 'calc(-100vh + var(--m) + 46vh)' }}>{letter}</div>
    </div>
  );
}
