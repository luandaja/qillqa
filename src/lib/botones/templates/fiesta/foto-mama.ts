// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, photo, shape, text, type Template } from '../kit';
import { look } from './_comun';

const plantilla: Template = {
  order: 4,
  style: 'Fotos', id: 'foto-mama', occasion: 'Día de la Madre', name: 'Te amo, mamá',
  make: (s) => {
    const { F, round } = dims(s);
    const a = round ? 40 : 38;
    const p = photo(a + 2, { filter: look({ mode: 'sepia', contrast: 10 }) });
    p.mask = { shape: 'arch', size: a, stroke: 0, color: '#8C3B1F' };
    const top = round ? 8 : 7;
    return {
      bg: bg({ a: '#F7E7CE' }),
      layers: [
        shape('arch', a, { name: 'Sombra', x: 1.6, y: 1.6, fill: '#D9822B' }),
        p,
        shape('rect', 80, { name: 'Banda', h: 40, y: top + 20, fill: '#8C3B1F' }),
        text('TE AMO', { font: 'Bebas Neue', size: 5.4, color: '#F7E7CE', spacing: 1, y: top + 5 }),
        text('mamá', { font: 'Pacifico', size: round ? 10.5 : 10, color: '#FFFFFF', y: top + 12.5 }),
      ],
    };
  },
};

export default plantilla;
