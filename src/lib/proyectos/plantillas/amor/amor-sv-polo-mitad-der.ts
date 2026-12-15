import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const PIEZA = 'M-75-68L-9-68C-7-74-17-77-17-85A17 15 0 0 1 17-85C17-77 7-74 9-68L75-68Q85-68 85-58L85 90Q85 100 75 100L9 100C7 94 17 91 17 83A17 15 0 0 0-17 83C-17 91-7 94-9 100L-75 100Q-85 100-85 90L-85 34.08C-80.48 39.73-74.83 51.03-61.27 51.03C-48.84 51.03-42.06 41.99-42.06 32.95C-42.06 25.04-46.58 19.39-52.23 16C-46.58 12.61-42.06 6.96-42.06-0.95C-42.06-9.99-48.84-19.03-61.27-19.03C-74.83-19.03-80.48-7.73-85-2.08L-85-58Q-85-68-75-68Z';

export default {
  order: 7,
  id: 'amor-sv-polo-mitad-der', name: 'Y yo contigo', style: 'Gráfico', occasion: 'San Valentín',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(PIEZA, [170, 200], { name: 'Pieza con hueco', y: -2, fill: '#ef8fb1' }),
      text('Y YO', { name: 'Frase', font: 'Titan One', size: 34, color: '#c3242f', x: 22, y: -5, spacing: 2, maxW: 112 }),
      text('CONTIGO', { name: 'Remate', font: 'Titan One', size: 25, color: '#c3242f', x: 22, y: 29, maxW: 115 }),
    ],
  }),
} satisfies AreaTemplate;
