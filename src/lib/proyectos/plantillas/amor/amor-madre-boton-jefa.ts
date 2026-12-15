import { bg, drawing, ring, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { CORONA } from './_dibujos';

const ESCARAPELA = 'M26.6 0L24.69 3.55L25.52 7.49L22.69 10.36L22.38 14.38L18.85 16.33L17.42 20.1L13.48 20.98L11.05 24.2L7.03 23.93L3.79 26.33L0 24.94L-3.79 26.33L-7.03 23.93L-11.05 24.2L-13.48 20.98L-17.42 20.1L-18.85 16.33L-22.38 14.38L-22.69 10.36L-25.52 7.49L-24.69 3.55L-26.6 0L-24.69-3.55L-25.52-7.49L-22.69-10.36L-22.38-14.38L-18.85-16.33L-17.42-20.1L-13.48-20.98L-11.05-24.2L-7.03-23.93L-3.79-26.33L0-24.94L3.79-26.33L7.03-23.93L11.05-24.2L13.48-20.98L17.42-20.1L18.85-16.33L22.38-14.38L22.69-10.36L25.52-7.49L24.69-3.55Z';

export default {
  order: 20,
  id: 'amor-madre-boton-jefa', name: 'La jefa', style: 'Premios', occasion: 'Día de la Madre',
  make: (s) => enCara(s, {
    bg: bg({ a: '#fff4e8', kind: 'pattern', pattern: 'rayos', b: '#e8577e', alpha: 0.12, tile: 6.28 }),
    layers: [
      drawing(ESCARAPELA, [53.2, 52.66], { name: 'Escarapela', fill: '#fff4e8' }),
      ring('circle', 44.84, 0.46, '#2b1f4d', { name: 'Costura', dash: 0.7 }),
      drawing(...CORONA, { name: 'Corona', y: -7.55, fill: '#e0a92e' }),
      text('LA JEFA', { name: 'Título', font: 'Alfa Slab One', size: 8.03, color: '#2b1f4d', y: 5.53, maxW: 39.7 }),
      text('DE LA CASA', { name: 'Frase', font: 'Bebas Neue', size: 4.35, color: '#2b1f4d', x: 0.39, y: 12.19, spacing: 0.78, maxW: 26.7 }),
    ],
  }),
} satisfies Template;
