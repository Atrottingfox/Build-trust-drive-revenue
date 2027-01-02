import { useEffect, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { isVideoPath } from '../lib/videoPath';

/*
  The logo opener (Sean, 10 Dec): the A outline draws quickly, then the fill
  and the name fade in slowly, while the cover dissolves so the page comes up
  behind it. Then the lockup lifts away. About 2 seconds, then a clean focus pull to the page. A tap skips it,
  reduced motion never sees it.

  Used two ways, both first time only (Sean, 10 Dec): one shared flag, so once
  someone has seen it anywhere on the site they never see it again.
  - <VideoOpener> in App, on the personal video pages (/v/:slug).
  - <SiteOpener> in App, once per browser: the first time someone lands on the
    site. Never on page to page clicks, never on a return visit.

  Both live in the main bundle, so the opener IS the loading screen (Sean,
  10 Dec: no "Loading..." before the A). On a video page it starts the moment
  the page opens and holds until the video page has arrived. Anyone who has
  already seen it gets <LoadingMark>: the still A, only if loading is slow.
*/

/* This page's video, written into the HTML by
   netlify/edge-functions/personal-video.ts. null: not a video. Absent: vite
   dev, where no edge function runs. */
export type VideoInfo = { slug: string; name: string; length: string };
declare global {
  interface Window {
    __AE_VIDEO__?: VideoInfo | null;
  }
}

const OUTER = 'M16 2 L30 33 L18 33 L16 28 L14 33 L2 33 Z';
const INNER = 'M16 12 L20 22 L12 22 Z';
const RIGHT = 'M16 2 L30 33 L18 33 L16 28 L16 22 L20 22 L16 12 Z';
export const EASE = [0.65, 0, 0.35, 1] as const;
const DRAW = [0.33, 1, 0.68, 1] as const;
const SOFT = [0.25, 0.1, 0.25, 1] as const;

/* How long the opener holds before it lifts away, in ms. */
export const OPENER_MS = 2000;

/* The A mark in one colour, two tones so the two halves still read. */
export function Mark({ color, draw, size, pace = 1 }: { color: string; draw: boolean; size: number; pace?: number }) {
  return (
    <svg viewBox="0 0 32 36" width={size} height={(size * 36) / 32} fill="none" aria-hidden="true">
      {draw && (
        <>
          <motion.path d={OUTER} stroke={color} strokeWidth={0.35} strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: 1, opacity: [1, 1, 0] }}
            transition={{ pathLength: { duration: 0.7 * pace, ease: DRAW }, opacity: { duration: 1.3 * pace, times: [0, 0.6, 1] } }} />
          <motion.path d={INNER} stroke={color} strokeWidth={0.35} strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: 1, opacity: [1, 1, 0] }}
            transition={{ pathLength: { duration: 0.5 * pace, delay: 0.2 * pace, ease: DRAW }, opacity: { duration: 1.3 * pace, times: [0, 0.6, 1] } }} />
        </>
      )}
      <motion.path d={`${OUTER} ${INNER}`} fill={color} fillRule="evenodd"
        initial={{ opacity: draw ? 0 : 1 }} animate={{ opacity: 1 }}
        transition={{ duration: 1 * pace, delay: draw ? 0.45 * pace : 0, ease: SOFT }} />
      <motion.path d={RIGHT} fill="#000" initial={{ opacity: draw ? 0 : 0.28 }} animate={{ opacity: 0.28 }}
        transition={{ duration: 1 * pace, delay: draw ? 0.45 * pace : 0, ease: SOFT }} />
    </svg>
  );
}

/* Render inside <AnimatePresence> so the lift away plays. `rest` is how far
   the cover dissolves while the mark draws: 0 shows the page fully behind it. */
/* pace stretches every part of it: 1 is the site's two seconds. */
export function Opener({ bg, fg, rest = 0, blur = false, pace = 1, onDone }: { bg: string; fg: string; rest?: number; blur?: boolean; pace?: number; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, OPENER_MS * pace);
    return () => clearTimeout(t);
  }, [onDone, pace]);
  return (
    <motion.div
      className="fixed inset-0 z-[110] flex cursor-pointer items-center justify-center"
      style={{ color: fg }}
      onClick={onDone}
      /* The wrapper holds while its layers leave on their own. Fading the
         wrapper itself kills the blur in one frame (a backdrop filter cannot
         sit under a fading parent), which read as a pop (Sean, 10 Dec). */
      exit={{ opacity: 1, transition: { duration: 1.25 * pace } }}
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
        exit={{ opacity: 0, transition: { duration: 0.95 * pace, delay: 0.25 * pace, ease: SOFT } }}
        transition={{ duration: 1.9, delay: 0.4, ease: SOFT }}
      />
      <motion.div
        className="relative flex flex-col items-center gap-8"
        exit={{ opacity: 0, y: -12, filter: 'blur(6px)', transition: { duration: 0.45 * pace, ease: EASE } }}
      >
        <Mark color={fg} draw size={64} pace={pace} />
        <motion.span
          className="text-[12px] font-medium uppercase md:text-[13px]"
          initial={{ opacity: 0, letterSpacing: '0.75em' }}
          animate={{ opacity: 1, letterSpacing: '0.42em' }}
          transition={{ duration: 1.2 * pace, delay: 0.7 * pace, ease: SOFT }}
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

/* The video pages' two colours, shared with src/pages/PersonalVideo.tsx.
   ?tone=light is the preview of the light version. */
export const VIDEO_TONE = {
  dark: { bg: '#0B0B0A', fg: '#ECE8E0' },
  light: { bg: '#EEEAE3', fg: '#22201C' },
};
export function videoTone(search: string) {
  return new URLSearchParams(search).get('tone') === 'light' ? VIDEO_TONE.light : VIDEO_TONE.dark;
}

/* Between <VideoOpener> (main bundle) and the video page (its own chunk):
   whether the opener is showing, and whether the page has arrived. */
let videoIntro = false;
let videoReady = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
export const useVideoIntro = () => useSyncExternalStore(subscribe, () => videoIntro);
const useVideoReady = () => useSyncExternalStore(subscribe, () => videoReady);
export function markVideoReady() {
  if (videoReady) return;
  videoReady = true;
  emit();
}

/* The personal video pages, first visit only. Lifts away once it has run its
   two seconds AND the page is there behind it, never before. */
export function VideoOpener() {
  const { pathname, search } = useLocation();
  const reduce = useReducedMotion();
  /* null from the server means the link is not a video: no opener, straight
     to "no longer active", as before. */
  const known = typeof window === 'undefined' || window.__AE_VIDEO__ !== null;
  const [show, setShow] = useState(() => {
    const s = isVideoPath(pathname) && known && !reduce && !seen();
    videoIntro = s;
    return s;
  });
  const [timeUp, setTimeUp] = useState(false);
  const ready = useVideoReady();
  const tone = videoTone(search);

  useEffect(() => {
    if (show) markSeen();
  }, [show]);
  useEffect(() => {
    if (show && timeUp && ready) setShow(false);
  }, [show, timeUp, ready]);
  useEffect(() => {
    if (videoIntro !== show) {
      videoIntro = show;
      emit();
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && <Opener key="video-opener" bg={tone.bg} fg={tone.fg} rest={0.35} onDone={() => setTimeUp(true)} />}
    </AnimatePresence>
  );
}

/* The Suspense fallback. Never words: the A, still, fading in only if the
   page takes more than a moment. While the opener is playing it is just the
   background, so there is only ever one A on screen. */
export function LoadingMark({ bg, fg, cover }: { bg: string; fg: string; cover: boolean }) {
  const intro = useVideoIntro();
  return (
    <div
      className={cover ? 'fixed inset-0 z-[100] flex items-center justify-center' : 'flex min-h-screen items-center justify-center'}
      style={{ background: bg }}
    >
      {!intro && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.4, ease: SOFT }}>
          <Mark color={fg} draw={false} size={44} />
        </motion.div>
      )}
    </div>
  );
}

/* Site wide, first visit only. The personal video pages run their own. */
export function SiteOpener() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => !reduce && !isVideoPath(pathname) && !isPartnersPath(pathname) && !isPrivatePath(pathname) && !seen());

  useEffect(() => {
    if (show) markSeen();
  }, [show]);

  return (
    <AnimatePresence>
      {show && <Opener key="site-opener" bg="#09090b" fg="#ECE8E0" rest={0.55} blur onDone={() => setShow(false)} />}
    </AnimatePresence>
  );
}

/* /privatetraining opens with the logo for everyone once, even if they have
   seen it elsewhere on the site (Sean, 2 Jan 2027). ?intro plays it again.
   Coming back from the payment page skips it. Slow, on solid black (Sean:
   "there needs to be the slow logo opening"). */
const PRIVATE_KEY = 'ae_opener_private';
const isPrivatePath = (pathname: string) => /^\/privatetraining(-lochie)?\/?$/i.test(pathname);

export function PrivateOpener() {
  const { pathname, search } = useLocation();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    const q = new URLSearchParams(search);
    if (reduce || !isPrivatePath(pathname) || q.has('session_id')) return false;
    if (q.has('intro')) return true;
    try {
      return localStorage.getItem(PRIVATE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  /* A tab opened in the background waits, so it never plays unseen. */
  const [inFront, setInFront] = useState(() => document.visibilityState === 'visible');
  useEffect(() => {
    const on = () => {
      if (document.visibilityState === 'visible') setInFront(true);
    };
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
  const [done] = useState(() => () => setShow(false));

  useEffect(() => {
    if (!show || !inFront) return;
    markSeen();
    try {
      localStorage.setItem(PRIVATE_KEY, '1');
    } catch {
      /* ignore */
    }
  }, [show, inFront]);

  return (
    <AnimatePresence>
      {show && !inFront && <div key="private-wait" className="fixed inset-0 z-[110]" style={{ background: VIDEO_TONE.dark.bg }} />}
      {show && inFront && <Opener key="private-opener" bg={VIDEO_TONE.dark.bg} fg={VIDEO_TONE.dark.fg} rest={1} pace={2.2} onDone={done} />}
    </AnimatePresence>
  );
}

/* /partners runs the opener for everyone once, even if they have already seen
   it elsewhere on the site: it is that page's branding (Sean, 25 Dec).
   ?intro plays it again, for showing someone the page. */
const PARTNERS_KEY = 'ae_opener_partners';
export const isPartnersPath = (pathname: string) => /^\/(partners|associates)(\/|$)/i.test(pathname);

export const ROOM = { wide: '/associates/room.jpg?v=3', phone: '/associates/room-phone.jpg?v=3' };

/* Whether it is covering the page, so the page can hold its own opening until it lifts. */
let partnersIntro = false;
export const usePartnersIntro = () => useSyncExternalStore(subscribe, () => partnersIntro);

export function PartnersOpener() {
  const { pathname, search } = useLocation();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    const play = () => {
      if (reduce || !isPartnersPath(pathname)) return false;
      if (new URLSearchParams(search).has('intro')) return true;
      try {
        return localStorage.getItem(PARTNERS_KEY) !== '1';
      } catch {
        return false;
      }
    };
    partnersIntro = play();
    /* The opening photo starts downloading now, behind the password and the
       opener, so it is there when the page is. */
    if (isPartnersPath(pathname)) new Image().src = window.matchMedia('(min-width: 1024px)').matches ? ROOM.wide : ROOM.phone;
    return partnersIntro;
  });

  useEffect(() => {
    if (partnersIntro !== show) {
      partnersIntro = show;
      emit();
    }
  }, [show]);

  useEffect(() => {
    if (!show) return;
    markSeen();
    try {
      localStorage.setItem(PARTNERS_KEY, '1');
    } catch {
      /* ignore */
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && <Opener key="partners-opener" bg={VIDEO_TONE.dark.bg} fg={VIDEO_TONE.dark.fg} rest={0.55} blur onDone={() => setShow(false)} />}
    </AnimatePresence>
  );
}
