// Medidas de la botonera y de la hoja. Los mismos valores salen en el PDF y en el SVG de la Cricut.
export const print = {
  paper: { width: 210, height: 297 },
  dpi: 300,
  inch: 25.4,
  margin: 5,
  nudge: [2.5, 0] as [number, number],
  gap: 3,
  jpeg: 0.92,
  sheet: '#ffffff',
  cut: { color: '#9aa0a6', width: 0.15 },
  fold: { color: '#ffffff', width: 0.2, dash: [1, 1], alpha: 0.55 },
  tone: { gamma: 1.45, shadows: 2, luma: [54, 183, 19], strip: 256 },
  reach: 5,
  safe: 2, // mm hacia adentro de la cara que conviene dejar libre
} as const;

export const SHAPES = {
  square: { label: 'Cuadrado', size: 'Corte 60 × 60 mm · se ven 50', side: 60, face: 50, round: false },
  round: { label: 'Circular', size: 'Corte de 69 mm · se ven 58', side: 69, face: 58, round: true },
} as const;

export type ShapeId = keyof typeof SHAPES;
export type Shape = (typeof SHAPES)[ShapeId];

/**
 * Esquinas del cuadrado: radio en la cara que se ve (mm). El corte sigue la misma curva, 5 mm más afuera
 * (con 7 en la cara, el corte va a 12). 0 = esquinas rectas. Se elige en el editor y se guarda en este navegador.
 */
export const CORNER_KEY = 'qillqa:botones:esquinas';
const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(CORNER_KEY) : null;
export const corner = { face: saved !== null && Number.isFinite(Number(saved)) ? Number(saved) : 7 };
export const setCorner = (mm: number) => {
  corner.face = mm;
  if (typeof localStorage !== 'undefined') localStorage.setItem(CORNER_KEY, String(mm));
};

/** Radio de la esquina de un contorno de `size` mm de lado (cara, corte o zona segura). */
export const radiusAt = (s: Shape, size: number) =>
  s.round ? size / 2 : corner.face > 0 ? Math.max(0, Math.min(size / 2, corner.face + (size - s.face) / 2)) : 0;

/** Traza el contorno de la pieza (círculo o cuadrado redondeado) de `size` mm centrado en (cx, cy), ya escalado. */
export function shapePath(ctx: CanvasRenderingContext2D, s: Shape, size: number, cx: number, cy: number, scale = 1) {
  const h = (size * scale) / 2;
  if (s.round) ctx.arc(cx, cy, h, 0, Math.PI * 2);
  else ctx.roundRect(cx - h, cy - h, 2 * h, 2 * h, radiusAt(s, size) * scale);
}
export type Spot = readonly [number, number];
