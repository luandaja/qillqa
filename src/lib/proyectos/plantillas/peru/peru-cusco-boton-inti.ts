import { arco, boton, type Layer } from '../_taller/_b';
import { relieve } from '../_taller/_cusco-inti';
export default { order: 1, id: 'peru-cusco-boton-inti', name: 'Inti Raymi', style: 'Andino', occasion: 'Día del Cusco',
  make: (s: any) => boton(s, '#6a1226', () => [
    ...relieve(23.2, 0, -1.2),
    arco('INTI RAYMI', 25.2, 'abajo', { name: 'Frase', font: 'DM Serif Display', size: 3.7, color: '#f5cd5b', spacing: 1, maxW: 44 }),
  ] as Layer[]) };
