import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 16,
  id: 'amor-boda-gorro-recien', name: 'Recién casada', style: 'Manuscrito', occasion: 'Boda',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('RECIÉN', { name: 'Frase', font: 'Bebas Neue', size: 10.6, color: '#f8f8f6', x: 1.33, y: -17.2, spacing: 2.65, maxW: 39.1 }),
      drawing('M-31.3-0.8L-21.66-0.8L-21.66 0.79L-31.3 0.79ZM21.66-0.8L31.3-0.8L31.3 0.79L21.66 0.79Z', [62.6, 1.59], { name: 'Rayitas', y: -19.1, fill: '#f8f8f6' }),
      text('casada', { name: 'Palabra', font: 'Pacifico', size: 32, color: '#f8f8f6', y: 11.9, maxW: 90.62 }),
    ],
  }),
} satisfies AreaTemplate;
