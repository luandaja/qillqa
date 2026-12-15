import { drawing, type Template } from '../../../botones/templates/kit';
import { cerca, claro, fondoCerca, fondoLejos, horizonte, onda } from '../_coleccion';
import { poly } from '../_trazos';

/** Copas de árbol: medias lunas de distinto alto, una pegada a otra. */
const copas = (list: readonly (readonly [x: number, alto: number])[]) =>
  onda(-25, 25, 90, (t) => { const x = -25 + 50 * t; return -1 - Math.max(0, ...list.map(([c, h]) => h * Math.sqrt(Math.max(0, 1 - ((x - c) / 7) ** 2)))); });
const hoja = (a: number, l: number) => { const r = (a * Math.PI) / 180, x = -14, y = -11, c = Math.cos(r), s = Math.sin(r); return `M${x} ${y}Q${x + c * l * 0.5} ${y + s * l * 0.5 - 3.2} ${x + c * l} ${y + s * l + 1.6}Q${x + c * l * 0.5} ${y + s * l * 0.5 - 0.6} ${x} ${y + 0.6}Z`; };
const PALMERA = `${[-165, -125, -60, -15, 20, 160].map((a) => hoja(a, 8)).join('')}M-14.5 -11L-13.5 -11Q-12 -2 -12.4 8L-14 8Q-13.4 -2 -14.5 -11Z`;
export default {
  order: 4,
  id: 'col-viaje-selva', name: 'Imán de viaje: selva', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => horizonte([
    fondoLejos(copas([[-18, 8], [-8, 11], [4, 7], [14, 12], [18, 6]])),
    drawing(PALMERA, [64, 40], { name: 'Palmera', fill: cerca }),
    fondoCerca(onda(-25, 25, 48, (t) => 4 - 2.2 * Math.abs(Math.sin(7 * Math.PI * t)) * Math.sin(Math.PI * t) ** 0.5)),
    drawing(poly([...onda(-9, 3, 16, (t) => 9 - 6 * t).map(([x, y]) => [x + 2.4 * Math.sin(y), y] as const), ...onda(4, 3, 16, (t) => 3 + 6 * t).map(([x, y]) => [x + 2.4 * Math.sin(y) + (y - 3) * 0.2, y] as const)]), [64, 40], { name: 'Río', fill: claro }),
  ], { lugar: 'TAMBOPATA', dato: 'Madre de Dios', fecha: 'jun 2027', numero: 'N.º 4' }),
} satisfies Template;
