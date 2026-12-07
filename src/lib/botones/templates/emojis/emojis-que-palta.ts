// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { arc, asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 3,
  // complementaria: palta verde sobre rosado; el texto en verde hoja la amarra (kawaii, sin script)
  id: 'emojis-que-palta', name: '¡Qué palta! (palta avergonzada)', style: 'Kawaii', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFC2D1', b: '#FFDCE5', tile: 9 }),
      layers: [
        asset('palta', 31 * k, { x: -2 * k, y: -5 * k, rot: -12 }),
        asset('sorpresa-mano', 13 * k, { x: 11.5 * k, y: -13 * k, rot: 10 }),
        round
          ? arc(s, '¡QUÉ PALTA!', 'bottom', { font: 'Titan One', size: 6.6, color: '#1F5132', spacing: 0.4, ...drop('#FFFFFF', 0.6) })
          : text('¡QUÉ PALTA!', { font: 'Titan One', size: 6.4, color: '#1F5132', spacing: 0.2, y: 17.5, ...drop('#FFFFFF', 0.6) }),
      ],
    };
  },
};

export default plantilla;
