export type AreaId = 'forehead' | 'eyes' | 'cheeks' | 'lips' | 'jaw' | 'neck' | 'skin';

export interface Area {
  id: AreaId;
  label: string;
  /** Where the button sits on the drawing, in drawing units. Null: list only. */
  point: { x: number; y: number } | null;
  /** The soft light, in drawing units. `mirror` adds a matching one on the other side. */
  light: { x: number; y: number; rx: number; ry: number; mirror: boolean };
}

/** The visible part of the drawing, in drawing units. The face is centred on x = 200. */
export const DRAWING = { x: 20, y: 36, width: 360, height: 484 };

export const areas: Area[] = [
  { id: 'forehead', label: 'Forehead', point: { x: 200, y: 158 }, light: { x: 200, y: 160, rx: 100, ry: 52, mirror: false } },
  { id: 'eyes', label: 'Around the eyes', point: { x: 252, y: 268 }, light: { x: 252, y: 232, rx: 56, ry: 40, mirror: true } },
  { id: 'cheeks', label: 'Cheeks', point: { x: 140, y: 296 }, light: { x: 262, y: 288, rx: 46, ry: 48, mirror: true } },
  { id: 'lips', label: 'Lips', point: { x: 200, y: 342 }, light: { x: 200, y: 342, rx: 54, ry: 32, mirror: false } },
  { id: 'jaw', label: 'Jaw and chin', point: { x: 258, y: 366 }, light: { x: 200, y: 392, rx: 88, ry: 38, mirror: false } },
  { id: 'neck', label: 'Neck', point: { x: 200, y: 458 }, light: { x: 200, y: 460, rx: 74, ry: 52, mirror: false } },
  { id: 'skin', label: 'All over skin', point: null, light: { x: 200, y: 270, rx: 230, ry: 300, mirror: false } },
];
