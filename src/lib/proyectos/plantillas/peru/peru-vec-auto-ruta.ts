import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { repetir } from '../_piezas';

const B = '#f8f8f6', A = '#f3d23b';

export default {
  order: 43,
  id: 'peru-vec-auto-ruta', name: 'De ruta', style: 'Ilustrado', occasion: 'Para el auto',
  product: 'auto', zone: 'esquina', base: '#27446f',
  make: () => ({
    layers: [
      shape('circle', 56, { name: 'Sol', x: 20, y: -38, fill: A }),
      drawing('M-19 -30L-9 -13L-14.6 -16.4L-19.6 -9.6L-24.6 -15.6L-29 -13ZM-31 -9.6L-25 -11.6L-19.4 -4.8L-13.4 -12L-6.6 -8.4L14 28L-52 28ZM25 -8L44 28L18.4 28L10.4 14Z', [104, 60], { name: 'Cerros', x: 2, y: -14, fill: B }),
      ...repetir('pino', 'Pino', [[-58, -2, 30], [60, -1, 28]], { tint: A }),
      shape('rect', 136, { name: 'Pista', h: 5, y: 18, fill: B }),
      text('DE RUTA', { name: 'Frase', font: 'Anton', size: 42, spacing: 1, color: B, y: 48, maxW: 138 }),
    ],
  }),
} satisfies AreaTemplate;
