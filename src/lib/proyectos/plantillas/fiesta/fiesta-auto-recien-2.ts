import { text } from '../_taller/_b';
const F = { font: 'Bebas Neue', color: '#f8f8f6' };
export default { order: 22, id: 'fiesta-auto-recien-2', name: 'Todavía pago pasaje', style: 'Tipográfico', occasion: 'Graduación', product: 'auto', zone: 'parachoques', base: '#25282d',
  make: () => ({ layers: [ text('recién graduada,', { name: 'Frase', ...F, size: 44, x: -145, align: 'left', y: -19, maxW: 290 }), text('todavía pago pasaje', { name: 'Remate', ...F, size: 44, x: -145, align: 'left', y: 22, maxW: 290 }) ] }) };
