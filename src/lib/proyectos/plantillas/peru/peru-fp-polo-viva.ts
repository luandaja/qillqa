import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const ESTRELLAS = 'M-76.8-10.86L-73.63-3.22L-65.39-2.56L-71.66 2.81L-69.75 10.85L-76.8 6.54L-83.85 10.85L-81.94 2.81L-88.21-2.56L-79.97-3.22ZM-38.4-10.86L-35.23-3.22L-26.99-2.56L-33.26 2.81L-31.35 10.85L-38.4 6.54L-45.45 10.85L-43.54 2.81L-49.81-2.56L-41.57-3.22ZM0-10.86L3.17-3.22L11.41-2.56L5.14 2.81L7.05 10.85L0 6.54L-7.05 10.85L-5.14 2.81L-11.41-2.56L-3.17-3.22ZM38.4-10.86L41.57-3.22L49.81-2.56L43.54 2.81L45.45 10.85L38.4 6.54L31.35 10.85L33.26 2.81L26.99-2.56L35.23-3.22ZM76.8-10.86L79.97-3.22L88.21-2.56L81.94 2.81L83.85 10.85L76.8 6.54L69.75 10.85L71.66 2.81L65.39-2.56L73.63-3.22Z';

export default {
  order: 11,
  id: 'peru-fp-polo-viva', name: '¡Viva el Perú, causa!', style: 'Chicha', occasion: 'Fiestas Patrias',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(ESTRELLAS, [176.42, 21.71], { name: 'Estrellas', y: -118.59, fill: '#ef8fb1' }),
      text('¡VIVA EL', { name: 'Frase', font: 'Anton', size: 60, color: '#f3d23b', y: -60.23, maxW: 235 }),
      text('PERÚ,', { name: 'Palabra', font: 'Bungee', size: 83.19, color: '#ef8fb1', y: 25.17, maxW: 235.1 }),
      text('CAUSA!', { name: 'Remate', font: 'Anton', size: 60, color: '#f3d23b', y: 93.07, maxW: 235 }),
      drawing('M-117.5-4.75L117.5-4.75L117.5-0.7L-117.5-0.7ZM-117.5 1.55L117.5 1.55L117.5 4.75L-117.5 4.75Z', [235, 9.5], { name: 'Líneas', y: 125.2, fill: '#ef8fb1' }),
    ],
  }),
} satisfies AreaTemplate;
