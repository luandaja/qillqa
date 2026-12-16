// Tarapoto: la cerámica de Chazuta, distrito de la provincia de San Martín (la de Tarapoto), que las familias kechwa-lamas pintan a mano.
// Patrimonio Cultural de la Nación, RVM 044-2012-VMPCIC-MC (El Peruano, 20.7.2012). De esa resolución salen las reglas:
//  1. tres engobes y nada más: rojo (la tierra amarilla quilluallpa, que enrojece al quemar), blanco (yurakallpa) y negro (yanarumi),
//     sobre el barro; aguados dan el naranja y el pardo. No hay verde ni azul: la hoja es negra o roja;
//  2. se pinta con chujchero, pincel del cabello de la misma alfarera: el trazo entra gordo, sale en punta y nunca va parejo. NO hay
//     contorno: la figura es la mancha misma, y lo de adentro se abre raspando hasta el engobe o con una línea más fina;
//  3. las líneas van de a dos o de a tres, paralelas, y rematan en gancho: son los quingos. Los de punta se leen como cerros y los de
//     onda como río; las sogas y serpientes aluden al agua;
//  4. cuatro fondos posibles: blanco, rojo, la tierra amarilla y, raro, negro. Boca y base de la vasija llevan sus franjas;
//  5. al final, lacre: el brillo saca vetas horizontales del pulido con la piedra tupradora.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';
import { CAJA, escribe } from './_azulejo';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

export const E = { blanco: '#f4ead4', veta: '#eadbbd', negro: '#2b1a16', pardo: '#6b3c2a', rojo: '#b23a25', naranja: '#d8663a', tierra: '#e2a548', miel: '#eab966' } as const;

const derecho = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) < 0 ? [...f].reverse() : [...f];
export const lleva = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1, espejo = false): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u0, v, e]): Nodo => { const u = espejo ? -u0 : u0, X = x + u * c - v * q, Y = y + u * q + v * c; return e ? [X, Y, 1] : [X, Y]; }); };
export const caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

export const barro = (semilla: number) => {
  const r = azar(semilla), capas: Layer[] = [], usados = new Map<string, number>(); let dy = 0;
  const echa = (name: string, fill: string, fs: readonly (readonly Pt[])[]) => {
    const sale = (d: string) => { const k = (usados.get(name) ?? 0) + 1; usados.set(name, k); capas.push(drawing(d, [CAJA, CAJA], { name: k > 1 ? `${name} ${k}` : name, w: 56, h: 56, fill } as Partial<ShapeLayer>)); };
    let d = ''; for (const s of escribe(fs.map((f) => derecho(dy ? f.map(([x, y]): Pt => [x, y + dy]) : f)), 0.035)) { if (d.length + s.length > 7700) { sale(d); d = ''; } d += s; } if (d) sale(d);
  };
  const l = {
    capas, echa, r,
    /** Corre hacia abajo (o arriba) todo lo que se pinte después. */
    corre: (v: number) => { dy = v; return l; },
    /** Vetas del pulido: el engobe no queda liso. */
    vetas: (color: string, k = 26, x0 = -30, y0 = -28, x1 = 30, y1 = 28) => { echa('Vetas del pulido', color, Array.from({ length: k }, () => { const x = r(x0, x1 - 8), y = r(y0, y1), w = r(7, 20), h = r(0.12, 0.34); return contorno([[x, y, 1], [x + w * 0.4, y - h + r(-0.2, 0.2)], [Math.min(x1, x + w), y + r(-0.3, 0.3), 1], [x + w * 0.5, y + h]], false, 3); })); return l; },
    /** Un trazo de chujchero: entra gordo y sale en punta. `punta` = cuánto queda del ancho al entrar y al salir. */
    trazo: (pts: readonly Nodo[], w: number, punta: readonly [number, number] = [0.75, 0.3], fino = 5): Pt[] => {
      const c = contorno(pts, true, fino), k = c.length, iz: Pt[] = [], de: Pt[] = [];
      const largo = [0]; for (let i = 1; i < k; i++) largo.push(largo[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const L = largo[k - 1] || 1;
      c.forEach(([x, y], i) => { const [a, b] = c[Math.max(0, i - 1)], [u, v] = c[Math.min(k - 1, i + 1)], m = Math.hypot(u - a, v - b) || 1, s = largo[i], q = L - s;
        const g = (w / 2) * Math.min(1, punta[0] + s / (w * 2.2), punta[1] + q / (w * 3.4)) * r(0.9, 1.1), nx = -(v - b) / m, ny = (u - a) / m; iz.push([x + nx * g, y + ny * g]); de.push([x - nx * g, y - ny * g]); });
      const tapa = (i: number, j: number, p: number): Pt[] => { const [x, y] = c[i], [a, b] = c[j], m = Math.hypot(x - a, y - b) || 1; return [[x + ((x - a) / m) * w * 0.36 * p, y + ((y - b) / m) * w * 0.36 * p]]; };
      return [...iz, ...tapa(k - 1, k - 2, punta[1]), ...de.reverse(), ...tapa(0, 1, punta[0])];
    },
    /** Quingo: `k` líneas paralelas que suben y bajan. `onda` redonda = río; de punta = cerro. */
    quingo: (x0: number, x1: number, y: number, paso: number, alto: number, o: { k?: number; aire?: number; w?: number; onda?: boolean; fase?: number } = {}): Pt[][] => {
      const { k = 3, aire = 1, w = 0.5, onda = false, fase = 0 } = o, q = Math.round((x1 - x0) / paso) * 2;
      return Array.from({ length: k }, (_, j) => l.trazo(Array.from({ length: q + 1 }, (_, i): Nodo => { const p: Pt = [x0 + (i * paso) / 2, y + j * aire + ((i + fase) % 2 ? -alto / 2 : alto / 2) + r(-0.12, 0.12)]; return onda ? p : [...p, 1]; }), w, [0.9, 0.7], onda ? 5 : 3));
    },
    /** Mancha llena: el borde tiembla apenas, como pintado a pulso. */
    mancha: (pts: readonly Nodo[], fino = 5, pulso = 0.05): Pt[] => contorno(pts, false, fino).map(([x, y]): Pt => [x + r(-pulso, pulso), y + r(-pulso, pulso)]),
    punto: (x: number, y: number, s: number, ry = s): Pt[] => Array.from({ length: 11 }, (_, i): Pt => [x + Math.cos((i / 11) * 6.2832) * s * r(0.9, 1.1), y + Math.sin((i / 11) * 6.2832) * ry * r(0.9, 1.1)]),
    /** Voluta dentada: el roleo con dientes hacia afuera que corre por la panza de las vasijas; aquí es también el brote enrollado del helecho. */
    voluta: (x: number, y: number, s: number, giro: number, lado: 1 | -1 = 1, vueltas = 0.8, dientes = 9): { lleno: Pt[]; punto: Pt[] } => {
      const f: Pt[] = [], den: Pt[] = [], N = dientes * 2;
      for (let i = 0; i <= N; i++) { const t = i / N, a = giro + lado * t * vueltas * 6.2832, R = s * (1 - 0.16 * t) * (i % 2 ? 1.0 : 0.74), q = s * (0.6 - 0.16 * t) * (i === 0 || i === N ? 1.1 : 1) * (1 - 0.35 * Math.sin(t * Math.PI)); f.push([x + Math.cos(a) * R, y + Math.sin(a) * R]); den.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
      return { lleno: [...f, ...den.reverse()], punto: l.punto(x, y, s * 0.17) };
    },
    /** Hoja dentada: el contorno liso se recorre y se le sacan dientes hacia la punta. */
    dentada: (pts: readonly Nodo[], paso: number, diente: number): Pt[] => {
      const c = derecho(contorno(pts, false, 8)), out: Pt[] = []; let s = 0, d = false;
      c.forEach((p, i) => { const q = c[(i + 1) % c.length], m = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; s += m; if (!i) out.push(p); if (s >= paso) { s = 0; d = !d; const k = d ? diente : -diente * 0.15; out.push([q[0] + ((q[1] - p[1]) / m) * k, q[1] - ((q[0] - p[0]) / m) * k]); } }); return out;
    },
    /** Contorno de pelo: mechones de largo desparejo que caen, no una corona de dientes. */
    pelaje: (pts: readonly Nodo[], paso: number, largo: number, caida = 0.7): Pt[] => {
      const c = derecho(contorno(pts, false, 10)), out: Pt[] = []; let s = 0;
      c.forEach((p, i) => { const q = c[(i + 1) % c.length], m = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; s += m; if (s < paso) return; s = 0; const k = largo * r(0.35, 1.15), nx = (q[1] - p[1]) / m, ny = -(q[0] - p[0]) / m; out.push(q, [q[0] + nx * k + r(-0.1, 0.1), q[1] + ny * k * 0.7 + caida * k]); }); return out;
    },
    /** El nombre, en quingos: la A es un cerro con otro adentro y la O, el rombo con su punto. */
    nombre: (y: number, alto: number, tinta: string, dentro: string) => {
      const g = alto * 0.2, s = alto, T: Nodo[][] = [[[0, 0.02, 1], [0.74, 0, 1]], [[0.37, 0, 1], [0.37, 1, 1]]];
      const L: Record<string, { w: number; t: Nodo[][]; d?: Nodo[][]; p?: Pt }> = {
        T: { w: 0.74, t: T }, A: { w: 0.8, t: [[[0, 1, 1], [0.4, 0, 1], [0.8, 1, 1]]], d: [[[0.25, 0.94, 1], [0.4, 0.56, 1], [0.55, 0.94, 1]]] },
        R: { w: 0.66, t: [[[0.02, 0, 1], [0.02, 1, 1]], [[0.02, 0.02, 1], [0.62, 0.28, 1], [0.04, 0.56, 1], [0.66, 1, 1]]] }, P: { w: 0.62, t: [[[0.02, 0, 1], [0.02, 1, 1]], [[0.02, 0.02, 1], [0.64, 0.3, 1], [0.04, 0.6, 1]]] },
        O: { w: 0.86, t: [[[0.43, 0, 1], [0.86, 0.5, 1], [0.43, 1, 1], [0, 0.5, 1], [0.43, 0, 1], [0.5, 0.08, 1]]], p: [0.43, 0.5] } };
      const aire = 0.3, palabra = 'TARAPOTO', ancho = [...palabra].reduce((a, c) => a + L[c].w + aire, -aire) * s; let x = -ancho / 2; const a: Pt[][] = [], b: Pt[][] = [];
      for (const c of palabra) { const { w, t, d = [], p } = L[c], pon = (q: Nodo): Nodo => [x + q[0] * s, y + (q[1] - 0.5) * s, 1]; for (const q of t) a.push(l.trazo(q.map(pon), g, [1, 0.85], 3)); for (const q of d) b.push(l.trazo(q.map(pon), g * 0.5, [1, 0.8], 3)); if (p) b.push(l.punto(x + p[0] * s, y, g * 0.55)); x += (w + aire) * s; }
      echa('Tarapoto', tinta, a); echa('Tarapoto, adentro', dentro, b); return l;
    },
  };
  return l;
};
