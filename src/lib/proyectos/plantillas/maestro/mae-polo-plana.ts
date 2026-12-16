import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 3,
  id: 'mae-polo-plana', name: 'La plana del colegio', style: 'Tipográfico', occasion: 'Día del Maestro',
  product: 'polo', zone: 'pecho', base: '#1f3b6e',
  make: () => ({
    layers: [
      text('Marcela Quispe', { name: 'Nombre', font: 'Instrument Serif', size: 16.5, color: '#f8f8f6', y: -8, maxW: 84 }),
      text('Matemática', { name: 'Curso', font: 'Space Grotesk Variable', weight: 700, size: 8.6, color: '#f3d23b', y: 7, maxW: 84 }),
      text('I. E. San Martín', { name: 'Colegio', font: 'Space Grotesk Variable', weight: 700, size: 8.6, color: '#f8f8f6', y: 19, maxW: 84 }),
    ],
  }),
} satisfies AreaTemplate;
