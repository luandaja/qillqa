import { text } from '../_taller/_b';
// se lee el número, a diez metros y en marcha; nada más
const W = '#f8f8f6';
export default { order: 16, id: 'peru-auto-banda-delivery', name: 'Delivery con teléfono', style: 'Gráfico', occasion: 'Para el auto', product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({ layers: [ text('delivery', { name: 'Servicio', font: 'Anton', size: 29, color: W, x: -270, y: 0, rot: -90, maxW: 98 }), text('900 000 000', { name: 'Número', font: 'Anton', size: 85, spacing: 8, color: W, x: 16, y: 6, maxW: 516 }) ] }) };
