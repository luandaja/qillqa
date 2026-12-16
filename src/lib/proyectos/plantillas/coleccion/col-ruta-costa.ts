import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { AGUA, arcoDeRoca, capa, hitos, parihuanas, ROJA, suave } from './_biomas';
import { imanDeRuta } from './_paisaje';

// Paracas: los acantilados en capas, el arco de roca con su guano, la playa roja y las parihuanas
const onda = (y: number, a: number, b: number) => `M${a} ${y}Q${(a * 3 + b) / 4} ${y - 1} ${(a + b) / 2} ${y - 0.2}T${b} ${y}Q${(a + b * 3) / 4} ${y + 0.75} ${(a + b) / 2} ${y + 0.1}T${a} ${y}Z`;
export default imanDeRuta({
  order: 11, id: 'col-ruta-costa', name: 'Paracas',
  datos: { km: '250 km', tramo: 'Lima a Paracas', fecha: 'feb 2027', numero: 'N.º 5' },
  paisaje: {
    km: { y: -12.6 },
    fondo: () => [
      capa('Mar', AGUA, 'M-10 -1H32V8H-10Z'),
      capa('Olas', claro, [[0.2, 19, 25], [1.4, 8.6, 11.6], [0.4, 5, 8], [1.6, 20, 27]].map(([y, a, b]) => onda(y, a, b)).join('')),
      ...arcoDeRoca(14.4, 1.4, 0.9),
      capa('Espuma', claro, 'M2 5C7 2.6 11 2.8 15 2.3C20 1.7 24 2.2 32 1.8V6H2Z'),
      shape('rect', 64, { name: 'Campo', h: 29.6, y: 19.4, fill: lejos }),
      capa('Playa roja', ROJA, 'M2 6C7 3.4 11 3.5 15 3C20 2.4 24 2.9 32 2.5V7.6C22 8.6 10 9.6 2 6Z'),
      capa('Acantilado', lejos, [[[-32, -1], [-25, -1], [-23.6, -3.6], [-21.4, -5], [-18, -5.6], [-12, -7.4], [-7, -7], [-2, -7.6], [1.6, -6.8], [2.6, -5], [2.2, -3.2], [3.6, -1.8], [3.2, 0.4], [5, 2.2], [6, 5], [-32, 5]]]),
      capa('Cara del acantilado', cerca, [[[-17, -2.6], [-12.6, -4.4], [-9.4, -3.8], [-5, -5.2], [-1.6, -4.4], [1.6, -6.8], [2.6, -5], [2.2, -3.2], [3.6, -1.8], [3.2, 0.4], [5, 2.2], [6, 5], [1, 6.2], [-5, 5.5], [-12, 6.3], [-19, 5], [-16.4, 2.4], [-18.4, 0.2]]]),
      capa('Capas', claro, [[[-17.8, -0.6], [-12, -2.2], [-5, -2.8], [2.6, -2.8], [3.2, -2.2], [-5, -2.1], [-12, -1.5], [-17.9, 0]], [[-17.2, 1.6], [-10, 0.4], [-2, 0.2], [3.4, 0.6], [4, 1.2], [-2, 0.8], [-10, 1.1], [-16.8, 2.1]]], { opacity: 0.62 }),
      capa('Grietas', tierra, [[[-11, -4], [-10.6, -1.6], [-11.4, 1], [-10.8, 4], [-10.6, 1], [-9.9, -1.6]], [[-3.4, -4.8], [-3, -2], [-3.8, 0.8], [-3.2, 4], [-3, 0.8], [-2.3, -2]], [[1, -6], [0.8, -3], [1.4, 0], [1.2, 3], [1.9, 0], [1.4, -3]]], { opacity: 0.55 }),
      capa('Pelícanos', claro, [[-22.4, -9.2], [-19.4, -8.4], [-16.6, -9]].map(([x, y]) => `M${x - 1.4} ${y - 0.5}Q${x - 0.6} ${y - 1} ${x} ${y}Q${x + 0.6} ${y - 1} ${x + 1.4} ${y - 0.5}Q${x + 0.6} ${y - 0.5} ${x} ${y + 0.5}Q${x - 0.6} ${y - 0.5} ${x - 1.4} ${y - 0.5}Z`).join('')),
      ...hitos([-21.4, -13, 11.6, 20.6], 4.4, claro, tierra),
    ],
    frente: () => [capa('Arena roja', ROJA, 'M2 17.4C6 14.8 12 14.2 17 14.6C21 14.8 27 14.2 32 14.4V19H2Z'), ...parihuanas(14.4, 17.2, 0.74)],
    esquina: () => [],
    plano: {
      relieve: () => [
        capa('Desierto', lejos, [suave([[-12, -30], [34, -30], [34, 30], [-4, 30], [-9, 14], [-5, 4], [-12, -6], [-9, -16]])], { opacity: 0.5 }),
        capa('Arena roja', ROJA, [suave([[-34, -11], [-18, -8.6], [-8, -8], [-1.4, 1], [-2, 9], [2, 18], [0, 34], [-34, 34]])]),
        capa('Espuma', claro, [suave([[-34, -8.4], [-19, -6.2], [-11, -5], [-5, 1.4], [-6, 8], [-2.6, 17], [-5, 34], [-34, 34]])]),
        capa('Mar', AGUA, [suave([[-34, -7.2], [-20, -5.2], [-12.4, -3.8], [-6.8, 2], [-7.6, 8], [-4.6, 17], [-7, 34], [-34, 34]])]),
        capa('Olas', claro, [[-1, -23, -16], [5, -15, -10], [9.6, -22, -15], [13, -12, -7.4]].map(([y, a, b]) => onda(y, a, b)).join('')),
      ],
      adornos: [(x, y, k) => arcoDeRoca(x - 5.4, y, 1.05 * k), () => [], (x, y, k) => (x > 12 ? [] : parihuanas(x + 1.6, y, 0.9 * k))],
    },
  },
});
