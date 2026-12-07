// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, frame, inside, onBand, text, type Template } from '../kit';
import { drop, bandText } from './_comun';

const plantilla: Template = {
  order: 2,
  // cupón: ticket rojo con el tramo liso arriba y abajo
  id: 'familia-vale-beso', name: 'Vale por 1 beso', style: 'Eventos', occasion: 'San Valentín',
  make: (s) => {
    const { round } = dims(s);
    const fr = frame('ticket', { a: '#C8102E', b: '#FFF3E0', width: 8, gap: 'both' });
    const v = inside(s, fr);
    return {
      bg: bg({ a: '#FFF3E0' }),
      frame: fr,
      layers: [
        text('1', { font: 'Alfa Slab One', size: round ? 22 : 19, color: '#C8102E', y: v.y - (round ? 4 : 3.5), ...drop('#2B0D12', 0.9) }),
        text('BESO', { font: 'Alfa Slab One', size: round ? 9 : 8, color: '#2B0D12', spacing: 0.5, y: v.y + (round ? 10 : 8.5) }),
        onBand(s, fr, 'VALE POR', 'top', bandText(8)),
        onBand(s, fr, 'NO CADUCA', 'bottom', bandText(8)),
      ],
    };
  },
};

export default plantilla;
