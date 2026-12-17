import { text } from '../_taller/_b';
import { medioDisco } from '../_taller/_cusco-inti';
export default { order: 7, id: 'peru-cusco-tomatodo-sol', name: 'Sol y nombre', style: 'Andino', occasion: 'Día del Cusco', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({ layers: [...medioDisco('#cfa449', 53, 38), text('Amaru', { name: 'Nombre', font: 'DM Serif Display', size: 21, color: '#cfa449', x: -27, rot: -90, spacing: 1, maxW: 92 })] }) };
