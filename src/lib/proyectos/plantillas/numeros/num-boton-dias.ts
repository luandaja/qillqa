import { bg, drawing, text, type Template } from '../../../botones/templates/kit';

const X = [-15.6, -5.2, 5.2, 15.6];
const hoja = (x: number) => `M${x - 4.2} -10.5h8.4a0.7 0.7 0 0 1 .7 .7v18a0.7 0.7 0 0 1 -.7 .7h-8.4a0.7 0.7 0 0 1 -.7 -.7v-18a0.7 0.7 0 0 1 .7 -.7Z`;
// contador de paletas: cuatro hojas, una cifra en cada una
export default {
  order: 11,
  id: 'num-boton-dias', name: 'Contador de días', style: 'Números', occasion: 'Números y récords',
  fits: ['square', 'round'],
  make: () => ({
    bg: bg({ a: '#f0c9c0' }),
    layers: [
      drawing(X.map(hoja).join(''), [50, 30], { name: 'Hojas', fill: '#5b1a2e' }),
      ...[...'1096'].map((c, i) => text(c, { name: `Cifra ${i + 1}`, font: 'Anton', size: 12.5, color: '#fbe9dd', x: X[i], y: 0.6, maxW: 8.4 })),
      drawing('M-25 -0.95h50v0.5h-50Z', [50, 30], { name: 'Pliegue', fill: '#f0c9c0' }),
      text('días contigo', { name: 'Frase', font: 'Archivo Black', size: 5, color: '#5b1a2e', y: 14.6, maxW: 40 }),
      text('y contando', { name: 'Remate', font: 'Space Grotesk Variable', weight: 700, size: 3.6, color: '#5b1a2e', y: -15.6, maxW: 34 }),
    ],
  }),
} satisfies Template;
