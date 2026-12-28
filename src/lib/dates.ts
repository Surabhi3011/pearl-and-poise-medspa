import type { Day, Site } from '../data/site';

const days: Day[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const WINDOW_DAYS = 21;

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
