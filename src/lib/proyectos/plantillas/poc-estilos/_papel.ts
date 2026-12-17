// POC de estilo: papel recortado. Cada capa es un papel: forma plana, borde de tijera un poco irregular y su sombra corrida
// abajo a la derecha, que es lo que da la profundidad. Lo calado (la malla, los ojos del waq'ollo, las ranuras de los dedos) se
// recorta de verdad: el papel queda hueco y se ve el de abajo.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, text, type Made } from '../../../botones/templates/kit';
import { n, type Pt } from '../lugares/_dibujo';
import { curva, lienzo, type Lienzo } from '../lugares/_retablo';
import { punto } from '../cusco/_corpus';

export { punto };
/** Ruido parejo y repetible: el mismo dibujo sale siempre igual. */
const ruido = (i: number, s: number) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v) - 0.5; };
/** Contorno cortado a tijera: se densifica cada ~1,1 mm y cada punto se corre un poco hacia afuera o hacia adentro. */
export const recorte = (pts: readonly Pt[], amp = 0.14, semilla = 1): string => {
  const d: Pt[] = [];
  pts.forEach(([ax, ay], i) => {
    const [bx, by] = pts[(i + 1) % pts.length], L = Math.hypot(bx - ax, by - ay), k = Math.max(1, Math.round(L / 1.1)), nx = -(by - ay) / (L || 1), ny = (bx - ax) / (L || 1);
    for (let j = 0; j < k; j++) { const t = j / k, r = ruido(d.length, semilla) * amp; d.push([ax + (bx - ax) * t + nx * r, ay + (by - ay) * t + ny * r]); }
  });
  return curva(d);
};
/** Óvalo como lista de puntos, para recortarlo. */
export const ovalo = (cx: number, cy: number, rx: number, ry: number, k = 28): Pt[] => Array.from({ length: k }, (_, i) => [cx + Math.cos((i / k) * Math.PI * 2) * rx, cy + Math.sin((i / k) * Math.PI * 2) * ry]);
/** Rombo chico, para calar. */
export const rombo = (x: number, y: number, r: number, ry = r) => `M${n(x)} ${n(y - ry)}L${n(x + r)} ${n(y)}L${n(x)} ${n(y + ry)}L${n(x - r)} ${n(y)}Z`;
/** Lente (ojo, boca): dos arcos entre dos puntas. */
export const lente = (x: number, y: number, w: number, h: number) => `M${n(x - w / 2)} ${n(y)}Q${n(x)} ${n(y - h)} ${n(x + w / 2)} ${n(y)}Q${n(x)} ${n(y + h)} ${n(x - w / 2)} ${n(y)}Z`;

const base = (nombre: string) => nombre.replace(/ \d+$/, '');
/** La pieza: cerros de papel detrás, un disco, la figura, la flor de unión partida en cada costado y la cinta con el nombre. */
export const piezaPapel = (o: {
  fondo: string; cerros: [string, string]; disco: string; figura: (l: Lienzo) => void; nombre: string; que: string;
  /** Papeles con partes caladas (se rellenan par-impar). */
  calados: string[];
  /** Detalles chicos que van pegados planos, sin sombra. */
  planos?: string[];
  cinta: [string, string]; letra: string; flor: [string, string];
}): Made => {
  const l = lienzo();
  // los cerros, en dos capas de papel, y el disco detrás de la figura
  const cerro = (y0: number, picos: readonly [number, number][]) => recorte([[-30, 30], [-30, y0], ...picos, [30, y0], [30, 30]], 0.12, y0);
  l.pinta('Cerros de atrás', o.cerros[0], cerro(-2, [[-22, -9], [-15, -4], [-6, -12], [3, -6], [12, -13], [21, -5], [27, -8]]));
  l.pinta('Cerros de adelante', o.cerros[1], cerro(4, [[-24, -1], [-16, 3], [-9, -2], [0, 4], [10, -1], [19, 3], [26, 0]]));
  l.pinta('Disco', o.disco, recorte(ovalo(0, -7, 14.5, 14.5, 40), 0.1, 3));
  o.figura(l);
  // la flor de unión: seis pétalos y su botón, partida por el borde
  for (const x of [-25, 25]) {
    l.pinta('Flor de unión', o.flor[0], ...Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return recorte(ovalo(x + Math.cos(a) * 2.6, -4 + Math.sin(a) * 2.6, 1.9, 1.9, 10), 0.08, i + x); }));
    l.pinta('Flor de unión, botón', o.flor[1], recorte(ovalo(x, -4, 1.6, 1.6, 12), 0.06, x));
  }
  // la cinta del nombre: las dos colas dobladas detrás y la cinta adelante
  l.pinta('Cinta, colas', o.cinta[1], recorte([[-29, 16.4], [-21, 16.4], [-21, 24.2], [-29, 24.2], [-26.4, 20.3]], 0.08, 7), recorte([[29, 16.4], [21, 16.4], [21, 24.2], [29, 24.2], [26.4, 20.3]], 0.08, 8));
  l.pinta('Cinta', o.cinta[0], recorte([[-23.4, 14.6], [0, 13.8], [23.4, 14.6], [23.4, 23.4], [0, 22.6], [-23.4, 23.4]], 0.08, 9));
  const calados = new Set(o.calados), planos = new Set(o.planos ?? []);
  const capas = l.capas().flatMap((c): Layer[] => {
    const s = c as ShapeLayer, nombre = base(c.name);
    if (calados.has(nombre) && s.drawing) s.drawing = { ...s.drawing, holes: true };
    if (s.type !== 'shape' || s.filled === false || planos.has(nombre)) return [c];
    const sombra: ShapeLayer = { ...s, id: `${s.id}-s`, name: `${c.name}, sombra`, fill: '#000000', opacity: 0.26, x: s.x + 0.32, y: s.y + 0.5 };
    return [sombra, c];
  });
  return {
    bg: bg({ a: o.fondo }),
    layers: [
      ...capas,
      text(o.nombre, { name: 'Danza', font: 'Bricolage Grotesque Variable', weight: 800, size: 5.2, color: o.letra, y: 17.9, maxW: 42 }),
      text(o.que, { name: 'Qué es', font: 'Bricolage Grotesque Variable', weight: 700, size: 2.1, color: o.letra, y: 21.3, maxW: 40, spacing: 0.06 }),
    ],
  };
};
