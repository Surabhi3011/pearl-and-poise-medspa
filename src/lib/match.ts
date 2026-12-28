import type { AreaId } from '../data/areas';
import type { Recovery, Treatment } from '../data/treatments';

const recoveryOrder: Record<Recovery, number> = { none: 0, 'a day or so': 1, 'several days': 2 };

/** Up to three treatments: lightest recovery first, then price. An order, not a ranking of quality. */
export function matchTreatments(all: Treatment[], area: AreaId, concern: string): Treatment[] {
  return all
    .filter((t) => t.areas.includes(area) && t.concerns.includes(concern))
    .sort((a, b) => recoveryOrder[a.recovery] - recoveryOrder[b.recovery] || a.fromPrice - b.fromPrice)
    .slice(0, 3);
}
