interface Stroke {
  d: string;
  width?: number;
  opacity?: number;
}

/** Drawn once and repeated on the other side of x = 200. */
const mirrored: Stroke[] = [
  // Closed lid, lashes, crease
  { d: 'M122 230 C130 243 146 249 159 247 C169 246 177 241 182 235', width: 2.3 },
  { d: 'M125 235 L120 239 M132 241 L128 247', width: 1.2, opacity: 0.8 },
  { d: 'M129 219 C142 210 162 211 174 221', width: 1, opacity: 0.6 },
  // Ear
  { d: 'M97 226 C85 216 78 229 83 251 C87 271 97 284 105 281' },
  { d: 'M91 238 C89 248 93 262 99 268', width: 1, opacity: 0.6 },
  // Neck, collarbone
  { d: 'M147 374 C151 410 150 438 139 457 C127 477 92 487 44 500' },
  { d: 'M116 508 C142 501 168 505 184 520', width: 1.3, opacity: 0.7 },
  { d: 'M168 404 C172 440 176 470 188 502', width: 1, opacity: 0.35 },
];

const single: Stroke[] = [
  // One brow runs into the nose; the other stands alone
  { d: 'M118 207 C132 191 158 187 176 197 C188 206 189 232 187 256 C186 272 180 284 178 293 C176 302 182 307 189 305 C194 311 206 311 211 305 C218 307 224 302 222 294' },
  { d: 'M282 207 C268 191 243 187 225 197' },
  // Mouth
  { d: 'M169 342 C173 342 176 341 180 339 C187 335 190 333 194 333 C197 333 198 335 200 335 C202 335 203 333 206 333 C210 333 213 335 220 339 C224 341 227 342 231 342', width: 1.7 },
  { d: 'M169 342 C183 344 191 348 200 347 C209 348 217 344 231 342', width: 1.5 },
  { d: 'M178 352 C188 363 212 363 222 352', width: 1.5 },
  // Jaw
  { d: 'M97 214 C96 250 102 286 114 315 C127 346 155 378 179 394 Q200 406 221 394 C245 378 273 346 286 315 C298 286 304 250 303 214' },
];

/** Hair falls from a side parting in widening bands, like the growth lines of a shell. */
const BANDS = 8;
const hair: Stroke[] = Array.from({ length: BANDS }, (_, i) => {
  const t = i / (BANDS - 1);
  const k = t * (0.4 + 0.6 * t);
  const edge = i === 0 || i === BANDS - 1;
  const n = (value: number) => Math.round(value * 10) / 10;
  const top = n(88 - k * 30);
  return {
    d:
      `M${n(97 - k * 22)} ${n(214 + k * 4)} C${n(92 - k * 42)} ${n(150 - k * 46)} ${n(142 - k * 30)} ${n(116 - k * 88)} 236 ${top}` +
      ` C${n(286 + k * 30)} ${n(112 - k * 62)} ${n(306 + k * 32)} ${n(158 - k * 30)} ${n(303 + k * 22)} ${n(214 + k * 4)}`,
    width: edge ? 1.8 : 1.1,
    opacity: edge ? 1 : 0.75,
  };
});

const draw = (strokes: Stroke[]) =>
  strokes.map(({ d, width = 1.8, opacity }) => <path key={d} d={d} strokeWidth={width} opacity={opacity} />);

/** An original line drawing, 400 units wide. The parent sets the stroke colour. */
export function Face({ id }: { id: string }) {
  return (
    <g id={id} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {draw(hair)}
      {draw(single)}
      {draw(mirrored)}
      <g transform="matrix(-1 0 0 1 400 0)">{draw(mirrored)}</g>
    </g>
  );
}
