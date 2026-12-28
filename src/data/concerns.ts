import type { AreaId } from './areas';

export interface Concern {
  id: string;
  label: string;
  areas: AreaId[];
}

export const concerns: Concern[] = [
  { id: 'frown-lines', label: 'Lines when I frown', areas: ['forehead'] },
  { id: 'brow-lines', label: 'Lines when I raise my brows', areas: ['forehead'] },
  { id: 'smile-lines', label: 'Lines when I smile', areas: ['eyes'] },
  { id: 'shadows', label: 'Shadows under my eyes', areas: ['eyes'] },
  { id: 'volume', label: 'Less fullness than before', areas: ['cheeks', 'lips'] },
  { id: 'definition', label: 'Shape and definition', areas: ['lips', 'jaw'] },
  { id: 'tone', label: 'Uneven tone', areas: ['forehead', 'cheeks', 'neck', 'skin'] },
  { id: 'texture', label: 'Uneven texture', areas: ['forehead', 'cheeks', 'skin'] },
  { id: 'marks', label: 'Marks after breakouts', areas: ['cheeks', 'jaw', 'skin'] },
  { id: 'fine-lines', label: 'Fine lines at rest', areas: ['eyes', 'neck', 'skin'] },
  { id: 'dryness', label: 'Dry or tight skin', areas: ['cheeks', 'neck', 'skin'] },
  { id: 'hair', label: 'Hair I would like less of', areas: ['lips', 'jaw', 'neck'] },
];
