// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import { bg, dims, shape, text, type Template } from '../kit';
import { flush } from './_comun';

const plantilla: Template = {
  order: 1,
  style: 'Gráfico', id: 'grafico-estoy-aqui', name: 'Estoy aquí',
  make: (s) => {
    const { round } = dims(s);
    const ink = '#111111', red = '#e4002b';
    // gran disco rojo que entra desde arriba a la derecha (en el cuadrado, centrado en la esquina del corte)
    const r = round ? 30 : 33, cx = round ? 22 : 30, cy = round ? -36 : -30;
    const size = round ? 13 : 12, x0 = round ? -20 : -21.5;
    const y2 = round ? 14 : 16, y1 = y2 - size * 0.95;
    return {
      bg: bg({ a: '#f2efe6' }),
      layers: [
        shape('circle', 2 * r, { x: cx, y: cy, fill: red, name: 'Disco' }),
        shape('circle', 8, { x: round ? -12 : -13, y: round ? -14 : -13, fill: ink, name: 'Punto' }),
        text('estoy', { font: 'Archivo Black', size, color: ink, x: flush('estoy', size, x0), y: y1 }),
        text('aquí', { font: 'Archivo Black', size, color: ink, x: flush('aquí', size, x0), y: y2 }),
      ],
    };
  },
};

export default plantilla;
