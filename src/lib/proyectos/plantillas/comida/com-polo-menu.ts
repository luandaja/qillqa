import type { AreaTemplate } from '../../../botones/templates/kit';
import { bloque } from '../_trazos';

const CARTA = [['HOY HAY', 71.6], ['SOPA DE QUINUA', 37.2], ['CHICHARRÓN', 47.9], ['CON MOTE', 58.9], ['Y REFRESCO', 51.4]] as const;
export default {
  order: 5,
  id: 'com-polo-menu', name: 'Menú del día', style: 'Tipográfico', occasion: 'Comida',
  product: 'polo', zone: 'frente', base: '#b3202a',
  make: () => ({
    layers: bloque(CARTA.map(([t, size], i) => [t, size, { name: `Línea ${i + 1}`, color: i ? '#f8f8f6' : '#f3d23b' }]), 8, 0, 222),
  }),
} satisfies AreaTemplate;
