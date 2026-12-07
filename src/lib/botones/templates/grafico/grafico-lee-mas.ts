// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import { bg, dims, shape, text, type Template } from '../kit';
import { flush } from './_comun';

const plantilla: Template = {
  order: 2,
  style: 'Gráfico', id: 'grafico-lee-mas', name: 'Lee más',
  make: (s) => {
    const { round } = dims(s);
    const blue = '#0057b8', yellow = '#ffd100', red = '#e1251b';
    // medio sol amarillo que sale del borde de abajo, corrido a la derecha
    const d = round ? 60 : 56, dx = round ? 6 : 6, base = round ? 35 : 30;
    const size = round ? 13 : 11.5, x0 = round ? -16 : -21.5;
    const y1 = round ? -15 : -16, y2 = y1 + size * 0.95;
    return {
      bg: bg({ a: blue }),
      layers: [
        shape('semicirculo', d, { w: d, h: d / 2, x: dx, y: base - d / 4, fill: yellow, name: 'Medio sol' }),
        // disco rojo montado sobre el borde del medio sol, a la izquierda
        shape('circle', 13, { x: round ? -14 : -13, y: round ? 10.5 : 9.5, fill: red, name: 'Disco' }),
        text('lee', { font: 'Archivo Black', size, color: '#ffffff', x: flush('lee', size, x0), y: y1 }),
        text('más', { font: 'Archivo Black', size, color: '#ffffff', x: flush('más', size, x0), y: y2 }),
      ],
    };
  },
};

export default plantilla;
