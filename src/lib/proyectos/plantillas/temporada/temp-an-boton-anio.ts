import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { FUEGOS_CLAROS, FUEGOS_DORADOS } from './_dibujos';

const FUEGOS_ROSADOS = 'M1.32 1.63L4.41 5.44M0.46 2.9L0.85 5.39M-0.75 1.96L-2.51 6.54M-2.28 1.85L-4.24 3.44M-2.07 0.33L-6.91 1.1M-2.74-1.05L-5.1-1.96M-1.32-1.63L-4.41-5.44M-0.46-2.9L-0.85-5.39M0.75-1.96L2.51-6.54M2.28-1.85L4.24-3.44M2.07-0.33L6.91-1.1M2.74 1.05L5.1 1.96M-0.36 0A0.36 0.36 0 1 1 0.36 0A0.36 0.36 0 1 1-0.36 0Z';
const PAPELITOS_DORADOS = 'M-31.58 9.96L-32.27 10.54L-32.56 10.19L-31.87 9.62ZM14.89 27.89L14.63 28.75L14.2 28.62L14.46 27.76ZM31.7-12.36L32.57-12.11L32.44-11.68L31.58-11.93ZM-12.98-29.9L-13-29L-13.45-29.01L-13.43-29.91ZM-20.32 18.54L-21.21 18.67L-21.27 18.22L-20.38 18.09ZM-6.5-24.51L-6.28-23.64L-6.72-23.53L-6.94-24.4ZM23.37 22.02L23.56 22.9L23.12 22.99L22.93 22.11ZM9.49 28.97L9.57 29.87L9.12 29.91L9.04 29.01ZM-4.99 3.85L-5.4 4.65L-5.8 4.45L-5.39 3.65Z';
const PAPELITOS_ROSADOS = 'M-13.46 6.83L-12.6 7.09L-12.73 7.52L-13.59 7.26ZM-23.01-27.04L-22.41-26.37L-22.74-26.07L-23.34-26.74ZM-3.75 26.23L-4.16 27.03L-4.56 26.83L-4.15 26.03ZM4.37 16.99L4.87 17.74L4.5 17.99L4 17.24ZM23.35-22.74L22.48-22.49L22.36-22.92L23.23-23.17ZM-8.61-26.41L-9.39-25.96L-9.61-26.35L-8.84-26.8ZM0-1.29L0.52-0.55L0.15-0.29L-0.37-1.03ZM-10.87-7.67L-11.48-7.01L-11.81-7.32L-11.2-7.98ZM-11.46 9.67L-10.82 10.31L-11.14 10.62L-11.78 9.99Z';
const PAPELITOS_CLAROS = 'M-14.33-6.24L-14.04-5.39L-14.46-5.24L-14.76-6.09ZM14.19-8.9L15.08-8.79L15.03-8.34L14.14-8.45ZM-14.63 10.34L-14.52 11.23L-14.97 11.29L-15.08 10.39ZM-14.18 13.5L-14.56 14.32L-14.97 14.13L-14.59 13.31ZM11.76 19.46L12.39 20.11L12.06 20.42L11.44 19.77ZM-3.74-20.42L-3.39-19.59L-3.8-19.42L-4.15-20.24ZM5.55 2.61L5.32 3.48L4.88 3.36L5.12 2.49ZM-5.12 1.29L-5.99 1.51L-6.1 1.07L-5.23 0.85Z';

export default {
  order: 10,
  id: 'temp-an-boton-anio', name: 'Feliz 2027', style: 'Retro', occasion: 'Año Nuevo',
  make: (s) => enCara(s, {
    bg: bg({ a: '#2f3754', kind: 'gradient', b: '#0f1732', angle: 90 }),
    layers: [
      drawing(...FUEGOS_DORADOS, { name: 'Fuegos dorados', x: -0.45, y: -1.11, filled: false, stroke: 0.7, strokeColor: '#e9c46a' }),
      drawing(FUEGOS_ROSADOS, [13.82, 13.08], { name: 'Fuegos rosados', x: 19, y: -16, filled: false, stroke: 0.7, strokeColor: '#ff7aa2' }),
      drawing(...FUEGOS_CLAROS, { name: 'Fuegos claros', x: -8.99, y: -3.09, filled: false, stroke: 0.7, strokeColor: '#fff6e0' }),
      drawing(PAPELITOS_DORADOS, [65.12, 59.81], { name: 'Papelitos dorados', x: -2.92, y: 0.92, fill: '#e9c46a', opacity: 0.8 }),
      drawing(PAPELITOS_ROSADOS, [46.69, 54.07], { name: 'Papelitos rosados', x: -0.81, y: 4.47, fill: '#ff7aa2', opacity: 0.8 }),
      drawing(PAPELITOS_CLAROS, [30.16, 40.84], { name: 'Papelitos claros', x: -3.94, y: -1.05, fill: '#fff6e0', opacity: 0.8 }),
      text('Feliz', { name: 'Saludo', font: 'Pacifico', size: 9.86, color: '#e9c46a', y: -10.26, maxW: 20.6 }),
      text('2027', { name: 'Año', font: 'Abril Fatface', size: 18.99, color: '#fff6e0', y: 3.88, maxW: 43.3, shadowX: 0.35, shadowY: 0.35, shadowBlur: 0, shadowColor: '#ff7aa2' }),
    ],
  }),
} satisfies Template;
