// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { arc, asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 4,
  // complementaria suave: cara amarilla dormida sobre lavanda; ciruela oscuro para el texto
  id: 'emojis-5-minutitos', name: '5 minutitos más (dormido)', style: 'Kawaii', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const plum = '#3A3042';
    return {
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#E4D3EE', b: '#CDB4DB', c: '#E4D3EE', tile: 10 }),
      layers: [
        asset('dormido', 29 * k, { y: 0 }),
        asset('reloj', 12 * k, { x: -14 * k, y: 10 * k, rot: -15 }),
        ...(round
          ? [
              arc(s, '5 MINUTITOS', 'top', { font: 'Anton', size: 7.5, color: plum, spacing: 0.5 }),
              arc(s, 'MÁS', 'bottom', { font: 'Anton', size: 7.5, color: plum, spacing: 0.5 }),
            ]
          : [
              text('5 MINUTITOS', { font: 'Anton', size: 7, color: plum, spacing: 0.4, y: -18.5 }),
              text('MÁS', { font: 'Anton', size: 8.5, color: plum, spacing: 0.6, y: 19.5, ...drop('#FFFFFF', 0.7) }),
            ]),
      ],
    };
  },
};

export default plantilla;
