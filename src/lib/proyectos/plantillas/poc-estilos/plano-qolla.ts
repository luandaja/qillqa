// POC flat motion graphics: Qhapaq Qolla.
import type { Template } from '../../../botones/templates/kit';
import { caja, pildora, piezaPlano, pol, punto } from './_plano';

const ROJO = '#e2433b', AMARILLO = '#ffc83d', VERDE = '#2fb37a', LANA = '#fff8ec', GRANATE = '#a3214a';
const make = () => piezaPlano({
  fondo: '#0f3b33', circulo: '#155246', acentos: ['#ff7a59', AMARILLO, '#9ff0ff'], banda: '#0a1f1b', letra: '#ffffff', nombre: 'QHAPAQ QOLLA', que: 'ARRIEROS DEL QOLLAO',
  figura: (l) => {
    // qepi con sus listas y la vicuña echada encima, hecha de píldoras
    l.pinta('Qepi', '#8a2f45', punto(12.6, -0.8, 5.4, 5.6));
    l.pinta('Qepi, listas', AMARILLO, pildora([8.4, -2.6], [16.8, -2.6], 0.9), pildora([8.1, 1.2], [17.1, 1.2], 0.9));
    l.pinta('Vicuña', '#c98a4a', pildora([9.6, -6.8], [15.6, -6.8], 2.6), pildora([15.8, -7.2], [17, -10.6], 1.3), punto(17.6, -11.1, 1.1, 0.9), pildora([17, -11.6], [16.7, -13.2], 0.5), pildora([17.8, -11.6], [18.1, -13.2], 0.5));
    l.pinta('Vicuña, panza', '#ffe9cc', pildora([10.4, -5.9], [15, -5.9], 0.9), pildora([16.1, -7.8], [16.8, -9.8], 0.6));
    l.pinta('Vicuña, ojo', '#1d1418', punto(17.9, -11.3, 0.25));
    // el chicote: una onda que sube, y su mango
    l.raya('Chicote', '#5a341f', 0.75, 'M-16.8 3Q-19 -1 -16.8 -4.5T-16.8 -12');
    l.pinta('Chicote, mango', '#8a5a36', pildora([-16.8, 3], [-15.2, 13], 1.1));
    // cuerpo negro con lentejuelas, lliclla con dos listas, chalina
    l.pinta('Ropa', '#1d1719', caja(0, 18, 38, 26, 9));
    l.pinta('Ropa, lentejuelas', '#ffffff', ...[-12, -8, -4, 4, 8, 12].map((x) => punto(x, 13.8, 0.45)));
    l.pinta('Lliclla', GRANATE, 'M-17 11Q0 2.5 17 11Q19 12.5 17.6 13Q0 8 -17.6 13Q-19 12.5 -17 11Z', 'M-14 6.5Q0 2 14 6.5L17 11Q0 4 -17 11Z');
    l.pinta('Lliclla, sombra', '#7e1838', 'M0 3.4Q9 3.8 14 6.5L17 11Q19 12.5 17.6 13Q8 9.6 0 9.1Z');
    l.raya('Lliclla, lista', AMARILLO, 0.7, 'M-15.6 9Q0 3.4 15.6 9');
    l.raya('Lliclla, lista verde', VERDE, 0.7, 'M-16.8 11Q0 5.6 16.8 11');
    l.pinta('Chalina', LANA, pildora([-5, 4.2], [5, 4.2], 2.2), pildora([-3.6, 5], [-4.2, 13.6], 2));
    l.pinta('Chalina, listas', ROJO, pildora([-4.9, 8.6], [-3.1, 8.4], 0.5), pildora([-5, 10.4], [-3.2, 10.2], 0.5));
    // el waq'ollo: óvalo blanco con su lado en sombra
    l.pinta('Waq’ollo', LANA, punto(0, -4, 6.3, 8.4));
    l.pinta('Waq’ollo, sombra', '#ece1cd', 'M0 -12.4A6.3 8.4 0 0 1 0 4.4Z');
    // ojos y boca: el ojal rojo y el hueco negro; cruz, greca y rombos
    l.pinta('Ojales', ROJO, pildora([-3.6, -6], [-1.3, -6], 1.9), pildora([3.6, -6], [1.3, -6], 1.9), pildora([-1.9, 2], [1.9, 2], 1.2), pol([-0.5, -11.2], [0.5, -11.2], [0.5, -10.1], [1.6, -10.1], [1.6, -9.1], [0.5, -9.1], [0.5, -7.8], [-0.5, -7.8], [-0.5, -9.1], [-1.6, -9.1], [-1.6, -10.1], [-0.5, -10.1]), ...[-1, 1].flatMap((s) => [-3, -1, 1].map((y) => pol([s * 4.6, y - 0.7], [s * 4.6 + 0.55, y], [s * 4.6, y + 0.7], [s * 4.6 - 0.55, y]))));
    l.pinta('Huecos', '#1d1418', pildora([-3.4, -6], [-1.5, -6], 0.8), pildora([3.4, -6], [1.5, -6], 0.8), pildora([-1.5, 2], [1.5, 2], 0.35));
    l.raya('Greca', '#1d1418', 0.3, 'M-4.6 -8l0.6 -0.5l0.6 0.5l0.6 -0.5l0.6 0.5l0.6 -0.5', 'M1.6 -8l0.6 -0.5l0.6 0.5l0.6 -0.5l0.6 0.5l0.6 -0.5');
    // la nariz larga: una píldora con su sombra
    l.pinta('Nariz, sombra', '#ddd0b8', pildora([0.5, -7.2], [0.9, 0.4], 1.5));
    l.pinta('Nariz', LANA, pildora([0, -7.6], [0.2, 0.1], 1.5));
    // la montera: copa, ala, galón, y el aqarapi de píldoras con sus borlas
    l.pinta('Montera', GRANATE, caja(0, -17.2, 11, 5.6, 2.8), pildora([-12.4, -13.6], [12.4, -13.6], 2.2));
    l.pinta('Montera, galón', AMARILLO, caja(0, -15.6, 11, 1, 0.5));
    l.pinta('Montera, lentejuelas', '#ffffff', ...[-3, -1, 1, 3].map((x) => punto(x, -18.3, 0.45)));
    const flecos = Array.from({ length: 19 }, (_, i) => -10.8 + i * 1.2);
    l.pinta('Aqarapi', LANA, ...flecos.map((x, i) => pildora([x, -12.6], [x, -10.8 + (i % 2) * 0.8], 0.35)));
    l.pinta('Borlas', AMARILLO, ...flecos.filter((_, i) => i % 2).map((x) => punto(x, -9.7, 0.5)));
    l.pinta('Borlas rojas', ROJO, ...flecos.filter((_, i) => i % 2 === 0).map((x) => punto(x, -10.6, 0.5)));
    // la mano
    l.pinta('Mano', '#f6c2a0', caja(-16.2, 6, 3.4, 3.8, 1.5));
    l.pinta('Mano, sombra', '#df9f7f', pildora([-17.4, 5.5], [-15.9, 5.5], 0.3), pildora([-17.4, 6.4], [-15.9, 6.4], 0.3));
  },
});
export default { order: 6, id: 'poc-plano-qolla', name: 'POC flat: Qhapaq Qolla', style: 'POC', occasion: 'Virgen del Carmen', fits: ['square'], make } as Template;
