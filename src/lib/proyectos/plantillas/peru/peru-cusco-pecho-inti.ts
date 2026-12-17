import { text } from '../_taller/_b';
import { lamina, PECHO } from '../_taller/_cusco-inti';
export default { order: 4, id: 'peru-cusco-pecho-inti', name: 'Inti (sol)', style: 'Andino', occasion: 'Día del Cusco', product: 'polo', zone: 'pecho', base: '#24272b',
  make: () => ({ layers: [lamina('Inti', '#cfa449', PECHO, 37, 0, -7), text('inti', { name: 'Palabra', font: 'DM Serif Display', size: 12, color: '#cfa449', y: 38, spacing: 0.8, maxW: 70 })] }) };
