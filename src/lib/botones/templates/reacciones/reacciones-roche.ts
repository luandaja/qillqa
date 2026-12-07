// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 5,
  // mono que no quiere ver; «ROCHE» de pegatina cruzado encima
  id: 'reacciones-roche', name: '¡Qué roche!', style: 'Punk', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'semitono', a: '#FF5FA2', b: '#F2F2F2', tile: 7, alpha: 0.55 }),
      layers: [
        asset('mono-no-ver', round ? 40 : 36, { y: round ? -2 : -2 }),
        text('¡QUÉ', { font: 'Anton', size: 7.5, color: '#111111', spacing: 0.4, x: round ? -10 : -11, y: round ? 5 : 3.5, rot: -6, outline: 0.9, outlineColor: '#FFFFFF' }),
        text('ROCHE!', { font: 'Anton', size: round ? 14 : 13, color: '#111111', spacing: 0.4, rot: -6, y: round ? 17 : 15.5, outline: 0.9, outlineColor: '#FFFFFF', ...drop('#FF5FA2', 0.9) }),
      ],
    };
  },
};

export default plantilla;
