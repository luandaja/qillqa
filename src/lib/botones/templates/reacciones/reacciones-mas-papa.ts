import { boton, cada, caja, pon, text } from '../../../proyectos/plantillas/_taller/_b';
// seis surcos, seis papas nativas: la cáscara es el fondo y la carne, la letra
const P = [['#4b2a63', '#ecd3ef'], ['#f0bf3c', '#5b2d17'], ['#d9547f', '#fdeedd'], ['#f6e9cf', '#a53a2c'], ['#7a4526', '#f5c56a'], ['#2c3f86', '#f3e6cf']], A = 9.67;
export default { order: 11, id: 'reacciones-mas-papa', name: 'Más papa', style: 'Andino', occasion: 'Comida',
  make: (s: any) => boton(s, P[0][0], () => [...P.slice(1).map(([f], i) => pon('Surco ' + (i + 2), f, caja(-40, -29 + (i + 1) * A, 80, 60))), ...P.map(([, t], i) => text('más papa', { name: 'Papa ' + (i + 1), font: 'Alfa Slab One', size: 9.4, color: t, x: [0, -2, 2.5, -2, 2, 0][i], y: -23.9 + i * A + 0.2, maxW: 60 }))]) };
