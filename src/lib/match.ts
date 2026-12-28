import type { AreaId } from '../data/areas';
import type { Recovery, Treatment } from '../data/treatments';

const recoveryOrder: Record<Recovery, number> = { none: 0, 'a day or so': 1, 'several days': 2 };

const lightestFirst = (a: Treatment, b: Treatment) =>
  recoveryOrder[a.recovery] - recoveryOrder[b.recovery] || a.fromPrice - b.fromPrice;

/** Up to three treatments: lightest recovery first, then price. An order, not a ranking of quality. */
export function matchTreatments(all: Treatment[], area: AreaId, concern: string): Treatment[] {
  return all
    .filter((t) => t.areas.includes(area) && t.concerns.includes(concern))
    .sort(lightestFirst)
    .slice(0, 3);
}

/** Up to three other treatments that share a concern, in the same order as the guide. */
export function relatedTreatments(all: Treatment[], treatment: Treatment): Treatment[] {
  return all
    .filter((t) => t.slug !== treatment.slug && t.concerns.some((c) => treatment.concerns.includes(c)))
    .sort(lightestFirst)
    .slice(0, 3);
}
