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
export type Spot = readonly [number, number];
