import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { cerca, cielo, claro, curva, tierra } from '../_coleccion';
import { n, poly, type Pt } from '../_trazos';

/** La carretera sube por la izquierda, con su línea cortada. */
const VIA = curva([-17, 32], [[-17, 18], [-12, 14], [-15, 4]], [[-18, -6], [-21, -10], [-16, -32]]);
const borde = (d: number) => VIA.map(([x, y]): Pt => [x + d, y]);
const LINEA = `M${VIA.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}`;
export default {
  order: 9,
  id: 'col-itinerario', name: 'Todas las paradas', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ({
    bg: bg({ a: cielo }),
    layers: [
      drawing(poly([...borde(-4), ...borde(4).reverse()]), [64, 64], { name: 'Asfalto', fill: tierra }),
      drawing(LINEA, [64, 64], { name: 'Línea', filled: false, stroke: 0.7, strokeColor: claro, dash: 3 }),
      text('ROAD TRIP', { name: 'Título', font: 'Anton', size: 7, color: cerca, x: 6.4, y: -17.4, maxW: 27 }),
      text('LIMA\nNAZCA\nCHALHUANCA\nABANCAY\nCUSCO\nQUILLABAMBA\nSEÑOR DE HUANCA\nANDAHUAYLAS\nAYACUCHO', { name: 'Paradas', font: 'Space Grotesk Variable', weight: 700, size: 2.9, color: tierra, x: 6.4, y: 1.6, maxW: 27 }),
      text('2026', { name: 'Fecha', font: 'Anton', size: 5, color: cerca, x: 6.4, y: 20, maxW: 27 }),
    ],
  }),
} satisfies Template;
