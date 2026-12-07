// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Comida ---------- */
const plantilla: Template = {
  order: 10,
  // pescado gigante sobre ondas; «CEVICHE» y «lover» en una palabra de script
  id: 'reacciones-ceviche', name: 'Ceviche lover', style: 'Retro', occasion: 'Comida',
  make: (s) => {
    const { round } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'ondas', a: '#BFE6DC', b: '#EAF7F3', tile: 9 }),
      layers: [
        asset('pescado', round ? 34 : 31, { y: round ? -7 : -6.5, rot: -10 }),
        text('CEVICHE', { font: 'Anton', size: round ? 11.5 : 11, color: '#B5370A', spacing: 0.4, y: round ? 10 : 10, ...drop('#7CC7B8', 0.8) }),
        text('lover', { font: 'Pacifico', size: 6.5, color: '#264653', x: round ? 8 : 8, y: round ? 19 : 18.5, rot: -8 }),
      ],
    };
  },
};

export default plantilla;
