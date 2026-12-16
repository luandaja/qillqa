import { shape, type Template } from '../../../botones/templates/kit';
import { cerca, claro, lejos, ruta, tierra } from '../_coleccion';
import { AGUA, capa, hitos } from './_biomas';

// el desierto de la costa: la duna con su filo, el mar al fondo y la arena que se mete a la pista
const onda = (y: number, a: number, b: number) => `M${a} ${y}Q${(a * 3 + b) / 4} ${y - 1} ${(a + b) / 2} ${y - 0.2}T${b} ${y}Q${(a + b * 3) / 4} ${y + 0.75} ${(a + b) / 2} ${y + 0.1}T${a} ${y}Z`;
export default {
  order: 11,
  id: 'col-ruta-costa', name: 'Imán de ruta: desierto y mar', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ruta([
    capa('Mar', AGUA, 'M-32 -1H25H32V8H-32Z'),
    capa('Isla', cerca, [[[12.4, -1], [13.4, -2.4], [14.6, -2.8], [15.4, -4.2], [17, -4.4], [18, -3.2], [19.6, -2.8], [20.4, -1.6], [22.2, -1]]]),
    capa('Guano', claro, [[[14.6, -2.8], [15.4, -4.2], [17, -4.4], [18, -3.2], [17.2, -3.4], [16.6, -2.4], [15.9, -3.2]]]),
    capa('Olas', claro, [[0.3, 8, 13], [0.1, 18, 24], [1.2, 12, 20], [1.9, 5, 11]].map(([y, a, b]) => onda(y, a, b)).join('')),
    capa('Espuma', claro, 'M-2 4.6C4 2.4 9 3.6 13 2.5C17 1.4 21 2.3 32 1.6V6H-2Z'),
    shape('rect', 64, { name: 'Campo', h: 27, y: 19.5, fill: lejos }),
    capa('Playa', lejos, 'M-2 6C5 3 9 4.2 13.4 3.1C17.4 2.1 21 3 32 2.3V8H-2Z'),
    capa('Duna', lejos, 'M-32 -1H-25C-21.6 -1.4 -19 -3.4 -16 -5.6C-13.4 -7.5 -11 -8.6 -8.6 -8.4C-6 -6.6 -1 -3.4 3 -0.6C7 2 10 3.6 15 5V8H-32Z'),
    capa('Sombra de la duna', cerca, 'M-8.6 -8.4C-9.6 -6.6 -11.4 -5.6 -10.6 -3.8C-9.8 -2 -5.6 -1.6 -6.4 0.6C-7 2.4 -10 3.2 -11 6H15.4C10 3.6 7 2 3 -0.6C-1 -3.4 -6 -6.6 -8.6 -8.4Z'),
    capa('Duna de adelante', lejos, 'M-32 3C-27 2 -23 0.6 -19.6 1C-17 2.6 -14 4 -8 6H-32Z'),
    capa('Ondas de la arena', cerca, [[-22.6, -0.9, 8], [-21.4, -2.4, 7.4], [-18.6, -3.9, 6], [-16.6, -5.2, 4.6]].map(([x, y, w]) => `M${x} ${y + 0.8}Q${x + w * 0.3} ${y - 0.5} ${x + w * 0.55} ${y + 0.2}T${x + w} ${y - 0.2}Q${x + w * 0.8} ${y + 0.75} ${x + w * 0.55} ${y + 0.5}T${x} ${y + 0.8}Z`).join(''), { opacity: 0.65 }),
  ], [[-25, 9], [-10, 9], [10, 9], [25, 9]], { km: '440 km', tramo: 'Lima a Nazca', fecha: 'feb 2027', numero: 'N.º 5' }, {
    frente: [
      capa('Arena en la pista', lejos, 'M-25 3.6C-19 4 -16.6 6.2 -12 6.4C-8.4 6.6 -7.6 5.2 -3.4 5.3C-1 5.3 0.6 4.4 2.6 3.6ZM6 14.4C9 13.4 11 11.9 14.6 11.9C18 11.9 18.6 13.4 22.6 14.4Z'),
      ...hitos([-21, -13.5, 6.5, 14, 21.5], 4.4, claro, tierra), ...hitos([-22, -11, 0], 17.2, claro, tierra).map((l) => ({ ...l, name: `${l.name}, adelante` })),
    ],
  }),
} satisfies Template;
