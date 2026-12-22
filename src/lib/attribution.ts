/*
  Where a visitor came from (Sean, 12 Dec 2026: "i also want to make sure that these
  leads would be tracked, with complete and absolute tracking built out properly").

  Runs once on every page load (main.tsx). Keeps two records in localStorage:
    ae_ft  first touch: the very first time this browser landed. Never overwritten.
    ae_lt  last touch: the most recent visit that carried a campaign or an outside referrer.
  Each holds the utm_* params, fbclid/gclid, the referrer, the landing page and the time.
  Forms send both (readAttribution), so a lead shows where they first found Sean and what
  brought them back the day they signed up.
*/

export type Touch = {
  at: string;
  landing: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  gclid?: string;
};

const FT = 'ae_ft';
const LT = 'ae_lt';
const PT = 'ae_partner';
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'] as const;

const clip = (s: string, n = 200) => s.slice(0, n);

export function captureAttribution(): void {
  try {
    const q = new URLSearchParams(window.location.search);
    const t: Touch = { at: new Date().toISOString(), landing: clip(window.location.pathname + window.location.search) };
    let ref = '';
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.hostname !== window.location.hostname) ref = clip(r.hostname + r.pathname, 120);
    } catch { /* bad referrer */ }
    if (ref) t.referrer = ref;
    let campaign = false;
    for (const k of KEYS) {
      const v = q.get(k);
      if (v) { t[k] = clip(v, 120); campaign = true; }
    }
    if (!localStorage.getItem(FT)) localStorage.setItem(FT, JSON.stringify(t));
    if (campaign || ref || !localStorage.getItem(LT)) localStorage.setItem(LT, JSON.stringify(t));
    /* Sean, 22 Dec: a partner's link is ?partner=<slug>. The latest partner wins.
       The server checks the slug against its partner list (netlify/functions/_partners.ts). */
    const partner = (q.get('partner') || '').trim().toLowerCase();
    if (/^[a-z0-9-]{2,40}$/.test(partner)) localStorage.setItem(PT, JSON.stringify({ slug: partner, at: t.at }));
  } catch {
    /* private mode: no attribution, never an error */
  }
}

/* The partner whose link this browser last came through, or null. */
export function readPartner(): string | null {
  try { return (JSON.parse(localStorage.getItem(PT) || 'null') as { slug?: string } | null)?.slug || null; } catch { return null; }
}

export function readAttribution(): { first: Touch | null; last: Touch | null } {
  const get = (k: string) => {
    try { return JSON.parse(localStorage.getItem(k) || 'null') as Touch | null; } catch { return null; }
  };
  return { first: get(FT), last: get(LT) };
}

/* Lead magnets this browser has opted into, e.g. { hooks: '2026-12-12T01:00:00Z' }. Sent with
   the application so Sean sees "came through the hooks training" on the application alert. */
const LM = 'ae_lead_magnets';
export function markLeadMagnet(name: string, email: string): void {
  try {
    const all = JSON.parse(localStorage.getItem(LM) || '{}');
    all[name] = { at: new Date().toISOString(), email };
    localStorage.setItem(LM, JSON.stringify(all));
  } catch { /* never load bearing */ }
}
export function readLeadMagnets(): Record<string, { at: string; email: string }> {
  try { return JSON.parse(localStorage.getItem(LM) || '{}'); } catch { return {}; }
}
