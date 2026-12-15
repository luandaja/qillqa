import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { CONFETI_BLANCO, CONFETI_OSCURO, CONFETI_ROSADO } from './_dibujos';

const BIRRETES = 'M-16.91 0.66L-12-3L-5.87-2.92L-10.78 0.74ZM-13.92 1.2L-10.62 1.24L-7.97-0.74L-7.03 2.15Q-9.5 4.69-12.99 4.09ZM9.03-3.85L13.3-4.21L16.91-1.89L12.64-1.53ZM10.6-2.43L12.55-1.17L14.85-1.37L14.34 0.7Q11.93 1.29 10.09-0.36Z';
const BORLAS = 'M11.2-2.88L13.8-2.05L13.83-2.14C13.87-2.31 14.14-2.25 14.1-2.07L13.45 0.54L13.56 0.57L13.39 1.95L12.56 1.74L13.06 0.44L13.18 0.47L13.75-1.82L11.1-2.67C10.95-2.61 10.77-2.63 10.62-2.7C10.12-2.95 10.58-3.27 11-3.08C11.08-3.04 11.17-2.97 11.2-2.88ZM-7.75 1.01L-8.94-2.65C-9.03-2.89-9.41-2.78-9.33-2.52L-9.29-2.38L-13.07-1.43C-13.2-1.54-13.38-1.54-13.53-1.51C-14.42-1.36-14.19-0.48-13.35-0.85C-13.22-0.91-13.1-0.99-13.03-1.12L-9.19-2.08L-8.14 1.14L-8.3 1.19L-7.92 3.14L-6.76 2.76L-7.6 0.96Z';

export default {
  order: 18,
  id: 'fiesta-boton-logre', name: '¡Lo logré!', style: 'Fiesta', occasion: 'Graduación',
  make: (s) => enCara(s, {
    bg: bg({ a: '#ffd23f' }),
    layers: [
      drawing(...CONFETI_OSCURO, { name: 'Confeti oscuro', x: -2.78, y: -0.16, fill: '#1d1d3b' }),
      drawing(...CONFETI_BLANCO, { name: 'Confeti blanco', x: -2.31, y: 1.68, fill: '#ffffff' }),
      drawing(...CONFETI_ROSADO, { name: 'Confeti rosado', x: 0.65, y: -1.04, fill: '#ff4f7b' }),
      drawing(BIRRETES, [33.82, 8.41], { name: 'Birretes', x: -0.21, y: -16.27, fill: '#1d1d3b', group: 'birretes' }),
      drawing(BORLAS, [28.2, 6.28], { name: 'Borlas', x: 1.95, y: -16.25, fill: '#ff4f7b', group: 'birretes' }),
      text('¡LO', { name: 'Frase', font: 'Shrikhand', size: 11.6, color: '#ffffff', x: -5.17, y: -3.42, rot: -8, maxW: 29, outline: 0.58, outlineColor: '#1d1d3b', shadowX: 0.7, shadowY: 0.7, shadowBlur: 0, shadowColor: '#1d1d3b', group: 'titulo' }),
      text('LOGRÉ!', { name: 'Palabra', font: 'Shrikhand', size: 11.27, color: '#ffffff', x: 0.79, y: 5.6, rot: -8, maxW: 44.4, outline: 0.64, outlineColor: '#1d1d3b', shadowX: 0.81, shadowY: 0.81, shadowBlur: 0, shadowColor: '#1d1d3b', group: 'titulo' }),
      text('Andrea', { name: 'Nombre', font: 'Caveat Variable', size: 7.54, weight: 700, color: '#1d1d3b', x: 4.88, y: 18.61, maxW: 25 }),
    ],
  }),
} satisfies Template;
