// Lugares del Perú: un imán por ciudad, con lo que la hace reconocible, sobre el mismo horizonte de «Imanes de mis
// viajes» (`_coleccion`): el paisaje llega a los lados a la misma altura y todos se pueden poner en fila.
import type { Layer } from '../../../botones/model';
import { drawing, type Template } from '../../../botones/templates/kit';
import { TONOS, horizonte } from '../_coleccion';
import { n, poly, type Pt } from '../_trazos';

/** Un trazo del dibujo, en mm desde el centro del imán. El suelo está en y = 8,5. */
export const dib = (name: string, fill: string, ...d: string[]): Layer => drawing(d.join(''), [64, 40], { name, fill });
/** Lo mismo, calando lo que queda adentro (arcos, vanos). */
export const calado = (name: string, fill: string, ...d: string[]): Layer => drawing(d.join(''), [64, 40], { name, fill, holes: true });
export const linea = (name: string, color: string, w: number, ...d: string[]): Layer => drawing(d.join(''), [64, 40], { name, filled: false, stroke: w, strokeColor: color });

export const caja = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
/** Vano en arco: `x` es el centro e `y` el piso. */
export const arco = (x: number, y: number, w: number, h: number) => `M${n(x - w / 2)} ${n(y)}V${n(y - h + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(x + w / 2)} ${n(y - h + w / 2)}V${n(y)}Z`;
export const disco = (x: number, y: number, a: number, b = a) => `M${n(x - a)} ${n(y)}A${n(a)} ${n(b)} 0 1 1 ${n(x + a)} ${n(y)}A${n(a)} ${n(b)} 0 1 1 ${n(x - a)} ${n(y)}Z`;
export const raya = (x: number, y: number, w: number, h = 0.7) => caja(x - w / 2, y, w, h);
/** La mitad izquierda, de abajo arriba, y su reflejo, alrededor de `x`. */
export const simetrico = (x: number, mitad: readonly Pt[]) => poly([...mitad.map(([a, b]): Pt => [x - a, b]), ...[...mitad].reverse().map(([a, b]): Pt => [x + a, b])]);
/** Una cinta que se ensancha: cada punto trae su medio ancho. Ríos, caminos, troncos. */
export const cinta = (pts: readonly (readonly [x: number, y: number, medio: number])[]) => poly([...pts.map(([x, y, m]): Pt => [x - m, y]), ...[...pts].reverse().map(([x, y, m]): Pt => [x + m, y])]);

const pintar = (l: Layer, color: (c: string) => string) => {
  for (const k of ['fill', 'strokeColor', 'color'] as const) if (k in l) Object.assign(l, { [k]: color((l as unknown as Record<string, string>)[k]) });
};
export interface Lugar { id: string; order: number; nombre: string; dato: string; /** Tono de `TONOS` en que sale de fábrica. */ tono: number; dibujo: () => Layer[] }
export const lugar = ({ id, order, nombre, dato, tono, dibujo }: Lugar): Template => ({
  order, id: `lug-${id}`, name: nombre, style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const m = horizonte(dibujo(), { lugar: nombre.toLocaleUpperCase('es'), dato, fecha: '2026', numero: 'N.º 1' });
    const color = (c: string) => TONOS[tono][(TONOS[0] as readonly string[]).indexOf(c)] ?? c;
    for (const l of m.layers) pintar(l, color);
    m.bg.a = color(m.bg.a);
    return m;
  },
});
