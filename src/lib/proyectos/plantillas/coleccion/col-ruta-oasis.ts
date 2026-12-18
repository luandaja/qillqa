import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos } from '../_coleccion';
import { capa, corona, follaje, LAGUNA, lomas, MONTE, rama, SELVA, suave, tubular, type Pt } from './_biomas';
import { imanDeRuta, type Adorno, type Paisaje } from './_paisaje';

// la Huacachina: la laguna verde con sus palmeras y huarangos, hundida entre dunas enormes, y un tubular
const laguna: Adorno = (x, y, k) => {
  const p = (pts: readonly Pt[]) => suave(pts).map(([u, v]): Pt => [x + u * k, y + v * k]), palma = (u: number, v: number, h: number, l: number, s: number) => ({ t: rama([[x + (u + 0.4) * k, y + v * k, 0.6 * k], [x + u * k, y + (v - h) * k, 0.4 * k]]), c: corona(x + u * k, y + (v - h) * k, l * k, s, 1.1 * k) });
  const palmas = [palma(-6.4, -0.6, 5.2, 2.8, 5), palma(-2.2, -1.4, 4, 2.3, 8), palma(3.2, -1.2, 5.8, 2.9, 11), palma(7.4, -0.2, 4, 2.4, 14)];
  const f = (u: number, v: number, a: number, b: number, s: number) => follaje(x + u * k, y + v * k, a * k, b * k, s);
  return [
    capa('Huarangos', MONTE, f(-8.4, -0.8, 3, 1.5, 3) + f(-4, -1.8, 2.6, 1.3, 4)), capa('Huarangos', MONTE, f(1, -2.1, 3, 1.4, 6) + f(5.6, -1.7, 2.8, 1.4, 7) + f(9, -0.5, 2.4, 1.3, 9)),
    capa('Laguna', LAGUNA, [p([[-9.6, 0.4], [-5, -0.9], [2, -1.2], [8.4, -0.4], [10, 0.8], [6, 2], [-1, 2.3], [-7, 1.7]])]),
    capa('Brillo de la laguna', claro, [p([[-6, 0.5], [-2.6, 0.3], [0, 0.5], [-2.6, 0.72]]), p([[1.4, 1.2], [4.4, 1], [6.6, 1.2], [4.4, 1.42]])], { opacity: 0.75 }),
    capa('Palmeras, troncos', SELVA, palmas.map((q) => q.t)), capa('Palmeras', SELVA, palmas.slice(0, 2).flatMap((q) => q.c)), capa('Palmeras', SELVA, palmas.slice(2).flatMap((q) => q.c)),
  ];
};
/** Media luna de arena vista desde arriba. */
const media: Adorno = (x, y, k) => { const p = (pts: readonly Pt[]) => suave(pts).map(([u, v]): Pt => [x + u * k, y + v * k]); return [capa('Dunas', lejos, [p([[-7, 0], [-4, -4], [1, -5.4], [6, -3], [7.4, 0.6], [3, -0.6], [-2, -0.6]])]), capa('Sombra de las dunas', cerca, [p([[1, -5.4], [6, -3], [7.4, 0.6], [3, -0.6], [0.4, -2], [1.6, -3.6]])])]; };
const ripias = (f: readonly (readonly [number, number, number])[]) => f.map(([x, y, w]) => `M${x} ${y + 0.8}Q${x + w * 0.3} ${y - 0.5} ${x + w * 0.55} ${y + 0.2}T${x + w} ${y - 0.2}Q${x + w * 0.8} ${y + 0.75} ${x + w * 0.55} ${y + 0.5}T${x} ${y + 0.8}Z`).join('');
export const paisaje: Paisaje = {
  km: { y: -12.8, size: 8, maxW: 26 },
  fondo: () => [
    capa('Duna', lejos, 'M-32 -1H-25C-22.4 -2.6 -19 -8.4 -15.4 -10.6C-11.6 -9 -7 -4.6 0 -2.6C6 -4 11 -10 16.2 -12.4C19 -8.6 22 -2.8 25 -1H32V5H-32Z'),
    capa('Sombra de la duna', cerca, 'M-15.4 -10.6C-16.6 -8 -13.8 -6.4 -14.6 -4C-15.2 -2 -11.4 -0.8 -12 3H4V-1.8L0 -2.6C-7 -4.6 -11.6 -9 -15.4 -10.6ZM16.2 -12.4C14.6 -9.2 17.8 -7 16.8 -4.4C16 -2.2 19.4 -0.4 18.6 3H32V-1H25C22 -2.8 19 -8.6 16.2 -12.4Z'),
    capa('Ondas de la arena', cerca, ripias([[-23.6, -1.2, 7], [-21.4, -3.4, 5.4], [7.6, -4.4, 6.6], [10.6, -6.8, 4.6]]), { opacity: 0.55 }),
    shape('rect', 64, { name: 'Campo', h: 31, y: 17.5, fill: lejos }),
    ...laguna(0, 1.6, 0.98),
  ],
  frente: () => [capa('Ondas de adelante', cerca, ripias([[-23, 15.2, 9], [-8, 15.6, 8], [4, 15.1, 7]]), { opacity: 0.65 }), ...tubular(17, 17, 0.98)],
  esquina: () => [capa('Ondas de adelante', cerca, ripias([[-23, 15.2, 9], [-8, 15.6, 8]]), { opacity: 0.65 })],
  plano: { relieve: () => [...lomas(), capa('Ondas de la arena', cerca, ripias([[-24, -5.6, 8], [-12, 12, 9], [15, 8, 8], [-2, -6.4, 6]]), { opacity: 0.4 })], adornos: [(x, y, k) => laguna(x, y - 2, 1.12 * k), tubular, media, media, tubular] },
};
export default imanDeRuta({ order: 15, id: 'col-ruta-oasis', name: 'oasis y dunas', datos: { km: '300 km', tramo: 'Lima a Huacachina', fecha: 'mar 2027', numero: 'N.º 9' }, paisaje });
