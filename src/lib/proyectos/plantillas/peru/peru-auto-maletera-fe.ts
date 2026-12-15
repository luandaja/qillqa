import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 33,
  id: 'peru-auto-maletera-fe', name: '4×2 y con fe', style: 'Tipográfico', occasion: 'Para el auto',
  product: 'auto', zone: 'maletera', base: '#25282d',
  make: () => ({
    layers: [
      text('4×2', { name: 'Tracción', font: 'Archivo Black', size: 72, spacing: -2, color: '#f8f8f6', x: -58, y: 2, maxW: 136 }),
      text('y con\nfe', { name: 'Remate', font: 'Archivo Black', size: 32, color: '#f3d23b', x: 72, y: 1, maxW: 106 }),
    ],
  }),
} satisfies AreaTemplate;
