import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { RAMA_HOJA, UVAS } from './_dibujos';

export default {
  order: 12,
  id: 'temp-an-polo-uvas', name: '12 uvas', style: 'Ilustrado', occasion: 'Año Nuevo',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('12 UVAS', { name: 'Título', font: 'Titan One', size: 39, color: '#6a3d9a', x: 2.5, y: -123.46, spacing: 5, maxW: 200 }),
      drawing(...RAMA_HOJA, { name: 'Rama y hoja', x: 22.55, y: -69.99, fill: '#1f8a4c', group: 'racimo' }),
      drawing(...UVAS, { name: 'Uvas', y: 18.37, fill: '#6a3d9a', group: 'racimo', holes: true }),
      text('12 DESEOS', { name: 'Deseo', font: 'Titan One', size: 33, color: '#1f8a4c', x: 1.88, y: 126.54, spacing: 3.75, maxW: 215 }),
    ],
  }),
} satisfies AreaTemplate;
