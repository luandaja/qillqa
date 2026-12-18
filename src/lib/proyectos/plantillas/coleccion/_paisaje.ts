// El armador de los imanes de ruta. Un paisaje dice qué se ve, de frente (con cielo) y desde arriba (como en un mapa
// ilustrado); aquí se le pone la carretera en cada recorrido, los textos donde queda sitio y las medidas con que calza.
import type { Layer, TextLayer } from '../../../botones/model';
import { bg, shape, text, type Made, type Template } from '../../../botones/templates/kit';
import { RECTA, VIAS, type Via } from '../../vias';
import { cabeza, carretera, cerca, cielo, claro, curva, dato, filos, tierra, VIA } from '../_coleccion';
import type { Pt } from '../_trazos';

/** Algo del paisaje que se apoya en (x, y); `k` = 1 es su tamaño de siempre. */
export type Adorno = (x: number, y: number, k: number) => Layer[];
export interface Paisaje {
  /** De frente: lo que hay detrás de la pista. En los lados el suelo está a y = -1. */
  fondo: () => Layer[];
  /** Delante de la pista, cuando va de lado a lado. */
  frente?: () => Layer[];
  /** Lo mismo en las esquinas que bajan, si no sirve `frente`. */
  esquina?: () => Layer[];
  /** A la izquierda de la esquina que sube a la derecha, donde queda campo libre, en vez de `esquina`. Si no, los adornos de siempre. */
  campo?: () => Layer[];
  /** Sobre la franja de abajo. */
  orilla?: () => Layer[];
  /** El trazo de la pista en los recorridos donde no es el de siempre. */
  trazos?: Partial<Record<Via, readonly Pt[]>>;
  /** Dónde deja sitio el paisaje a los kilómetros. */
  km?: Partial<TextLayer>;
  /** El color de la franja de abajo. */
  cuneta?: string;
  /** Desde arriba, para los recorridos que salen por arriba. El primer adorno es el grande; sin esto, esos no se ofrecen. */
  plano?: { adornos: readonly Adorno[]; /** Otros adornos en un recorrido, si los de siempre estorban a la pista. */ en?: Partial<Record<Via, readonly Adorno[]>>; suelo?: string; tinta?: string; relieve?: () => Layer[]; /** Encima de la pista. */ encima?: () => Layer[] };
  /** Con rayas a los costados de la pista, si el suelo es tan oscuro como ella. */
  filo?: boolean;
  /** Recorridos que no tienen sentido en este paisaje: un puente no dobla. */
  sin?: readonly Via[];
}
export interface Datos { km: string; tramo: string; fecha: string; numero: string }

const { x: X, y: Y } = VIA;
/** El eje de la pista en cada recorrido: entra y sale derecho por el medio de su carril. */
export const TRAZOS: Record<Via, readonly Pt[]> = {
  'izq-der': [[-25, Y], [-10, Y], [10, Y], [25, Y]],
  'arr-aba': curva([X, -25], [[X, -15], [8.6, -10], [9, -1]], [[9.4, 8], [X, 13], [X, 25]]),
  'izq-aba': curva([-25, Y], [[-16, Y], [-10, Y], [-3, Y]], [[7, Y], [X, 14], [X, 25]]),
  'aba-der': curva([X, 25], [[X, 14], [16, Y], [25, Y]]),
  'izq-arr': curva([-25, Y], [[-8, Y], [X, 5], [X, -12]], [[X, -17], [X, -21], [X, -25]]),
  'arr-der': curva([X, -25], [[X, -6], [X, Y], [25, Y]]),
};
/** Dónde caben los adornos en los recorridos vistos desde arriba: [x, y, tamaño], del grande al más chico. */
const SITIOS: Partial<Record<Via, readonly (readonly [number, number, number])[]>> = {
  'arr-aba': [[-11, 7.4, 1], [-18.6, 15.6, 0.8], [-3.4, 15.8, 0.7], [20.4, 3, 0.62], [21.4, 15.8, 0.55]],
  'izq-arr': [[-13.2, 1.2, 0.78], [18.8, 14.6, 0.8], [20.6, 1.6, 0.62], [21, -8.6, 0.55]],
  'arr-der': [[-11, 8.4, 1.05], [-18.4, 16, 0.8], [-1, 16.2, 0.75], [20.8, -2.4, 0.6], [9.4, 16.4, 0.5]],
};
const sale = (via: Via, lado: string) => (VIAS[via].lados as readonly string[]).includes(lado);
const franja = (color: string) => shape('rect', 64, { name: 'Berma', h: 16, y: 25, fill: color });
const distancia = (t: string, o: Partial<TextLayer>) => text(t, { name: 'Distancia', font: 'Anton', size: 8.6, color: tierra, y: -12, maxW: 45, ...o });
export const tramo = (t: string, via: Via) => dato(t, { name: 'Tramo', size: 4, color: claro, y: 20.9, ...(sale(via, 'aba') ? { x: -9.2, maxW: 26 } : { maxW: 43 }) });
/** Cada capa con su nombre: la segunda que se llama igual lleva un 2. */
function nombres(layers: Layer[]): Layer[] {
  const veces = new Map<string, number>();
  for (const l of layers) { const n = (veces.get(l.name) ?? 0) + 1; veces.set(l.name, n); if (n > 1) l.name += ` ${n}`; }
  return layers;
}

function armar(p: Paisaje, t: Datos, via: Via): Made {
  const recta = via === RECTA, eje = p.trazos?.[via] ?? TRAZOS[via], pista = [...carretera(eje), ...(p.filo ? [filos(eje)] : [])], berma = franja(p.cuneta ?? cerca);
  if (!sale(via, 'arr')) {
    const frente = (recta ? p.frente : via === 'aba-der' && p.campo ? undefined : p.esquina ?? p.frente)?.() ?? [], orilla = p.orilla?.() ?? [];
    // a la izquierda queda campo libre: se puebla con lo mismo que se ve desde arriba
    const campo = via === 'aba-der' ? p.campo?.() ?? [...(p.plano?.adornos[1]?.(-15.6, 15, 0.8) ?? []), ...(p.plano?.adornos[2]?.(-3.4, 15.2, 0.7) ?? [])] : [];
    return { bg: bg({ a: cielo }), layers: nombres([
      ...p.fondo(), ...(recta ? [...pista, ...frente, berma, ...orilla] : [...frente, ...campo, berma, ...orilla, ...pista]),
      distancia(t.km, p.km ?? {}), tramo(t.tramo, via), ...cabeza(t.numero, t.fecha),
    ]) };
  }
  const { suelo = cielo, tinta = tierra, relieve, encima } = p.plano!, adornos = p.plano!.en?.[via] ?? p.plano!.adornos;
  const [numero, fecha] = cabeza(t.numero, t.fecha, tinta);
  return { bg: bg({ a: suelo }), layers: nombres([
    ...(relieve?.() ?? []), ...adornos.slice(1).flatMap((a, i) => { const s = SITIOS[via]![i + 1]; return s ? a(...s) : []; }), ...adornos[0](...SITIOS[via]![0]),
    berma, ...(p.orilla?.() ?? []), ...pista, ...(encima?.() ?? []),
    distancia(t.km, { x: -9.4, y: -12.6, size: 8, maxW: 26, color: tinta }), tramo(t.tramo, via),
    { ...numero, x: -18.6, maxW: 10 } as Layer, { ...fecha, x: -3, maxW: 16 } as Layer,
  ]) };
}

/** La plantilla de un paisaje con todos los recorridos que admite. */
export function imanDeRuta({ order, id, name, datos, paisaje }: { order: number; id: string; name: string; datos: Datos; paisaje: Paisaje }): Template {
  const otras = (Object.keys(VIAS) as Via[]).filter((v) => v !== RECTA && !paisaje.sin?.includes(v) && (paisaje.plano || !sale(v, 'arr')));
  return {
    order, id, name: `Imán de ruta: ${name}`, style: 'Colección', occasion: 'Viajes', fits: ['square'], dentro: 'col-ruta-viaje',
    make: () => armar(paisaje, datos, RECTA),
    vias: Object.fromEntries(otras.map((v) => [v, () => armar(paisaje, datos, v)])),
  };
}
