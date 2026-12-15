import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const GALONES = 'M0-22.2L2.12-17.11L7.61-16.67L3.42-13.09L4.7-7.73L0-10.6L-4.7-7.73L-3.42-13.09L-7.61-16.67L-2.12-17.11ZM0-4.2L13 2.8L13 7.2L0 0.2L-13 7.2L-13 2.8ZM0 3.3L13 10.3L13 14.7L0 7.7L-13 14.7L-13 10.3ZM0 10.8L13 17.8L13 22.2L0 15.2L-13 22.2L-13 17.8Z';

export default {
  order: 10,
  id: 'fam-gorro-papa', name: 'Rango: papá', style: 'Varsity', occasion: 'Día del Padre',
  product: 'gorro', zone: 'frente', base: '#c9b48a',
  make: () => ({
    layers: [
      drawing(GALONES, [26, 44.4], { name: 'Estrella y galones', x: -33, y: -0.3, fill: '#1f2b4d' }),
      text('PAPÁ', { name: 'Título', font: 'Alfa Slab One', size: 20.5, color: '#1f2b4d', x: 14.5, y: -5.2, maxW: 64 }),
      text('EN SERVICIO', { name: 'Frase', font: 'Bebas Neue', size: 10.4, color: '#1f2b4d', x: 14.9, y: 9, spacing: 1.4, maxW: 64 }),
      text('DESDE 2015', { name: 'Desde', font: 'Bebas Neue', size: 10.4, color: '#1f2b4d', x: 14.9, y: 19, spacing: 2.1, maxW: 64 }),
    ],
  }),
} satisfies AreaTemplate;
