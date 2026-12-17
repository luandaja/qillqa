import { bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { OREJAS } from './_dibujos';
import { TRAMA } from './_huellas';

const CABEZA = 'M-12.78-12.78C-10.65-18.47 10.65-18.47 12.78-12.78C14.2-8.52 14.91-2.13 14.56 2.84C14.2 12.07 7.81 17.05 0 17.05C-7.81 17.05-14.2 12.07-14.56 2.84C-14.91-2.13-14.2-8.52-12.78-12.78Z';
const PARCHE = 'M-5.24-1.59C-4.89-5.5 1.5-6.56 4.34-3.37C6.12-0.88 5.41 4.09 1.86 5.16C-2.05 5.87-5.6 2.31-5.24-1.59Z';
const OJOS_CEJA = 'M-7.24 2.02A1.99 1.99 0 1 1-3.26 2.02A1.99 1.99 0 1 1-7.24 2.02ZM4.12 2.02A1.99 1.99 0 1 1 8.1 2.02A1.99 1.99 0 1 1 4.12 2.02ZM-8.09-2.24L-3.12-4.02L-2.77-2.42L-7.74-0.64Z';
const BRILLOS = 'M-6.32 0A0.64 0.64 0 1 1-5.04 0A0.64 0.64 0 1 1-6.32 0ZM5.04 0A0.64 0.64 0 1 1 6.32 0A0.64 0.64 0 1 1 5.04 0Z';
const NARIZ_BOCA = 'M-0.46 0.03L-0.46 2.13C-0.83 3.15-1.59 4.02-2.69 3.22C-2.91 3.06-3.1 2.86-3.27 2.65C-3.45 2.43-3.57 2.11-3.89 2.1C-3.99 2.1-4.08 2.13-4.16 2.18C-4.28 2.26-4.36 2.4-4.37 2.55C-4.37 2.72-4.27 2.85-4.17 2.99C-4.1 3.09-4.02 3.2-3.94 3.3C-2.77 4.7-1.09 4.97 0 3.3C1.09 4.97 2.77 4.7 3.94 3.3C4.02 3.2 4.1 3.09 4.17 2.99C4.27 2.85 4.37 2.72 4.37 2.55C4.36 2.39 4.28 2.25 4.15 2.17C3.72 1.9 3.49 2.38 3.27 2.65C3.1 2.86 2.91 3.06 2.69 3.22C1.59 4.02 0.83 3.15 0.46 2.13L0.46 0.03C1.77-0.27 2.97-1.36 3.17-2.73C3.21-3 3.23-3.28 3.07-3.53C2.56-4.31 0.84-4.45 0-4.45C-0.84-4.45-2.56-4.31-3.07-3.53C-3.23-3.28-3.21-3-3.17-2.73C-2.97-1.36-1.77-0.27-0.46 0.03Z';

export default {
  order: 11,
  id: 'fam-boton-perro', name: 'Mi perro', style: 'Ilustrado', occasion: 'Mascotas',
  make: (s) => enCara(s, {
    bg: bg({ a: '#2a6f6a' }),
    layers: [
      drawing(...TRAMA, { name: 'Huesos y huellas', w: 80, h: 80, fill: '#fbf1e1', opacity: 0.13 }),
      drawing(...OREJAS, { name: 'Orejas', y: -9.51, fill: '#7a4a2c', group: 'perro' }),
      drawing(CABEZA, [29.3, 34.09], { name: 'Cabeza', y: -5.45, fill: '#e0a96d', group: 'perro' }),
      shape('circle', 17.76, { name: 'Hocico', h: 13.49, y: 2.72, fill: '#fbf1e1', group: 'perro' }),
      drawing(PARCHE, [10.55, 10.49], { name: 'Parche', x: 6.31, y: -9.54, fill: '#7a4a2c', group: 'perro' }),
      drawing(OJOS_CEJA, [16.19, 8.03], { name: 'Ojos y ceja', x: -0.43, y: -11.02, fill: '#241c18', group: 'perro' }),
      drawing(BRILLOS, [12.64, 1.28], { name: 'Brillos', x: 0.64, y: -9.71, fill: '#ffffff', group: 'perro' }),
      drawing('M-1.95-2L1.95-2L1.95 0.13C1.95 2.61-1.95 2.61-1.95 0.13Z', [3.91, 3.99], { name: 'Lengua', y: 6.85, fill: '#e8657a', group: 'perro' }),
      drawing(NARIZ_BOCA, [8.74, 8.9], { name: 'Nariz y boca', y: 1.22, fill: '#241c18', group: 'perro' }),
      shape('circle', 2.13, { name: 'Brillo de la nariz', h: 1.07, x: -1.07, y: -2.43, fill: '#ffffff', opacity: 0.5, group: 'perro' }),
      drawing('M-21.63-3.57L-13-3.57L-13 3.56L-21.63 3.56L-18.94 0ZM21.63-3.57L13-3.57L13 3.56L21.63 3.56L18.94 0Z', [43.26, 7.13], { name: 'Puntas de la cinta', y: 15.23, fill: '#f2b134', group: 'cinta' }),
      drawing('M-16.24-0.26L-13-0.26L-13 0.26ZM16.24-0.26L13-0.26L13 0.26Z', [32.48, 0.52], { name: 'Sombra de la cinta', y: 18.53, fill: '#000000', opacity: 0.35, group: 'cinta' }),
      shape('rect', 32.48, { name: 'Cinta', h: 8.7, y: 13.92, fill: '#f2b134', group: 'cinta' }),
      text('BRUNO', { name: 'Nombre', font: 'Titan One', size: 6.09, color: '#241c18', y: 13.97, maxW: 28, group: 'cinta' }),
    ],
  }),
} satisfies Template;
