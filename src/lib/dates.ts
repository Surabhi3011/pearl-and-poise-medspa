import type { Day, Site } from '../data/site';

const days: Day[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const WINDOW_DAYS = 21;

/** The visitor's own calendar date, as "YYYY-MM-DD". */
export const localToday = (now = new Date()): string =>
  [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

const dayFormat = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** "2026-12-29" becomes "Tuesday, December 29". */
export const formatDay = (day: string): string => dayFormat.format(new Date(`${day}T00:00:00Z`));

/** Open days for the three weeks after `today`, as "YYYY-MM-DD". UTC keeps clock changes out of the sum. */
export function availableDays(today: string, hours: Site['hours']): string[] {
  const result: string[] = [];
  const date = new Date(`${today}T00:00:00Z`);
  for (let i = 0; i < WINDOW_DAYS; i++) {
    date.setUTCDate(date.getUTCDate() + 1);
    const day = days[date.getUTCDay()];
    if (day && hours[day]) result.push(date.toISOString().slice(0, 10));
  }
  return result;
}
