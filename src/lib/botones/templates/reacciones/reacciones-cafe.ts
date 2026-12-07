// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 4,
  // café gigante que sangra por la esquina; consigna apilada a la izquierda
  id: 'reacciones-cafe', name: 'No me hablen (café)', style: 'Retro', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    return {
      bg: bg({ a: '#F7E7CE' }),
      layers: [
        asset('cafe', round ? 30 : 32, { x: round ? 15 : 13, y: round ? 19 : 17, rot: -10 }),
        text('ANTES DEL CAFÉ', { font: 'Archivo Black', size: 3.4, color: '#8C3B1F', spacing: 0.3, x: round ? 0 : -3, y: round ? -17.5 : -19.5 }),
        text('NO ME\nHABLEN', { font: 'Anton', size: 10, color: '#8C3B1F', spacing: 0.3, x: -6, y: round ? -2.5 : -5, ...drop('#F0B36E', 0.8) }),
      ],
    };
  },
};

export default plantilla;
