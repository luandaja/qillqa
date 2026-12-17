import { azar, boton, cada, hoja, n, pon, text, type TextLayer } from '../_taller/_b';
// cada quien pasó a la pizarra a firmar con su letra
let r = azar(31);
const P = '#21493b', C = { b: '#f6f2e4', a: '#ffe28c', r: '#f7b1bf', c: '#a9d8ee', v: '#bfe3a6', n: '#ffc48a' };
const f = (name: string, maxW: number, t: string, font: string, size: number, color: string, x: number, y: number, rot: number, weight = 400): TextLayer => text(t, { name, font, size, color, x, y, rot, weight, maxW });
export default { order: 5, id: 'mae-boton-alumnos-2', name: 'Gracias, miss', style: 'Manuscrito', occasion: 'Día del Maestro',
  make: (s: any) => (r = azar(31), boton(s, P, () => [ pon('Borrones', '#2b5848', cada(22, () => { const x = r(-34, 20), y = r(-30, 30); return hoja([x, y], [x + r(10, 24), y + r(-5, 1)], r(0.6, 2.4)); })),
    f('Frase', 39, 'gracias,', 'Caveat Variable', 14, C.b, -1.8, -5, -4, 700), f('Para quién', 25, 'miss', 'Caveat Variable', 16.4, C.b, 4.4, 5, -4, 700),
    f('Nombre 1', 15, 'Piero', 'Permanent Marker', 5.2, C.a, -8.6, -22.2, -10), f('Nombre 2', 15, 'Ximena', 'Pacifico', 4.6, C.r, 7.4, -22.4, 6), f('Nombre 3', 19, 'Kenneth', 'Caveat Variable', 6.4, C.c, -15.2, -13.8, 5, 700), f('Nombre 4', 15, 'Amaru', 'Permanent Marker', 4.6, C.v, 2.6, -15.2, -7), f('Nombre 5', 12, 'Raúl', 'Fredoka Variable', 5, C.n, 18.2, -14, 14, 500),
    f('Nombre 6', 13, 'Remy', 'Pacifico', 4.4, C.v, -24.4, -1.4, -80), f('Nombre 7', 14, 'Diego', 'Caveat Variable', 6.6, C.a, 21.6, -2, 76, 700), f('Nombre 8', 17, 'Allison', 'Caveat Variable', 6.6, C.r, -14.8, 6.2, -9, 500), f('Nombre 9', 14, 'Henry', 'Permanent Marker', 4.4, C.c, 19.2, 10.8, -8),
    f('Nombre 10', 19, 'Maurizio', 'Pacifico', 4.4, C.n, -13, 14, 4), f('Nombre 11', 20, 'Christian', 'Caveat Variable', 6.2, C.a, 8, 16.6, -5, 700), f('Nombre 12', 26, 'ALEJANDRO', 'Fredoka Variable', 3.9, C.b, -1.6, 22.6, 3, 500),
    pon('Grano de la tiza', P, cada(170, () => { const a = r(0, 6.28), q = Math.sqrt(r(0, 1)) * 27, x = Math.cos(a) * q, y = Math.sin(a) * q, l = r(0.3, 0.9); return `M${n(x)} ${n(y)}l${n(l)} ${n(-l * 0.4)}l0.1 0.17l${n(-l)} ${n(l * 0.4)}Z`; })) ])) };
