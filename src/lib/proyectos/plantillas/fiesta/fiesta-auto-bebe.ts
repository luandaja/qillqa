import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const BODI = 'M-10.71-31.5Q0-21.42 10.71-31.5L16.38-31.5L31.5-20.79L25.2-8.82L17.64-12.6L17.64 12.6Q17.64 20.16 23.94 25.2L18.9 31.5L7.56 31.5Q7.56 21.42 0 21.42Q-7.56 21.42-7.56 31.5L-18.9 31.5L-23.94 25.2Q-17.64 20.16-17.64 12.6L-17.64-12.6L-25.2-8.82L-31.5-20.79L-16.38-31.5ZM0 7.39L-1.37 6.14C-6.24 1.73-9.45-1.18-9.45-4.76C-9.45-7.67-7.16-9.95-4.25-9.95C-2.61-9.95-1.03-9.19 0-7.98C1.03-9.19 2.61-9.95 4.25-9.95C7.16-9.95 9.45-7.67 9.45-4.76C9.45-1.18 6.24 1.73 1.37 6.15Z';

export default {
  order: 15,
  id: 'fiesta-auto-bebe', name: 'Bebé a bordo (bodi)', style: 'Ilustrado', occasion: 'Baby shower',
  product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({
    layers: [
      drawing(BODI, [63, 63], { name: 'Bodi', y: -37.5, fill: '#f8f8f6', holes: true }),
      text('BEBÉ', { name: 'Título', font: 'Anton', size: 37.5, color: '#f8f8f6', y: 21.7, maxW: 144 }),
      text('A BORDO', { name: 'Frase', font: 'Anton', size: 37.5, color: '#f8f8f6', y: 55.45, maxW: 144 }),
    ],
  }),
} satisfies AreaTemplate;
