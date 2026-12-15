import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { FUEGOS_CLAROS, FUEGOS_DORADOS } from './_dibujos';

const FUEGOS_ROSADOS = 'M1.32 1.63L4.41 5.44M0.46 2.9L0.85 5.39M-0.75 1.96L-2.51 6.54M-2.28 1.85L-4.24 3.44M-2.07 0.33L-6.91 1.1M-2.74-1.05L-5.1-1.96M-1.32-1.63L-4.41-5.44M-0.46-2.9L-0.85-5.39M0.75-1.96L2.51-6.54M2.28-1.85L4.24-3.44M2.07-0.33L6.91-1.1M2.74 1.05L5.1 1.96M-0.36 0A0.36 0.36 0 1 1 0.36 0A0.36 0.36 0 1 1-0.36 0Z';
const PAPELITOS_DORADOS = 'M-31.58 9.96L-32.27 10.54L-32.56 10.19L-31.87 9.62ZM14.89 27.89L14.63 28.75L14.2 28.62L14.46 27.76ZM31.7-12.36L32.57-12.11L32.44-11.68L31.58-11.93ZM-12.98-29.9L-13-29L-13.45-29.01L-13.43-29.91ZM-20.32 18.54L-21.21 18.67L-21.27 18.22L-20.38 18.09ZM-6.5-24.51L-6.28-23.64L-6.72-23.53L-6.94-24.4ZM23.37 22.02L23.56 22.9L23.12 22.99L22.93 22.11ZM9.49 28.97L9.57 29.87L9.12 29.91L9.04 29.01Z';
const PAPELITOS_ROSADOS = 'M-23.02-27.03L-22.42-26.36L-22.75-26.06L-23.35-26.73ZM-3.76 26.24L-4.17 27.04L-4.57 26.84L-4.16 26.04ZM4.36 17L4.86 17.75L4.49 18L3.99 17.25ZM23.34-22.73L22.47-22.48L22.35-22.91L23.22-23.16ZM-8.62-26.4L-9.4-25.95L-9.62-26.34L-8.85-26.79Z';
const PAPELITOS_CLAROS = 'M7.64 19.46L8.27 20.11L7.94 20.42L7.32 19.77ZM-7.86-20.42L-7.51-19.59L-7.92-19.42L-8.27-20.24Z';

export default {
  order: 10,
  id: 'temp-an-boton-anio', name: 'Feliz 2027', style: 'Retro', occasion: 'Año Nuevo',
  make: (s) => enCara(s, {
    bg: bg({ a: '#2f3754', kind: 'gradient', b: '#0f1732', angle: 90 }),
    layers: [
      drawing(...FUEGOS_DORADOS, { name: 'Fuegos dorados', x: -0.35, y: -1.11, filled: false, stroke: 0.7, strokeColor: '#e9c46a' }),
      drawing(FUEGOS_ROSADOS, [13.82, 13.08], { name: 'Fuegos rosados', x: 19, y: -16, filled: false, stroke: 0.7, strokeColor: '#ff7aa2' }),
      drawing(...FUEGOS_CLAROS, { name: 'Fuegos claros', x: -8.99, y: -3.09, filled: false, stroke: 0.7, strokeColor: '#fff6e0' }),
      drawing(PAPELITOS_DORADOS, [65.13, 59.82], { name: 'Papelitos dorados', x: -2.92, y: 0.92, fill: '#e9c46a', opacity: 0.8 }),
      drawing(PAPELITOS_ROSADOS, [46.69, 54.07], { name: 'Papelitos rosados', x: -0.8, y: 4.46, fill: '#ff7aa2', opacity: 0.8 }),
      drawing(PAPELITOS_CLAROS, [16.54, 40.84], { name: 'Papelitos claros', x: 0.18, y: -1.05, fill: '#fff6e0', opacity: 0.8 }),
      text('Feliz', { name: 'Saludo', font: 'Pacifico', size: 9.86, color: '#e9c46a', y: -10.26, maxW: 20.6 }),
      text('2027', { name: 'Año', font: 'Abril Fatface', size: 18.99, color: '#fff6e0', y: 3.88, maxW: 43.3, shadowX: 0.35, shadowY: 0.35, shadowBlur: 0, shadowColor: '#ff7aa2' }),
    ],
  }),
} satisfies Template;
