// Calibración: cuánto se aparta lo impreso de lo cortado, en números que se pueden leer con una regla.
// Se corrige moviendo lo IMPRESO: Design Space pone el corte siempre en el mismo lugar del tapete y bota la posición del SVG.
export type Point = readonly [number, number];
/** x' = a·x + c·y + e · y' = b·x + d·y + f (el mismo orden que `ctx.transform`). */
export type Matrix = readonly [number, number, number, number, number, number];

/** Dónde se lee: el aro de arriba a la izquierda, y la distancia de ese aro a los otros dos. */
export interface Frame { readonly origin: Point; readonly wide: number; readonly tall: number }
/** `dx`, `dy`: mm que el corte cae a la derecha y más abajo del aro. `wide`, `tall`: lo que miden en papel las distancias del marco. `turn`: grados. */
export interface Fit { dx: number; dy: number; wide: number; tall: number; turn: number }
/** Cuánto mide de verdad un cuadrado cortado de 100 mm. */
export interface CutSize { wide: number; tall: number }
export interface Calibration { sheet: Fit; cricut: Fit; cut: CutSize; date?: string }

// centros de los aros en cada hoja de prueba (ver hoja.ts)
export const SHEET: Frame = { origin: [25, 25], wide: 160, tall: 247 };
export const CRICUT: Frame = { origin: [25, 25], wide: 120, tall: 180 };
export const CUT_SIDE = 100;
/** Esquina de arriba a la izquierda de todo corte: Design Space lo lleva a su cero, así que el tamaño se corrige desde aquí. */
export const CUT_ORIGIN: Point = [7.5, 5];

export const LIMITS = { move: 20, stretch: 0.12, turn: 5 } as const;

export const neutral = (f: Frame): Fit => ({ dx: 0, dy: 0, wide: f.wide, tall: f.tall, turn: 0 });
export const NONE: Calibration = { sheet: neutral(SHEET), cricut: neutral(CRICUT), cut: { wide: CUT_SIDE, tall: CUT_SIDE } };

export const isNeutral = (fit: Fit, f: Frame) => !fit.dx && !fit.dy && !fit.turn && fit.wide === f.wide && fit.tall === f.tall;
export const isCutNeutral = (c: CutSize) => c.wide === CUT_SIDE && c.tall === CUT_SIDE;

const within = (v: unknown, middle: number, reach: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.max(middle - reach, Math.min(middle + reach, v)) : middle;
export const cleanFit = (x: Partial<Fit> | undefined, f: Frame): Fit => ({
  dx: within(x?.dx, 0, LIMITS.move), dy: within(x?.dy, 0, LIMITS.move),
  wide: within(x?.wide, f.wide, f.wide * LIMITS.stretch), tall: within(x?.tall, f.tall, f.tall * LIMITS.stretch),
  turn: within(x?.turn, 0, LIMITS.turn),
});
/** Lo que venga de fuera (guardado, enlace) queda completo y dentro de límites. */
export const clean = (x: Partial<Calibration> | null | undefined): Calibration => ({
  sheet: cleanFit(x?.sheet, SHEET),
  cricut: cleanFit(x?.cricut, CRICUT),
  cut: { wide: within(x?.cut?.wide, CUT_SIDE, CUT_SIDE * LIMITS.stretch), tall: within(x?.cut?.tall, CUT_SIDE, CUT_SIDE * LIMITS.stretch) },
  ...(typeof x?.date === 'string' && /^\d{4}-\d\d-\d\d$/.test(x.date) ? { date: x.date } : {}),
});

export const IDENTITY: Matrix = [1, 0, 0, 1, 0, 0];
export const isIdentity = (m: Matrix) => m.every((v, i) => v === IDENTITY[i]);
export const at = ([a, b, c, d, e, f]: Matrix, [x, y]: Point): Point => [a * x + c * y + e, b * x + d * y + f];
/** Primero `q`, después `p`. */
export const after = (p: Matrix, q: Matrix): Matrix => {
  const [e, f] = at(p, [q[4], q[5]]);
  return [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], e, f];
};

/** Del lugar donde corta la Cricut al lugar donde hay que dibujar para que la impresora caiga ahí mismo. */
export const matrixOf = (fit: Fit, f: Frame): Matrix => {
  if (isNeutral(fit, f)) return IDENTITY;
  const t = (fit.turn * Math.PI) / 180, kx = f.wide / fit.wide, ky = f.tall / fit.tall;
  const [a, b, c, d] = [kx * Math.cos(t), kx * Math.sin(t), -ky * Math.sin(t), ky * Math.cos(t)];
  const [x, y] = f.origin;
  return [a, b, c, d, x + fit.dx - a * x - c * y, y + fit.dy - b * x - d * y];
};

/** Agranda o achica el corte para que salga a su medida. */
export const cutScale = (c: CutSize): Point => [CUT_SIDE / c.wide, CUT_SIDE / c.tall];
export const cutMatrix = (c: CutSize): Matrix => {
  if (isCutNeutral(c)) return IDENTITY;
  const [kx, ky] = cutScale(c), [x, y] = CUT_ORIGIN;
  return [kx, 0, 0, ky, x - kx * x, y - ky * y];
};

/** Lo que se aplica al dibujar cada hoja. */
export const sheetMatrix = (c: Calibration) => after(matrixOf(c.sheet, SHEET), cutMatrix(c.cut));
export const cricutMatrix = (c: Calibration) => matrixOf(c.cricut, CRICUT);

export interface Pair { readonly from: Point; readonly to: Point }

/** Mínimos cuadrados: la transformación que mejor lleva cada `from` a su `to`, y cuánto se aparta (mm). */
export function fitted(pairs: readonly Pair[]): { matrix: Matrix; error: number } {
  const n = pairs.length;
  if (n < 3) throw new Error('Hacen falta tres puntos.');
  const mean = (pick: (p: Pair) => number) => pairs.reduce((s, p) => s + pick(p), 0) / n;
  const [mx, my, mu, mv] = [mean((p) => p.from[0]), mean((p) => p.from[1]), mean((p) => p.to[0]), mean((p) => p.to[1])];
  const sum = (pick: (x: number, y: number, u: number, v: number) => number) =>
    pairs.reduce((s, { from, to }) => s + pick(from[0] - mx, from[1] - my, to[0] - mu, to[1] - mv), 0);
  const xx = sum((x) => x * x), xy = sum((x, y) => x * y), yy = sum((_, y) => y * y);
  const det = xx * yy - xy * xy;
  if (Math.abs(det) < 1e-6) throw new Error('Los puntos están en una sola línea.');
  const row = (xw: number, yw: number) => [(xw * yy - yw * xy) / det, (yw * xx - xw * xy) / det];
  const [a, c] = row(sum((x, _, u) => x * u), sum((_, y, u) => y * u));
  const [b, d] = row(sum((x, _, __, v) => x * v), sum((_, y, __, v) => y * v));
  const matrix: Matrix = [a, b, c, d, mu - a * mx - c * my, mv - b * mx - d * my];
  const off = pairs.map((p) => { const [u, v] = at(matrix, p.from); return (u - p.to[0]) ** 2 + (v - p.to[1]) ** 2; });
  return { matrix, error: Math.sqrt(off.reduce((s, v) => s + v, 0) / n) };
}

const round = (v: number, k: number) => Math.round(v * k) / k;
/** Los cinco números que describen la transformación (el sesgo, si hay, se ignora: ni la impresora ni la Cricut lo hacen). */
export function readFit(m: Matrix, f: Frame): Fit {
  const [x, y] = at(m, f.origin);
  const turn = (Math.atan2(m[1], m[0]) + Math.atan2(-m[2], m[3])) / 2;
  return {
    dx: round(x - f.origin[0], 100) || 0, dy: round(y - f.origin[1], 100) || 0,
    wide: round(f.wide / Math.hypot(m[0], m[1]), 100), tall: round(f.tall / Math.hypot(m[2], m[3]), 100),
    turn: round((turn * 180) / Math.PI, 100) || 0,
  };
}

/**
 * De lo medido en una hoja de prueba a la calibración. `pairs`: dónde debía caer cada hueco y dónde cayó, en medidas de la hoja.
 * `drawn`: con qué se dibujó esa hoja (si ya llevaba una corrección, la nueva se suma a la anterior). `cut`: el corrector de tamaño del corte.
 */
export const measured = (pairs: readonly Pair[], f: Frame, drawn: Matrix = IDENTITY, cut: Matrix = IDENTITY) => {
  const { matrix, error } = fitted(pairs.map(({ from, to }) => ({ from: at(cut, from), to: at(drawn, to) })));
  return { fit: readFit(matrix, f), error };
};

/** ¿Algo del área útil de la hoja se sale de lo que imprime la impresora (3 mm de borde)? */
export const spills = (m: Matrix, [w, h]: Point, inset = 5, edge = 2.5) =>
  ([[inset, inset], [w - inset, inset], [w - inset, h - inset], [inset, h - inset]] as Point[])
    .some((p) => { const [x, y] = at(m, p); return x < edge || y < edge || x > w - edge || y > h - edge; });
