// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 4,
  style: 'Minimal', id: 'minimal-calma', name: 'Calma',
  make: (s) => {
    const { round } = dims(s);
    const size = round ? 15 : 13, ink = '#141414';
    // un sol que se pone sobre «ma»: el horizonte es la altura x de la palabra (lejos de la «l»)
    const y = round ? 2 : 2.5, sun = round ? 13 : 12, horizon = y - 0.244 * size - 1.6;
    return {
      bg: bg({ a: '#ff5a1f' }),
      layers: [
        shape('semicirculo', sun, { w: sun, h: sun / 2, x: 0.85 * size, y: horizon - sun / 4, fill: ink, name: 'Sol' }),
        text('calma', { font: 'Space Grotesk Variable', weight: 400, size, color: ink, y }),
        text('no me apures', { font: 'Space Grotesk Variable', weight: 400, size: 5, color: ink, spacing: 0.2, y: round ? 15.5 : 14.5 }),
      ],
    };
  },
};

export default plantilla;
