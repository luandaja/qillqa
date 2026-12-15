import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { PERRO } from './_dibujos';

const HUELLA = 'M-1.7-0.23C4.88 2.16 6.92 8.23 8.63 15.24C10.34 22.24 14.95 27.11 12.13 31.94C9.48 36.3 3.5 35.18-0.69 32.06C-4.03 29.57-7.52 27.45-11.28 26.08C-15.04 24.71-19.07 24.1-23.24 23.85C-28.45 23.55-33.75 20.56-32.98 15.52C-32.03 10.01-25.37 9.24-19.56 4.97C-13.75 0.7-8.28-2.63-1.7-0.23ZM-26.88-18.77A6.8 9-8 1 1-13.42-20.66A6.8 9-8 1 1-26.88-18.77ZM-9.34-26.42A7.2 10 12 1 1 4.75-23.43A7.2 10 12 1 1-9.34-26.42ZM8.26-22.15A7.2 10 28 1 1 20.98-15.39A7.2 10 28 1 1 8.26-22.15ZM20.4-8.35A6.8 9 48 1 1 29.5 1.75A6.8 9 48 1 1 20.4-8.35Z';

export default {
  order: 19,
  id: 'fam-auto-abordo', name: 'Perrito a bordo', style: 'Gráfico', occasion: 'Mascotas',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      drawing(...PERRO, { name: 'Perro', x: -221.78, y: 2.62, fill: '#f8f8f6' }),
      text('TOBY A BORDO', { name: 'Letrero', font: 'Anton', size: 57.52, color: '#f8f8f6', x: 26.77, y: 8.54, spacing: 2.32, maxW: 323.6 }),
      drawing(HUELLA, [66.1, 69.63], { name: 'Huella', x: 247.05, y: 2.87, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
