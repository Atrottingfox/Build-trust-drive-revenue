import { describe, expect, it } from 'vitest';
import { FORMATS, POSTS, bottleneck, lineUp, type SourceId } from './formatPicker';

const names = (n: number, have: SourceId[], media: boolean) => lineUp(n, new Set(have), media).map((p) => p.format?.name ?? null);

describe('format picker', () => {
  it('under 10 posts is three jobs: Attention, Alignment, Authorship', () => {
    expect(lineUp(3, new Set(), false).map((p) => p.job.id)).toEqual(['attention', 'alignment', 'authorship']);
  });
  it('15 posts or more covers all four jobs, never more than one format each', () => {
    expect(lineUp(4, new Set(), false)).toHaveLength(4);
    expect(lineUp(7, new Set(), false)).toHaveLength(4);
  });
  it('capture first: what the week feeds wins over create', () => {
    expect(names(3, ['podcast', 'dms'], true)).toEqual(['Clipped moments', 'Belief breaker', 'Question and answer']);
  });
  it("nothing in the week and no media day picks nothing (his rule: if nothing feeds it, don't pick it)", () => {
    expect(names(4, [], false)).toEqual([null, null, null, null]);
  });
  it('a media day fills each job with its first create format', () => {
    expect(names(4, [], true)).toEqual(['Signature series', 'Belief breaker', 'Draw / show', null]);
  });
  it('client breakdown needs a client with the result', () => {
    expect(names(4, ['client'], true)[3]).toBe('Client interview');
    expect(lineUp(4, new Set(['client']), true)[3].alsoReady.map((f) => f.name)).toEqual(['Client breakdown']);
  });
  it('lowest score is the bottleneck, a tie for lowest goes to Visibility', () => {
    expect(bottleneck({ clarity: 2, visibility: 4, authority: 3, quality: 5 })).toEqual({ id: 'clarity', tie: false });
    expect(bottleneck({ clarity: 2, visibility: 4, authority: 2, quality: 5 })).toEqual({ id: 'visibility', tie: true });
  });
  it('posts a week sets the count: 15 is 4, 20 is 5, 25 is 6, 30 is 7', () => {
    expect(POSTS.map((p) => p.formats)).toEqual([3, 3, 4, 5, 6, 7]);
  });
  it('every capture format has a source, testimonials is not in the line up', () => {
    for (const f of FORMATS) if (f.mode === 'Capture') expect(f.fedBy?.length).toBeGreaterThan(0);
    expect(FORMATS.some((f) => f.name === 'Testimonials')).toBe(false);
  });
  it('no em dashes or middle dots in any line', () => {
    expect(JSON.stringify(FORMATS)).not.toMatch(/[\u2014\u00b7]/);
  });
});
