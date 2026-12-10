/*
  Where the personal video pages live: /v/<slug>, plus the few that sit at the
  top of the site with no /v/ (Sean, 11 Dec: authorityengine.com.au/todelete).

  To put another video page at the top: add its slug here, a <Route> in App.tsx
  and its address to config.path in netlify/edge-functions/personal-video.ts.
  The slug must already be in src/content/personal-videos.ts.
*/
export const ROOT_VIDEO_SLUGS = ['todelete'];

/* The slug a path asks for, or null when it is not a video page. */
export function videoSlugFromPath(pathname: string): string | null {
  let p = pathname;
  try {
    p = decodeURIComponent(pathname);
  } catch {
    /* a malformed address is just an unknown one */
  }
  p = p.replace(/\/+$/, '').toLowerCase();
  if (p.startsWith('/v/')) return p.slice('/v/'.length);
  const top = p.slice(1);
  return ROOT_VIDEO_SLUGS.includes(top) ? top : null;
}

export function isVideoPath(pathname: string): boolean {
  return pathname.startsWith('/v/') || videoSlugFromPath(pathname) !== null;
}
