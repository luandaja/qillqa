import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { ESCARAPELA } from './_dibujos';

const ARO_BLANCO = 'M15.84 14.49C17.64 11.68 18.67 8.42 18.81 5.08C18.93 2.11 18.33-0.88 17.08-3.58C15.91-6.1 14.19-8.35 12.06-10.13C9.25-12.47 5.77-13.96 2.14-14.38C-0.76-14.71-3.72-14.36-6.46-13.36C-17.82-9.22-22.31 4.38-15.86 14.49L-6.54 14.49C-8.45 13.26-9.99 11.51-10.96 9.45C-11.78 7.69-12.17 5.74-12.08 3.81C-11.99 1.68-11.33-0.41-10.18-2.2C-4.98-10.3 7.22-9.32 11.07-0.5C12.16 2.01 12.37 4.86 11.65 7.5C10.87 10.37 9.02 12.88 6.52 14.49Z';
const CINTA = 'M-43.57-21.5L43.57-21.5L35.19-8.41L43.57 4.69L-43.57 4.69L-35.19-8.41ZM-3.86 11.3L-12.76 21.5L-14.86 13.76L-22.81 12.74L-13.92 2.53ZM13.92 2.53L22.81 12.74L14.86 13.76L12.76 21.5L3.86 11.3Z';

export default {
  order: 12,
  id: 'peru-fp-pecho-escarapela', name: 'Escarapela con banda', style: 'Ilustrado', occasion: 'Fiestas Patrias',
  product: 'polo', zone: 'pecho', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...ESCARAPELA, { name: 'Escarapela', y: -20.65, fill: '#c3242f' }),
      drawing(ARO_BLANCO, [37.65, 29], { name: 'Aro blanco', y: -16.23, fill: '#f8f8f6' }),
      drawing(CINTA, [87.14, 43], { name: 'Cinta', y: 21.98, fill: '#c3242f' }),
      text('PERÚ', { name: 'Palabra', font: 'Alfa Slab One', size: 16.01, color: '#f8f8f6', y: 17.23, maxW: 55.13 }),
    ],
  }),
} satisfies AreaTemplate;
