import { shape } from '../../../botones/templates/kit';
import { cerca, claro, lejos, tierra } from '../_coleccion';
import { AGUA, capa, ichu, lomas, manada, matas, nevado, suave, vicuna } from './_biomas';
import { imanDeRuta } from './_paisaje';

// el altiplano: pampa de ichu, vicuñas, una laguna y la cordillera baja y nevada al fondo
const todas = [vicuna(-3.6, 1.3, 0.3, -1), vicuna(2.6, 1.6, 0.36, 1), vicuna(13.4, 3.5, 0.56, -1)];
export default imanDeRuta({
  order: 7, id: 'col-ruta-recta', name: 'altiplano',
  datos: { km: '389 km', tramo: 'Cusco a Puno', fecha: 'jul 2026', numero: 'N.º 1' },
  paisaje: {
    fondo: () => [
      capa('Cordillera', claro, [[[-25, -1], [-21, -3.2], [-19.4, -3.4], [-16.6, -6.2], [-15.2, -5.4], [-13.4, -6.9], [-10.8, -4], [-9, -3.6], [-6, -1.8], [-2, -2.6], [1.4, -4.4], [3, -4], [5.6, -5.8], [8.6, -3], [11, -3.4], [14.6, -5.4], [17.4, -3], [20, -2.6], [25, -1], [25, 2], [-25, 2]]]),
      capa('Sombra de la cordillera', lejos, [[[-13.4, -6.9], [-10.8, -4], [-9, -3.6], [-6, -1.8], [-7, 0], [-13.6, 0], [-12.4, -2], [-14, -3.4], [-12.8, -5]], [[-16.6, -6.2], [-15.2, -5.4], [-16.6, -3.6], [-15.8, -1.8], [-17.6, 0], [-19.6, 0], [-17.4, -2.6]], [[5.6, -5.8], [8.6, -3], [11, -3.4], [10, 0], [5.4, 0], [6.6, -1.8], [5, -3.4]], [[14.6, -5.4], [17.4, -3], [20, -2.6], [21, 0], [14.4, 0], [15.6, -1.8], [14, -3.2]]], { opacity: 0.55 }),
      shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
      capa('Laguna', AGUA, 'M-32 1H-25.6C-21 0.1 -14 0 -9.6 0.7C-8 1 -8.6 1.5 -10.4 1.6C-14 1.8 -13 2.3 -17 2.5C-20 2.7 -23 2.2 -25.6 2.4H-32Z'),
      capa('Brillo de la laguna', claro, 'M-21 1.2h5.4v0.3h-5.4ZM-18 1.8h3v0.26h-3Z'),
      capa('Vicuñas, patas de atrás', tierra, todas.flatMap((v) => v.atras)),
      capa('Vicuñas', cerca, todas.flatMap((v) => v.cuerpo)),
      capa('Vicuñas, pecho', claro, todas.flatMap((v) => v.blanco)),
      capa('Ichu', cerca, [...ichu(-22.6, 4.2, 4.4, 5), ...ichu(-18.6, 4.4, 3, 8), ...ichu(-7.4, 4.3, 2.6, 9), ...ichu(6.4, 4.3, 2.8, 14), ...ichu(21.6, 4.4, 4.2, 17), ...ichu(-12.6, 4.3, 2, 3)]),
    ],
    frente: () => [
      capa('Ichu de adelante', cerca, [...ichu(-20.6, 18, 5.4, 21, 19), ...ichu(-15.4, 18, 3.6, 22), ...ichu(19.4, 18, 5, 25, 19), ...ichu(7, 18, 3.2, 27), ...ichu(13.6, 18, 3.8, 33), ...ichu(-3, 18, 2.9, 41)]),
      capa('Espigas', claro, [...ichu(-19.8, 18, 5, 31, 5), ...ichu(18.6, 18, 4.7, 37, 5)]),
    ],
    plano: {
      relieve: () => [...lomas(), capa('Laguna', AGUA, [suave([[-32, -5], [-22, -6.6], [-12, -5.4], [-5, -6.2], [1, -4.6], [-4, -3], [-12, -3.4], [-20, -1.8], [-32, -2.4]])]), capa('Brillo de la laguna', claro, 'M-21 -5h7v0.35h-7ZM-12 -4.4h5v0.3h-5Z')],
      adornos: [manada, matas, matas, nevado, matas],
    },
  },
});
