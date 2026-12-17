import { boton, caja, pon, text, type Layer } from '../_taller/_b';
// cartel de baile a dos tintas: la pregunta corta va ancha y la respuesta que todos quieren, el doble de alta
const N = '#1c1512', O = '#e8701e', P = '#f1e2c1';
export default { order: 19, id: 'temp-hc-boton-truco-2', name: '¿Truco o jarana? (afiche)', style: 'Chicha', occasion: 'Halloween y Canción Criolla',
  make: (s: any) => boton(s, P, () => [
    pon('Bloque naranja', O, 'M-40 0H40V40H-40Z'), pon('Franja negra', N, 'M-40 -6.4H40V1H-40Z'),
    text('¿TRUCO', { name: 'Frase 1', font: 'Alfa Slab One', size: 12.6, color: N, x: 0, y: -13.2, maxW: 39 }),
    text('o', { name: 'Frase 2', font: 'Abril Fatface', size: 9.6, color: P, x: 0, y: -3.4, maxW: 9 }), pon('Filetes', P, [caja(-23.4, -3.2, 18, 1), caja(5.4, -3.2, 18, 1)]),
    text('JARANA?', { name: 'Frase 3', font: 'Anton', size: 19, color: N, x: 0, y: 13.6, maxW: 42 }),
  ] as Layer[]) };
