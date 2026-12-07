// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 3,
  style: 'Minimal', id: 'minimal-manyas', name: 'Manyas',
  make: (s) => {
    const { round } = dims(s);
    const size = round ? 15.5 : 13.5, w = 2.659 * size, dot = round ? 5 : 4.4, gap = 1.2;
    const shift = (dot + gap) / 2;
    return {
      bg: bg({ a: '#f2efe9', grain: 0.25 }),
      layers: [
        text('manyas', { font: 'Instrument Serif', size, color: '#141414', x: -shift, y: 0 }),
        shape('circle', dot, { x: -shift + w / 2 + gap + dot / 2, y: 0.262 * size - dot / 2, fill: '#ff5a1f', name: 'Punto' }),
      ],
    };
  },
};

export default plantilla;
