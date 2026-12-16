// Tarapoto, gastronomía: tacacho con cecina. Plátano verde asado, machacado con manteca y trocitos de chicharrón, hecho bola; y la cecina de Lamas: cerdo salado, teñido
// con achiote, secado al aire y ahumado con ramas de guayaba (Slow Food). Va en una kallana negra, el engobe de fondo menos común de Chazuta, con quingos en el borde.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { barro, E, lleva, union } from './_lamas';
import type { Nodo, Pt } from './_dibujo';
import { enRedondo } from './_redondo';

const CX = 0, CY = -15.6, polar = (g: number, R: number): Pt => [CX + Math.sin((g * Math.PI) / 180) * R, CY + Math.cos((g * Math.PI) / 180) * R];
const bola: Nodo[] = [[-1.2, -5.9], [0.6, -6.5], [2.4, -5.7], [4.3, -4.9], [5, -3], [6.4, -1.4], [5.9, 0.8], [6, 2.8], [4.2, 4], [2.8, 5.8], [0.6, 5.6], [-1.6, 6.3], [-3.4, 4.9], [-5.2, 4], [-5.6, 1.8], [-6.5, 0], [-5.6, -2], [-4.9, -4.2], [-3, -4.9]];

export default enRedondo({ order: 25, id: 'lug-tarapoto-cecina', name: 'Tarapoto, tacacho con cecina', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = barro(58), r = l.r; l.vetas('#bd4730', 8, -30, 14, 30, 28);
    l.acomoda(0.95, 0, -5.2);
    const disco = (R: number): Pt[] => Array.from({ length: 70 }, (_, i): Pt => polar((i / 70) * 360, R));
    l.echa('Filo de la kallana', E.negro, [disco(32.6)]); l.echa('Borde de la kallana', E.blanco, [disco(31.8)]); l.echa('Fondo de la kallana', E.negro, [disco(27)]);
    // quingos del borde, de punta, de a tres
    const arco = (R: number, a: number, w: number): Pt[] => l.trazo(Array.from({ length: 41 }, (_, i): Nodo => [...polar(-100 + i * 5, R + (i % 2 ? a : -a)), 1]), w, [1, 1], 2);
    l.echa('Quingos del borde', E.negro, [arco(30.5, 0.75, 0.5), arco(28.3, 0.75, 0.5)]); l.echa('Quingo rojo del borde', E.rojo, [arco(29.4, 0.75, 0.72)]);
    l.acomoda(0.83, 0, -3.4);
    // la rama de guayaba con que se ahúma
    const H: Nodo[] = [[0, 0, 1], [1.6, -1.5], [3.8, -1.4], [6, 0, 1], [3.8, 1.4], [1.6, 1.4]], tallo: Nodo[] = [[19.4, -1.6], [15.6, 1.2], [11.4, 3.2], [7.2, 4.4]];
    const hojas = [[18, -0.4, 96, 0.42], [17, 0.2, -150, 0.5], [13.4, 2.4, 80, 0.5], [12.4, 2.8, -176, 0.56], [7.2, 4.4, 168, 0.78], [9.6, 3.8, 72, 0.5]] as const;
    l.echa('Rama de guayaba', E.blanco, [l.trazo(tallo, 0.55, [0.9, 0.5], 5), ...hojas.map(([x, y, g, s]) => l.mancha(lleva(H, x, y, g, s), 4, 0.03))]); l.echa('Nervios de guayaba', E.negro, hojas.map(([x, y, g, s]) => l.trazo(lleva([[0.9, 0], [4.8, 0]], x, y, g, s), 0.32, [0.8, 0.3], 2)));
    // la cecina: dos lonjas anchas y delgadas, de canto tostado y borde desigual
    const C: Nodo[] = [[-12.4, -5.2, 1], [-9, -5.9], [-4.6, -5.2], [0, -6.3], [4.6, -5.6], [8.4, -6.4], [12, -5.4, 1], [12.8, -2.6], [12.1, 0.2], [12.9, 3], [11.6, 5.6, 1], [7.4, 5.1], [3, 6.2], [-2, 5.3], [-6.6, 6.2], [-11.2, 5.4, 1], [-12, 2.4], [-11.3, -0.6], [-12.8, -2.8]];
    const lonja = (nm: string, en: (q: readonly Nodo[]) => Nodo[], o: number) => {
      const h = (y: number, x0: number, x1: number, d: number): Nodo[] => en([[x0, y], [x0 + (x1 - x0) * 0.3, y + d], [x0 + (x1 - x0) * 0.65, y - d], [x1, y + d * 0.4]]);
      l.echa(`${nm}, aire`, E.negro, [l.mancha(en(C).map((p) => p), 4, 0.05).map(([x, y]): Pt => { const [a, b] = en([[0, 0]])[0]; return [a + (x - a) * 1.07, b + (y - b) * 1.13]; })]);
      l.echa(nm, E.rojo, [l.mancha(en(C), 5, 0.1)]);
      l.echa(`${nm}, canto tostado`, E.pardo, [l.trazo(en([[-11, 5], [-6.6, 5.6], [-2, 4.7], [3, 5.6], [7.4, 4.5], [11.4, 5]]), 1.05, [0.5, 0.4], 4), l.trazo(en([[11.6, -5], [12.2, -2.6], [11.5, 0.2], [12.3, 3], [11.4, 5]]), 0.8, [0.5, 0.5], 4)]);
      l.echa(`${nm}, fibra`, E.naranja, ([[-4.2, -10.6, -2, 0.3], [-4, 1, 10.4, -0.35], [-2.2, -8, 6, 0.4], [-0.4, -10, -3, -0.3], [0.3, 0, 10.4, 0.35], [2.2, -9.6, 4, -0.4], [3.7, 5, 10, 0.2]] as const).map(([y, a, b, d]) => l.trazo(h(y, a, b, d * o), 0.6, [0.6, 0.3], 5)));
      l.echa(`${nm}, veta`, E.negro, ([[-3, -9.4, 3, -0.3], [-1.3, 7, 11, 0.2], [-1.3, -10.4, -5, 0.2], [1.2, -8.6, -1, 0.3], [1.5, 3, 9.6, -0.3], [3.3, -10, -5, 0.2], [3.3, 0, 4, 0.2]] as const).map(([y, a, b, d]) => l.trazo(h(y, a, b, d * o), 0.38, [0.6, 0.3], 5)));
    };
    lonja('Lonja de atrás', (q) => lleva(q, 7, -14.2, 7, 0.94), -1); lonja('Lonja de adelante', (q) => lleva(q, 8, -6, -15, 1), 1);
    // dos tacachos, con su aire negro alrededor: bolas de plátano machacado, desparejas
    const T = [[-10.6, -9.8, 1.12, 0], [-5.6, 2.6, 1.02, 130]] as const;
    l.echa('Aire de los tacachos', E.negro, T.map(([x, y, s, g]) => l.mancha(lleva(bola, x, y, g, s * 1.12), 4, 0.05)));
    l.echa('Tacachos', E.tierra, T.map(([x, y, s, g]) => l.mancha(lleva(bola, x, y, g, s), 4, 0.12)));
    const grumo = (x: number, y: number, s: number): Pt[] => { const k = r(0, 3); return l.mancha([0, 1, 2, 3, 4].map((i): Nodo => [x + Math.cos(k + i * 1.257) * s * r(0.6, 1.25), y + Math.sin(k + i * 1.257) * s * r(0.5, 1)]), 3, 0.03); };
    const reparte = (k: number, a: number, b: number, dx = 0, dy = 0) => T.flatMap(([x, y, s]) => Array.from({ length: k }, (_, i) => { const t = i * 2.4 + x, R = 5.1 * Math.sqrt((i + 0.6) / k) * s; return grumo(x + dx + Math.cos(t) * R, y + dy + Math.sin(t) * R, r(a, b)); }));
    l.echa('Machacado', E.pardo, T.flatMap(([x, y, s, g]) => ([[-4.4, -1.6, -2.2, -3.4], [-1, -4.4, 1.6, -3.2], [2.6, -2.4, 4.4, -0.2], [-3.8, 2, -1.6, 0.6], [0.2, -0.8, 1.6, 1.2], [3.6, 2, 1.6, 3.8], [-2.2, 4, 0.2, 3]] as const).map(([a, b, c, d]) => l.trazo(lleva([[a, b], [(a + c) / 2 + 0.3, (b + d) / 2 - 0.5], [c, d]], x, y, g, s), 0.5, [0.7, 0.3], 4))));
    l.echa('Plátano a la luz', E.miel, reparte(10, 0.8, 1.35, -0.4, -0.5)); l.echa('Chicharrón', E.rojo, reparte(6, 0.55, 0.95, 0.3, 0)); l.echa('Plátano blanco', E.blanco, reparte(6, 0.28, 0.5, -0.5, -0.9));
    return { bg: bg({ a: E.rojo }), layers: [...l.capas, ...union(), ...pie('Tacacho con cecina', E.blanco)] };
  } });
