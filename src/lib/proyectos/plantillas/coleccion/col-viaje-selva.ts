import { cada, curva, linea, n, ov, pincelada, pon, type Nodo } from '../_taller/_b';
import { horizonte, claro, tierra, cerca, cielo, fondoCerca } from '../_coleccion';
import { BARRO, BRUMA, LUZ, MADERA, MONTE, PAJA, PIEDRA, PIEL, SELVA, VERDE, capa, corona, dosel, follaje, nube, perfil, rama } from './_biomas';
const G = (p: Nodo[]) => curva(p.map(([x, y, e]): Nodo => e ? [16.8 + x * 0.92, 7.3 + y * 0.92, 1] : [16.8 + x * 0.92, 7.3 + y * 0.92]));
export default { order: 4, id: 'col-viaje-selva', name: 'Imán de viaje: selva', style: 'Colección', occasion: 'Viajes', fits: ['square'],
  make: () => horizonte([
    // cinco verdes, del más lavado al más oscuro
    capa('Lejos', BRUMA, [dosel(perfil([[-32, -1], [-25, -1], [-17, -7.4], [-8, -9], [1, -6.6], [10, -9.8], [18, -7], [25, -1], [32, -1]]), 41, 1.5, 9)]), capa('Neblina', claro, [nube(-7, -4.6, 30, 2, 5), nube(12, -3.6, 16, 1.7, 9)], { opacity: 0.8 }),
    capa('Dosel medio', VERDE, [dosel(perfil([[-32, 1], [-25, -1], [-19, -5], [-12, -4.4], [-4, -1.4], [5, -1.8], [12, -5.4], [19, -6], [25, -1], [32, 1]]), 53, 1.9, 9)]), capa('Dosel, luz', LUZ, follaje(-16, -5.4, 4.4, 2, 12, true) + follaje(15, -6.4, 4.8, 2, 15, true) + follaje(2, -2.4, 4, 1.5, 19, true)),
    // la lupuna sobresale del resto
    capa('Lupuna, tronco', claro, [rama([[-9.6, 3, 1.9], [-9.4, -2, 1.1], [-9.6, -10, 0.9]]), rama([[-9.5, -7.4, 0.6], [-12.6, -11, 0.4]]), rama([[-9.5, -8, 0.6], [-6.6, -11.4, 0.4]])]), capa('Lupuna, copa', MONTE, follaje(-9.6, -12.6, 6.6, 2.3, 31) + follaje(-12.6, -11, 3, 1.2, 33)), capa('Lupuna, luz', VERDE, follaje(-9.8, -13, 6, 1.9, 37, true)),
    capa('Orilla', MONTE, [dosel(perfil([[-32, 2.6], [-25, 1.4], [-14, 1.8], [-2, 2.8], [10, 2], [25, 1.2], [32, 2]]), 67, 1.1, 9)]), capa('Palmera, tronco', SELVA, [rama([[6, 3.4, 0.9], [6.6, -2, 0.7], [6.2, -7.6, 0.6]])]), capa('Palmera', SELVA, corona(6.2, -7.8, 5.2, 12, 1.2)),
    // río cargado de barro: es el «Cerca» de la serie, a la altura de los vecinos
    fondoCerca([[-21, 3.8], [-16, 3.7], [-9, 3.9], [-2, 4], [4, 3.8], [11, 3.7], [18, 3.75], [22, 3.9]], { fill: BARRO }), linea('Río, corriente', PIEDRA, 0.4, 'M-24 5.2H-16M-13 8H-5M3 8.1H10M-21.6 7.2H-18.4M9.6 5H13M20 5.4H24M5.4 4.9H7.4'),
    // peque-peque: casco largo, techo de palma y el motor de cola
    pon('Peque-peque, sombra', MADERA, 'M-13.4 7H5.4L3.6 7.8H-11.6Z', { opacity: 0.5 }), pon('Peque-peque', tierra, curva([[-15.4, 3.7, 1], [-11.6, 5], [-4, 5.3], [3, 4.9], [7.4, 3.2, 1], [5.6, 6], [4, 7, 1], [-12.6, 7, 1], [-14.2, 5.6]])), pon('Peque-peque, franja', cerca, curva([[-15, 4.5, 1], [-11.4, 5.6], [-4, 5.9], [3, 5.5], [6.8, 4.1, 1], [6.4, 4.9, 1], [3, 6.2], [-4, 6.6], [-11.4, 6.3], [-14.5, 5.3, 1]])),
    linea('Techo, palos', tierra, 0.4, 'M-9.4 5.2V1.6M-5 5.3V1.6M-0.6 5.2V1.6'), pon('Techo de palma', cielo, curva([[-11, 1.9, 1], [-9.4, 0], [-5, -0.5], [-0.6, 0], [1, 1.9, 1], [-0.6, 1.7], [-5, 1.5], [-9.4, 1.7]])), linea('Motor', tierra, 0.5, 'M-14.6 3.6L-12.6 2.8M-14.6 3.6L-19.4 6.2'), pon('Motor, bloque', cerca, 'M-14 1.9h2v1.7h-2Z'),
    pon('Pasajero', PIEL, [ov(3, 2.2, 0.8, 0.95)]), pon('Pasajero, polo', claro, curva([[2, 5, 1], [2.1, 3.5], [3, 3], [3.9, 3.5], [4.1, 4.8, 1]])), pon('Pasajero, sombrero', cielo, curva([[1.6, 1.9, 1], [2.4, 1.6], [2.5, 1], [3.5, 1], [3.6, 1.6], [4.4, 1.9, 1], [3, 2.1]])),
    // garza parada en un tronco
    pon('Tronco', MADERA, curva([[9.6, 8.4], [13, 7], [21, 7.2], [26, 6.4], [26, 8.6, 1], [12, 8.9, 1]])), linea('Garza, patas', tierra, 0.32, 'M17 7.2V3.4M17.9 7.2V3.4'),
    pon('Garza', claro, G([[-0.4, -13.2], [0.5, -13], [0.9, -12], [0.3, -10.8], [-0.2, -9.2], [0.6, -7.6], [2.4, -6.6], [4.2, -4.6], [5.4, -1.8, 1], [2.6, -3], [0.4, -3.4], [-1.2, -4.8], [-1.5, -7], [-1.2, -9], [-0.6, -10.8], [-0.9, -12]])), pon('Garza, pico', PAJA, G([[-0.8, -12.6, 1], [-4.2, -11.3, 1], [-0.7, -11.8, 1]])), pon('Garza, ojo', tierra, ov(16.7, -4.1, 0.17)),
  ], { lugar: 'TAMBOPATA', dato: 'Madre de Dios', fecha: 'jun 2027', numero: 'N.º 4' }) };
