import type { Recovery, Treatment } from '../data/treatments';

export interface TreatmentFilter {
  concern?: string;
  recovery?: Recovery;
  maxPrice?: number;
}

export function filterTreatments(all: Treatment[], { concern, recovery, maxPrice }: TreatmentFilter): Treatment[] {
  return all.filter(
    (t) =>
      (concern === undefined || t.concerns.includes(concern)) &&
      (recovery === undefined || t.recovery === recovery) &&
      (maxPrice === undefined || t.fromPrice <= maxPrice),
  );
}
