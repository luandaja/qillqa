import { asset, bg, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { girar, hueco } from '../_piezas';

/** Alto de cada foto y paso entre ellas en la tira. */
const ALTO = 14.2, PASO = 15.8;

export default {
  order: 30,
  id: 'amor-foto-cabina', name: 'Cabina de fotos (3 fotos)', style: 'Fotos', occasion: 'San Valentín',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'pattern', a: '#f2a9b8', b: '#fbe3e4', pattern: 'cuadros', tile: 9, alpha: 0.75 }),
    layers: [
      ...girar([
        shape('rect', 22.5, { name: 'Sombra de la tira', h: 90, x: 1.1, y: 0.9, fill: '#8e2440', opacity: 0.35, group: 'tira' }),
        shape('rect', 22.5, { name: 'Tira', h: 90, fill: '#fffdf8', group: 'tira' }),
        ...[-1, 0, 1].map((i) => hueco('rect', 19, 0, i * PASO, { h: ALTO, name: `Foto ${i + 2}`, filter: { mode: 'bn', contrast: 12 } })),
        ...[-2, 2].map((i) => shape('rect', 19, { name: i < 0 ? 'Cuadro de arriba' : 'Cuadro de abajo', h: ALTO, y: i * PASO, fill: '#3b2a2f', group: 'tira' })),
      ], -7, -7.5, 0),
      text('tú', { name: 'Tú', font: 'Pacifico', size: 12, color: '#b3163f', x: 14.5, y: -11.5 }),
      asset('corazon', 8.6, { name: 'Corazón', x: 16.6, y: 0.8, rot: 8 }),
      text('yo', { name: 'Yo', font: 'Pacifico', size: 12, color: '#b3163f', x: 17, y: 10.2 }),
    ],
  }),
} satisfies Template;
