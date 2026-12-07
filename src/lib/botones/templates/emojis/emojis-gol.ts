// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 16,
  // análoga verde-amarilla: pelota blanca y azul sobre césped a rayas; amarillo solo en la sombra
  id: 'emojis-gol', name: '¡Gooool! (pelota)', style: 'Varsity', occasion: 'Deportes',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayas', a: '#2E8540', b: '#267A38', tile: 10 }),
      layers: [
        asset('pelota-futbol', 40 * k, { x: 13 * k, y: 13 * k, rot: 15 }),
        text('¡GOOOL!', { font: 'Anton', size: round ? 12.5 : 12, color: '#FFFFFF', spacing: 0.4, x: round ? -1 : -2, y: round ? -12 : -12, rot: -6, ...drop('#14532D', 0.9) }),
      ],
    };
  },
};

export default plantilla;
