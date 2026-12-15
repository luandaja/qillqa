import { drawing, shape, type Template } from '../../../botones/templates/kit';
import { cerca, cielo, claro, fondoCerca, fondoLejos, horizonte, onda } from '../_coleccion';
import { poly } from '../_trazos';

const raya = (x: number, y: number, w: number) => `M${x - w / 2} ${y}h${w}v0.7h${-w}Z`;
const OLAS = [raya(9, 0.2, 11), raya(8, 1.7, 8), raya(10, 3.1, 5), raya(-13, 1.6, 6), raya(-4, 2.9, 4)].join('');
export default {
  order: 3,
  id: 'col-viaje-playa', name: 'Imán de viaje: playa', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => horizonte([
    shape('circle', 13, { name: 'Sol', x: 9, y: -6, fill: claro }),
    fondoLejos([]),
    drawing(OLAS, [64, 40], { name: 'Reflejo', fill: cielo }),
    drawing(poly([[-32, -1], [-32, -5], [-25, -5], [-19, -8.5], [-15, -8], [-10.5, -3], [-8, -1]]), [64, 40], { name: 'Peñón', fill: cerca }),
    fondoCerca(onda(-25, 25, 30, (t) => 4 + 2.4 * Math.sin(2 * Math.PI * t))),
  ], { lugar: 'MÁNCORA', dato: 'Piura, Perú', fecha: 'ene 2027', numero: 'N.º 3' }),
} satisfies Template;
