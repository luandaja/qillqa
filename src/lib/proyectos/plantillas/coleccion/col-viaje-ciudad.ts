import { drawing, type Template } from '../../../botones/templates/kit';
import { cerca, cielo, claro, fondoCerca, fondoLejos, horizonte, onda } from '../_coleccion';
import { poly } from '../_trazos';

// fachada de plaza: dos torres de campanario y el frontón entre ellas
const torre = (x: number): [number, number][] => [[x - 4, 9], [x - 4, -5], [x - 4.7, -5], [x - 4.7, -6.2], [x - 3.2, -6.2], [x - 3.2, -11], [x - 3.8, -11], [x - 3.8, -12], [x - 2.2, -12], [x - 1.2, -14.4], [x - 0.3, -15.2], [x - 0.3, -17], [x + 0.3, -17], [x + 0.3, -15.2], [x + 1.2, -14.4], [x + 2.2, -12], [x + 3.8, -12], [x + 3.8, -11], [x + 3.2, -11], [x + 3.2, -6.2], [x + 4.7, -6.2], [x + 4.7, -5], [x + 4, -5]];
const TORRES: [number, number][] = [...torre(-9), [-5, -3], [-3, -3.6], [0, -6.4], [3, -3.6], [5, -3], ...torre(9).slice(1), [13, 9]];
const arco = (x: number, y: number, w: number, h: number) => `M${x - w / 2} ${y}V${y - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y - h + w / 2}V${y}Z`;
const VANOS = [-9, 9].map((x) => arco(x, -6.9, 2.6, 3.4)).join('');
const VENTANAS = [arco(0, 7.4, 3.4, 5.4), arco(-9, 2, 1.8, 3.2), arco(9, 2, 1.8, 3.2), ...[-20, -17.5, -15].map((x) => arco(x, 7, 1.3, 2.4)), ...[15, 17.2, 19.4].map((x) => arco(x, 6.6, 1.3, 2.4))].join('');
export default {
  order: 2,
  id: 'col-viaje-ciudad', name: 'Imán de viaje: ciudad', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => horizonte([
    fondoLejos(onda(-25, 25, 30, (t) => -1 - 6 * Math.sin(Math.PI * t) ** 2 - 2 * Math.sin(2 * Math.PI * t) ** 2)),
    drawing(poly(TORRES), [64, 40], { name: 'Torres', fill: cerca }),
    drawing(VANOS, [64, 40], { name: 'Campanas', fill: cielo }),
    fondoCerca([[-22, 4], [-22, 2.4], [-13, 2.4], [-13, 4], [13, 4], [13, 1.6], [21, 1.6], [21, 4]]),
    drawing(VENTANAS, [64, 40], { name: 'Ventanas', fill: claro }),
  ], { lugar: 'AREQUIPA', dato: 'Perú, 2335 m', fecha: 'oct 2026', numero: 'N.º 2' }),
} satisfies Template;
