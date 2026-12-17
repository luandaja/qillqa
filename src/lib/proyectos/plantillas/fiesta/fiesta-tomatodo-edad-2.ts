import { linea, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { velitas } from '../_taller/_cumple-velitas';
// el número es texto, entre dos velas altas: se escribe otra edad y nada se mueve
const B = '#f8f8f6', A = '#f3d23b';
export default { order: 3, id: 'fiesta-tomatodo-edad-2', name: 'Mi número (velas)', style: 'Retro', occasion: 'Cumpleaños', product: 'tomatodo', zone: 'frente', base: '#3d5a80',
  make: () => { const v = velitas([[-31, 25, 54, 0.5], [31, 25, 54, -0.5]], 7, 1.2);
    return { layers: justas([ pon('Velas', B, v.palo, { holes: true }), linea('Mechas', B, 1.2, v.mecha), pon('Llamas', A, v.llama + v.centro, { holes: true }),
      text('7', { name: 'Número', font: 'Anton', size: 72, color: B, y: -8, maxW: 48 }), text('Piero', { name: 'Nombre', font: 'Shrikhand', size: 23, color: A, y: 41, maxW: 72 }) ]) }; } };
