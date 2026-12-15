import { bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { ESTRELLITAS, PANETON_CINTA, PANETON_COPA, PANETON_CORTES, PANETON_LAZO, PANETON_MOLDE, PANETON_PLIEGUES, PANETON_ROJAS, PANETON_VERDES } from './_dibujos';

export default {
  order: 2,
  id: 'temp-nav-boton-paneton', name: 'Más panetón', style: 'Gráfico', occasion: 'Navidad',
  make: (s) => enCara(s, {
    bg: bg({ a: '#173f2e' }),
    layers: [
      drawing(...ESTRELLITAS, { name: 'Estrellitas', y: -1.83, fill: '#e2b04a', opacity: 0.35 }),
      shape('circle', 23, { name: 'Sombra', h: 2.6, y: 2.4, fill: '#000000', opacity: 0.25, group: 'paneton' }),
      drawing(...PANETON_COPA, { name: 'Panetón', w: 19.75, h: 12.05, y: -18.61, fill: '#a85a24', stroke: 0.54, strokeColor: '#2a160c', group: 'paneton' }),
      drawing(...PANETON_CORTES, { name: 'Cortes', w: 11.41, h: 7.73, y: -19.85, filled: false, stroke: 0.92, strokeColor: '#e9b36b', group: 'paneton' }),
      drawing(...PANETON_ROJAS, { name: 'Frutas rojas', w: 14.67, h: 7.13, x: 0.39, y: -19.05, fill: '#c22a34', group: 'paneton' }),
      drawing(...PANETON_VERDES, { name: 'Frutas verdes', w: 9.75, h: 7.31, x: 1.33, y: -18.4, fill: '#2f8a4f', group: 'paneton' }),
      drawing(...PANETON_MOLDE, { name: 'Molde', w: 17.3, h: 18.26, y: -6.89, fill: '#e2b04a', stroke: 0.54, strokeColor: '#2a160c', group: 'paneton' }),
      drawing(...PANETON_PLIEGUES, { name: 'Pliegues', w: 12.97, h: 14.32, y: -6.12, filled: false, stroke: 0.55, strokeColor: '#b8822c', group: 'paneton' }),
      drawing(...PANETON_CINTA, { name: 'Cinta', w: 17.3, h: 4.14, y: -5.27, fill: '#c22a34', group: 'paneton' }),
      drawing(...PANETON_LAZO, { name: 'Lazo', w: 12.2, h: 8.58, y: -3.17, fill: '#c22a34', stroke: 0.54, strokeColor: '#2a160c', group: 'paneton' }),
      text('MÁS PANETÓN', { name: 'Frase', font: 'Anton', size: 8.54, color: '#f4e6cb', y: 9.2, maxW: 44.2 }),
      text('MENOS DRAMA', { name: 'Remate', font: 'Anton', size: 4.62, color: '#e2b04a', x: 0.25, y: 18.13, spacing: 0.5, maxW: 30.6 }),
    ],
  }),
} satisfies Template;
