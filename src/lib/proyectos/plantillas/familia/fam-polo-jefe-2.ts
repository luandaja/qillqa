import { girar, pon, text } from '../_taller/_b';
import { cinta, control } from '../_taller/_padre-control';
export default { order: 4, id: 'fam-polo-jefe-2', name: 'El control de papá', style: 'Gráfico', occasion: 'Día del Padre', product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({ layers: girar([ pon('Control', '#f8f8f6', control(), { holes: true }), pon('Cinta de embalaje', '#cfa449', [cinta(92, 20, 1, 101, -7, 1), cinta(94, 13, -2, 89, 9, 2)]),
  ], 9, 34, -24).concat(text('ni se toca', { name: 'Frase', font: 'Permanent Marker', size: 25, color: '#cfa449', x: 2, y: 126, rot: -3, maxW: 150 }) as any) }) };
