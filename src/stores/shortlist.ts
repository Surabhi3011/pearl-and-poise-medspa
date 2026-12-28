import { atom } from 'nanostores';

/** In memory only. A shortlist is private, so it is never written to browser storage. */
export const shortlist = atom<string[]>([]);
