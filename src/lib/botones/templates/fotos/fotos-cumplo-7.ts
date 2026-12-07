// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, hole } from './_comun';

/* ---------- Cumpleaños ---------- */
const plantilla: Template = {
  order: 1,
  // tríada: amarillo maíz + rojo teja + turquesa (solo en el confeti). La edad va en un sello que pisa la foto.
  id: 'fotos-cumplo-7', name: 'Cumplo 7 (sello con la edad)', style: 'Fotos', occasion: 'Cumpleaños',
  make: (s) => {
    const { round } = dims(s);
    const d = round ? 40 : 37, c = round ? -4 : -3.5;
    const b = round ? 13 : 12.5, bd = round ? 20 : 19;
    return {
      bg: bg({ kind: 'pattern', pattern: 'confeti', a: '#C8381B', b: '#FFC93C', c: '#1B998B', tile: 10, alpha: 0.55 }),
      layers: [
        hole(round ? 'circle' : 'rounded', d, c, c, { stroke: 1.4, color: '#FFFFFF', filter: look({ sat: 10, contrast: 5 }) }),
        shape('sello', bd, { x: b, y: b, rot: 8, fill: '#C8381B', stroke: 1, strokeColor: '#FFFFFF', name: 'Sello' }),
        text('7', { font: 'Alfa Slab One', size: round ? 15 : 14.5, color: '#FFFFFF', x: b, y: b + 0.3, rot: 8 }),
      ],
    };
  },
};

export default plantilla;
