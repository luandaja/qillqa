import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const BIRRETE_2 = 'M0-27.33L-40.7-13.49L0 0.35L31.13-10.24L31.13 13.49L29.99 13.49L28.27 27.33L36.84 27.33L35.13 13.49L33.99 13.49L33.99-11.21L40.7-13.49ZM-21.97-3.47L0 4.01L21.98-3.47L21.98 17.85C19.59 19.06 17.18 20.19 14.65 21.08C4.36 24.71-6.35 24.41-16.48 20.39C-18.36 19.65-20.17 18.77-21.97 17.85Z';

export default {
  order: 22,
  id: 'fiesta-auto-recien', name: 'Recién graduada', style: 'Gráfico', occasion: 'Graduación',
  product: 'auto', zone: 'parachoques', base: '#25282d',
  make: () => ({
    layers: [
      drawing(BIRRETE_2, [81.4, 54.66], { name: 'Birrete', x: -83.54, y: -1.24, fill: '#f8f8f6' }),
      text('RECIÉN', { name: 'Frase', font: 'Anton', size: 37.27, color: '#f8f8f6', x: 52.03, y: -12.12, maxW: 191.07 }),
      text('GRADUADA', { name: 'Palabra', font: 'Anton', size: 37.27, color: '#f8f8f6', x: 52.03, y: 26.68, maxW: 191.07 }),
    ],
  }),
} satisfies AreaTemplate;
