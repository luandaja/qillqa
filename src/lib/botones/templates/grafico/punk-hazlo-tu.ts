// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 7,
  style: 'Punk', id: 'punk-hazlo-tu', name: 'Hazlo tú',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'cuadros', a: '#111111', b: '#f2f2f2', tile: 14 }),
      layers: [
        shape('rect', 66, { w: 66, h: 38 * k, rot: -6, y: 1.5, fill: '#fff200', name: 'Papel' }),
        text('HAZLO', { font: 'Permanent Marker', size: 11 * k, color: '#111111', rot: -6, x: -3 * k, y: -7.5 * k }),
        text('TÚ!', { font: 'Permanent Marker', size: 14 * k, color: '#d4001a', rot: -6, x: 8 * k, y: 9 * k }),
        shape('cinta-adhesiva', 20, { w: 20, h: 6, rot: 8, x: round ? 2 : 3, y: round ? -18.5 : -17, fill: '#f2f2f2', opacity: 0.85, name: 'Cinta' }),
      ],
    };
  },
};

export default plantilla;
