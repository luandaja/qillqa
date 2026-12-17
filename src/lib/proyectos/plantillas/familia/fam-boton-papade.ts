import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { HUELLA, HUESO, TRAMA } from './_huellas';

export default {
  order: 13,
  id: 'fam-boton-papade', name: 'Papá de…', style: 'Manuscrito', occasion: 'Mascotas',
  make: (s) => enCara(s, {
    bg: bg({ a: '#8fd3c1' }),
    layers: [
      drawing(...TRAMA, { name: 'Huesos y huellas', w: 80, h: 80, fill: '#e76f51', opacity: 0.12 }),
      drawing(...HUELLA, { name: 'Huella', w: 11.83, h: 12.2, y: -16.97, fill: '#e76f51' }),
      text('PAPÁ DE', { name: 'Frase', font: 'Bebas Neue', size: 6.67, color: '#1e2a33', x: 0.35, y: -6.31, spacing: 0.7, maxW: 49.4 }),
      text('Bruno', { name: 'Nombre', font: 'Pacifico', size: 11.6, color: '#1e2a33', y: 7.63, maxW: 48.3 }),
      drawing(...HUESO, { name: 'Hueso', w: 12.46, h: 4, y: 21.17, rot: -6, fill: '#e76f51' }),
    ],
  }),
} satisfies Template;
