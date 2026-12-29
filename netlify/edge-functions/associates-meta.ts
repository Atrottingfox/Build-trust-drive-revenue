import type { Context } from "https://edge.netlify.com";

/*
  Link previews for the associates pages and the founder's page they send
  (Sean, 29 Dec: "we have to change the thumb and headline for when these pages
  get sent via ig and text"). Same fix as founding-meta: without it a link in
  iMessage or a DM previews as the homepage. The words are each page's own.
  New picture = new file name, so DMs drop the cached old one.
*/
const SITE = "https://authorityengine.com.au";
const ASSOCIATES = {
  name: "Associates - Authority Engine",
  title: "A private invitation",
  desc: "You do not need to sell, pitch, persuade, or manage the sales process. Your role is simply to make a trusted introduction.",
  image: `${SITE}/og-associates-4.jpg`,
  alt: "Profit from your position. Sean at the blackboard on a Strategy Day",
};
const FOUNDER = {
  name: "Strategy Day - Authority Engine",
  title: "Compress six months into six hours.",
  desc: "Find the constraint blocking your next $100K in profit from content.",
  image: `${SITE}/og-associates.jpg`,
  alt: "Sean at the blackboard on a Strategy Day",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default async (request: Request, context: Context) => {
  const res = await context.next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;

  const url = new URL(request.url);
  const m = url.pathname.startsWith("/partnerday") ? FOUNDER : ASSOCIATES;
  /* The link exactly as it was sent. Some apps open this one, so it has to keep
     the associate's own key, or the ?partner= that says who introduced them. */
  const here = esc(SITE + url.pathname + url.search);

  /* Replacements are functions, because "$5" and "$1" mean something in a string. */
  const put = (html: string, find: RegExp, value: string) => html.replace(find, (_all, before) => before + value);
  let html = await res.text();
  html = put(html, /(<title>)[^<]*/, esc(m.name));
  html = put(html, /(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*/g, esc(m.title));
  html = put(html, /(<meta (?:property|name)="(?:og|twitter):description" content=")[^"]*/g, esc(m.desc));
  html = put(html, /(<meta name="description" content=")[^"]*/, esc(m.desc));
  html = put(html, /(<meta (?:property|name)="(?:og|twitter):image" content=")[^"]*/g, m.image);
  html = put(html, /(<meta property="og:image:type" content=")[^"]*/, "image/jpeg");
  html = put(html, /(<meta property="og:image:alt" content=")[^"]*/, esc(m.alt));
  html = put(html, /(<meta property="og:url" content=")[^"]*/, here);
  html = put(html, /(<link rel="canonical" href=")[^"]*/, here);

  const headers = new Headers(res.headers);
  headers.delete("content-length");
  return new Response(html, { status: res.status, headers });
};

export const config = { path: ["/associates", "/associates/*", "/partnerday"], excludedPath: ["/associates/*.jpg"] };
