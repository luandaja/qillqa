// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 3,
  // mirada de lado gigante que sangra por abajo; «alerta de / CHISME» en chicha
  id: 'reacciones-chisme', name: 'Alerta de chisme', style: 'Chicha', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFF27A', b: '#FFE500', tile: 9 }),
      layers: [
        asset('mirada-lado', round ? 38 : 34, { y: round ? 14 : 13 }),
        text('ALERTA DE', { font: 'Archivo Black', size: 4.6, color: '#111111', spacing: 0.5, y: round ? -19.5 : -19.5 }),
        text('CHISME', { font: 'Anton', size: round ? 12 : 11.5, color: '#C8006E', spacing: 0.4, rot: -4, y: round ? -8.5 : -8.5, ...drop('#111111', 0.9) }),
      ],
    };
  },
};

export default plantilla;
