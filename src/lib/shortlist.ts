import { treatments } from '../data/treatments';

export const MAX_SHORTLIST = 5;

/** Reads `?t=microneedling,light-peel`. Unknown and repeated values are dropped. */
export function parseShortlist(search: string): string[] {
  const asked = (new URLSearchParams(search).get('t') ?? '').split(',');
  const known = asked.filter((slug) => treatments.some((t) => t.slug === slug));
  return [...new Set(known)].slice(0, MAX_SHORTLIST);
}

export function shortlistQuery(slugs: string[]): string {
  return slugs.length > 0 ? `?t=${slugs.join(',')}` : '';
}

/** Adds or removes a treatment. Adding to a full shortlist changes nothing. */
export function toggleSlug(slugs: string[], slug: string): string[] {
  if (slugs.includes(slug)) return slugs.filter((s) => s !== slug);
  return slugs.length < MAX_SHORTLIST ? [...slugs, slug] : slugs;
}
