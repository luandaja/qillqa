import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const PRETINA = 'M-26.64-4.19L26.64-4.19Q29.57-4.19 29.57-1.26L29.57 1.25Q29.57 4.18 26.64 4.18L-26.64 4.18Q-29.57 4.18-29.57 1.25L-29.57-1.26Q-29.57-4.19-26.64-4.19Z';
const LAZO = 'M0-0.01L-6.14-3.69L-6.14 3.68ZM0-0.01L6.14-3.69L6.14 3.68ZM-1.96-0.01A1.96 1.96 0 1 0 1.97-0.01A1.96 1.96 0 1 0-1.96-0.01Z';
const DESTELLOS = 'M33.75-22.5L35.28-16.83L40.95-15.3L35.28-13.77L33.75-8.1L32.22-13.77L26.55-15.3L32.22-16.83ZM-35.55 11.7L-34.4 15.95L-30.15 17.1L-34.4 18.25L-35.55 22.5L-36.7 18.25L-40.95 17.1L-36.7 15.95Z';

export default {
  order: 16,
  id: 'temp-an-polo-calzon', name: 'Calzón de cábala', style: 'Kawaii', occasion: 'Año Nuevo',
  product: 'polo', zone: 'pecho', base: '#24272b',
  make: () => ({
    layers: [
      drawing('M-27.9-17.85L27.9-17.85L27.34-4.46Q9.49-1.11 6.7 16.74Q0 18.97-6.7 16.74Q-9.49-1.11-27.34-4.46Z', [55.8, 35.7], { name: 'Calzón', y: -11.6, fill: '#f3d23b', group: 'calzon' }),
      drawing(PRETINA, [59.14, 8.37], { name: 'Pretina', y: -31.96, fill: '#f8f8f6', group: 'calzon' }),
      drawing(LAZO, [12.28, 7.37], { name: 'Lazo', y: -31.96, fill: '#f3d23b', group: 'calzon' }),
      drawing(DESTELLOS, [81.9, 45], { name: 'Destellos', x: 0.45, y: -19.05, fill: '#f8f8f6' }),
      text('CÁBALA', { name: 'Palabra', font: 'Anton', size: 18, color: '#f3d23b', x: 0.9, y: 37.08, spacing: 1.8, maxW: 63 }),
    ],
  }),
} satisfies AreaTemplate;
