// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, ring, shape, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Día de la Madre ---------- */
const plantilla: Template = {
  order: 3,
  // chicha: rayos, MAMÁ gigante con aureola y la banda de consigna
  id: 'familia-mama-modo-dios', name: 'Mamá modo dios', style: 'Chicha', occasion: 'Día de la Madre',
  make: (s) => {
    const { side, round } = dims(s);
    const by = round ? 12 : 11;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFC400', b: '#FFE500', tile: 9 }),
      layers: [
        ring('circle', round ? 24 : 22, 1.4, '#E4007C', { h: 5.5, y: round ? -17 : -16, rot: -6, name: 'Aureola' }),
        text('MAMÁ', { font: 'Bungee', size: round ? 13 : 12, color: '#111111', y: -3.5, ...drop('#E4007C', 1) }),
        shape('rect', side + 4, { h: 11, y: by, rot: -4, fill: '#E4007C', name: 'Banda' }),
        text('MODO DIOS', { font: 'Bungee', size: 5.6, color: '#FFFFFF', y: by, rot: -4, spacing: 0.3 }),
      ],
    };
  },
};

export default plantilla;
