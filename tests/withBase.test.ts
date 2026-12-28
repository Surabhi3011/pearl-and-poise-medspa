import { expect, test } from 'vitest';
import { withBase } from '../src/lib/withBase';

test('joins base and path with exactly one slash', () => {
  for (const base of ['/site', '/site/']) {
    expect(withBase('/', base)).toBe('/site/');
    expect(withBase('/consultation/', base)).toBe('/site/consultation/');
    expect(withBase('#guide', base)).toBe('/site/#guide');
  }
  expect(withBase('/consultation/', '/')).toBe('/consultation/');
});
