// Cómo se arma una carta sin goma: qué piezas salen, qué se corta, qué se marca para doblar y dónde dibuja el plumón.
// Todo en mm, puro (sin lienzo ni interfaz). Las razones y las fuentes están en docs/v2/cartas.md.
import type { Point } from '../corte/trazo';

/**
 * `inserto`: el inserto se traba en cuatro ranuras en diagonal (como las Insert Cards de Cricut).
 * `pestana`: una solapa da la vuelta al borde abierto y su lengüeta entra en una ranura del frente.
 * `popup`: una hoja interior con una caja que se levanta al abrir, trabada por sus esquinas en la tapa.
 * `plana`: sin doblez (postal, tapa, etiqueta).
 */
export type ArmadoId = 'inserto' | 'pestana' | 'popup' | 'plana';
export const ARMADOS: Record<ArmadoId, { label: string; hint: string }> = {
  inserto: { label: 'Con inserto', hint: 'El inserto va detrás del frente, trabado en cuatro ranuras en diagonal: se ve por el calado y adentro se escribe en él.' },
  pestana: { label: 'Con pestaña', hint: 'Una solapa abraza el borde y su lengüeta entra en una ranura del frente.' },
  popup: { label: 'Pop-up', hint: 'Una hoja con una caja que se levanta al abrir, trabada por sus esquinas.' },
  plana: { label: 'Plana', hint: 'Sin doblez: postal, tapa o etiqueta.' },
};
export const ARMADO_IDS = Object.keys(ARMADOS) as ArmadoId[];

/** Cómo se dobla: con la punta o la rueda de marcar (`marcar`), o con una línea punteada que corta la cuchilla (`punteado`). */
export type DoblezId = 'marcar' | 'punteado';
export const DOBLECES: Record<DoblezId, string> = { marcar: 'Marcar', punteado: 'Punteado' };

/** Lo de la carta que guarda el diseño. Todo opcional: un diseño sin esto es una carta con inserto, marcada, sin sobre. */
export interface CartaOpts {
  armado?: ArmadoId;
  doblez?: DoblezId;
  /** También el sobre, que se cierra con una lengüeta. */
  sobre?: boolean;
  /** La tarjeta ya hecha de Cricut (Insert Card o Cutaway): solo se corta el frente, sobre el Card Mat. */
  hecha?: boolean;
}
export const opcionesDe = (o: CartaOpts | undefined): Required<CartaOpts> => ({
  armado: o?.armado && Object.hasOwn(ARMADOS, o.armado) ? o.armado : 'inserto',
  doblez: o?.doblez === 'punteado' ? 'punteado' : 'marcar',
  sobre: Boolean(o?.sobre),
  hecha: Boolean(o?.hecha),
});

/** Una pieza que se corta aparte (otro papel u otro color). Coordenadas con el origen arriba a la izquierda de la pieza. */
export interface Pieza {
  id: 'tarjeta' | 'frente' | 'inserto' | 'hoja' | 'sobre';
  label: string;
  w: number; h: number;
  /** Lazos cerrados y ranuras (abiertas). */
  cortar: Point[][];
  /** Líneas de doblez. `monte`: se dobla hacia afuera (al revés que las demás). */
  marcar: { line: Point[]; monte?: boolean }[];
  /** Trazos del plumón: `d` de SVG en mm, con el origen de su cara; `en` dice dónde cae ese origen en la pieza. */
  dibujar: string[];
  en?: Point;
  /** Qué papel y de qué lado va arriba en el tapete. */
  papel: string;
}

/** Holguras, en mm. Ver docs/v2/cartas.md. */
export const HOLGURA = {
  /** Del borde de la tarjeta al del inserto: el de Cricut mide 1/4 in menos que la tarjeta (R20: 4 × 5,25 in en una de 4,25 × 5,5). */
  inserto: 3.2,
  /** Del pico de cada esquina del inserto a su ranura, sobre la diagonal. */
  esquina: 5,
  /** Lo que la ranura pasa de cada lado del inserto. */
  ranura: 1.5,
  /** Lomo de la solapa: el grueso de dos cartulinas. */
  lomo: 1,
  /** Alrededor de la carta, dentro del sobre. */
  sobre: 3,
  /** Guiones del punteado: corte y puente. No hay medida publicada: es un punto de partida para probar (docs/v2/cartas.md). */
  guion: 2.5, puente: 1,
};

const rect = (x: number, y: number, w: number, h: number): Point[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const move = (loops: Point[][], dx: number, dy: number) => loops.map((l) => l.map(([x, y]): Point => [x + dx, y + dy]));
const mirrorX = (loops: Point[][], w: number) => loops.map((l) => l.map(([x, y]): Point => [w - x, y]).reverse());

/** Ranura en diagonal para la esquina del inserto que tiene el pico en `tip` y apunta hacia `dir` (±1, ±1). */
export function ranuraEsquina([x, y]: Point, [sx, sy]: Point): Point[] {
  const { esquina: d, ranura } = HOLGURA, half = d + ranura;
  // centro sobre la diagonal, a `d` del pico; la ranura va perpendicular, y el inserto ahí mide 2d de ancho
  const cx = x - (sx * d) / Math.SQRT2, cy = y - (sy * d) / Math.SQRT2, ux = sx / Math.SQRT2, uy = -sy / Math.SQRT2;
  return [[cx - ux * half, cy - uy * half], [cx + ux * half, cy + uy * half]];
}
/** Las cuatro ranuras de un rectángulo que se traba por sus esquinas. */
export const ranuras = (x: number, y: number, w: number, h: number): Point[][] => [
  ranuraEsquina([x, y], [-1, -1]), ranuraEsquina([x + w, y], [1, -1]), ranuraEsquina([x + w, y + h], [1, 1]), ranuraEsquina([x, y + h], [-1, 1]),
];

/** Lengüeta que sale hacia la derecha desde `x`, de `largo` × `ancho`, con la punta redondeada. Sin los puntos de la base. */
export function lengueta(x: number, y: number, largo: number, ancho: number): Point[] {
  const r = Math.min(largo, ancho / 2) * 0.7, n = 6;
  const arco = (cx: number, cy: number, a0: number) => Array.from({ length: n + 1 }, (_, i): Point => {
    const a = a0 + (i / n) * (Math.PI / 2);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  return [[x, y], ...arco(x + largo - r, y + r, -Math.PI / 2), ...arco(x + largo - r, y + ancho - r, 0), [x, y + ancho]];
}

/** Una línea de doblez como punteado: guiones de corte con puentes, centrados en la línea. */
export function punteado([a, b]: Point[]): Point[][] {
  const { guion, puente } = HOLGURA, len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n = Math.max(1, Math.round((len + puente) / (guion + puente))), step = len / n, cut = step - puente;
  const at = (t: number): Point => [a[0] + ((b[0] - a[0]) * t) / len, a[1] + ((b[1] - a[1]) * t) / len];
  return Array.from({ length: n }, (_, i) => [at(i * step + puente / 2), at(i * step + puente / 2 + cut)]);
}

export interface Entrada {
  /** Ancho y alto de la carta cerrada (lo que se ve del frente), en mm. */
  w: number; h: number;
  opts?: CartaOpts;
  /** Lo calado del frente: lazos en mm, con el origen arriba a la izquierda del frente, visto de afuera. */
  calado?: Point[][];
  /** Lo que se dibuja en el interior, en mm, con el origen arriba a la izquierda de la cara interior. */
  dibujo?: string[];
  /** Lo que se dibuja en el frente (solo plana o con la tarjeta hecha: el frente queda hacia arriba). Origen del frente, visto de afuera. */
  dibujoFrente?: string[];
  /** Lo que se cala en el interior (capas marcadas «Cortar»): se corta en la pieza que lleva lo dibujado del interior. */
  caladoInterior?: Point[][];
}

/** Las piezas de una carta. */
export function armar({ w, h, opts, calado = [], dibujo = [], dibujoFrente = [], caladoInterior = [] }: Entrada): Pieza[] {
  const o = opcionesDe(opts), m = HOLGURA.inserto;
  const trazos = (x: number, y = 0): Pick<Pieza, 'dibujar' | 'en'> => ({ dibujar: dibujo, en: [x, y] });
  const piezas: Pieza[] = [];
  if (o.armado === 'plana') {
    piezas.push({ id: 'tarjeta', label: 'Tarjeta', w, h, cortar: [rect(0, 0, w, h), ...calado], marcar: [], dibujar: dibujoFrente, en: [0, 0], papel: 'Cartulina, con la cara de afuera hacia arriba.' });
  } else if (o.hecha) {
    // la tarjeta de Cricut ya trae doblez y ranuras: en el Card Mat solo se corta la tapa de arriba
    piezas.push({ id: 'frente', label: 'Frente', w, h, cortar: calado, marcar: [], dibujar: dibujoFrente, en: [0, 0], papel: 'Tarjeta de Cricut en el Card Mat, con el frente hacia arriba.' });
    if (dibujo.length || caladoInterior.length) piezas.push({ id: 'inserto', label: 'Inserto', w: w - 2 * m, h: h - 2 * m, cortar: [], marcar: [], ...trazos(-m, -m), papel: 'El inserto de la tarjeta, suelto en el tapete.' });
  } else {
    // la tapa se corta por adentro: la cuchilla deja la rebaba y el surco del marcado donde no se ven, y el plumón escribe ahí
    const tapa = tapaDe(w, h, o.armado);
    const frente = mirrorX(calado, w);
    const doblez = [[w, 0], [w, h]] as Point[];
    const t: Pieza = { id: 'tarjeta', label: 'Tarjeta', w: tapa.w, h, cortar: [tapa.outline, ...frente, ...tapa.cortes], marcar: [{ line: doblez }, ...tapa.marcar], dibujar: [], papel: 'Cartulina de 216 g o más, con la cara de adentro hacia arriba.' };
    piezas.push(t);
    if (o.armado === 'inserto') {
      // como en las Insert Cards de Cricut: las ranuras van en el frente (aquí a la izquierda, visto de adentro) y el inserto queda detrás del calado
      t.cortar.push(...ranuras(m, m, w - 2 * m, h - 2 * m));
      piezas.push({ id: 'inserto', label: 'Inserto', w: w - 2 * m, h: h - 2 * m, cortar: [rect(0, 0, w - 2 * m, h - 2 * m)], marcar: [], ...trazos(-m, -m), papel: 'Cartulina o papel de 120 a 176 g, del color que se ve por el calado.' });
    } else if (o.armado === 'pestana') {
      Object.assign(t, trazos(w));
    } else if (o.armado === 'popup') {
      const W = 2 * w - 2 * m, H = h - 2 * m;
      t.cortar.push(ranuraEsquina([m, m], [-1, -1]), ranuraEsquina([m, h - m], [-1, 1]), ranuraEsquina([2 * w - m, m], [1, -1]), ranuraEsquina([2 * w - m, h - m], [1, 1]));
      piezas.push({ id: 'hoja', label: 'Hoja pop-up', w: W, h: H, ...caja(W, H), ...trazos(w - m, -m), papel: 'Papel o cartulina de 160 a 216 g, con la cara de adentro hacia arriba.' });
    }
  }
  // lo calado del interior va en la pieza que lleva su dibujo, corrido igual
  const adentro = piezas.find((p) => p.dibujar === dibujo && p.en);
  if (adentro && caladoInterior.length) adentro.cortar.push(...move(caladoInterior, adentro.en![0], adentro.en![1]));
  if (o.sobre) piezas.push(sobre(o.armado === 'pestana' ? w + 2 * HOLGURA.lomo : w, h));
  // la Cricut marca solo desde arriba: un doblez al revés (monte) sale mejor punteado, y con «punteado» todos
  for (const p of piezas) {
    const pasa = p.marcar.filter((x) => x.monte || o.doblez === 'punteado');
    p.cortar.push(...pasa.flatMap((x) => punteado([x.line[0], x.line[x.line.length - 1]])));
    p.marcar = p.marcar.filter((x) => !pasa.includes(x));
  }
  return piezas;
}

/** El contorno de la tapa abierta (vista de adentro: interior del frente a la izquierda) y lo que le suma cada armado. */
function tapaDe(w: number, h: number, armado: ArmadoId) {
  if (armado !== 'pestana') return { w: 2 * w, outline: rect(0, 0, 2 * w, h), cortes: [] as Point[][], marcar: [] as Pieza['marcar'] };
  // solapa pegada al borde abierto de la contratapa: da la vuelta por el lomo y su lengüeta entra en una ranura del frente
  const { lomo } = HOLGURA, f = solapaDe(w), x0 = 2 * w + lomo, tw = lenguetaDe(h), tl = 8, y0 = (h - tw) / 2;
  const outline: Point[] = [[0, 0], [x0 + f, 0], ...lengueta(x0 + f, y0, tl, tw), [x0 + f, h], [0, h]];
  // en la tapa cerrada la ranura queda a la distancia de la solapa, medida desde el borde abierto del frente (x = 0 visto de adentro)
  const ranura: Point[] = [[f + 0.5, y0 - 0.5], [f + 0.5, y0 + tw + 0.5]];
  return { w: x0 + f + tl, outline, cortes: [ranura], marcar: [{ line: [[2 * w, 0], [2 * w, h]] as Point[] }, { line: [[x0, 0], [x0, h]] as Point[] }] };
}
/** Ancho de la solapa: un tercio del frente, entre 20 y 45 mm. */
export const solapaDe = (w: number) => Math.max(20, Math.min(45, w / 3));
/** Ancho de la lengüeta: un cuarto del alto, entre 18 y 36 mm. */
export const lenguetaDe = (h: number) => Math.max(18, Math.min(36, h / 4));

/**
 * Hoja con una caja que se levanta (box fold): dos cortes que cruzan el doblez y, entre ellos, el doblez al revés.
 * Al abrir la carta a 90° la caja queda de pie, con `d` de fondo y `d` de alto.
 */
export function caja(W: number, H: number) {
  const F = W / 2, d = Math.min(W / 2 * 0.45, H * 0.3), bh = H * 0.32, cy = H * 0.58, y1 = cy - bh / 2, y2 = cy + bh / 2;
  return {
    cortar: [rect(0, 0, W, H), [[F - d, y1], [F + d, y1]], [[F - d, y2], [F + d, y2]]] as Point[][],
    marcar: [
      { line: [[F, 0], [F, y1]] as Point[] }, { line: [[F, y2], [F, H]] as Point[] },
      { line: [[F, y1], [F, y2]] as Point[], monte: true },
      { line: [[F - d, y1], [F - d, y2]] as Point[] }, { line: [[F + d, y1], [F + d, y2]] as Point[] },
    ],
  };
}

/**
 * Sobre de cuatro solapas para una carta de `w`×`h`: los costados se doblan primero, después la de abajo,
 * y la de arriba termina en una lengüeta que entra en una ranura de la de abajo. Nada se pega.
 * Para que la lengüeta llegue a la ranura: `td + bd > H + tl` (con margen), que las pruebas revisan.
 */
export function sobre(w: number, h: number): Pieza {
  // la carta entra echada: así el sobre de una A2 cabe en un tapete de 12 × 12 in
  const e = HOLGURA.sobre, W = Math.max(w, h) + 2 * e, H = Math.min(w, h) + 2 * e;
  const sd = W * 0.36, td = H * 0.5, bd = H * 0.66, tw = Math.max(16, W * 0.22), tl = 10;
  const L = sd, T = td, R = L + W, B = T + H;
  const inset = 3;
  // arriba: trapecio que se angosta hasta la lengüeta
  const arriba: Point[] = [[L, T], [L + inset, T - 4], [L + W / 2 - tw / 2, T - (td - tl)], [L + W / 2 - tw / 2, T - td + 4], [L + W / 2 - tw / 2 + 4, T - td], [L + W / 2 + tw / 2 - 4, T - td], [L + W / 2 + tw / 2, T - td + 4], [L + W / 2 + tw / 2, T - (td - tl)], [R - inset, T - 4], [R, T]];
  const derecha: Point[] = [[R + 4, T + inset], [R + sd, T + H / 2 - H * 0.15], [R + sd, T + H / 2 + H * 0.15], [R + 4, B - inset], [R, B]];
  const abajo: Point[] = [[R - inset, B + 4], [L + W / 2 + W * 0.15, B + bd], [L + W / 2 - W * 0.15, B + bd], [L + inset, B + 4], [L, B]];
  const izquierda: Point[] = [[L - 4, B - inset], [L - sd, T + H / 2 + H * 0.15], [L - sd, T + H / 2 - H * 0.15], [L - 4, T + inset]];
  // con la de abajo doblada, la base de la lengüeta cae a `td - tl` del borde de arriba: ahí va la ranura, en la solapa de abajo
  const ys = B + (H - (td - tl)), ranura: Point[] = [[L + W / 2 - tw / 2 - 1, ys], [L + W / 2 + tw / 2 + 1, ys]];
  return {
    id: 'sobre', label: 'Sobre', w: W + 2 * sd, h: H + td + bd,
    cortar: [[...arriba, ...derecha, ...abajo, ...izquierda], ranura],
    marcar: [[[L, T], [R, T]], [[R, T], [R, B]], [[L, B], [R, B]], [[L, T], [L, B]]].map((line) => ({ line: line as Point[] })),
    dibujar: [], papel: 'Papel de 120 a 176 g (A4 o carta; 12 × 12 in si no entra).',
  };
}

/** Lo que corta la Cricut en cada tapete (mm): 11,5 × 11,5 in en el de 12 × 12 y 11,5 × 23,5 in en el de 12 × 24. */
export const TAPETES = [{ label: '12 × 12 in', w: 292, h: 292 }, { label: '12 × 24 in', w: 292, h: 597 }] as const;
/** El tapete más chico donde entra la pieza (girándola si hace falta), o nada si no entra en ninguno. */
export const tapeteDe = ({ w, h }: Pick<Pieza, 'w' | 'h'>) => TAPETES.find((t) => (w <= t.w && h <= t.h) || (h <= t.w && w <= t.h));

export { move as moverLazos };
