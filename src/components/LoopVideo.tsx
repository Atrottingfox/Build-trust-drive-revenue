import { useEffect, useRef, useState } from 'react';

/*
  A silent loop that still moves when the phone refuses to autoplay video
  (Sean, 13 Dec: "can we please just fix this"). iPhone Low Power Mode blocks
  autoplay and shows a grey play button on a still frame.

  When that happens we hand the same video file to an image tag. iPhones play a
  silent video in an image tag the way they play a GIF: real speed, full
  quality, no play button. (The first try, an animated image copy, played slow
  and jittery on his phone, so that is gone.)

  If the browser cannot do that either, we go back to the plain video with its
  still frame. Only clips listed here get this treatment; they must have no
  sound track. Every other clip behaves exactly as before.
*/
const SWAPPABLE = new Set(['/founding/sd-reel9.mp4', '/associates/day-reel.mp4']);

type Props = { src: string; poster?: string; alt?: string; className?: string; preload?: 'metadata' | 'auto' | 'none' };

export default function LoopVideo({ src, poster, alt = '', className = '', preload = 'metadata' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  /* video: normal. image: autoplay was blocked. plain: the image route failed too. */
  const [mode, setMode] = useState<'video' | 'image' | 'plain'>('video');

  useEffect(() => {
    const v = ref.current;
    if (!v || mode !== 'video' || !SWAPPABLE.has(src)) return;
    let gone = false;
    /* Blocked means: we asked it to play and it is still paused. Checked two ways,
       because phones differ in how they say no (an error, or just nothing). */
    const check = () => {
      if (!gone && v.paused) setMode('image');
    };
    v.muted = true;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(check);
    const t = window.setTimeout(check, 1200);
    return () => {
      gone = true;
      window.clearTimeout(t);
    };
  }, [src, mode]);

  if (mode === 'image') {
    return <img src={src} alt={alt} className={className} onError={() => setMode('plain')} />;
  }
  return <video ref={ref} src={src} poster={poster ?? src.replace('.mp4', '.jpg')} autoPlay muted loop playsInline preload={preload} aria-label={alt} className={className} />;
}
