import { type Template } from '../../../botones/templates/kit';
import { claro, ruta } from '../_coleccion';
import { AGUA, capa, corona, dosel, MONTE, nube, perfil, rama, SELVA, VERDE } from './_biomas';

// la ceja de selva: cerros tapados de árboles, la neblina atravesada, una catarata y helechos arbóreos
export default {
  order: 14,
  id: 'col-ruta-nubes', name: 'Imán de ruta: bosque de nubes', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ruta([
    capa('Cerro del fondo', AGUA, [dosel(perfil([[-25, -1], [-20, -7], [-15, -9.4], [-8, -5], [0, -3], [8, -6.4], [16, -12.6], [21, -8], [25, -1]]), 11, 0.8)]),
    capa('Neblina del fondo', claro, [nube(-4, -3.4, 30, 3, 5), nube(17, -5.4, 11, 2.2, 9)], { opacity: 0.85 }),
    capa('Cerro', VERDE, [dosel(perfil([[-25, -1], [-21, -3.4], [-14, -4], [-6, 0.4], [1, 1.4], [8, -3.6], [13, -5.4], [19, -2.6], [25, -1]]), 17, 1.2)]),
    capa('Catarata', claro, 'M10.4 -3.4C11.2 -3.9 12 -3.8 12.6 -3.3C12.2 -1.6 13 -0.4 12.8 1.2C13.2 2.6 13.8 3.6 14.4 5H9C9.8 3.4 10.2 2.2 10.1 0.8C9.9 -0.8 10.7 -2 10.4 -3.4Z'),
    capa('Hilos del agua', AGUA, [rama([[11.2, -2.8, 0.1], [11, 0, 0.3], [10.8, 4, 0.2]]), rama([[12, -2.6, 0.1], [11.9, 0.6, 0.3], [12.6, 4, 0.2]])]),
    capa('Neblina', claro, [nube(-9, 0.6, 18, 2.6, 21), nube(18.4, 0.8, 9, 1.8, 27)], { opacity: 0.9 }),
    capa('Monte', MONTE, [dosel(perfil([[-25, 1.6], [-12, 1.8], [2, 3.2], [9, 4.4], [15, 4.2], [25, 1.6]]), 29, 1.5)]),
    capa('Helechos, troncos', SELVA, [rama([[-18.4, 5, 1.1], [-19, 1, 0.85], [-18.4, -4.4, 0.75]]), rama([[21, 5, 0.9], [21.4, 2, 0.7], [21, -0.4, 0.6]])]),
    capa('Helecho alto', SELVA, corona(-18.4, -4.4, 6.2, 13, 1.7)), capa('Helecho', SELVA, corona(21, -0.4, 4, 19, 1.3)),
  ], [[-25, 9], [-10, 9], [10, 9], [25, 9]], { km: '202 km', tramo: 'Cusco a Quillabamba', fecha: 'sep 2027', numero: 'N.º 8' }, {
    km: { x: -3.4, y: -12.8, size: 8, maxW: 27 },
    cuneta: SELVA,
    frente: [capa('Helechos de adelante', VERDE, [...corona(-20.8, 17, 3.2, 23, 1), ...corona(19.4, 17.2, 2.8, 25, 0.9)])],
    orilla: [capa('Matorral', SELVA, [dosel(() => 17.4, 37, 1.6, 22)])],
  }),
} satisfies Template;
