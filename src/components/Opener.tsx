import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

/*
  The logo opener (Sean, 10 Dec): the A outline draws quickly, then the fill
  and the name fade in slowly, while the cover dissolves so the page comes up
  behind it. Then the lockup lifts away. About 2 seconds, then a clean focus pull to the page. A tap skips it,
  reduced motion never sees it.

  Used two ways:
  - <Opener> on the personal video pages (/v/:slug).
  Both first time only (Sean, 10 Dec): one shared flag, so once someone has
  seen it anywhere on the site they never see it again.
  - <SiteOpener> in App, once per browser: the first time someone lands on the
    site. Never on page to page clicks, never on a return visit.
*/

const OUTER = 'M16 2 L30 33 L18 33 L16 28 L14 33 L2 33 Z';
const INNER = 'M16 12 L20 22 L12 22 Z';
const RIGHT = 'M16 2 L30 33 L18 33 L16 28 L16 22 L20 22 L16 12 Z';
export const EASE = [0.65, 0, 0.35, 1] as const;
const DRAW = [0.33, 1, 0.68, 1] as const;
const SOFT = [0.25, 0.1, 0.25, 1] as const;

/* How long the opener holds before it lifts away, in ms. */
export const OPENER_MS = 2000;

/* The A mark in one colour, two tones so the two halves still read. */
export function Mark({ color, draw, size }: { color: string; draw: boolean; size: number }) {
  return (
    <svg viewBox="0 0 32 36" width={size} height={(size * 36) / 32} fill="none" aria-hidden="true">
      {draw && (
        <>
          <motion.path d={OUTER} stroke={color} strokeWidth={0.35} strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: 1, opacity: [1, 1, 0] }}
            transition={{ pathLength: { duration: 0.7, ease: DRAW }, opacity: { duration: 1.3, times: [0, 0.6, 1] } }} />
          <motion.path d={INNER} stroke={color} strokeWidth={0.35} strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: 1, opacity: [1, 1, 0] }}
            transition={{ pathLength: { duration: 0.5, delay: 0.2, ease: DRAW }, opacity: { duration: 1.3, times: [0, 0.6, 1] } }} />
        </>
      )}
      <motion.path d={`${OUTER} ${INNER}`} fill={color} fillRule="evenodd"
        initial={{ opacity: draw ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: draw ? 0.45 : 0, ease: SOFT }} />
      <motion.path d={RIGHT} fill="#000" initial={{ opacity: draw ? 0 : 0.28 }} animate={{ opacity: 0.28 }}
        transition={{ duration: 1, delay: draw ? 0.45 : 0, ease: SOFT }} />
    </svg>
  );
}

/* Render inside <AnimatePresence> so the lift away plays. `rest` is how far
   the cover dissolves while the mark draws: 0 shows the page fully behind it. */
export function Opener({ bg, fg, rest = 0, blur = false, onDone }: { bg: string; fg: string; rest?: number; blur?: boolean; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, OPENER_MS);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <motion.div
      className="fixed inset-0 z-[110] flex cursor-pointer items-center justify-center"
      style={{ color: fg }}
      onClick={onDone}
      /* The wrapper holds while its layers leave on their own. Fading the
         wrapper itself kills the blur in one frame (a backdrop filter cannot
         sit under a fading parent), which read as a pop (Sean, 10 Dec). */
      exit={{ opacity: 1, transition: { duration: 1.25 } }}
    >
      {/* blur: the page behind comes up as soft light, never readable words
          fighting the mark (the home headline sits right behind it). */}
      {blur && (
        <motion.div
          className="absolute inset-0"
          initial={{ backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }}
          exit={{
            backdropFilter: 'blur(0px)',
            WebkitBackdropFilter: 'blur(0px)',
            transition: { duration: 1, delay: 0.25, ease: SOFT },
          }}
        />
      )}
      <motion.div
        className="absolute inset-0"
        style={{ background: bg }}
        initial={{ opacity: 1 }}
        animate={{ opacity: rest }}
        exit={{ opacity: 0, transition: { duration: 0.95, delay: 0.25, ease: SOFT } }}
        transition={{ duration: 1.9, delay: 0.4, ease: SOFT }}
      />
      <motion.div
        className="relative flex flex-col items-center gap-8"
        exit={{ opacity: 0, y: -12, filter: 'blur(6px)', transition: { duration: 0.45, ease: EASE } }}
      >
        <Mark color={fg} draw size={64} />
        <motion.span
          className="text-[12px] font-medium uppercase md:text-[13px]"
          initial={{ opacity: 0, letterSpacing: '0.75em' }}
          animate={{ opacity: 1, letterSpacing: '0.42em' }}
          transition={{ duration: 1.2, delay: 0.7, ease: SOFT }}
        >
          The Authority Engine
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

const SEEN_KEY = 'ae_opener_seen';

export function seen() {
  try {
    return localStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return true; /* storage blocked: never risk showing it on every page */
  }
}

export function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* ignore */
  }
}

/* Site wide, first visit only. The personal video pages run their own. */
export function SiteOpener() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => !reduce && !pathname.startsWith('/v/') && !seen());

  useEffect(() => {
    if (show) markSeen();
  }, [show]);

  return (
    <AnimatePresence>
      {show && <Opener key="site-opener" bg="#09090b" fg="#ECE8E0" rest={0.55} blur onDone={() => setShow(false)} />}
    </AnimatePresence>
  );
}
