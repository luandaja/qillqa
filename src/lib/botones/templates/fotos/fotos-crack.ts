// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, text, type Template } from '../kit';
import { look, hole, bandRect } from './_comun';

/* ---------- Deportes ---------- */
const plantilla: Template = {
  order: 12,
  // complementaria: naranja (dominante) + azul marino, oro de acento en el número. Foto posterizada.
  id: 'fotos-crack', name: 'Crack de la cancha (número)', style: 'Varsity', occasion: 'Deportes',
  make: (s) => {
    const { round } = dims(s);
    const top = round ? 11 : 12;
    const d = round ? 38 : 34, py = round ? -6 : -5;
    const ty = round ? 17.5 : 18.4;
    return {
      bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#F06A3F', b: '#E84A27', tile: 8, alpha: 0.7 }),
      layers: [
        hole(round ? 'circle' : 'rounded', d, 0, py, { stroke: 1.6, color: '#FFFFFF', filter: look({ mode: 'poster', levels: 5, contrast: 10, sat: 15 }) }),
        bandRect(s, top, '#13294B'),
        text('CRACK', { font: 'Anton', size: round ? 8.4 : 9, spacing: 0.8, color: '#FFFFFF', x: round ? -6.8 : -7.4, y: ty }),
        text('10', { font: 'Alfa Slab One', size: round ? 8.4 : 9, color: '#FFB000', x: round ? 13.1 : 14, y: ty + 0.2 }),
      ],
    };
  },
};

export default plantilla;
