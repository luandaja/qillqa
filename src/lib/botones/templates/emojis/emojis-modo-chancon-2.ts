import { azar, boton, cada, caja, curva, girar, linea, n, ov, pincelada, pon, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
// el lápiz que pasó por todos los exámenes: pintura saltada y madera al aire donde muerden los nervios
const r = azar(8), W = 5.6;
const diente = (x: number, y: number, k: number, g: number) => { const c = Math.cos(g), s = Math.sin(g), p = (u: number, v: number): [number, number] => [x + (u * c - v * s) * k, y + (u * s + v * c) * k]; return { madera: curva([...cada(9, (i): Nodo => { const a = i * 0.698, q = 1 + r(-0.22, 0.2); return [...p(Math.cos(a) * 1.15 * q, Math.sin(a) * 2 * q)] as Nodo; })]), hueco: pincelada([[...p(-0.35, -1.25), 0.15], [...p(0.25, 0), 0.75], [...p(-0.35, 1.25), 0.15]]) }; };
const M = [[14.2, -3.2, 0.95, 0.2], [17.6, -3, 0.9, -0.1], [21.2, -2.6, 0.85, 0.15], [12.4, 2.6, 0.9, 0.1], [15.8, 3, 0.95, -0.2], [19.4, 3.2, 0.8, 0], [10.4, -2.8, 0.6, 0.3], [23, 1.2, 0.7, 0.2]].map(([x, y, k, g]) => diente(x - 1.7, y, k, g));
const FIN: Nodo[] = [[21.6, -W, 1], [23, -5.2], [24.6, -4.4, 1], [24, -3.2, 1], [26.4, -2.4, 1], [25.4, -0.8, 1], [27, 0.6, 1], [25, 1.6, 1], [25.8, 3.4, 1], [23.6, 4, 1], [22.4, W, 1], [19.8, W, 1], [20.8, 3, 1], [19.6, 0.8], [21, -1.6, 1], [20, -3.6]];
export default { order: 5, id: 'emojis-modo-chancon-2', name: 'Modo chancón', style: 'Ilustrado', occasion: 'Graduación',
  make: (s: any) => boton(s, '#1f4f9f', () => [
    ...girar([
      pon('Sombra', '#143770', `M-19.6 -3.4L-29 2.4L-19.6 ${W + 1.7}H22.4V-2Z`),
      pon('Lápiz', '#f7bd22', `M-17 ${-W}H20.4V${W}H-17Z`), pon('Lápiz, cara de luz', '#ffdc6b', caja(-17, -W, 37.4, 3.1)), pon('Lápiz, cara en sombra', '#d6900f', caja(-17, 2.5, 37.4, 3.1)),
      pon('Punta de madera', '#f0cf9c', curva([[-28.4, 0, 1], [-16.6, -W, 1], [-15.2, -4.1], [-16.4, -2.5, 1], [-14.6, 0], [-16.4, 2.5, 1], [-15.2, 4.1], [-16.6, W, 1]])), pon('Punta de madera, sombra', '#d3a566', curva([[-28.4, 0, 1], [-16.4, 2.5, 1], [-15.2, 4.1], [-16.6, W, 1]])), pon('Mina', '#24242c', 'M-28.4 0L-24 -2.1L-23.4 0L-24 2.1Z'),
      pon('Madera astillada', '#e9c48c', curva(FIN.map(([x, y, e]): Nodo => e ? [x - 1.7, y, 1] : [x - 1.7, y]))), linea('Astillas', '#b98548', 0.35, ['M19.9 -2.4L23.3 -2.2', 'M19.1 0.4L23.9 0.5', 'M19.3 3L22.9 3']), pon('Mina de atrás', '#24242c', ov(22.5, -0.6, 0.7, 1)),
      pon('Mordiscos, madera', '#edca94', M.map((m) => m.madera)), pon('Mordiscos, marca', '#8f5a22', M.map((m) => m.hueco)),
      text('HB 2', { name: 'Grabado del lápiz', font: 'DM Serif Display', size: 3.6, color: '#8f5a0c', x: -5.6, y: 0.1, spacing: 0.4, maxW: 9.4 }),
    ], -34, -1.2, -3.8),
    text('modo chancón', { name: 'Frase', font: 'Archivo Black', size: 5.2, color: '#fff3d6', x: 8, y: 11.6, rot: -34, maxW: 45 }),
  ] as Layer[]) };
