import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const DESTELLOS = 'M-38.9-11.99L-37.62-7.23L-32.85-5.94L-37.62-4.66L-38.9 0.11L-40.18-4.66L-44.95-5.94L-40.18-7.23ZM40.1 2.31L41.13 6.13L44.94 7.15L41.13 8.18L40.1 11.99L39.07 8.18L35.26 7.15L39.07 6.13ZM23.2-10.11L23.9-7.48L26.52-6.78L23.9-6.07L23.2-3.45L22.49-6.07L19.87-6.78L22.49-7.48Z';

export default {
  order: 17,
  id: 'temp-an-gorro-hola', name: 'Hola 2027', style: 'Manuscrito', occasion: 'Año Nuevo',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('hola', { name: 'Saludo', font: 'Pacifico', size: 19.8, color: '#cfa449', y: -5.44, maxW: 38.1 }),
      text('2027', { name: 'Año', font: 'Alfa Slab One', size: 22.03, color: '#cfa449', x: 0.5, y: 13.4, spacing: 1, maxW: 62 }),
      drawing(DESTELLOS, [89.89, 23.98], { name: 'Destellos', x: -0.1, y: -0.21, fill: '#cfa449' }),
    ],
  }),
} satisfies AreaTemplate;
