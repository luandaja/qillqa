import type { AreaTemplate } from '../../../botones/templates/kit';
import { bloque } from '../_trazos';

export default {
  order: 5,
  id: 'neg-polo-horario', name: 'El pan sale a las 5', style: 'Tipográfico', occasion: 'Tu negocio',
  product: 'polo', zone: 'espalda', base: '#f4f2ec',
  make: () => ({
    layers: bloque([
      ['EL PAN', 100.6, { name: 'Qué', color: '#1f2b4d' }],
      ['SALE', 142.4, { name: 'Verbo', color: '#1f2b4d' }],
      ['A LAS 5', 89.5, { name: 'Hora', color: '#c3242f' }],
    ], 12, 0, 252),
  }),
} satisfies AreaTemplate;
