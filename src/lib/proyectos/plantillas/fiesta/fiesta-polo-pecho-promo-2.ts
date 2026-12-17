import { text } from '../_taller/_b';
import { escudo } from '../_taller/_estudio-escudo';
import { justas } from '../_taller/_justa';
const ORO = '#cfa449';
export default { order: 17, id: 'fiesta-polo-pecho-promo-2', name: 'Escudo de promo (colegio)', style: 'Varsity', occasion: 'Graduación', product: 'polo', zone: 'pecho', base: '#1f3b6e',
  make: () => ({ layers: justas([ ...escudo(ORO, 1.36, 0, -9.6), text('2026', { name: 'Año', font: 'Archivo Black', size: 17, color: ORO, y: 35.4, spacing: 1.4, maxW: 60 }) ]) }) };
