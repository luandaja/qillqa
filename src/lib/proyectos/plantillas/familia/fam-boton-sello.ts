import { bg, drawing, ring, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const ESTRELLAS = 'M-21.75-1.78L-21.23-0.53L-19.87-0.42L-20.91 0.46L-20.59 1.79L-21.75 1.08L-22.91 1.79L-22.59 0.46L-23.63-0.42L-22.27-0.53ZM21.75-1.78L22.27-0.53L23.63-0.42L22.59 0.46L22.91 1.79L21.75 1.08L20.59 1.79L20.91 0.46L19.87-0.42L21.23-0.53Z';

export default {
  order: 1,
  id: 'fam-boton-sello', name: 'Papá, edición limitada', style: 'Retro', occasion: 'Día del Padre',
  make: (s) => enCara(s, {
    bg: bg({ a: '#f4ead5', kind: 'pattern', pattern: 'rayos', b: '#1f2b4d', alpha: 0.06, tile: 5.24 }),
    layers: [
      ring('circle', 49.88, 0.75, '#f4ead5'),
      ring('circle', 46.98, 0.35, '#f4ead5', { name: 'Costura', dash: 0.35 }),
      text('PAPÁ', { name: 'Título', font: 'Alfa Slab One', size: 10.04, color: '#e8a838', y: 1.34, maxW: 38.1 }),
      drawing('M-14.5-8.17L14.5-8.17L14.5-7.53L-14.5-7.53ZM-14.5 7.52L14.5 7.52L14.5 8.16L-14.5 8.16Z', [29, 16.33], { name: 'Líneas', y: -0.7, fill: '#f4ead5' }),
      drawing(ESTRELLAS, [47.26, 3.57], { name: 'Estrellas', y: -0.19, fill: '#e8a838' }),
      text('EDICIÓN LIMITADA', { name: 'Arco de arriba', font: 'Bebas Neue', size: 4.93, color: '#f4ead5', y: -20.66, curve: 96.79, spacing: 0.69, maxW: 44.7 }),
      text('DESDE 1988', { name: 'Arco de abajo', font: 'Bebas Neue', size: 4.93, color: '#f4ead5', y: 21.75, curve: -91.97, spacing: 0.69, maxW: 38.9 }),
    ],
  }),
} satisfies Template;
