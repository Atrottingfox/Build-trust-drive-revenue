/*
  Silent loops that the phone refused to autoplay (Sean, 13 Dec: the /strategyday
  preview sat on a still frame). iPhone Low Power Mode blocks autoplay, so the loop
  shows its poster and never moves. A tap or swipe counts as permission, so on the
  first touch we start every muted autoplay video that is still paused. Videos
  with sound (the VSLs) have no autoplay attribute and are never touched.
*/
export function nudgeAutoplay() {
  if (typeof window === 'undefined') return;
  const kick = () => {
    document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((v) => {
      if (!v.paused) return;
      v.muted = true;
      v.play().catch(() => {
        /* still blocked: the poster stays, nothing breaks */
      });
    });
  };
  for (const ev of ['touchend', 'click'] as const) {
    window.addEventListener(ev, kick, { passive: true });
  }
}
