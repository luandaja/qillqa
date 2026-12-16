// Andahuaylas: la lana trenzada del carnaval. Las resoluciones que declaran patrimonio las danzas de Huinchos, Cupisa y Turpo describen
// warakas de lana cruzadas al pecho, paychas (borlas de lana teñida de varios colores), watanas y cintas trenzadas en sombreros y
// polleras; en fotos de una comparsa de Andarapa se ven cintas rojas, amarillas y verdes, polleras de bayeta lisa con franjas al ruedo
// y un cartel con las letras hechas de cordón. De ahí las reglas:
//  1. nada se rellena: todo volumen es una trenza, o varias a la par, que siguen la forma. La trenza es ancha, para que se vea el cruce;
//  2. cada trenza lleva tres lanas que se turnan; entre ramal y ramal se ve el fondo oscuro, y ese es el único contorno;
//  3. lo redondo y chico es una paycha; lo que termina, termina en fleco;
//  4. el fondo es bayeta lisa de un color entero; abajo, el ruedo de la pollera con una waraka de los colores de las cintas, y ahí va el nombre, de cordón torcido;
//  5. colores de lana teñida: guinda, rojo, rosado, naranja, amarillo, verde, celeste, azul, y la lana cruda y la negra sin teñir.
import type { Layer } from '../../../botones/model';
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { alrededor, contornoFoto, foto, frase, type Pieza } from './_marco';
import { pliegos } from './_pliegos';
import { pasos } from './_bordado';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

export const LANA = { negra: '#231a20', guinda: '#7c1838', rojo: '#cf2b33', rosa: '#f29bb0', palo: '#fbd3d3', fucsia: '#e0357c', naranja: '#f07f28', amarillo: '#f9c132', verde: '#2f8a4a', tierno: '#8cc152', musgo: '#1d5a3c', celeste: '#58bfd0', azul: '#2360a8', marino: '#173a6b', cruda: '#fbf1dc', tostada: '#dcb98a', tierra: '#a8633a', castana: '#6d3a26' } as const;

/** Eje, ancho (fijo o según el avance de 0 a 1), lanas que se turnan y largo del ramal en anchos. */
export type Trenza = { e: readonly Nodo[]; w: number | ((t: number) => number); c: readonly string[]; paso?: number };
/** Un ramal: entra por la orilla, engorda y cruza el medio. Medidas: largo en pasos, ancho en anchos de trenza. */
const RAMAL: readonly Pt[] = [[-0.26, 0.3], [-0.12, 0.45], [0.16, 0.52], [0.52, 0.47], [0.86, 0.28], [1.06, 0.02], [1.02, -0.17], [0.8, -0.12], [0.48, 0.02], [0.14, 0.15]];

const G: Record<string, Nodo[][]> = { A: [[[0, 1, 1], [0.5, 0, 1], [1, 1, 1]], [[0.2, 0.66, 1], [0.8, 0.66, 1]]], N: [[[0, 1, 1], [0, 0, 1], [1, 1, 1], [1, 0, 1]]], D: [[[0, 0, 1], [0, 1, 1], [0.46, 1, 1], [0.94, 0.72], [0.94, 0.28], [0.46, 0, 1], [0, 0, 1]]], H: [[[0, 0, 1], [0, 1, 1]], [[1, 0, 1], [1, 1, 1]], [[0, 0.5, 1], [1, 0.5, 1]]], U: [[[0, 0, 1], [0, 0.6, 1], [0.12, 0.92], [0.5, 1.02], [0.88, 0.92], [1, 0.6, 1], [1, 0, 1]]], Y: [[[0, 0, 1], [0.5, 0.5, 1], [1, 0, 1]], [[0.5, 0.5, 1], [0.5, 1, 1]]], L: [[[0, 0, 1], [0, 1, 1], [0.94, 1, 1]]], S: [[[0.94, 0.14], [0.5, -0.02], [0.06, 0.2], [0.3, 0.46], [0.7, 0.56], [0.96, 0.8], [0.5, 1.02], [0.04, 0.86]]] };

export const telar = () => {
  const P = pliegos();
  const L = {
    capas: P.capas,
    masa: (n: string, c: string, f: readonly (readonly Pt[])[]) => { P.masa(n, c, f); return L; },
    raya: (n: string, c: string, w: number, l: readonly (readonly Pt[])[]) => { P.raya(n, c, w, l); return L; },
    /** Trenzas que van a la par: primero el fondo de todas, después los ramales por color. */
    trenzas: (n: string, ts: readonly Trenza[], base: string = LANA.negra) => {
      const orilla: Pt[][] = [], ramales = new Map<string, Pt[][]>();
      for (const { e, w, c, paso = 0.82 } of ts) {
        const ancho = typeof w === 'number' ? () => w : w, eje = contorno(e, true, 6), q = pasos(eje, 0.9), lar = q.length * 0.9, punta = (t: number) => { const z = Math.min(t, 1 - t) * lar / (ancho(t) * 0.5); return z < 1 ? 0.35 + 0.65 * Math.sqrt(Math.max(0, z * (2 - z))) : 1; };
        orilla.push([...q.map(({ x, y, nx, ny, t }): Pt => { const a = (ancho(t) * 0.5 + 0.2) * punta(t); return [x + nx * a, y + ny * a]; }), ...[...q].reverse().map(({ x, y, nx, ny, t }): Pt => { const a = (ancho(t) * 0.5 + 0.2) * punta(t); return [x - nx * a, y - ny * a]; })]);
        const f = pasos(eje, 0.12), tot = f.length - 1, largo = tot * 0.12; let s = ancho(0) * 0.25, k = 0;
        while (s < largo - ancho(1) * 0.3) { const t = s / largo, a = ancho(t), p = a * paso, lado = k % 2 ? 1 : -1;
          const m = RAMAL.map(([u, v]): Pt => { const i = Math.max(0, Math.min(tot, Math.round((s + u * p) / 0.12))), g = f[i]; return [g.x + g.nx * v * lado * a, g.y + g.ny * v * lado * a]; });
          const color = c[k % c.length]; if (!ramales.has(color)) ramales.set(color, []); ramales.get(color)!.push(m); s += p / 2; k++; }
      }
      P.masa(`${n}, fondo`, base, orilla); let i = 0; for (const [c, r] of ramales) P.masa(`${n}, lana ${++i}`, c, r);
      return L;
    },
    /** Paycha: borla de hebras cortadas, con el corazón más claro. */
    paychas: (n: string, ps: readonly (readonly [x: number, y: number, r: number])[], oscuro: string, claro: string, semilla = 5) => {
      const r = azar(semilla), bola = (x: number, y: number, rr: number, k: number, m: number): Pt[] => Array.from({ length: k * 2 }, (_, i): Pt => { const a = (i / k) * 3.1416 + r(-0.06, 0.06), s = rr * (i % 2 ? r(0.96, 1.08) : m); return [x + Math.cos(a) * s, y + Math.sin(a) * s]; });
      P.masa(`${n}, hebras`, oscuro, ps.map(([x, y, s]) => bola(x, y, s, Math.max(9, Math.round(s * 7)), 0.8))); P.masa(`${n}, corazón`, claro, ps.map(([x, y, s]) => bola(x - s * 0.12, y - s * 0.14, s * 0.6, Math.max(9, Math.round(s * 6)), 0.8))); return L;
    },
    /** Fleco: hebras sueltas que se abren desde un punto hacia `g` (radianes). */
    flecos: (n: string, color: string, fs: readonly (readonly [x: number, y: number, g: number, largo: number, abre: number])[], k = 6, w = 0.34) => { P.raya(n, color, w, fs.flatMap(([x, y, g, l, a]) => Array.from({ length: k }, (_, i): Pt[] => { const d = ((i / (k - 1)) * 2 - 1), h = g + d * a, m = l * (1 - 0.16 * (i % 2)); return [[x - Math.sin(g) * d * 0.35, y + Math.cos(g) * d * 0.35], [x + Math.cos(h) * m, y + Math.sin(h) * m]]; }))); return L; },
    /** Letras de cordón torcido, centradas: `a` es el ancho de cada una, `paso` lo que avanza y `w` el grueso del cordón. */
    letras: (n: string, s: string, y: number, alto: number, a: number, paso: number, w: number, color: string, torsion: string) => {
      const x0 = -((s.length - 1) * paso + a) / 2, ls = [...s].flatMap((c, i) => G[c].map((l) => contorno(l.map(([u, v, q]): Nodo => q ? [x0 + i * paso + u * a, y + v * alto, 1] : [x0 + i * paso + u * a, y + v * alto]), true, 3)));
      P.raya(n, color, w, ls);
      P.raya(`${n}, torsión`, torsion, w * 0.21, ls.flatMap((l) => pasos(l, w * 0.81).slice(1, -1).map(({ x, y: v, nx, ny }): Pt[] => [[x + (nx * 0.35 - ny * 0.23) * w, v + (ny * 0.35 + nx * 0.23) * w], [x - (nx * 0.35 - ny * 0.23) * w, v - (ny * 0.35 + nx * 0.23) * w]]))); return L;
    },
  };
  return L;
};

const CINTAS = [LANA.rojo, LANA.amarillo, LANA.verde];
/** Trenza derecha, echada o parada, que repite justo en los 50 mm: ocho vueltas de tres lanas. Pasa igual de una pieza a la otra. */
const derecha = (t: ReturnType<typeof telar>, n: string, tramos: readonly (readonly [z: number, desde: number, hasta: number, parada?: boolean])[], w = 2.3) => {
  const p = 50 / 24, ramales: Pt[][][] = [[], [], []];
  for (const [z, a, b, parada] of tramos) for (let k = Math.ceil(((a + 50) * 2) / p); (k * p) / 2 - 50 < b; k++) ramales[k % 3].push(RAMAL.map(([u, v]): Pt => { const s = (k * p) / 2 - 50 + u * p + 0.003, q = z + v * (k % 2 ? 1 : -1) * w; return parada ? [q, s] : [s, q]; }));
  t.masa(`${n}, fondo`, LANA.negra, tramos.map(([z, a, b, parada]): Pt[] => { const g = w / 2 + 0.25; return parada ? [[z - g, a], [z + g, a], [z + g, b], [z - g, b]] : [[a, z - g], [b, z - g], [b, z + g], [a, z + g]]; }));
  ramales.forEach((r, i) => t.masa(`${n}, lana ${i + 1}`, CINTAS[i], r));
};
/** Paycha grande: hebras paradas en ruedos de color, del borde al corazón. Todas salen de la misma, corrida a su sitio. */
const borla = (t: ReturnType<typeof telar>, n: string, sitios: readonly Pt[], R: number, colores: readonly string[], semilla: number) => {
  const r = azar(semilla), en = (f: readonly Pt[]) => sitios.map(([x, y]) => f.map(([a, b]): Pt => [x + a, y + b])), k = Math.round(R * 8);
  t.masa(`${n}, fondo`, LANA.guinda, en(Array.from({ length: k }, (_, i): Pt => { const a = (i / k) * 6.2832, s = R + (i % 2 ? 0.45 : 0); return [Math.cos(a) * s, Math.sin(a) * s]; })));
  colores.forEach((c, j) => { const z = R * (1 - j * 0.32), m = Math.round(z * 7); t.raya(`${n}, hebras ${j + 1}`, c, 0.52, Array.from({ length: m }, (_, i) => { const a = (i / m) * 6.2832 + r(-0.05, 0.05), l = z * r(0.86, 1); return en([[Math.cos(a) * z * 0.45, Math.sin(a) * z * 0.45], [Math.cos(a) * l, Math.sin(a) * l]]); }).flat()); });
  t.masa(`${n}, corazón`, LANA.cruda, en(Array.from({ length: 14 }, (_, i): Pt => { const a = (i / 14) * 6.2832, s = R * (i % 2 ? 0.23 : 0.16); return [Math.cos(a) * s, Math.sin(a) * s]; })));
};

/** Lo que se repite igual en las piezas de Andahuaylas para que encajen en cuadrícula: en cada costado, media paycha grande; arriba y abajo, media
 *  paycha chica; y el ruedo de la pollera, con su waraka de tres lanas, que sigue de una pieza a la otra. */
export const union = (): Layer[] => {
  const t = telar(), n = telar(), b = telar(), lados = [-25, 25], { guinda, amarillo, naranja, fucsia, celeste, verde, tierno } = LANA, xs = [-30, -20, -10, 0, 10, 20, 30];
  t.masa('Zócalo', guinda, [[[-29, 12.6], [29, 12.6], [29, 29], [-29, 29]]]); derecha(t, 'Zócalo, waraka', [[13.6, -29, 29]]);
  borla(t, 'Paycha de unión', lados.map((x): Pt => [x, 5.2]), 5.3, [fucsia, amarillo], 3); borla(t, 'Paycha chica de unión', lados.map((y): Pt => [0, y]), 2.5, [verde, tierno], 8);
  n.letras(NOMBRE, 'ANDAHUAYLAS', 17, 4, 2.1, 3.52, 0.74, amarillo, naranja);
  // en su lugar, rombos de cordón con una paycha adentro
  b.raya(FRANJA, amarillo, 0.75, [1, -1].map((d) => Array.from({ length: 13 }, (_, i): Pt => [-30 + i * 5, 18.9 + (i % 2 ? 2.2 : -2.2) * d])));
  b.masa(`${FRANJA}, paychas`, celeste, xs.slice(0, -1).map((x) => Array.from({ length: 18 }, (_, i): Pt => { const a = (i / 18) * 6.2832, s = i % 2 ? 1.2 : 0.9; return [x + 5 + Math.cos(a) * s, 18.9 + Math.sin(a) * s]; })));
  return [...t.capas(), ...n.capas(), ...b.capas().map((l) => ({ ...l, hidden: true }))];
};
/** La foto con marco: una waraka que la rodea, con una paycha en cada esquina. */
export const conFoto = (p: Pieza): Made => {
  const marco = telar(), filo = telar(), esquinas = alrededor(p, 2.6).filter((s) => s.esquina).map(({ x, y }): Pt => [x, y]), x = 22.2, y = -20.2, iz = p === 'derecha' ? -29 : -x, de = p === 'izquierda' ? 29 : x, sube = p === 'abajo' ? -29 : y;
  derecha(marco, 'Marco', [...(p === 'abajo' ? [] : [[y, iz, de]] as const), ...(p === 'derecha' ? [] : [[-x, sube, 14, true]] as const), ...(p === 'izquierda' ? [] : [[x, sube, 14, true]] as const)], 2.1);
  if (esquinas.length) borla(marco, 'Marco, paychas', esquinas, 2.1, [LANA.fucsia, LANA.amarillo], 5);
  filo.raya('Marco, filo', LANA.amarillo, 0.6, contornoFoto(p, 0.3));
  return { bg: bg({ a: LANA.guinda }), layers: [...marco.capas(), ...union(), ...filo.capas(), foto(p), ...frase(p, LANA.cruda, LANA.guinda)] };
};
/** Solo el título: la ciudad en tres renglones de cordón grueso. */
export const titulo = (): Made => {
  const t = telar(), { amarillo, naranja } = LANA;
  t.letras(TITULO, 'ANDA', -17.8, 7, 6, 9.6, 1.9, amarillo, naranja).letras(`${TITULO}, segundo renglón`, 'HUAY', -7.5, 7, 6, 9.6, 1.9, amarillo, naranja).letras(`${TITULO}, tercer renglón`, 'LAS', 2.8, 7, 6, 9.6, 1.9, amarillo, naranja);
  return { bg: bg({ a: LANA.guinda }), layers: [...t.capas(), ...conTitulo(union())] };
};
