import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 14,
  id: 'fiesta-tomatodo-hidratando', name: 'Hidratando a dos', style: 'Gráfico', occasion: 'Baby shower',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      drawing('M0-27.94C5.06-13.07 20.24-3.43 20.24 7.7A20.24 20.24 0 0 1-20.24 7.7C-20.24-3.43-5.06-13.07 0-27.94Z', [40.48, 55.87], { name: 'Gota', y: -22.29, filled: false, stroke: 3.52, strokeColor: '#f8f8f6' }),
      shape('heart', 26.58, { name: 'Corazón', h: 23.71, y: -15.58, fill: '#ef8fb1' }),
      text('HIDRATANDO', { name: 'Frase', font: 'Bebas Neue', size: 17.33, color: '#f8f8f6', x: 0.38, y: 20.71, spacing: 0.76, maxW: 73.8 }),
      text('a dos', { name: 'Remate', font: 'Pacifico', size: 22, color: '#ef8fb1', y: 42.27, maxW: 60.8 }),
    ],
  }),
} satisfies AreaTemplate;
