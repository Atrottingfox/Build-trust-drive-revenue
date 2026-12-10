import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/SEO';
import { Mark, Opener, markSeen, seen } from '../components/Opener';
import { PERSONAL_VIDEOS, PERSONAL_VIDEO_ALIASES } from '../content/personal-videos';

/*
  /v/:slug - a private video for one person (CEOs of 9 figure companies).
  Entries live in src/content/personal-videos.ts. Unlisted, noindex.

  Design (Sean, 10 Dec): luxury brand, Aesop / Rolex. Just the video, done
  right. Almost no words, lots of space, sharp edges, slow fades. No site
  header.

  PREVIEW ONLY: ?tone=light shows the light version. Remove once he picks.

  GA4: personal_video_play, personal_video_progress (25/50/75/100) and
  personal_video_speed, each with video_title "Personal video - <slug>".
*/

const TONES = {
  dark: { bg: '#0B0B0A', fg: '#ECE8E0', soft: 'rgba(236,232,224,0.5)', line: 'rgba(236,232,224,0.35)', logo: 'brightness(0) invert(0.92)' },
  light: { bg: '#EEEAE3', fg: '#22201C', soft: 'rgba(34,32,28,0.5)', line: 'rgba(34,32,28,0.35)', logo: 'brightness(0) opacity(0.85)' },
};
type Tone = (typeof TONES)['dark'];

const SPEEDS = [1, 1.25, 1.5, 2];
const caps = 'uppercase tracking-[0.32em] text-[10.5px] md:text-[11px] font-medium';

function ga(event: string, slug: string, extra: Record<string, unknown> = {}) {
  try {
    window.gtag?.('event', event, { video_title: `Personal video - ${slug}`, ...extra });
  } catch {
    /* analytics is never load bearing */
  }
}

function Player({ slug, length, tone, ready }: { slug: string; length: string; tone: Tone; ready: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [rate, setRate] = useState(1);
  const sent = useRef(new Set<number>());

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onTime = () => {
      if (!v.duration) return;
      const pct = (v.currentTime / v.duration) * 100;
      for (const mark of [25, 50, 75]) {
        if (pct >= mark && !sent.current.has(mark)) {
          sent.current.add(mark);
          ga('personal_video_progress', slug, { percent: mark });
        }
      }
    };
    const onEnd = () => {
      if (!sent.current.has(100)) {
        sent.current.add(100);
        ga('personal_video_progress', slug, { percent: 100 });
      }
    };
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnd);
    return () => {
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnd);
    };
  }, [slug]);

  const start = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    ga('personal_video_play', slug);
    v.play().catch(() => {
      /* controls are showing, a blocked play is one tap away */
    });
  };

  /* Keep the chosen speed: the browser resets it when the video loads. */
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const apply = () => {
      v.playbackRate = rate;
    };
    apply();
    v.addEventListener('loadedmetadata', apply);
    v.addEventListener('play', apply);
    return () => {
      v.removeEventListener('loadedmetadata', apply);
      v.removeEventListener('play', apply);
    };
  }, [rate]);

  const pick = (r: number) => {
    setRate(r);
    ga('personal_video_speed', slug, { rate: r });
  };

  return (
    <div className="w-full">
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-contain"
        src={`/v/${slug}.mp4`}
        poster={`/v/${slug}.jpg`}
        preload="metadata"
        playsInline
        controls={started}
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Play the video"
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4"
        >
          {/* The still, softened and dimmed so the screen recording reads as mood,
              not detail. Sharp video takes over on play. */}
          <img
            src={`/v/${slug}.jpg`}
            alt=""
            className="absolute inset-0 h-full w-full scale-105 object-cover transition-all duration-1000 ease-out group-hover:scale-[1.03]"
            style={{ filter: 'blur(6px) brightness(0.5) saturate(0.85)' }}
          />
          <motion.span
            className="relative flex flex-col items-center gap-4"
            initial={false}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 1.2, delay: ready ? 0.3 : 0, ease: [0.25, 0.1, 0.25, 1] }}
          >
          <span className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full border border-white/70 transition-all duration-700 ease-out group-hover:scale-105 group-hover:border-white md:h-[84px] md:w-[84px]">
            {/* A drawn triangle, thinner than an icon font. */}
            <svg viewBox="0 0 24 24" className="ml-1 h-4 w-4 md:h-5 md:w-5" fill="white" aria-hidden="true">
              <path d="M6 3.5v17l14-8.5z" />
            </svg>
          </span>
          <span className="relative text-[11px] font-medium tracking-[0.18em] text-white/80 tabular-nums">{length}</span>
          </motion.span>
        </button>
      )}
      {/* Tone only touches the page, never the video. */}
    </div>
      {/* Speed (Sean, 10 Dec). Always there, before and during play, one tap.
          iPhone's own player has no speed menu, so this is the only way there. */}
      <div role="group" aria-label="Playback speed" className="mt-5 flex items-center justify-center gap-1 md:mt-6">
        <span className={`mr-3 ${caps}`} style={{ color: tone.soft }} aria-hidden="true">Speed</span>
        {SPEEDS.map((r) => {
          const on = r === rate;
          return (
            <button
              key={r}
              type="button"
              onClick={() => pick(r)}
              aria-pressed={on}
              aria-label={`Play at ${r} times speed`}
              className="min-w-[44px] px-2 py-3 text-[12px] font-medium tracking-[0.12em] tabular-nums transition-opacity duration-300 hover:opacity-100"
              style={{ color: on ? tone.fg : tone.soft, opacity: on ? 1 : 0.85 }}
            >
              <span className="border-b pb-1" style={{ borderColor: on ? tone.line : 'transparent' }}>
                {r}×
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1.6, delay, ease: [0.25, 0.1, 0.25, 1] },
});

export default function PersonalVideo() {
  const { slug = '' } = useParams();
  const [params] = useSearchParams();
  const tone = params.get('tone') === 'light' ? TONES.light : TONES.dark;
  const asked = slug.toLowerCase();
  const key = PERSONAL_VIDEO_ALIASES[asked] ?? asked;
  const entry = PERSONAL_VIDEOS[key];
  const reduce = useReducedMotion();
  /* First time only, shared with the site opener. */
  const [intro, setIntro] = useState(() => !reduce && !seen());
  const [opened] = useState(intro);
  useEffect(() => {
    if (opened) markSeen();
  }, [opened]);
  const endIntro = useCallback(() => setIntro(false), []);

  /* Covers the site header: this page stands alone. */
  const shell = 'fixed inset-0 z-[100] overflow-y-auto antialiased';
  const meta = (
    <Helmet>
      <meta name="theme-color" content={tone.bg} />
    </Helmet>
  );

  if (!entry) {
    return (
      <main className={shell} style={{ background: tone.bg, color: tone.fg }}>
        <SEO title="Video" description="A private video from The Authority Engine." path={`/v/${key}`} noIndex />
        {meta}
        <div className="flex min-h-full items-center justify-center px-6">
          <p className={caps} style={{ color: tone.soft }}>This link is no longer active</p>
        </div>
      </main>
    );
  }

  return (
    <main className={shell} style={{ background: tone.bg, color: tone.fg }}>
      <SEO
        title={entry.name}
        description={`A private video for ${entry.name}.`}
        path={`/v/${key}`}
        image={`https://authorityengine.com.au/v/${key}.jpg`}
        noIndex
      />
      {meta}
      <AnimatePresence>{intro && <Opener key="intro" bg={tone.bg} fg={tone.fg} rest={0.35} onDone={endIntro} />}</AnimatePresence>

      <div className="flex min-h-full flex-col">
        <header className="flex justify-center pt-9 md:pt-12">
          {!intro && (
            <motion.div {...fade(0.3)} className="flex items-center gap-3">
              <Mark color={tone.fg} draw={false} size={15} />
              <span className={caps}>The Authority Engine</span>
            </motion.div>
          )}
        </header>

        <section className="flex flex-1 flex-col items-center justify-center pb-20 pt-10 md:py-14">

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: opened ? 1.9 : 1.6, delay: opened ? 0.45 : 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full max-w-[1040px] md:px-10"
          >
            <Player slug={key} length={entry.length} tone={tone} ready={!intro} />
          </motion.div>

        </section>
      </div>
    </main>
  );
}
