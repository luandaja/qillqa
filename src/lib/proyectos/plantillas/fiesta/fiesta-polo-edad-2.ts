import { linea, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { velitas } from '../_taller/_cumple-velitas';
import { torta } from '../_taller/_cumple-torta';
// el número es texto, parado en el manjar con su ranura alrededor; las velitas van a los lados, así que sirve cualquier edad
const B = '#f8f8f6', A = '#f3d23b', AZUL = '#2c62ab';
export default { order: 2, id: 'fiesta-polo-edad-2', name: 'Mi número (torta)', style: 'Retro', occasion: 'Cumpleaños', product: 'polo', zone: 'frente', base: '#1f3b6e', tech: 'impreso',
  make: () => { const t = torta({ y: 47, rx: 108, ry: 19, alto: 66, calado: 3.6, copos: 9, fino: 1.6 }), v = velitas([[-96, 35, 84, 0.5], [96, 35, 84, -0.5]], 12, 1.8);
    return { layers: justas([ pon('Velitas', B, v.palo, { holes: true }), linea('Mechas', B, 2, v.mecha), pon('Llamas', A, v.llama + v.centro, { holes: true }),
      pon('Manjar', A, t.manjar, { holes: true }), pon('Bizcocho', B, t.lado, { holes: true }), pon('Crema', A, t.crema, { holes: true }),
      text('7', { name: 'Número', font: 'Shrikhand', size: 208, color: B, outline: 4, outlineColor: AZUL, x: -5, y: 13, maxW: 154 }), text('Piero', { name: 'Nombre', font: 'Shrikhand', size: 33, color: AZUL, y: 101, maxW: 120 }) ]) }; } };
