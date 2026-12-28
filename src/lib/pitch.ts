const ALLOWED = /^[\p{L}\p{N} &'.-]{1,40}$/u;

/** Reads `?for=Their+Practice`. Anything outside the allowed characters or length gives null. */
export function parsePitchName(search: string): string | null {
  const name = (new URLSearchParams(search).get('for') ?? '').replaceAll('\u2019', "'").trim();
  return ALLOWED.test(name) && /[\p{L}\p{N}]/u.test(name) ? name : null;
}

/** The address query every internal link carries: the shortlist and the pitch name. */
export function carriedSearch(slugs: readonly string[], name: string | null): string {
  const parts: string[] = [];
  if (slugs.length > 0) parts.push(`t=${slugs.join(',')}`);
  if (name) parts.push(`for=${encodeURIComponent(name).replaceAll('%20', '+')}`);
  return parts.length > 0 ? `?${parts.join('&')}` : '';
}
