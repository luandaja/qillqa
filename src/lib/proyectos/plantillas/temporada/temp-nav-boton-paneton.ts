import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { ESTRELLITAS, FRUTAS_ROJAS, FRUTAS_VERDES, MOLDE, PLIEGUES } from './_dibujos';

export default {
  order: 2,
  id: 'temp-nav-boton-paneton', name: 'Más panetón', style: 'Gráfico', occasion: 'Navidad',
  make: (s) => enCara(s, {
    bg: bg({ a: '#173f2e' }),
    layers: [
      drawing(...ESTRELLITAS, { name: 'Estrellitas', y: -1.83, fill: '#e2b04a', opacity: 0.35 }),
      drawing('M-6.48 0A6.48 0.73 0 1 0 6.48 0A6.48 0.73 0 1 0-6.48 0Z', [12.96, 1.46], { name: 'Sombra', w: 22.32, h: 2.52, y: 0.2, fill: '#000000', opacity: 0.25, group: 'paneton' }),
      drawing(...MOLDE, { name: 'Molde', w: 18, h: 9, y: -4.5, fill: '#d9a441', stroke: 0.54, strokeColor: '#2a160c', group: 'paneton' }),
      drawing(...PLIEGUES, { name: 'Pliegues', w: 13.5, h: 8.1, y: -4.41, filled: false, stroke: 0.63, strokeColor: '#b8822c', group: 'paneton' }),
      drawing('M-5.94 3.09C-7.36 1.19-5.22-2.85 0-3.09C5.23-2.85 7.37 1.19 5.94 3.09Z', [12.74, 6.18], { name: 'Panetón', w: 19.31, h: 9.36, y: -13.68, fill: '#a85a24', stroke: 0.54, strokeColor: '#2a160c', group: 'paneton' }),
      drawing('M-2.85-0.29Q0 0.66 2.86-0.29M-0.71-1.6Q0.24-0.05-0.23 1.61', [5.71, 3.21], { name: 'Cortes', w: 8.64, h: 4.86, y: -15.03, filled: false, stroke: 0.72, strokeColor: '#e9b36b', group: 'paneton' }),
      drawing(...FRUTAS_ROJAS, { name: 'Frutas rojas', w: 12.78, h: 5.58, x: 0.36, y: -12.69, fill: '#c22a34', group: 'paneton' }),
      drawing(...FRUTAS_VERDES, { name: 'Frutas verdes', w: 10.26, h: 4.32, x: -2.34, y: -10.98, fill: '#2f8a4f', group: 'paneton' }),
      text('MÁS PANETÓN', { name: 'Frase', font: 'Anton', size: 8.54, color: '#f4e6cb', y: 9.2, maxW: 44.2 }),
      text('MENOS DRAMA', { name: 'Remate', font: 'Anton', size: 4.62, color: '#e2b04a', x: 0.25, y: 18.13, spacing: 0.5, maxW: 30.6 }),
    ],
  }),
} satisfies Template;
