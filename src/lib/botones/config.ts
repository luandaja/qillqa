// Medidas de la botonera y de la hoja. Los mismos valores salen en el PDF y en el SVG de la Cricut.
export const print = {
  paper: { width: 210, height: 297 },
  dpi: 300,
  inch: 25.4,
  margin: 5,
  nudge: [2.5, 0] as [number, number],
  gap: 3,
  // 1: con menos, Chrome submuestrea el color (4:2:0) y los bordes del texto de color salen corridos ~2 px
  jpeg: 1,
  sheet: '#ffffff',
  cut: { color: '#9aa0a6', width: 0.15 },
  // líneas de guía impresas (doblez y zona segura): trazos blancos y de color alternados, se ven sobre cualquier fondo
  guide: { width: 0.2, dash: [1, 1], fold: ['#ffffff', '#18211d'], safe: ['#ffffff', '#b3124c'] },
  tone: { gamma: 1.45, shadows: 2, luma: [54, 183, 19], strip: 256 },
  // «Imprimir y cortar» de Design Space: 6,75 × 9,25 in entra en cualquier impresora y papel (A4 admite algo más,
  // pero no a lo ancho y a lo alto a la vez). Cada PNG para Cricut cabe aquí.
  cricut: { width: 171.45, height: 234.95 },
  safe: 2, // mm hacia adentro de la cara que conviene dejar libre
} as const;

// Las medidas de corte son las de los moldes métricos (25 → 35, 37 → 49, 58 → 70; tu 58 venía en 69 y así queda).
// El corazón es el molde de 57 × 52 mm: el corte deja `heartMargin` mm parejos alrededor de la cara (6,5 por defecto,
// 70 × 65); el molde no publica la medida, así que se ajusta en Imprimir tras una prueba.
// `face` y `side` son el ancho; `tall` = alto / ancho (el corazón es más ancho que alto). `family` agrupa tamaños de la misma forma.
type ShapeDef = {
  label: string; family: 'round' | 'square' | 'heart' | 'area'; mm: string; size: string;
  side: number; face: number; round: boolean; heart?: boolean; tall?: number;
};
const DEFS = {
  square: { label: 'Cuadrado', family: 'square', mm: '50 mm', size: 'Corte 60 × 60 mm · se ven 50', side: 60, face: 50, round: false },
  round: { label: 'Circular', family: 'round', mm: '58 mm', size: 'Corte de 69 mm · se ven 58', side: 69, face: 58, round: true },
  round37: { label: 'Circular', family: 'round', mm: '37 mm', size: 'Corte de 49 mm · se ven 37', side: 49, face: 37, round: true },
  round25: { label: 'Circular', family: 'round', mm: '25 mm', size: 'Corte de 35 mm · se ven 25', side: 35, face: 25, round: true },
  heart: { label: 'Corazón', family: 'heart', mm: '57 × 52 mm', size: 'Corte 70 × 65 mm · se ven 57 × 52 · prueba uno antes', side: 70, face: 57, round: false, heart: true, tall: 0.9175 },
} as const satisfies Record<string, ShapeDef>;

export type ShapeId = keyof typeof DEFS;
export const SHAPES: Record<ShapeId, ShapeDef> = structuredClone(DEFS) as Record<ShapeId, ShapeDef>;

/** Papel alrededor de la cara del corazón (mm). Se guarda en este navegador, como las esquinas. */
export const HEART_KEY = 'qillqa:botones:corazon';
export const HEART_MARGIN = { min: 4, max: 9, def: 6.5 };
export const heartMargin = () => (SHAPES.heart.side - SHAPES.heart.face) / 2;
export const setHeartMargin = (mm: number) => {
  const m = Math.max(HEART_MARGIN.min, Math.min(HEART_MARGIN.max, Number.isFinite(mm) ? mm : HEART_MARGIN.def));
  const h = SHAPES.heart;
  h.side = h.face + 2 * m;
  h.size = `Corte ${fmt(h.side)} × ${fmt(h.face * (h.tall ?? 1) + 2 * m)} mm · se ven 57 × 52 · prueba uno antes`;
  if (typeof localStorage !== 'undefined') localStorage.setItem(HEART_KEY, String(m));
};
const fmt = (v: number) => String(Math.round(v * 10) / 10).replace('.', ',');
if (typeof localStorage !== 'undefined') { const v = Number(localStorage.getItem(HEART_KEY)); if (v) setHeartMargin(v); }
/** El tamaño de referencia de cada familia: las plantillas se escriben en él y se escalan al resto. */
export const FAMILY_REF = { round: 'round', square: 'square', heart: 'heart' } as const satisfies Record<Exclude<ShapeDef['family'], 'area'>, ShapeId>;
export const refOf = (s: ShapeId): ShapeId => FAMILY_REF[SHAPES[s].family as keyof typeof FAMILY_REF];
/** Clase CSS de las miniaturas según la forma. */
export const shapeClass = (s: ShapeId) => (SHAPES[s].round ? 'redondo' : SHAPES[s].family === 'heart' ? 'corazon' : 'cuadrado');
export type Shape = ShapeDef;

/**
 * Esquinas del cuadrado, en mm: `face` = radio de la cara que se ve, `cut` = radio del corte del papel.
 * 0 = esquina recta. Se eligen en el editor y se guardan en este navegador.
 */
export const CORNER_KEY = 'qillqa:botones:esquinas';
const saved = (() => {
  try { return JSON.parse(typeof localStorage !== 'undefined' ? localStorage.getItem(CORNER_KEY) ?? 'null' : 'null'); } catch { return null; }
})();
export const corner = { face: 7, cut: 7, ...(saved && typeof saved === 'object' ? saved : {}) } as { face: number; cut: number };
export const setCorner = (k: 'face' | 'cut', mm: number) => {
  corner[k] = mm;
  if (typeof localStorage !== 'undefined') localStorage.setItem(CORNER_KEY, JSON.stringify(corner));
};

/** Radio de la esquina de un contorno de `size` mm de lado: la cara y el corte usan el suyo; entre ellos, una transición. */
export const radiusAt = (s: Shape, size: number) => {
  if (s.round) return size / 2;
  const t = (size - s.face) / (s.side - s.face);
  const r = size <= s.face ? corner.face + (size - s.face) / 2 : corner.face + (corner.cut - corner.face) * Math.min(1, t);
  return Math.max(0, Math.min(size / 2, r));
};

/**
 * Corazón de `size` mm de ancho centrado en (0, 0), como trazos absolutos: M, L y C. Sale del corazón clásico
 * de 20 × 18,35 (alto/ancho 0,92, como el molde de 57 × 52), normalizado al ancho.
 */
const HEART: [string, ...number[]][] = [
  ['M', 12, 21.35], ['L', 10.55, 20.03], ['C', 5.4, 15.36, 2, 12.28, 2, 8.5], ['C', 2, 5.42, 4.42, 3, 7.5, 3],
  ['C', 9.24, 3, 10.91, 3.81, 12, 5.09], ['C', 13.09, 3.81, 14.76, 3, 16.5, 3], ['C', 19.58, 3, 22, 5.42, 22, 8.5],
  ['C', 22, 12.28, 18.6, 15.36, 13.45, 20.04], ['L', 12, 21.35],
];
export const heartSegs = (size: number, cx = 0, cy = 0): [string, ...number[]][] =>
  HEART.map(([c, ...v]) => [c, ...v.map((n, i) => (i % 2 ? cy + ((n - 12.175) / 20) * size : cx + ((n - 12) / 20) * size))]);
/** El mismo corazón como `d` de SVG (para el archivo de corte). */
/** Puntos de la curva del corazón de `size` mm de ancho centrado en (0, 0), en orden. */
export function heartPoints(size: number, per = 48): [number, number][] {
  const out: [number, number][] = [];
  let at: [number, number] = [0, 0];
  for (const [c, ...v] of heartSegs(size)) {
    if (c === 'M') { at = [v[0], v[1]]; out.push(at); continue; }
    if (c === 'L') { at = [v[0], v[1]]; out.push(at); continue; }
    const [x0, y0] = at;
    for (let i = 1; i <= per; i++) {
      const t = i / per, u = 1 - t;
      out.push([u * u * u * x0 + 3 * u * u * t * v[0] + 3 * u * t * t * v[2] + t * t * t * v[4], u * u * u * y0 + 3 * u * u * t * v[1] + 3 * u * t * t * v[3] + t * t * t * v[5]]);
    }
    at = [v[4], v[5]];
  }
  return out;
}
const segDist = (px: number, py: number, [ax, ay]: [number, number], [bx, by]: [number, number]) => {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)) : 0;
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
};
const around = new Map<string, [number, number][]>();
/**
 * Contorno a `d` mm parejos por fuera de la cara del corazón (`face` mm de ancho): el papel que se dobla mide lo mismo
 * en la muesca, los lóbulos y la punta (agrandar el corazón dejaría la muesca corta). Rayos desde el centro: el borde
 * de la zona a `d` mm de la cara, buscado por bisección. Se calcula una vez por medida.
 */
export function heartAround(face: number, d: number, rays = 360): [number, number][] {
  const key = `${face}|${d}`;
  const hit = around.get(key);
  if (hit) return hit;
  const poly = heartPoints(face, 24);
  const near = (x: number, y: number) => {
    let m = Infinity;
    for (let i = 0; i < poly.length; i++) m = Math.min(m, segDist(x, y, poly[i], poly[(i + 1) % poly.length]));
    return m;
  };
  const cy = -0.05 * face; // un poco arriba del centro: desde ahí se ve toda la muesca
  const out: [number, number][] = [];
  for (let k = 0; k < rays; k++) {
    const a = (k / rays) * Math.PI * 2, ux = Math.sin(a), uy = -Math.cos(a);
    let lo = 0, hi = face; // lo: dentro de la zona; hi: fuera
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2, x = ux * mid, y = cy + uy * mid;
      if (near(x, y) <= d || inHeart(poly, x, y)) lo = mid; else hi = mid;
    }
    out.push([ux * lo, cy + uy * lo]);
  }
  around.set(key, out);
  return out;
}
export function inHeart(poly: readonly (readonly [number, number])[], x: number, y: number) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** El corazón de `size` mm como `d` de SVG; si `size` pasa la cara, el contorno a distancia pareja (el corte). */
export const heartD = (size: number, cx: number, cy: number, n = (v: number) => String(Math.round(v * 1000) / 1000), face = size) =>
  size > face + 0.01
    ? heartAround(face, (size - face) / 2).map(([x, y], i) => `${i ? 'L' : 'M'}${n(cx + x)} ${n(cy + y)}`).join('') + 'Z'
    : heartSegs(size, cx, cy).map(([c, ...v]) => c + v.map(n).join(' ')).join('') + 'Z';

/** Traza el contorno de la pieza (círculo, cuadrado redondeado o corazón) de `size` mm centrado en (cx, cy), ya escalado. */
export function shapePath(ctx: CanvasRenderingContext2D, s: Shape, size: number, cx: number, cy: number, scale = 1) {
  const h = (size * scale) / 2;
  if (s.family === 'area') {
    // zona de un producto: rectángulo sin doblez; un `size` menor que el ancho la achica parejo por los cuatro lados
    const cut = Math.max(0, s.face - size), w = (s.face - cut) * scale, t = (s.face * (s.tall ?? 1) - cut) * scale;
    ctx.rect(cx - w / 2, cy - t / 2, w, t);
    return;
  }
  if (s.round) ctx.arc(cx, cy, h, 0, Math.PI * 2);
  else if (s.heart && size > s.face + 0.01) {
    // fuera de la cara (corte, sangrado): contorno a distancia pareja
    heartAround(s.face, (size - s.face) / 2).forEach(([x, y], i) => (i ? ctx.lineTo(cx + x * scale, cy + y * scale) : ctx.moveTo(cx + x * scale, cy + y * scale)));
    ctx.closePath();
  } else if (s.heart) {
    for (const [c, ...v] of heartSegs(size * scale, cx, cy)) {
      if (c === 'M') ctx.moveTo(v[0], v[1]);
      else if (c === 'L') ctx.lineTo(v[0], v[1]);
      else ctx.bezierCurveTo(v[0], v[1], v[2], v[3], v[4], v[5]);
    }
    ctx.closePath();
  } else ctx.roundRect(cx - h, cy - h, 2 * h, 2 * h, radiusAt(s, size) * scale);
}
export type Spot = readonly [number, number];

/** Silueta SVG de la cara a escala (`k` px por mm), para menús y miniaturas sin canvas. */
export function shapeIcon(id: ShapeId, k = 1) {
  const s: Shape = SHAPES[id];
  const w = s.face * k, h = w * (s.tall ?? 1), r = radiusAt(s, s.face) * k;
  const body = s.round ? `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2}"/>`
    : s.heart ? `<path d="${heartD(w, w / 2, h / 2)}"/>`
    : `<rect width="${w}" height="${h}" rx="${r}"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
}
