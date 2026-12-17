import { pincelada, pon, text } from '../_taller/_b';
// rotulado de combi: tres renglones que suben juntos y se encajan; la cola de la ú da la vuelta y subraya todo
const W = '#f8f8f6', R = '#e02a30', g = -7;
export default { order: 11, id: 'peru-fp-polo-viva-2', name: '¡Viva el Perú, causa! (a mano)', style: 'Chicha', occasion: 'Fiestas Patrias', product: 'polo', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({ layers: [
    text('¡viva el', { name: 'Frase', font: 'Shrikhand', size: 62, color: W, x: -18, y: -92, rot: g, maxW: 206 }),
    text('Perú', { name: 'Palabra', font: 'Shrikhand', size: 128, color: R, x: -11, y: -14, rot: g, maxW: 218 }),
    text('causa!', { name: 'Remate', font: 'Shrikhand', size: 66, color: W, x: -12, y: 70, rot: g, maxW: 190 }),
    // arranca como la coma y no para
    pon('Coma que subraya', R, [pincelada([[103, 8, 15], [108, 15, 21], [112.4, 30, 15], [111, 54, 12], [98, 82, 14], [58, 106, 16], [0, 120, 14], [-60, 128, 9], [-112, 130, 2]])]),
  ] }) };
