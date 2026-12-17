import { boton, cada, curva, lleva, linea, n, ov, pincelada, pon, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
const K = { papel: '#f3e4c6', negro: '#221a17', oxido: '#a8371f', ocre: '#d08a35' };
type T = [number, number, number][];
// cabeza de frente: testuz ancha, quijada que angosta y hocico
const toro = (cx: number, cy: number, g: number, k = 1) => {
  const en = (p: Nodo[], s = 1) => curva(lleva(p, cx, cy, k, g, s)), w = (p: T, s = 1) => pincelada(p.map(([u, v, q]) => { const [a, b] = lleva([[u, v]], cx, cy, k, g, s)[0]; return [a, b, q * k] as const; })), dos = (f: (s: number) => string) => [f(1), f(-1)];
  return { pecho: curva([[cx - 9.6, 40, 1], [cx - 10.6, 10], [cx - 9.8, 1], [cx - 6, -6], [cx, -8], [cx + 6, -6], [cx + 9.8, 1], [cx + 10.6, 10], [cx + 9.6, 40, 1]]),
    cabeza: en([[0, -9.6], [4.6, -9], [7, -6.4], [6.7, -1.6], [5.6, 2.6], [4.2, 6.6], [4.7, 9.6], [4, 12.4], [0, 13.6], [-4, 12.4], [-4.7, 9.6], [-4.2, 6.6], [-5.6, 2.6], [-6.7, -1.6], [-7, -6.4], [-4.6, -9]]),
    orejas: dos((s) => en([[6, -4.4, 1], [8.4, -5.4], [11, -4.4], [12, -1.8, 1], [9.4, -1.2], [6.6, -2.2, 1]], s)), adentro: dos((s) => en([[7.6, -3.8], [9.6, -4.2], [10.9, -2.6], [8.9, -2.3]], s)),
    cuernos: dos((s) => w([[4.6, -6.6, 3], [7.6, -8.6, 2.9], [9.6, -11.6, 2.3], [9.8, -15, 1.5], [8.6, -18, 0.3]], s)), puntas: dos((s) => w([[9.85, -13.6, 1.8], [9.6, -15.8, 1.3], [8.6, -18, 0.3]], s)),
    ojos: dos((s) => en([[3.4, -0.2, 1], [4.6, -1.7], [6, -1.2, 1], [5.2, 0.3]], s)), pupilas: dos((s) => { const [a, b] = lleva([[4.75, -0.65]], cx, cy, k, g, s)[0]; return ov(a, b, 0.62 * k); }),
    hocico: en([[0, 6.6], [3.5, 7], [4.1, 9.7], [3.3, 11.9], [0, 12.8], [-3.3, 11.9], [-4.1, 9.7], [-3.5, 7]]), narices: dos((s) => en([[1.3, 8.6], [2.6, 8], [3, 9.2], [1.9, 9.7]], s)), boca: en([[-1.9, 11.3], [0, 10.8], [1.9, 11.3], [0, 11.5]]),
    amarra: dos((s) => [0, 1, 2].map((i) => w([[3.4 + i * 1.45, -10.5 - i * 0.75, 0.75], [5 + i * 1.3, -7.5 - i * 1, 0.85], [5.9 + i * 1.4, -4.9 - i * 0.9, 0.75]], s)).join('')), frente: [-3.4, -1.9].map((v) => w([[-6.7, v - 1.2, 0.9], [-3, v + 0.1, 0.9], [0, v + 0.4, 0.9], [3, v + 0.1, 0.9], [6.7, v - 1.2, 0.9]])), mecha: en([[-2, -5, 1], [0.1, -5.6], [2, -5, 1], [1.2, -2.2], [0.7, -0.4, 1], [0.1, -2.2], [-0.6, -0.2, 1], [-1, -2.4]]) };
};
const a = toro(-12, -2.8, 2, 0.96), b = toro(11.8, -1, -2, 1);
// la yunta de verdad, de frente: un solo yugo sobre las dos testuces, amarrado a los cuernos
export default { order: 6, id: 'reacciones-yunta-2', name: 'Somos yunta (toros)', style: 'Retro', occasion: 'Amistad',
  make: (s: any) => boton(s, K.papel, () => { const t = (q: typeof a, nom: string, piel: string, pecho: string, cara: string, hoc: string): Layer[] => [
      pon(`${nom}, pecho`, pecho, q.pecho, { stroke: 1.2, strokeColor: K.papel }), pon(`${nom}, orejas`, piel, q.orejas, { stroke: 0.6, strokeColor: K.papel }), pon(`${nom}, orejas por dentro`, cara, q.adentro), pon(nom, piel, q.cabeza, { stroke: 0.6, strokeColor: K.papel }),
      pon(`${nom}, hocico`, hoc, q.hocico), pon(`${nom}, nariz y boca`, K.negro, [...q.narices, q.boca]), pon(`${nom}, ojos`, K.papel, q.ojos), pon(`${nom}, pupilas`, K.negro, q.pupilas), pon(`${nom}, coyunda de la frente`, K.ocre, q.frente)];
    return [
      ...t(a, 'Toro colorado', K.oxido, '#7c2513', '#e0a58a', '#e0a58a'), ...t(b, 'Toro negro', K.negro, '#120c0a', K.ocre, '#8c7a68'),
      pon('Yugo', K.ocre, curva(lleva([[-25.6, -11.2, 1], [-24.4, -12.6], [-18.4, -13.6], [-11.6, -13], [-5, -13.2], [0, -14], [5, -12.6], [11.4, -11.8], [18.2, -12.2], [24.2, -11], [25.2, -9.4, 1], [24.2, -7.4], [18, -7], [11.4, -6.6], [5, -7.4], [0, -9], [-5, -8.4], [-11.6, -8], [-18.4, -8.6], [-24.6, -9]], 0, 1.2)), { stroke: 0.6, strokeColor: K.papel }),
      linea('Yugo, veta', '#9a5c1c', 0.4, ['M-23.6 -11C-19 -11.8 -14 -11 -8 -11.2S-2 -12 1 -11.6', 'M3 -10.6C8 -9.6 14 -9.6 23 -9.4', 'M-16 -9.8C-11 -9.4 -8 -9.8 -4 -10'], { y: 1.2 }), pon('Yugo, argolla', K.negro, ov(0, -10.2, 1.5)), pon('Yugo, argolla por dentro', K.papel, ov(0, -10.2, 0.75)),
      pon('Cuernos', '#fffaf0', [...a.cuernos, ...b.cuernos], { stroke: 0.55, strokeColor: K.negro }), pon('Cuernos, puntas', K.negro, [...a.puntas, ...b.puntas]), pon('Coyundas', K.negro, [...a.amarra, ...b.amarra], { stroke: 0.25, strokeColor: K.ocre }), 
      pon('Suelo', K.negro, curva([[-40, 12.6, 1], [-14, 13.8], [12, 13.4], [40, 12.6, 1], [40, 40, 1], [-40, 40, 1]])), linea('Surcos', K.ocre, 0.7, cada(3, (i) => { const y = 15.2 + i * 5 + (i ? 1.4 : 0); return `M-40 ${n(y)}C-16 ${n(y + 1.6)} 14 ${n(y + 1.6)} 40 ${n(y - 0.2)}`; })),
      text('somos yunta', { name: 'Frase', font: 'DM Serif Display', size: 5.4, color: K.papel, y: 19.5, maxW: 36 }),
    ]; }) };
