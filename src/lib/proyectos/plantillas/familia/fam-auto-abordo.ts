import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { PERRO } from './_dibujos';
import { HUELLA } from './_huellas';

export default {
  order: 19,
  id: 'fam-auto-abordo', name: 'Perrito a bordo', style: 'Gráfico', occasion: 'Mascotas',
  product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({
    layers: [
      drawing(...PERRO, { name: 'Perro', x: -221.78, y: 0, fill: '#f8f8f6' }),
      text('MOYO A BORDO', { name: 'Letrero', font: 'Anton', size: 57.52, color: '#f8f8f6', x: 26.77, y: 8.54, spacing: 2.32, maxW: 323.6 }),
      drawing(...HUELLA, { name: 'Huella', w: 65.91, h: 68, x: 247.05, rot: 14, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
