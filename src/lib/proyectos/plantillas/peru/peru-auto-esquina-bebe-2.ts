import { text } from '../_taller/_b';
const L = [['bebé', 36, 86.8], ['dormido,', 29.2, 139.7], ['toque', 29.2, 85.8], ['bajito', 29.2, 87.8]] as const, Y = [-53, -18, 14, 47];
export default { order: 18, id: 'peru-auto-esquina-bebe-2', name: 'Bebé dormido', style: 'Tipográfico', occasion: 'Para el auto', product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({ layers: L.map(([t, size, w], i) => text(t, { name: `Línea ${i + 1}`, font: 'Fraunces Variable', weight: 900, size, color: '#f8f8f6', x: -70 + w / 2, y: Y[i], maxW: 140 })) }) };
