import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const COCHE_BEBE = 'M-5.34-3.4L-24.75-3.4A19.4 19.4 0 0 1-5.34-22.81ZM-26.68-0.01L16-0.01A21.35 14.55 0 0 1-26.68-0.01ZM12.54 0.69L19.34-12.9L22.37-11.38L15.58 2.21ZM19.4-13.83L26.68-13.83L26.68-10.44L19.4-10.44ZM-20.38 18.43A4.37 4.37 0 1 1-11.64 18.43A4.37 4.37 0 1 1-20.38 18.43ZM-17.66 18.43A1.65 1.65 0 1 0-14.37 18.43A1.65 1.65 0 1 0-17.66 18.43ZM0.97 18.43A4.37 4.37 0 1 1 9.7 18.43A4.37 4.37 0 1 1 0.97 18.43ZM3.69 18.43A1.65 1.65 0 1 0 6.98 18.43A1.65 1.65 0 1 0 3.69 18.43Z';

export default {
  order: 18,
  id: 'peru-auto-esquina-bebe', name: 'Bebé a bordo', style: 'Ilustrado', occasion: 'Para el auto',
  product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({
    layers: [
      drawing(COCHE_BEBE, [53.36, 45.62], { name: 'Coche de bebé', w: 49.09, h: 41.97, x: 1.46, y: -46.4, fill: '#f8f8f6' }),
      text('BEBÉ', { name: 'Título', font: 'Anton', size: 41.44, color: '#f8f8f6', x: 0.74, y: 12.12, spacing: 1.48, maxW: 139.03 }),
      text('A BORDO', { name: 'Frase', font: 'Anton', size: 41.44, color: '#f8f8f6', x: 0.74, y: 54.42, spacing: 1.48, maxW: 139.12 }),
    ],
  }),
} satisfies AreaTemplate;
