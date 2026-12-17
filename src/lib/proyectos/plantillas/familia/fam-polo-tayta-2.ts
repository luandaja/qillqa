import { text, type Layer } from '../_taller/_b';
import { ojota } from '../_taller/_padre-ojota';
const N = '#ea7b2e', A = '#1f2b4d', c = { suela: N, tira: A };
export default { order: 8, id: 'fam-polo-tayta-2', name: 'Tayta (ojotas)', style: 'Ilustrado', occasion: 'Día del Padre', product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({ layers: [ ...ojota('Ojota izquierda', -15.6, -8.4, 0.62, -4, false, c), ...ojota('Ojota derecha', 15.8, -12.4, 0.62, 5, true, c), text('tayta', { name: 'Palabra', font: 'Fraunces Variable', weight: 900, size: 17, color: A, y: 34, maxW: 70 }) ] as Layer[] }) };
