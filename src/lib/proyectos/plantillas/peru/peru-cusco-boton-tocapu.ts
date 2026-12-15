import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { FIGURAS_CLARAS, FIGURAS_OSCURAS } from './_dibujos';

const CUADROS_AMARILLOS = 'M-35.52-25.66L-22.47-25.66L-22.47-12.61L-35.52-12.61ZM22.48-25.66L35.53-25.66L35.53-12.61L22.48-12.61ZM-6.52-40.16L6.53-40.16L6.53-27.12L-6.52-27.12ZM7.98 12.61L21.03 12.61L21.03 25.66L7.98 25.66ZM-21.02 27.11L-7.97 27.11L-7.97 40.16L-21.02 40.16Z';
const CUADROS_VERDES = 'M-21.02-25.66L-7.97-25.66L-7.97-12.61L-21.02-12.61ZM7.98-40.16L21.03-40.16L21.03-27.12L7.98-27.12ZM-35.52 12.61L-22.47 12.61L-22.47 25.66L-35.52 25.66ZM22.48 12.61L35.53 12.61L35.53 25.66L22.48 25.66ZM-6.52 27.11L6.53 27.11L6.53 40.16L-6.52 40.16Z';
const CUADROS_ROSADOS = 'M-6.52-25.66L6.53-25.66L6.53-12.61L-6.52-12.61ZM-35.52-40.16L-22.47-40.16L-22.47-27.12L-35.52-27.12ZM22.48-40.16L35.53-40.16L35.53-27.12L22.48-27.12ZM-21.02 12.61L-7.97 12.61L-7.97 25.66L-21.02 25.66ZM7.98 27.11L21.03 27.11L21.03 40.16L7.98 40.16Z';
const CUADROS_ROJOS = 'M7.98-25.66L21.03-25.66L21.03-12.61L7.98-12.61ZM-21.02-40.16L-7.97-40.16L-7.97-27.12L-21.02-27.12ZM-6.52 12.61L6.53 12.61L6.53 25.66L-6.52 25.66ZM-35.52 27.11L-22.47 27.11L-22.47 40.16L-35.52 40.16ZM22.48 27.11L35.53 27.11L35.53 40.16L22.48 40.16Z';

export default {
  order: 2,
  id: 'peru-cusco-boton-tocapu', name: 'Qosqo tejido', style: 'Andino', occasion: 'Día del Cusco',
  make: (s) => enCara(s, {
    bg: bg({ a: '#1b1a2e' }),
    layers: [
      drawing(CUADROS_AMARILLOS, [71.05, 80.32], { name: 'Cuadros amarillos', fill: '#f2b134' }),
      drawing(CUADROS_VERDES, [71.05, 80.32], { name: 'Cuadros verdes', fill: '#2a8c6e' }),
      drawing(CUADROS_ROSADOS, [71.05, 80.32], { name: 'Cuadros rosados', fill: '#e65a9a' }),
      drawing(CUADROS_ROJOS, [71.05, 80.32], { name: 'Cuadros rojos', fill: '#c8283c' }),
      drawing(...FIGURAS_OSCURAS, { name: 'Figuras oscuras', y: 0.26, fill: '#1b1a2e' }),
      drawing(...FIGURAS_CLARAS, { name: 'Figuras claras', x: -0.13, y: 0.26, fill: '#fff1d6' }),
      drawing('M-34.5-10.33L34.5-10.33L34.5-9.63L-34.5-9.63ZM-34.5 9.62L34.5 9.62L34.5 10.32L-34.5 10.32Z', [69, 20.65], { name: 'Filetes', fill: '#f2b134' }),
      text('QOSQO', { name: 'Palabra', font: 'Alfa Slab One', size: 9.87, color: '#fff1d6', y: -1.35, maxW: 38.3 }),
      text('OMBLIGO DEL MUNDO', { name: 'Frase', font: 'Space Grotesk Variable', size: 3.7, weight: 700, color: '#f2b134', x: 0.18, y: 4.81, spacing: 0.35, maxW: 51.9 }),
    ],
  }),
} satisfies Template;
