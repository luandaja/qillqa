import { bg, text, type Template } from '../../../botones/templates/kit';

const MONO = 'JetBrains Mono';
// la barra es texto: para avanzar se cambia un guion por un numeral
export default {
  order: 12,
  id: 'num-boton-avance', name: 'Tesis cargando', style: 'Números', occasion: 'Números y récords',
  fits: ['square', 'round'],
  make: () => ({
    bg: bg({ a: '#1c2b22' }),
    layers: [
      text('TESIS', { name: 'Qué', font: MONO, weight: 700, size: 7, color: '#b9e3a6', y: -13.4, maxW: 40 }),
      text('70 %', { name: 'Avance', font: 'Anton', size: 14, color: '#f4f7ea', y: -0.4, maxW: 38 }),
      text('[#######---]', { name: 'Barra', font: MONO, weight: 700, size: 5.4, color: '#b9e3a6', y: 10.4, maxW: 42 }),
      text('desde 2023', { name: 'Desde', font: MONO, weight: 700, size: 3.6, color: '#f4f7ea', y: 16.8, maxW: 34 }),
    ],
  }),
} satisfies Template;
