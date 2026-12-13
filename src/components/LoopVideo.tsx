import { useEffect, useRef, useState } from 'react';

/*
  A silent loop that still moves when the phone refuses to autoplay video
  (Sean, 13 Dec: "can we please just fix this"). iPhone Low Power Mode blocks
  autoplay and shows a grey play button on a still frame. When that happens we
  show an animated image of the same clip instead, which the phone plays anyway.
  Only clips listed here have an animated copy (same name, .webp, next to the .mp4).
  Every other clip behaves exactly as before.
*/
const ANIMATED = new Set(['/founding/sd-reel7.mp4']);

type Props = { src: string; poster?: string; alt?: string; className?: string; preload?: 'metadata' | 'auto' | 'none' };

export default function LoopVideo({ src, poster, alt = '', className = '', preload = 'metadata' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !ANIMATED.has(src)) return;
    let gone = false;
    /* Blocked means: we asked it to play and it is still paused. Checked two ways,
       because phones differ in how they say no (an error, or just nothing). */
    const check = () => {
      if (!gone && v.paused) setBlocked(true);
    };
    v.muted = true;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(check);
    const t = window.setTimeout(check, 1200);
    return () => {
      gone = true;
      window.clearTimeout(t);
    };
  }, [src]);

  if (blocked) {
    return <img src={src.replace('.mp4', '.webp')} alt={alt} className={className} />;
  }
  return <video ref={ref} src={src} poster={poster ?? src.replace('.mp4', '.jpg')} autoPlay muted loop playsInline preload={preload} aria-label={alt} className={className} />;
}
