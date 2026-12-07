// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import { bg, dims, photo, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 9,
  style: 'Punk', id: 'punk-fotocopia', name: 'Fotocopia',
  make: (s) => {
    const { round, side } = dims(s);
    const p = photo(side, { name: 'Foto' });
    p.filter = { ...p.filter, mode: 'duo', dark: '#161616', light: '#efede6', contrast: 45 };
    const lw = round ? 44 : 40, ly = round ? 14.5 : 13;
    return {
      bg: bg({ a: '#efede6', grain: 0.45 }),
      layers: [
        p,
        shape('rect', lw, { w: lw, h: 11, rot: -4, y: ly, fill: '#efede6', name: 'Etiqueta' }),
        text('MI GENTE', { font: 'Special Elite', size: 7.6, color: '#161616', spacing: 0.3, rot: -4, y: ly + 0.15 * 7.6 }),
        shape('cinta-adhesiva', 22, { w: 22, h: 6.6, rot: round ? 4 : -32, x: round ? 0 : -12, y: round ? -23 : -18, fill: '#d4001a', opacity: 0.8, name: 'Cinta' }),
      ],
    };
  },
};

export default plantilla;
