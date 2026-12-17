import { text } from '../_taller/_b';
import { anillo, lamina, ROSTRO } from '../_taller/_cusco-inti';
export default { order: 3, id: 'peru-cusco-polo-inti', name: 'Sol del Inti Raymi', style: 'Andino', occasion: 'Día del Cusco', product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({ layers: [...anillo('#cfa449', 125, 0, -22), lamina('Rostro', '#cfa449', ROSTRO, 125, 0, -22), text('Inti Raymi', { name: 'Letrero', font: 'DM Serif Display', size: 29, color: '#cfa449', y: 126, spacing: 1, maxW: 200 })] }) };
