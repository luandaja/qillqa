// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { arc, asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Estados de ánimo y jerga ---------- */
const plantilla: Template = {
  order: 1,
  // complementaria: cabeza amarilla-naranja sobre violeta con rayos; magenta solo en la sombra (chicha)
  id: 'emojis-asu-mare', name: '¡Asu mare! (cabeza que explota)', style: 'Chicha', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#6E3A9E', b: '#662D91', tile: 10 }),
      layers: [
        asset('mente-explota', 33 * k, { y: 6 * k }),
        round
          ? arc(s, '¡ASU MARE!', 'top', { font: 'Anton', size: 9.5, color: '#FFE500', spacing: 0.5, inset: 7, ...drop('#E4007C', 0.8) })
          : text('¡ASU MARE!', { font: 'Anton', size: 9, color: '#FFE500', spacing: 0.5, y: -17, ...drop('#E4007C', 0.8) }),
      ],
    };
  },
};

export default plantilla;
