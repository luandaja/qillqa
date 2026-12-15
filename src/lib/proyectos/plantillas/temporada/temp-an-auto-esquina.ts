import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const FUEGO_ARTIFICIAL = 'M7.04 0.01L23.48 0.01M8.53 4.93L15.86 9.17M3.51 6.11L11.73 20.34M-0.01 9.87L-0.01 18.33M-3.53 6.11L-11.75 20.34M-8.55 4.93L-15.88 9.17M-7.06 0.01L-23.49 0.01M-8.55-4.92L-15.88-9.16M-3.53-6.1L-11.75-20.33M-0.01-9.86L-0.01-18.32M3.51-6.1L11.73-20.33M8.53-4.92L15.86-9.16';
const DESTELLOS = 'M-50.76-11.35L-48.62-3.41L-40.68-1.27L-48.62 0.86L-50.76 8.81L-52.91 0.86L-60.84-1.27L-52.91-3.41ZM52.92-4.49L54.6 1.75L60.84 3.43L54.6 5.11L52.92 11.35L51.24 5.11L45 3.43L51.24 1.75Z';

export default {
  order: 18,
  id: 'temp-an-auto-esquina', name: 'Feliz 2027', style: 'Retro', occasion: 'Año Nuevo',
  product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({
    layers: [
      drawing(FUEGO_ARTIFICIAL, [46.97, 40.68], { name: 'Fuego artificial', w: 38, h: 32.9, y: -53, filled: false, stroke: 3.6, strokeColor: '#f8f8f6' }),
      text('FELIZ', { name: 'Saludo', font: 'Anton', size: 38.88, color: '#f8f8f6', x: 2.16, y: -4.34, spacing: 4.32, maxW: 100.8 }),
      text('2027', { name: 'Año', font: 'Anton', size: 57.6, color: '#f8f8f6', y: 45.7, maxW: 129.6 }),
      drawing(DESTELLOS, [121.68, 22.69], { name: 'Destellos', x: -1.08, y: -48.7, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
