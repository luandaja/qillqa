import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const FRANJAS_ROSADAS = 'M-34.5-34.5L34.5-34.5L34.5-23.2L-34.5-23.2ZM-34.5-22.27L34.5-22.27L34.5-20.41L-34.5-20.41ZM-34.5 23.2L34.5 23.2L34.5 34.5L-34.5 34.5ZM-34.5 20.42L34.5 20.42L34.5 22.28L-34.5 22.28Z';

export default {
  order: 2,
  id: 'amor-sv-boton-chicha', name: 'Más que al ceviche', style: 'Chicha', occasion: 'San Valentín',
  make: (s) => enCara(s, {
    bg: bg({ a: '#17111c' }),
    layers: [
      drawing(FRANJAS_ROSADAS, [69, 69], { name: 'Franjas rosadas', fill: '#ff2e88' }),
      drawing('M-34.5-19.49L34.5-19.49L34.5-17.63L-34.5-17.63ZM-34.5 17.63L34.5 17.63L34.5 19.49L-34.5 19.49Z', [69, 38.98], { name: 'Franjas naranjas', fill: '#ff7a1a' }),
      drawing('M-34.5-16.7L34.5-16.7L34.5-14.84L-34.5-14.84ZM-34.5 14.85L34.5 14.85L34.5 16.71L-34.5 16.71Z', [69, 33.41], { name: 'Franjas amarillas', fill: '#ffe11a' }),
      text('TE QUIERO', { name: 'Frase', font: 'Bungee', size: 5.8, color: '#ffe11a', y: -11.44, maxW: 36 }),
      text('MÁS', { name: 'Palabra', font: 'Bungee', size: 15.08, color: '#ff2e88', y: 3.42, maxW: 39.5, shadowX: 1.04, shadowY: 1.04, shadowBlur: 0, shadowColor: '#ff7a1a' }),
      text('QUE AL CEVICHE', { name: 'Remate', font: 'Bungee', size: 4.01, color: '#1fe0a8', y: 13.06, maxW: 34.8 }),
    ],
  }),
} satisfies Template;
