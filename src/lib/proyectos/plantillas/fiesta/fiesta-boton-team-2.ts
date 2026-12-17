import { boton, caja, pincelada, pon, text } from '../_taller/_b';
// cédula de votación: dos líneas, dos recuadros y el aspa a mano. Para votar por «niño» basta bajar el aspa.
const V = '#17583f', C = '#f6eedb', marco = (y: number) => caja(6.6, y - 7, 15, 14) + caja(7.5, y - 6.1, 13.2, 12.2);
export default { order: 9, id: 'fiesta-boton-team-2', name: 'Voto por niña / niño', style: 'Gráfico', occasion: 'Baby shower',
  make: (s: any) => boton(s, C, () => [ pon('Franja', V, caja(-40, -40, 80, 25.6)), pon('Rayas', V, [caja(-40, 2.6, 80, 0.8), caja(-40, 20, 80, 22)]), pon('Recuadros', V, marco(-5.8) + marco(11.7), { holes: true }),
    text('marque con un aspa', { name: 'Instrucción', font: 'Space Grotesk Variable', weight: 700, size: 3.5, color: C, y: -18.4, maxW: 34 }),
    text('NIÑA', { name: 'Opción 1', font: 'Archivo Black', size: 10.6, color: V, x: -9.4, y: -5.4, maxW: 28 }), text('NIÑO', { name: 'Opción 2', font: 'Archivo Black', size: 10.6, color: V, x: -9.4, y: 12.1, maxW: 28 }),
    pon('Aspa', '#23262b', [pincelada([[6.2, -14.2, 0.7], [10.6, -9.4, 1.9], [15.8, -3.8, 2.1], [22.8, 2, 0.8]]), pincelada([[22, -14.6, 0.8], [17.6, -8.4, 2], [12, -2.6, 2.2], [7.4, 2.8, 1], [6.2, 3.4, 0.5]])]) ]) };
