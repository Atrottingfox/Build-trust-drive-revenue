import { useEffect } from 'react';
import { isVideoPath } from './videoPath';

/*
  Visit tracking for every unlisted client page, posted to Slack.

  Switched on from SEO, for any page marked noIndex, so a new client page is
  tracked the day it exists without anybody remembering to add it. The question
  it answers is "has Erina actually looked at /upscale, and did she get to the
  button", which GoHighLevel tags cannot, because most of these pages carry no
  contact id.

  Two messages per visit: one on open, one when they leave with how long they
  were actually on it, how far down they got and what they clicked.

  Team visits are marked, not dropped, so a test still shows the wiring works
  but nobody mistakes it for the client. Open any page once with ?team to mark
  that browser, ?team=off to clear it.

  Never load bearing. Every call is wrapped and nothing waits on it.
*/

const ENDPOINT = '/.netlify/functions/page-visit';

/* Sean, 10 Dec: on a /v/ video page he wants ONE Slack line per visit, sent
   when they leave: how much of the video they watched and at what speed. The
   video page hands its numbers over through setVisitExtra. Since 11 Dec an open
   line goes too, and the first summary always goes, even a 3 second bounce, so a visit is
   never silent. */
let extra: (() => Record<string, unknown>) | null = null;
export function setVisitExtra(fn: (() => Record<string, unknown>) | null) {
  extra = fn;
}
function readExtra(): Record<string, unknown> | undefined {
  try {
    return extra ? extra() : undefined;
  } catch {
    return undefined;
  }
}
const TEAM_KEY = 'ae_team';
/* Sean, 25 Nov: "track who they are and what they're doing". A personal link
   (?c= or ?for=) is remembered in this browser, so later visits without the
   link are still named. Visits are counted per browser. */
const WHO_KEY = 'ae_who';
const COUNT_KEY = 'ae_visits';

function rememberWho(contactId: string | null, forName: string | null): { contactId: string | null; forName: string | null } {
  try {
    if (contactId || forName) {
      localStorage.setItem(WHO_KEY, JSON.stringify({ contactId, forName }));
      return { contactId, forName };
    }
    const saved = JSON.parse(localStorage.getItem(WHO_KEY) || 'null');
    if (saved && typeof saved === 'object') return { contactId: saved.contactId || null, forName: saved.forName || null };
  } catch {
    /* storage blocked: unnamed */
  }
  return { contactId, forName };
}

function visitNumber(): number {
  try {
    const n = (Number(localStorage.getItem(COUNT_KEY)) || 0) + 1;
    localStorage.setItem(COUNT_KEY, String(n));
    return n;
  } catch {
    return 0;
  }
}

/* Tags the Clarity recording, so a Slack line leads straight to the session:
   in Clarity, filter by custom tag visit = the id in the Slack line. */
function tagClarity(visitId: string, who: { contactId: string | null; forName: string | null }, n: number) {
  try {
    /* Clarity loads after the page finishes loading, which is later than this
       runs, so the tag used to be skipped. Queue it the way Clarity's own
       snippet does, and Clarity applies it when it arrives. */
    const w = window as unknown as { clarity?: ((...a: unknown[]) => void) & { q?: unknown[][] } };
    if (!w.clarity) {
      const stub = ((...a: unknown[]) => { (stub.q = stub.q || []).push(a); }) as ((...a: unknown[]) => void) & { q?: unknown[][] };
      w.clarity = stub;
    }
    const c = w.clarity;
    c('set', 'visit', visitId);
    if (n) c('set', 'visit_number', String(n));
    if (who.contactId) {
      c('identify', who.contactId);
      c('set', 'contact', who.contactId);
    }
    if (who.forName) c('set', 'person', who.forName);
  } catch {
    /* tracking never breaks a page */
  }
}

/* A tab switch sends an update only when this much more time has been spent,
   so flicking between tabs does not fill Slack. */
const UPDATE_AFTER_SECONDS = 15;

function isTeam(): boolean {
  try {
    const flag = new URLSearchParams(window.location.search).get('team');
    if (flag === 'off') localStorage.removeItem(TEAM_KEY);
    else if (flag !== null) localStorage.setItem(TEAM_KEY, '1');
    return localStorage.getItem(TEAM_KEY) === '1';
  } catch {
    return false;
  }
}

function send(body: Record<string, unknown>, leaving = false) {
  /* Sean, 11 Dec: "make sure any notifications that are me going on page aren't
     included". A browser marked with ?team sends nothing at all. To check the
     wiring, use /.netlify/functions/page-visit?test instead. */
  if (body.team) return;
  try {
    const json = JSON.stringify(body);
    if (leaving && navigator.sendBeacon) {
      navigator.sendBeacon(ENDPOINT, new Blob([json], { type: 'application/json' }));
      return;
    }
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: json, keepalive: true }).catch(
      () => {}
    );
  } catch {
    /* tracking never breaks a page */
  }
}

function clickLabel(el: Element): string {
  const text = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
  return (text || el.getAttribute('href') || el.tagName.toLowerCase()).slice(0, 60);
}

export function usePageVisits(path: string, title: string, enabled: boolean) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const visitId = Math.random().toString(36).slice(2, 10);
    const qs = new URLSearchParams(window.location.search);
    /* A personal link, /founding?for=jane, names the visit without a GHL id. Remembered after. */
    const who = rememberWho(qs.get('c'), qs.get('for'));
    const n = visitNumber();
    const base = {
      visitId,
      path,
      title,
      contactId: who.contactId,
      forName: who.forName,
      remembered: !qs.get('c') && !qs.get('for') && Boolean(who.contactId || who.forName),
      visitNumber: n,
      team: isTeam(),
      referrer: document.referrer || '',
      utm: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map((k) => qs.get(k)).filter(Boolean).join(' / '),
    };
    tagClarity(visitId, who, n);

    let activeMs = 0;
    let visibleSince = document.visibilityState === 'visible' ? Date.now() : 0;
    let maxScroll = 0;
    let sentSeconds = 0;
    const clicks: string[] = [];

    const videoPage = isVideoPath(path);
    let sentAny = false;
    let lastVideo = '';

    const seconds = () => Math.round((activeMs + (visibleSince ? Date.now() - visibleSince : 0)) / 1000);

    const onScroll = () => {
      const doc = document.documentElement;
      const room = doc.scrollHeight - window.innerHeight;
      const pct = room <= 0 ? 100 : Math.round((window.scrollY / room) * 100);
      if (pct > maxScroll) maxScroll = Math.min(100, pct);
    };

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest('a, button');
      if (!el) return;
      clicks.push(clickLabel(el));
      if (clicks.length > 20) clicks.shift();
    };

    const summary = () => {
      const s = seconds();
      /* Under 3 seconds on screen is a robot or a mis-tap: nothing to report. */
      if (!opened && s < 3) return;
      if (!opened) {
        opened = true;
        send({ ...base, kind: 'open' }, true);
      }
      const video = videoPage ? readExtra() : undefined;
      const videoKey = video ? JSON.stringify(video) : '';
      if (videoPage) {
        /* First leave always sends. After that only when they watched more. */
        if (sentAny && videoKey === lastVideo) return;
      } else if (s - sentSeconds < UPDATE_AFTER_SECONDS && !clicks.length) return;
      sentSeconds = s;
      sentAny = true;
      lastVideo = videoKey;
      send({ ...base, kind: 'summary', seconds: s, scroll: maxScroll, clicks: [...clicks], ...(video ? { video } : {}) }, true);
      clicks.length = 0;
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        if (visibleSince) activeMs += Date.now() - visibleSince;
        visibleSince = 0;
        summary();
      } else if (!visibleSince) {
        visibleSince = Date.now();
      }
    };

    /* Sean, 11 Dec: "if someone jumps onto any page that's /v/ ... i'm getting a
       slack notification". The open line goes once the page has been on screen
       for 3 seconds. Link preview robots (WhatsApp, Instagram and Messenger open
       every link from Meta's data centres) leave at 0 seconds, so they never
       post, and neither does their leave line. */
    let opened = false;
    const openTimer = window.setInterval(() => {
      if (opened || seconds() < 3) return;
      opened = true;
      window.clearInterval(openTimer);
      send({ ...base, kind: 'open' });
    }, 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick, true);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', summary);

    return () => {
      window.clearInterval(openTimer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', summary);
      summary();
    };
  }, [path, title, enabled]);
}
