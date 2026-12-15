import { ring, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 3,
  id: 'cla-tomatodo-nombre', name: 'Nombre y salón', style: 'Minimal', occasion: 'Vuelta a clases',
  product: 'tomatodo', zone: 'nombre', base: '#3d5a80',
  make: () => ({
    layers: [
      text('Valeria', { name: 'Nombre', font: 'Fredoka Variable', weight: 700, size: 25, color: '#f8f8f6', x: -15, maxW: 92 }),
      ring('circle', 25, 1.8, '#f3d23b', { name: 'Aro', x: 49 }),
      text('3B', { name: 'Salón', font: 'Fredoka Variable', weight: 700, size: 12.5, color: '#f3d23b', x: 49, maxW: 18 }),
    ],
  }),
} satisfies AreaTemplate;
