import { pincelada, pon, text } from '../_taller/_b';
import { crece, funde, junta, menos, ovalo, palo, suave, traza, type Campo } from '../_taller/_cumple-cera';
// tres globos bien inflados y uno que ya no pudo más
const B = '#f8f8f6', A = '#f3d23b', CAJA = [-124, -150, 124, 80] as const;
const gira = (f: Campo, cx: number, cy: number, g: number, k = 1): Campo => { const c = Math.cos(g * Math.PI / 180), s = Math.sin(g * Math.PI / 180); return (x, y) => { const u = x - cx, v = y - cy; return f((u * c + v * s) / k, (v * c - u * s) / k) * k; }; };
// globo: ancho arriba, se afina hacia la boca; nudo de triangulito y el reflejo de la ventana
const cuerpo = funde(26, ovalo(0, -6, 41, 44), ovalo(0, 30, 17, 22)), nudo = junta(palo([[0, 52, 2.6], [0, 58, 2.6]]), palo([[-7, 63, 2.2], [0, 57, 3], [7, 63, 2.2]])), reflejo = palo(suave([[-28, -8, 2], [-25, -24, 3.6], [-13, -37, 2.2]]));
const lleno = menos(junta(cuerpo, nudo), reflejo), silueta = junta(cuerpo, nudo);
const G: readonly [number, number, number][] = [[2, -94, 2], [-66, -66, -20], [69, -62, 20]], boca = ([x, y, g]: readonly [number, number, number]) => { const a = g * Math.PI / 180; return [x - Math.sin(a) * 62, y + Math.cos(a) * 62] as const; };
const f = G.map((p, i) => gira(i === 2 ? (x, y) => lleno(-x, y) : lleno, ...p)), medio = gira(silueta, ...G[0]), lado = (i: number) => traza(menos(f[i], crece(medio, 4)), CAJA, 1.4);
// el desinflado: la misma forma, chica, aguada y con la piel arrugada hacia el nudo
const arr = (...p: [number, number, number][]) => palo(suave(p));
const flojo: Campo = menos(junta(funde(16, ovalo(1, 4, 25, 25, 20), ovalo(0, -20, 9, 14)), palo([[0, -32, 2.4], [0, -38, 2.4]]), palo([[-8, -44, 2.2], [0, -38, 3], [8, -43, 2.2]])), ovalo(31, -3, 8, 7, -20), ovalo(-29, 9, 8, 6, 15), ovalo(14, 33, 8, 6.4, -25),
  arr([-2, -29, 0.5], [-4, -17, 1.5], [-10, -6, 1.2], [-13, 0, 0.4]), arr([2, -29, 0.5], [4, -14, 1.5], [3, 0, 1.2], [5, 7, 0.4]), arr([23, 3, 0.5], [17, 5, 1.2], [11, 11, 0.4]), arr([-21, 11, 0.5], [-14, 15, 1.3], [-8, 21, 0.4]));
const P = [70, 92, 16] as const, hilo = (p: [number, number, number][]) => pincelada(p), N = [4, 50] as const;
export default { order: 5, id: 'fiesta-polo-familia-2', name: 'Yo inflé los globos', style: 'Gráfico', occasion: 'Cumpleaños', product: 'polo', zone: 'frente', base: '#1f3b6e',
  make: () => ({ layers: [ pon('Hilos', B, [...G.map((p, i) => { const [x, y] = boca(p), m = [2, -10, 12][i]; return hilo([[x, y, 1.6], [(x + N[0]) / 2 + m, (y + N[1]) / 2, 1.8], [N[0], N[1], 1.8]]); }), hilo([[N[0], N[1], 1.8], [26, 42, 1.8], [56, 36, 1.8], [78, 44, 1.8], [82, 52, 1.8]]), hilo([[N[0] - 6, N[1] - 3, 2.4], [N[0], N[1], 3.2], [N[0] + 6, N[1] + 3, 2.4]]), hilo([[N[0], N[1], 1.8], [-4, 62, 1.8], [4, 74, 1.4]])]),
    pon('Globo del medio', A, traza(f[0], CAJA, 1.4), { holes: true }), pon('Globos de los lados', B, [lado(1), lado(2)], { holes: true }), pon('Globo desinflado', A, traza(gira(flojo, ...P), [20, 36, 124, 140], 1), { holes: true }),
    text('yo inflé', { name: 'Frase 1', font: 'Bricolage Grotesque Variable', weight: 800, size: 27, color: B, x: -117, align: 'left', y: 100, maxW: 110 }), text('los globos', { name: 'Frase 2', font: 'Bricolage Grotesque Variable', weight: 800, size: 27, color: B, x: -117, align: 'left', y: 128, maxW: 150 }) ] }) };
