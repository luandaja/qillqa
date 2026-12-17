import { girar, pon } from '../_taller/_b';
import { pila } from '../_taller/_padre-control';
export default { order: 5, id: 'fam-polo-manda-2', name: 'Las pilas del control', style: 'Gráfico', occasion: 'Día del Padre', product: 'polo', zone: 'pecho', base: '#24272b',
  make: () => ({ layers: girar([ pon('Pila', '#cfa449', pila(-13.6, 0, 1, 0.88), { holes: true }), pon('Pila de cabeza', '#cfa449', pila(13.6, 0, -1, 0.88), { holes: true }) ], 9) }) };
