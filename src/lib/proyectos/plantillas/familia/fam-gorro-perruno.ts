import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const HUELLA = 'M1.3 0.13C5.16-0.84 8.05 1.37 11.08 4.12C14.1 6.88 17.82 7.71 18.03 10.88C18.16 13.77 14.99 15.14 12.03 15C9.67 14.89 7.35 15 5.15 15.55C2.95 16.1 0.85 17.09-1.19 18.3C-3.73 19.81-7.18 20.08-8.41 17.47C-9.72 14.58-6.83 12.1-5.45 8.24C-4.07 4.39-2.55 1.09 1.3 0.13ZM-16.43-0.61A3.86 5.11-42 1 1-10.7-5.77A3.86 5.11-42 1 1-16.43-0.61ZM-10.6-9.78A4.09 5.68-22 1 1-3.02-12.84A4.09 5.68-22 1 1-10.6-9.78ZM-0.96-13.35A4.09 5.68-6 1 1 7.17-14.21A4.09 5.68-6 1 1-0.96-13.35ZM9.13-10.72A3.86 5.11 14 1 1 16.62-8.85A3.86 5.11 14 1 1 9.13-10.72Z';

export default {
  order: 17,
  id: 'fam-gorro-perruno', name: 'Papá perruno', style: 'Gráfico', occasion: 'Mascotas',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(HUELLA, [36.06, 38.88], { name: 'Huella', x: -29.88, y: 1.48, fill: '#f8f8f6' }),
      text('PAPÁ', { name: 'Título', font: 'Anton', size: 16.02, color: '#f8f8f6', x: 9.3, y: -4.24, maxW: 43.1 }),
      text('PERRUNO', { name: 'Palabra', font: 'Anton', size: 16.02, color: '#f8f8f6', x: 20.59, y: 12.84, maxW: 52.8 }),
    ],
  }),
} satisfies AreaTemplate;
