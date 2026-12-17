import { text, type Layer } from '../_taller/_b';
import { ojota } from '../_taller/_padre-ojota';
const N = '#ea7b2e', A = '#1f2b4d', c = { suela: N, tira: A };
export default { order: 9, id: 'fam-polo-wawa-2', name: 'Wawa (ojotitas)', style: 'Ilustrado', occasion: 'Día del Padre', product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({ layers: [ ...ojota('Ojotita izquierda', -8, 6.6, 0.29, -4, false, c), ...ojota('Ojotita derecha', 8.2, 5, 0.29, 5, true, c), text('wawa', { name: 'Palabra', font: 'Fraunces Variable', weight: 900, size: 17, color: A, y: 34, maxW: 70 }) ] as Layer[] }) };
