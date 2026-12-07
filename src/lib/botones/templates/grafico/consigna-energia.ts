// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import { bg, dims, shape, text, type Template } from '../kit';
import { crisp } from './_comun';

const plantilla: Template = {
  order: 6,
  style: 'Consignas', id: 'consigna-energia', name: 'Energía',
  make: (s) => {
    const { round } = dims(s);
    const bh = round ? 18 : 16, by = round ? 2 : 2, size = round ? 16 : 14.2;
    const bolt = round ? 66 : 58;
    return {
      bg: bg({ a: '#f4d03f' }),
      layers: [
        shape('rayo', bolt, { w: bolt / 1.4, h: bolt, rot: 12, x: round ? 1 : 1, fill: '#111111', name: 'Rayo' }),
        shape('rect', 90, { w: 90, h: bh, y: by, fill: '#d90429', name: 'Barra' }),
        text('ENERGÍA', { font: 'Bebas Neue', size, color: '#ffffff', spacing: 0.4, y: by + 0.1 * size, ...crisp(0.8, 0.8, '#111111') }),
      ],
    };
  },
};

export default plantilla;
