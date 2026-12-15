import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { GRADA_INTI, SOL } from './_dibujos';

export default {
  order: 3,
  id: 'peru-cusco-polo-inti', name: 'Sol del Inti Raymi', style: 'Andino', occasion: 'Día del Cusco',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...SOL, { name: 'Sol', y: -49.4, fill: '#cfa449' }),
      text('INTI RAYMI', { name: 'Título', font: 'Alfa Slab One', size: 36, color: '#f8f8f6', y: 79.54, maxW: 245.1 }),
      drawing(...GRADA_INTI, { name: 'Grada', y: 110.53, fill: '#cfa449' }),
      text('QOSQO · 24 DE JUNIO', { name: 'Fecha', font: 'Archivo Black', size: 13.5, color: '#f8f8f6', x: 1, y: 139.36, spacing: 2, maxW: 230 }),
    ],
  }),
} satisfies AreaTemplate;
