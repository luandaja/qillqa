import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const PIEZA = 'M-96.47-68L-30.47-68C-28.47-74-38.47-77-38.47-85A17 15 0 0 1-4.47-85C-4.47-77-14.47-74-12.47-68L53.53-68Q63.53-68 63.53-58L63.53-2.08C68.05-7.73 73.7-19.03 87.26-19.03C99.69-19.03 106.47-9.99 106.47-0.95C106.47 6.96 101.95 12.61 96.3 16C101.95 19.39 106.47 25.04 106.47 32.95C106.47 41.99 99.69 51.03 87.26 51.03C73.7 51.03 68.05 39.73 63.53 34.08L63.53 90Q63.53 100 53.53 100L-12.47 100C-14.47 94-4.47 91-4.47 83A17 15 0 0 0-38.47 83C-38.47 91-28.47 94-30.47 100L-96.47 100Q-106.47 100-106.47 90L-106.47-58Q-106.47-68-96.47-68Z';

export default {
  order: 6,
  id: 'amor-sv-polo-mitad-izq', name: 'Encajo contigo', style: 'Gráfico', occasion: 'San Valentín',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(PIEZA, [212.94, 200], { name: 'Pieza con corazón', x: 0.47, y: -2, fill: '#c3242f' }),
      text('ENCAJO', { name: 'Frase', font: 'Titan One', size: 34, color: '#ef8fb1', x: -20, y: -5, spacing: 2, maxW: 150 }),
      text('CONTIGO', { name: 'Remate', font: 'Titan One', size: 25, color: '#ef8fb1', x: -21, y: 29, maxW: 150 }),
    ],
  }),
} satisfies AreaTemplate;
