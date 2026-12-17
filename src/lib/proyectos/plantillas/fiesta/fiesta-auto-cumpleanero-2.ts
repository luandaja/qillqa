import { linea, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { llama } from '../_taller/_cumple-velas';
// el nombre y la edad en la misma letra; lo único de vela es la mecha prendida, al centro del número que se escriba
const B = '#f8f8f6', A = '#f3d23b', F = { font: 'Shrikhand', size: 84, color: B, y: 1.6 };
export default { order: 8, id: 'fiesta-auto-cumpleanero-2', name: 'Nombre y vela', style: 'Gráfico', occasion: 'Cumpleaños', product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({ layers: justas([ text('Piero', { ...F, name: 'Nombre', x: 68.3, align: 'right', maxW: 250 }), text('7', { ...F, name: 'Edad', x: 134, maxW: 98 }), linea('Mecha', B, 3, 'M140 -31L141 -38'), pon('Llama', A, llama(141, -36, 15.6, 0.5)) ]) }) };
