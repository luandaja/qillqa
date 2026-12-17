import { boton, cada, text, type Layer, type Nodo, type Pt } from '../../../proyectos/plantillas/_taller/_b';
import { caja, campo, curva, disco, incision, MADERA, mellas, pasta, rombo, veta } from '../../../proyectos/plantillas/lugares/_quero';
// como en un quero: pasta de color metida en la madera. El Inca de espaldas brinda con el sol; atrás, los tres andenes de Sacsayhuamán
const esp = (p: readonly Pt[]): Pt[] => p.map(([x, y]): Pt => [-x, y]).reverse(), dos = (...p: Nodo[]) => { const c = curva(...p); return [c, esp(c)]; };
const muro = (y: number, h: number, a: number, dx: number): Pt[] => { const p: Pt[] = []; for (let x = -32 + dx, i = 0; x <= 34; x += 4, i++) p.push([x, y + (i % 2 ? a : 0)]); return [...p, [34, y + h], [-34, y + h]]; };
const SOL = disco(0, -17.9, 8, 40), CAPA = curva([-4.4, 1.2, 1], [0, 0.2], [4.4, 1.2, 1], [6, 6], [7.4, 14.6, 1], [0, 15.6], [-7.4, 14.6, 1], [-6, 6]), CABEZA = disco(0, -2.6, 2.9, 20, 3.2);
const BRAZO = curva([3.4, 3, 1], [5.4, 1], [6.4, -2], [4.8, -5.4], [2.4, -7.6, 1], [0.8, -6.4, 1], [3.2, -3.8], [3.8, -1.4], [2.4, 1, 1]), QUERO: Pt[] = [[-2.4, -11.9], [2.4, -11.9], [1.8, -7], [-1.8, -7]].map(([x, y]): Pt => [x, y + 2.8]);
export default { order: 2, style: 'Andino', occasion: 'Día del Cusco', id: 'peru-inti-raymi-2', name: 'Inti Raymi (grabado)',
  make: (s: any) => boton(s, MADERA, () => [...veta(5),
    // sol con rostro
    ...pasta('Sol', 'amarillo', [SOL]), ...pasta('Sol, aro', 'rojo', cada(20, (i) => { const a = (i / 20) * 6.2832, b = a + 0.2, p = (g: number, r: number): Pt => [Math.cos(g) * r, -17.9 + Math.sin(g) * r]; return [p(a, 7.2), p(b, 7.2), p(b, 5.9), p(a, 5.9)]; }), 0.2), ...pasta('Sol, rostro', 'crema', [disco(0, -17.9, 5.1, 30)], 0.36), ...pasta('Sol, ojos', 'negro', [disco(-1.9, -19.1, 0.85, 12, 0.6), disco(1.9, -19.1, 0.85, 12, 0.6), caja(-1.5, -15.9, 3, 0.8)], 0), ...incision('Sol, cejas y nariz', null, 0.5, [[[-3.2, -20.5], [-1.6, -21], [-0.6, -20.3], [-0.7, -17.7], [0.7, -17.7], [0.6, -20.3], [1.6, -21], [3.2, -20.5]]]),
    // andenes en zigzag
    ...pasta('Muro de arriba', 'ocre', [muro(3.4, 5, 2.2, 0)]), ...pasta('Muro del medio', 'crema', [muro(7.2, 5, 2.2, 2)]), ...pasta('Muro de abajo', 'ocre', [muro(11, 8, 2.2, 0)]), ...incision('Piedras', null, 0.34, [-25, -21, -17, -13, -9, 9, 13, 17, 21, 25].flatMap((x, i) => [[[x, 5.8 + (i % 2) * 0.6], [x + 0.2, 7.2]], [[x + 1, 10], [x + 1.1, 11.6]], [[x - 0.4, 13.6], [x - 0.2, 16]]] as Pt[][])),
    // Inca
    ...pasta('Piernas', 'ocre', [caja(-3, 14, 2.2, 3.2), caja(0.8, 14, 2.2, 3.2)]), ...pasta('Brazos', 'ocre', [BRAZO, esp(BRAZO)]), ...pasta('Brazaletes', 'amarillo', dos([5, -5.2, 1], [6.5, -3, 1], [4, -1.8, 1], [2.9, -3.8, 1]), 0.3), ...pasta('Quero', 'rojo', [QUERO]), ...pasta('Quero, faja', 'crema', [[[-2.2, -8.4], [2.2, -8.4], [2, -6.6], [-2, -6.6]]], 0.25), ...pasta('Quero, rombos', 'verde', [rombo(-1.1, -7.5, 0.6, 0.7), rombo(1.1, -7.5, 0.6, 0.7)], 0),
    ...pasta('Manto', 'guinda', [CAPA]), ...pasta('Manto, tocapus', 'crema', cada(5, (i) => caja(-5.6 + i * 2.3, 9.4, 1.9, 1.9)), 0.25), ...pasta('Tocapus', 'verde', cada(5, (i) => i % 2 ? rombo(-4.65 + i * 2.3, 10.35, 0.6) : caja(-5.1 + i * 2.3, 9.9, 0.9, 0.9)), 0), ...pasta('Manto, orilla', 'amarillo', [curva([-7.1, 13, 1], [0, 14, 1], [7.1, 13, 1], [7.3, 14.1, 1], [0, 15.1], [-7.3, 14.1, 1])], 0.25), ...pasta('Manto, pecho', 'rojo', [curva([-4.2, 2.6, 1], [0, 1.8], [4.2, 2.6, 1], [4.8, 4.4, 1], [0, 3.6], [-4.8, 4.4, 1])], 0.25),
    ...pasta('Pelo', 'negro', [CABEZA, curva([-2.6, -2, 1], [2.6, -2, 1], [2.9, 1.2], [0, 2], [-2.9, 1.2])], 0.3), ...pasta('Llautu', 'rojo', [curva([-3, -3.6, 1], [0, -3], [3, -3.6, 1], [2.9, -2.1, 1], [0, -1.5], [-2.9, -2.1, 1])], 0.25),
    ...campo(12, [-27, -24, 27, 2], [SOL, BRAZO, esp(BRAZO), QUERO, CABEZA, caja(-34, 1.4, 68, 20)], ['verde', 'rojo', 'crema', 'amarillo'], 70, 0.6),
    // franja
    ...pasta('Franja', 'rojo', [caja(-34, 17.2, 68, 7.6)]), ...pasta('Orilla de la franja', 'amarillo', cada(34, (i) => caja(-33.4 + i * 2, 25.6, 1.4, 1.1)), 0), ...mellas(4, 90), text('Inti Raymi', { name: 'Frase', font: 'Alfa Slab One', size: 5.4, color: '#f7e9c6', y: 21, maxW: 33 }),
  ] as Layer[]) };
