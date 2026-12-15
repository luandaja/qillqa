import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, pintado } from '../_piezas';

/** Cerros en capas, de borde a borde (76 mm de ancho) y cerrados abajo. */
const ATRAS = 'M-38 20L-38 -2L-28 -10L-21 -4L-10 -15L-2 -6L6 -11L17 -20L27 -8L38 -14L38 20Z';
const MEDIO = 'M-38 18L-38 -4L-26 -9L-12 2L0 -5L12 3L25 -6L38 0L38 18Z';

export default {
  order: 32,
  id: 'peru-foto-cusco-cerros', name: '¡Llegué a Cusco!', style: 'Fotos', occasion: 'Día del Cusco',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'solid', a: '#f2b134' }),
      layers: [
        hueco('rect', 72, 0, -12, { h: 48, filter: { sat: 12, contrast: 5 } }),
        drawing(ATRAS, [76, 40], { name: 'Cerros de atrás', y: 12, fill: '#e07a3f' }),
        drawing(MEDIO, [76, 27], { name: 'Cerros', y: 13.6, fill: '#b3324a' }),
        shape('rect', 72, { name: 'Tejido', h: 5.2, y: round ? 12.6 : 14, fill: '#f2b134', surface: { kind: 'pattern', pattern: 'grada', tile: 4.6, b: '#5a1f4a', angle: 135 } }),
        shape('rect', 72, { name: 'Suelo', h: 26, y: round ? 28.2 : 29.6, fill: '#5a1f4a' }),
        pintado('dibujo-llama', 21, ['#3a1430', '#f2b134', '#fff6e6'], { name: 'Llama', x: round ? 15.4 : 19, y: round ? 1.4 : 2.6 }),
        text('¡LLEGUÉ A CUSCO!', { name: 'Frase', font: 'Anton', size: 6, spacing: 0.3, color: '#fff6e6', y: round ? 19.4 : 21, maxW: round ? 35 : 46 }),
        text('3399 m s. n. m.', { name: 'Altura', font: 'Fredoka Variable', weight: 700, size: 3.4, color: '#f2b134', y: round ? 24.4 : 26, maxW: 26 }),
      ],
    });
  },
} satisfies Template;
