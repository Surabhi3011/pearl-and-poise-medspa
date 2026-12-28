import { describe, expect, test } from 'vitest';
import { areas } from '../src/data/areas';
import { concerns } from '../src/data/concerns';
import { guide } from '../src/data/guide';
import * as pages from '../src/data/home';
import { site } from '../src/data/site';
import { treatments } from '../src/data/treatments';
import { availableDays, formatDay, localToday } from '../src/lib/dates';
import { filterTreatments } from '../src/lib/filter';
import { matchTreatments, relatedTreatments } from '../src/lib/match';
import { formatMoney } from '../src/lib/money';
import { carriedSearch, parsePitchName } from '../src/lib/pitch';
import { parseShortlist, toggleSlug } from '../src/lib/shortlist';

const slugs = (list: { slug: string }[]) => list.map((t) => t.slug);

describe('matchTreatments', () => {
  test('every area has concerns, and every pair gives one to three results or the written fallback', () => {
    const empty: string[] = [];
    for (const area of areas) {
      const asked = concerns.filter((c) => c.areas.includes(area.id));
      expect(asked.length, area.id).toBeGreaterThan(0);
      for (const concern of asked) {
        const found = matchTreatments(treatments, area.id, concern.id);
        expect(found.length).toBeLessThanOrEqual(3);
        if (found.length === 0) empty.push(`${area.id}/${concern.id}`);
      }
    }
    // Deliberate: under-eye shadows go straight to a conversation. Anything new here is a data mistake.
    expect(empty).toEqual(['eyes/shadows']);
    expect(guide.noMatch).not.toBe('');
  });

  test('sorts by lightest recovery, then price', () => {
    expect(slugs(matchTreatments(treatments, 'cheeks', 'tone'))).toEqual(['skincare-plan', 'light-peel', 'light-therapy']);
    expect(slugs(matchTreatments(treatments, 'skin', 'dryness'))).toEqual(['skincare-plan', 'hydrating-facial']);
  });

  test('every treatment can be reached, and is marked as sample', () => {
    const reached = new Set(areas.flatMap((a) => concerns.filter((c) => c.areas.includes(a.id))
      .flatMap((c) => slugs(matchTreatments(treatments, a.id, c.id)))));
    expect(reached.size).toBe(treatments.length);
    for (const t of treatments) {
      expect(t.review).toBe('sample');
      expect(t.timeline.map((s) => s.day)).toEqual([0, 1, 3, 7, 14]);
      for (const id of t.concerns) expect(concerns.some((c) => c.id === id), id).toBe(true);
    }
  });
});

test('no banned claim or unkind word appears in the data', () => {
  const banned = /you need|\bbest\b|\btreats\b|guarantee|painless|risk-free|permanent|fda|flaw|imperfection|\bproblem|glow up|anti-age?ing|miracle|turn back time|elevate|indulge/gi;
  expect(JSON.stringify([areas, concerns, guide, pages, treatments, site]).match(banned)).toBeNull();
});

test('filterTreatments combines filters, and no filter returns everything', () => {
  expect(filterTreatments(treatments, {})).toHaveLength(treatments.length);
  expect(slugs(filterTreatments(treatments, { concern: 'tone', recovery: 'none' }))).toEqual(['skincare-plan']);
  expect(slugs(filterTreatments(treatments, { maxPrice: 120 }))).toEqual(['laser-hair-reduction', 'skincare-plan']);
  expect(filterTreatments(treatments, { maxPrice: 0 })).toEqual([]);
});

describe('shortlist', () => {
  test('ignores bad and repeated values and keeps five at most', () => {
    expect(parseShortlist('?t=microneedling,nope,<script>,microneedling,light-peel')).toEqual(['microneedling', 'light-peel']);
    expect(parseShortlist('')).toEqual([]);
    expect(parseShortlist('?t=')).toEqual([]);
    expect(parseShortlist(`?t=${slugs(treatments).join(',')}`)).toHaveLength(5);
  });

  test('toggles, stops at five, and survives a round trip', () => {
    const five = slugs(treatments).slice(0, 5);
    expect(toggleSlug([], 'light-peel')).toEqual(['light-peel']);
    expect(toggleSlug(['light-peel'], 'light-peel')).toEqual([]);
    expect(toggleSlug(five, 'skincare-plan')).toEqual(five);
    expect(parseShortlist(carriedSearch(five, null))).toEqual(five);
  });
});

describe('availableDays', () => {
  test('starts tomorrow, covers three weeks and skips Sunday and Monday', () => {
    const found = availableDays('2026-12-28', site.hours); // a Monday
    expect(found[0]).toBe('2026-12-29');
    expect(found.at(-1)).toBe('2027-01-16');
    expect(found).toHaveLength(15);
    expect(found).not.toContain('2027-01-03');
    expect(found).not.toContain('2027-01-04');
  });

  test('a clock change neither skips nor repeats a day', () => {
    const everyDay = { ...site.hours, sun: site.hours.tue, mon: site.hours.tue };
    expect(new Set(availableDays('2027-03-10', everyDay)).size).toBe(21);
  });
});

test('formatMoney', () => {
  expect(formatMoney(90)).toBe('$90');
  expect(formatMoney(1200)).toBe('$1,200');
});

test('relatedTreatments share a concern and never include the treatment itself', () => {
  for (const t of treatments) {
    const related = relatedTreatments(treatments, t);
    expect(related.length).toBeLessThanOrEqual(3);
    expect(slugs(related)).not.toContain(t.slug);
    for (const r of related) expect(r.concerns.some((c) => t.concerns.includes(c))).toBe(true);
  }
});

test('dates are the visitor\u2019s own day, written out in full', () => {
  expect(localToday(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05');
  expect(formatDay('2026-12-29')).toBe('Tuesday, December 29');
});

describe('pitch name', () => {
  test('accepts real practice names', () => {
    expect(parsePitchName('?for=Blue+Door+Clinic')).toBe('Blue Door Clinic');
    expect(parsePitchName('?for=Dr.%20O%E2%80%99Neil%20%26%20Co-Op')).toBe("Dr. O'Neil & Co-Op");
    expect(parsePitchName('?for=Est%C3%A9tica%2021')).toBe('Est\u00e9tica 21');
  });

  test('falls back on anything else', () => {
    for (const bad of ['', '?for=', '?for=+++', '?for=%26.-', '?for=<script>alert(1)</script>', `?for=${'a'.repeat(41)}`, '?for=a%0Ab', '?for=x"y']) {
      expect(parsePitchName(bad), bad).toBeNull();
    }
    expect(parsePitchName(`?for=${'a'.repeat(40)}`)).toHaveLength(40);
  });

  test('survives a round trip beside a shortlist', () => {
    const search = carriedSearch(['light-peel', 'microneedling'], "Dr. O'Neil & Co");
    expect(parsePitchName(search)).toBe("Dr. O'Neil & Co");
    expect(parseShortlist(search)).toEqual(['light-peel', 'microneedling']);
    expect(carriedSearch([], null)).toBe('');
  });
});
