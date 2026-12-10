import type { Context } from "https://edge.netlify.com";
import {
  PERSONAL_VIDEOS,
  PERSONAL_VIDEO_ALIASES,
} from "../../src/content/personal-videos.ts";
import { videoSlugFromPath } from "../../src/lib/videoPath.ts";

/*
  /v/<slug>: the personal video pages. Sean, 10 Dec: nobody should be able to
  find or index these except the person he sends the link to.

  1. The list stays on the server. The page used to import the whole list, so
     anyone with one link could read every other name in the page's JavaScript.
     Now this function writes only this page's entry into the HTML
     (window.__AE_VIDEO__) and the browser never sees the rest.
  2. noindex on every response, as a header (search engines that never run
     JavaScript still read it) and as a meta tag. The .mp4 and .jpg files get
     the same header from netlify.toml.
  3. An unknown slug is a 404 with null, so probing names finds nothing.

  /v/ is deliberately NOT in robots.txt. A Disallow stops Google from fetching
  the page, so it never sees the noindex, and a link someone posts in public
  can still show up in results as a bare address with their name on it.
*/

const NOINDEX = "noindex, nofollow, noarchive, nosnippet, noimageindex";

export default async (request: Request, context: Context) => {
  const { pathname } = new URL(request.url);
  /* The video and the still are static files: leave them alone. */
  if (/\.[a-z0-9]+$/i.test(pathname)) return;

  const res = await context.next();
  const headers = new Headers(res.headers);
  headers.set("X-Robots-Tag", NOINDEX);
  if (!(headers.get("content-type") || "").includes("text/html")) {
    return new Response(res.body, { status: res.status, headers });
  }

  const asked = videoSlugFromPath(pathname) ?? "";
  const key = Object.hasOwn(PERSONAL_VIDEO_ALIASES, asked) ? PERSONAL_VIDEO_ALIASES[asked] : asked;
  const entry = Object.hasOwn(PERSONAL_VIDEOS, key) ? PERSONAL_VIDEOS[key] : undefined;
  const video = entry ? { slug: key, name: entry.name, length: entry.length } : null;
  /* < escaped so a name can never close the script tag. */
  const json = JSON.stringify(video).replace(/</g, "\\u003c");

  const html = (await res.text()).replace(
    "</head>",
    `<meta name="robots" content="${NOINDEX}" /><script>window.__AE_VIDEO__=${json}</script></head>`,
  );
  headers.delete("content-length");
  return new Response(html, { status: video ? res.status : 404, headers });
};

export const config = {
  /* /todelete: a video page at the top of the site (src/lib/videoPath.ts). */
  path: ["/v/*", "/todelete"],
  excludedPath: ["/v/*.mp4", "/v/*.jpg"],
};
