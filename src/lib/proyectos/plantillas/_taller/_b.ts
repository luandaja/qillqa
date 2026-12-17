// Lo que comparten los borradores. Al pasar a qillqa, estas rutas vuelven a ser las de cada carpeta.
import { drawing, photo, shape, text, type Made } from '../../../botones/templates/kit';
import { CURVE_K, type Layer, type TextLayer, type ShapeLayer, type ImageLayer } from '../../../botones/model';
import { curva, gota, pincelada, punto } from '../lugares/_retablo';
import { azar, contorno, copa, hoja, masa, n, poly, type Nodo, type Pt } from '../lugares/_dibujo';
export { boton, duo, gris, plena } from '../_foto';
export { girar, hueco, look } from '../_piezas';
export { azar, contorno, copa, curva, drawing, gota, hoja, masa, n, photo, pincelada, poly, punto, shape, text, type ImageLayer, type Layer, type Made, type Nodo, type Pt, type ShapeLayer, type TextLayer };
type O = Partial<ShapeLayer> & { holes?: boolean };
/** Masa de color y línea, centradas en el origen. */
export const pon = (name: string, fill: string, d: string | string[], o: O = {}) => drawing([d].flat().join(''), [80, 80], { name, fill, ...o });
export const linea = (name: string, color: string, w: number, d: string | string[], o: O = {}) => drawing([d].flat().join(''), [80, 80], { name, filled: false, stroke: w, strokeColor: color, ...o });
export const caja = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
export const redonda = (x: number, y: number, w: number, h: number, r: number) => `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${n(h - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${r}h${n(-(w - 2 * r))}a${r} ${r} 0 0 1 ${-r} ${-r}v${n(-(h - 2 * r))}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
export const ov = (x: number, y: number, a: number, b = a) => punto(x, y, a, b);
/** Texto en arco de radio `R` con centro en (0, cy). */
export const arco = (t: string, R: number, donde: 'arriba' | 'abajo', o: Partial<TextLayer> = {}, cy = 0) => text(t, { ...o, curve: (donde === 'arriba' ? 1 : -1) * (CURVE_K / R), y: cy + (donde === 'arriba' ? -R : R) });
/** Mueve, gira y escala una lista de nodos. */
export const lleva = (p: readonly Nodo[], x: number, y: number, k = 1, g = 0, sx = 1): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * k, s = Math.sin(a) * k; return p.map(([u, v, e]): Nodo => { const q = [x + u * sx * c - v * s, y + u * sx * s + v * c] as const; return e ? [q[0], q[1], 1] : [q[0], q[1]]; }); };
export const cada = <T,>(k: number, f: (i: number) => T) => Array.from({ length: k }, (_, i) => f(i));
/** Sombra de abajo para que la letra clara se lea sobre la foto. */
export const penumbra = (color: string, y: number, h: number): Layer => shape('rect', 72, { name: 'Penumbra', h, y, fill: color + '00', fill2: color + 'f0', gradient: true });
