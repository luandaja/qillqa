import { shape } from '../../../botones/templates/kit';
import { cerca, lejos } from '../_coleccion';
import { abra, apacheta } from './_abra';
import { capa, ichu, lomas, matas, nevado, piedras } from './_biomas';
import { imanDeRuta } from './_paisaje';

// el abra: las paredes en V, el nevado y el zigzag, que nace de la misma pista que cruza el imán
export default imanDeRuta({
  order: 9, id: 'col-ruta-abra', name: 'abra',
  datos: { km: '4316 m', tramo: 'Abra Málaga', fecha: 'jul 2026', numero: 'N.º 3' },
  paisaje: {
    km: { x: -10, y: -12.8, size: 8, maxW: 25 },
    fondo: () => [
      capa('Cerros', cerca, [[[-32, -1], [-25, -1], [-22, -3.4], [-20.4, -3.2], [-17.6, -6.6], [-15.8, -5.8], [-13.4, -6.8], [-10, -3.2], [-6, -1.4], [-6, 2], [-32, 2]]], { opacity: 0.5 }),
      shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
      ...abra(7.4, -4.4, 0.82, { alto: 0.72 }),
      capa('Pasto', cerca, [...ichu(-22.4, 4.3, 3, 5), ...ichu(-11.4, 4.3, 2.4, 9), ...ichu(-5.6, 4.3, 1.8, 12), ...ichu(23, 4.3, 2.4, 15)]),
      ...apacheta(-17, 4, 0.66),
    ],
    frente: () => [capa('Pasto de adelante', cerca, [...ichu(-19.6, 18, 4.4, 21, 17), ...ichu(-14.6, 18, 3, 23), ...ichu(2, 18, 2.6, 27), ...ichu(19.8, 18, 4, 29, 17)])],
    plano: { relieve: () => lomas(), adornos: [nevado, piedras, matas, nevado, matas] },
  },
});
