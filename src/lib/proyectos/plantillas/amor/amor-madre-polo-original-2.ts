import { azar, cada, curva, girar, pon, redonda, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { ligero } from '../lugares/_retablo';
// sello de jebe: marco doble y letra de imprenta. La tinta no agarra parejo: el marco tiene mordidas de verdad y alrededor salpica
const R = '#c3242f', B = '#f4f2ec';
const grano = (r: (a: number, b: number) => number, x: number, y: number, q: number) => { const g = r(0, 3), e = r(0.5, 0.95); return ligero(curva(cada(5, (i) => { const t = g + i * 1.2566, m = q * r(0.65, 1.2); return [x + Math.cos(t) * m, y + Math.sin(t) * m * e] as const; })), 10); };
/** Manchas sin tinta: cuántas, centro, medio ancho y alto, y de qué tamaño a cuál. */
const gasta = (r: (a: number, b: number) => number, z: number[][]) => z.flatMap(([k, x, y, w, h, a, b]) => cada(k, () => grano(r, x + r(-w, w), y + r(-h, h), r(a, b))));
/** Un punto del marco de afuera, `u` de 0 a 1 por su vuelta, a `f` mm del borde. */
const borde = (u: number, f: number): [number, number] => { const W = 232, H = 92, t = u * 2 * (W + H); return t < W ? [-116 + t, -46 + f] : t < W + H ? [116 - f, -46 + t - W] : t < 2 * W + H ? [116 - (t - W - H), 46 - f] : [-116 + f, 46 - (t - 2 * W - H)]; };
export default { order: 21, id: 'amor-madre-polo-original-2', name: 'La original (sello)', style: 'Retro', occasion: 'Día de la Madre', product: 'polo', zone: 'frente', base: B, tech: 'impreso',
  make: () => { const r = azar(11), mordidas = cada(58, (i) => { const [x, y] = borde((i + r(0.1, 0.9)) / 58, r(0.6, 5)); return grano(r, x, y, r(0.5, i % 9 ? 1.5 : 3.4)); }), gotas = cada(46, (i) => { const [x, y] = borde((i + r(0, 1)) / 46, r(8.4, 9.8) * (i % 2 ? 1 : -0.35)); return grano(r, x, y, r(0.35, 0.8)); });
    return { layers: girar(justas([
      pon('Marco del sello', R, [redonda(-116, -46, 232, 92, 11), redonda(-110.6, -40.6, 221.2, 81.2, 6.4), redonda(-107, -37, 214, 74, 4.4), redonda(-105, -35, 210, 70, 3), ...mordidas], { holes: true }), pon('Salpicaduras', R, gotas),
      text('ORIGINAL', { name: 'Palabra', font: 'Anton', size: 60, color: R, y: 0, spacing: 1.4, maxW: 200 }),
      // el desgaste va encima, en el color del polo: sirve para cualquier palabra
      pon('Tinta gastada, izquierda', B, gasta(r, [[60, -70, 20, 46, 20, 0.6, 1.8], [6, -106, -28, 8, 12, 1.6, 3.6]])), pon('Tinta gastada, derecha', B, gasta(r, [[56, 80, -22, 34, 18, 0.6, 1.9], [7, 100, 33, 14, 7, 2, 4.6]])), pon('Tinta gastada, centro', B, gasta(r, [[24, 0, 0, 108, 40, 0.7, 1.8]])),
    ]), -9, 0, -66) }; } };
