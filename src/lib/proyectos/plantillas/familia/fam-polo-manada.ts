import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const HUELLA = 'M1.83 0.28C6.85-0.79 10.48 2.19 14.27 5.88C18.05 9.58 22.81 10.81 22.94 14.91C22.98 18.65 18.83 20.29 15.01 19.97C11.96 19.72 8.97 19.76 6.1 20.37C3.23 20.98 0.48 22.16-2.21 23.63C-5.57 25.47-10.03 25.67-11.51 22.23C-13.06 18.44-9.22 15.37-7.26 10.46C-5.31 5.54-3.2 1.34 1.83 0.28ZM-21.05-1.47A4.99 6.6-40 1 1-13.41-7.88A4.99 6.6-40 1 1-21.05-1.47ZM-13.1-13.05A5.28 7.34-20 1 1-3.18-16.66A5.28 7.34-20 1 1-13.1-13.05ZM-0.49-17.23A5.28 7.34-4 1 1 10.04-17.97A5.28 7.34-4 1 1-0.49-17.23ZM12.42-13.37A4.99 6.6 16 1 1 22.01-10.62A4.99 6.6 16 1 1 12.42-13.37Z';

export default {
  order: 16,
  id: 'fam-polo-manada', name: 'La manada', style: 'Gráfico', occasion: 'Mascotas',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(HUELLA, [45.87, 49.87], { name: 'Huella', x: -0.91, y: -17.28, fill: '#ea7b2e' }),
      text('PAPÁ', { name: 'Quién', font: 'Titan One', size: 23.4, color: '#1f2b4d', y: 21.31, maxW: 82.8 }),
      text('DE LA MANADA', { name: 'Frase', font: 'Bebas Neue', size: 12.6, color: '#ea7b2e', x: 0.54, y: 38.7, spacing: 1.08, maxW: 84.6 }),
    ],
  }),
} satisfies AreaTemplate;
