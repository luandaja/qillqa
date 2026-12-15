import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const ARO_NARANJA = 'M-22.04-26.68L22.04-26.68A4.64 4.64 0 0 1 26.68-22.04L26.68 22.04A4.64 4.64 0 0 1 22.04 26.68L-22.04 26.68A4.64 4.64 0 0 1-26.68 22.04L-26.68-22.04A4.64 4.64 0 0 1-22.04-26.68Z';
const ARO_AMARILLO = 'M-22.04-24.36L22.04-24.36A2.32 2.32 0 0 1 24.36-22.04L24.36 22.04A2.32 2.32 0 0 1 22.04 24.36L-22.04 24.36A2.32 2.32 0 0 1-24.36 22.04L-24.36-22.04A2.32 2.32 0 0 1-22.04-24.36Z';
const DESTELLOS_AMARILLOS = 'M-15.49-13.14L-14.93-11.38L-13.17-10.82L-14.93-10.26L-15.49-8.5L-16.05-10.26L-17.81-10.82L-16.05-11.38ZM15.49 8.5L16.05 10.27L17.81 10.82L16.05 11.38L15.49 13.14L14.93 11.38L13.17 10.82L14.93 10.27Z';
const DESTELLOS_VERDES = 'M15.23-13.14L15.54-12.16L16.52-11.84L15.54-11.53L15.23-10.55L14.91-11.53L13.93-11.84L14.91-12.16ZM-15.23 10.54L-14.92 11.53L-13.93 11.84L-14.92 12.15L-15.23 13.13L-15.54 12.15L-16.53 11.84L-15.54 11.53Z';

export default {
  order: 10,
  id: 'peru-fp-boton-chicha', name: '¡Arriba Perú! chicha', style: 'Chicha', occasion: 'Fiestas Patrias',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#ff2e88' }),
      layers: [
        round ? shape('circle', 53.36, { name: 'Aro naranja', fill: '#ff7a00' }) : drawing(ARO_NARANJA, [53.36, 53.36], { name: 'Aro naranja', fill: '#ff7a00' }),
        round ? shape('circle', 48.72, { name: 'Aro amarillo', fill: '#ffe600' }) : drawing(ARO_AMARILLO, [48.72, 48.72], { name: 'Aro amarillo', fill: '#ffe600' }),
        round ? shape('circle', 44.08, { name: 'Centro', fill: '#121212' }) : shape('rect', 44.08, { name: 'Centro', fill: '#121212' }),
        text('¡ARRIBA', { name: 'Frase', font: 'Anton', size: 6.96, color: '#ffe600', x: 0.11, y: -11, spacing: 0.23, maxW: 25.8 }),
        text('PERÚ', { name: 'Palabra', font: 'Bungee', size: 14.37, color: '#ff9a00', y: 3.3, maxW: 40.6, shadowX: 0.81, shadowY: 0.81, shadowBlur: 0, shadowColor: '#19e3a1' }),
        text('CAUSA!', { name: 'Remate', font: 'Anton', size: 6.38, color: '#ff2e88', x: 0.11, y: 13.23, spacing: 0.23, maxW: 26.7 }),
        drawing(DESTELLOS_AMARILLOS, [35.61, 26.28], { name: 'Destellos amarillos', y: 0.11, fill: '#ffe600' }),
        drawing(DESTELLOS_VERDES, [33.05, 26.27], { name: 'Destellos verdes', x: 0.26, y: 0.07, fill: '#19e3a1' }),
      ],
    });
  },
} satisfies Template;
