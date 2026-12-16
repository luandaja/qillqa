import { shape } from '../../../botones/templates/kit';
import { cerca, claro, curva, lejos, tierra } from '../_coleccion';
import { abra, apacheta } from './_abra';
import { capa, hitos, ichu, lomas, matas, nevado, piedras } from './_biomas';
import { imanDeRuta, type Adorno } from './_paisaje';

const nada: Adorno = () => [];

// el abra: una sola carretera, la del imán. Sube al paso entre las dos paredes, con el nevado al fondo y la apacheta
// al borde, y baja por el otro lado; de arriba abajo hace los zigzags
export default imanDeRuta({
  order: 9, id: 'col-ruta-abra', name: 'abra',
  datos: { km: '4316 m', tramo: 'Abra Málaga', fecha: 'jul 2026', numero: 'N.º 3' },
  paisaje: {
    km: { y: -13.6, size: 7.4 },
    trazos: {
      'izq-der': curva([-25, 9], [[-17, 9], [-12, 4], [0, 4]], [[12, 4], [17, 9], [25, 9]]),
      'izq-aba': curva([-25, 9], [[-18, 9], [-15, 4.6], [-6, 4.6]], [[6, 4.6], [12, 11], [12, 25]]),
      'arr-aba': curva([12, -25], [[12, -19], [12, -16], [12, -12]], [[12, -4], [5, -2], [-5, -2]], [[-17.5, -2], [-17.5, 11.4], [-5, 11.4]], [[5, 11.4], [12, 13], [12, 25]]),
    },
    fondo: () => [
      ...abra(0, -3.2, 1.06, { alto: 0.56, sola: true }),
      shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
      capa('Lomo del abra', lejos, 'M-32 -1H-25C-16 -1 -10 -3.4 0 -3.4C10 -3.4 16 -1 25 -1H32V8H-32Z'),
      capa('Pasto', cerca, [...ichu(-21.6, 3.2, 3, 5), ...ichu(-15.4, 1, 2.2, 9), ...ichu(14.6, 0.6, 2.4, 12), ...ichu(21.8, 3.2, 3, 15)]),
      ...apacheta(-8.6, -0.2, 0.5),
    ],
    frente: () => [
      capa('Talud', cerca, 'M-21 17.4C-14 15.4 -9 11.4 0 11.2C9 11.4 14 15.4 21 17.4Z', { opacity: 0.45 }),
      ...hitos([-10, -3.4, 3.4, 10], 11.6, claro, tierra),
      capa('Pasto de adelante', cerca, [...ichu(-20.6, 18, 4.2, 21, 17), ...ichu(-15.4, 18, 2.8, 23), ...ichu(0, 18, 2.8, 27), ...ichu(15.6, 18, 2.8, 25), ...ichu(20.6, 18, 4, 29, 17)]),
    ],
    esquina: () => [capa('Pasto de adelante', cerca, [...ichu(-20.6, 18, 4.2, 21, 17), ...ichu(-14, 18, 2.8, 23), ...ichu(21, 18, 4, 29, 17)])],
    campo: () => [
      capa('Loma', cerca, 'M-32 10C-26 6.6 -18 6.2 -11 9.4C-5 12.2 0 14.6 6 18H-32Z', { opacity: 0.45 }),
      ...matas(-13, 8.6, 0.8), ...piedras(-18.6, 13.4, 1.1), ...matas(-6, 14.8, 0.9),
    ],
    plano: {
      relieve: () => lomas(), adornos: [nevado, piedras, matas, nevado, matas],
      // los zigzags ocupan la izquierda: todo va al otro lado
      en: { 'arr-aba': [nada, nada, nada, (x, y, k) => nevado(x, y - 4, 1.1 * k), (x, y, k) => piedras(x, y - 3, 1.2 * k)] },
    },
  },
});
