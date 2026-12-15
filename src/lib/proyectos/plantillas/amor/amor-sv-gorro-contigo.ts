import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const FLECHA_CORAZON = 'M1.34 7.35L0.18 6.3C-1.66 4.63-3.58 2.98-5.11 1L-28.63 1L-31.33 4.08L-34.03 4.08L-31.34 1L-32.29 1L-34.99 4.08L-37.69 4.08L-35 1L-35.95 1L-38.65 4.08L-41.35 4.08L-38.66 1L-38.66-0.93L-41.35-4.01L-38.65-4.01L-35.95-0.93L-35-0.93L-37.69-4.01L-34.99-4.01L-32.29-0.93L-31.34-0.93L-34.03-4.01L-31.33-4.01L-28.63-0.93L-6.25-0.93C-8.17-6.04-2.3-9.63 1.34-5.65C4.98-9.63 10.85-6.04 8.93-0.93L34.83-0.93L34.83-3.72L41.34 0.03L34.83 3.79L34.83 1L7.8 1C6.26 2.98 4.34 4.63 2.5 6.31Z';

export default {
  order: 10,
  id: 'amor-sv-gorro-contigo', name: 'Contigo', style: 'Manuscrito', occasion: 'San Valentín',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('Contigo', { name: 'Palabra', font: 'Shrikhand', size: 22.65, color: '#f8f8f6', y: -7.23, maxW: 94.1 }),
      drawing(FLECHA_CORAZON, [82.69, 14.7], { name: 'Flecha y corazón', x: -1.34, y: 12.21, fill: '#f8f8f6', holes: true }),
    ],
  }),
} satisfies AreaTemplate;
