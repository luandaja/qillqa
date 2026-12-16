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
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { contornoFoto, foto, frase, type Pieza } from './_marco';
import { CAJA, escribe } from './_azulejo';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

export const E = { blanco: '#f4ead4', negro: '#2b1a16', pardo: '#6b3c2a', rojo: '#b23a25', naranja: '#d8663a', tierra: '#e2a548', miel: '#eab966' } as const;

const derecho = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0) < 0 ? [...f].reverse() : [...f];
export const lleva = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1, espejo = false): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u0, v, e]): Nodo => { const u = espejo ? -u0 : u0, X = x + u * c - v * q, Y = y + u * q + v * c; return e ? [X, Y, 1] : [X, Y]; }); };
export const caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

export const barro = (semilla: number) => {
  const r = azar(semilla), capas: Layer[] = [], usados = new Map<string, number>(); let pon = (p: Pt): Pt => p;
  const echa = (name: string, fill: string, fs: readonly (readonly Pt[])[]) => {
    const sale = (d: string) => { const k = (usados.get(name) ?? 0) + 1; usados.set(name, k); capas.push(drawing(d, [CAJA, CAJA], { name: k > 1 ? `${name} ${k}` : name, w: 56, h: 56, fill } as Partial<ShapeLayer>)); };
    let d = ''; for (const s of escribe(fs.map((f) => derecho(f.map(pon))), 0.035)) { if (d.length + s.length > 7700) { sale(d); d = ''; } d += s; } if (d) sale(d);
  };
  const l = {
    capas, echa, r,
    /** Encoge (`s` a lo ancho, `sy` a lo alto) y corre todo lo que se pinte después. */
    acomoda: (s: number, dx: number, dy: number, sy = s) => { pon = ([x, y]) => [x * s + dx, y * sy + dy]; return l; },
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
    /** Letras en quingos: la A es un cerro con otro adentro y la O, el rombo con su punto. `ancho` estira el renglón a esa medida. */
    letras: (capa: string, palabra: string, y: number, alto: number, tinta: string, dentro: string, { g = alto * 0.2, aire = 0.3, ancho = 0 } = {}) => {
      const T: Nodo[][] = [[[0, 0.02, 1], [0.74, 0, 1]], [[0.37, 0, 1], [0.37, 1, 1]]];
      const L: Record<string, { w: number; t: Nodo[][]; d?: Nodo[][]; p?: Pt }> = {
        T: { w: 0.74, t: T }, A: { w: 0.8, t: [[[0, 1, 1], [0.4, 0, 1], [0.8, 1, 1]]], d: [[[0.25, 0.94, 1], [0.4, 0.56, 1], [0.55, 0.94, 1]]] },
        R: { w: 0.66, t: [[[0.02, 0, 1], [0.02, 1, 1]], [[0.02, 0.02, 1], [0.62, 0.28, 1], [0.04, 0.56, 1], [0.66, 1, 1]]] }, P: { w: 0.62, t: [[[0.02, 0, 1], [0.02, 1, 1]], [[0.02, 0.02, 1], [0.64, 0.3, 1], [0.04, 0.6, 1]]] },
        O: { w: 0.86, t: [[[0.43, 0, 1], [0.86, 0.5, 1], [0.43, 1, 1], [0, 0.5, 1], [0.43, 0, 1], [0.5, 0.08, 1]]], p: [0.43, 0.5] } };
      const todo = [...palabra].reduce((a, c) => a + L[c].w + aire, -aire), s = ancho ? (ancho - g) / todo : alto; let x = (-todo * s) / 2; const a: Pt[][] = [], b: Pt[][] = [];
      for (const c of palabra) { const { w, t, d = [], p } = L[c], en = (q: Nodo): Nodo => [x + q[0] * s, y + (q[1] - 0.5) * alto, 1]; for (const q of t) a.push(l.trazo(q.map(en), g, [1, 0.85], 3)); for (const q of d) b.push(l.trazo(q.map(en), g * 0.5, [1, 0.8], 3)); if (p) b.push(l.punto(x + p[0] * s, y, g * 0.55)); x += (w + aire) * s; }
      echa(capa, tinta, a); echa(`${capa}, adentro`, dentro, b); return l;
    },
  };
  return l;
};

const sube = (f: readonly Pt[]): Pt[][] => [-25, 25].map((y) => f.map(([a, b]): Pt => [a, y + b]));
/** Quingo de lado a lado que se repite cada 50 mm: el grueso tiembla, pero igual en los dos cortes. */
const correa = (y: number, paso: number, alto: number, w: number): Pt[] => {
  const xs = Array.from({ length: Math.round(116 / paso) + 1 }, (_, i) => -29 - ((-29 % (paso / 2)) + 0) - paso / 2 + (i * paso) / 2).filter((x) => x < 30), q = (x: number, s: number): Pt => [x, y + (Math.round((x * 2) / paso) % 2 ? alto / 2 : -alto / 2) + s * (w / 2) * (1 + 0.14 * Math.sin((x * 6.2832 * 7) / 50))];
  return [...xs.map((x) => q(x, -1)), ...xs.reverse().map((x) => q(x, 1))];
};
/** Cápsula de sacha inchi, de cuatro celdas, con las puntas en diagonal: el corte pasa entre celda y celda. */
const capsula = (R: number): Nodo[] => [45, 135, 225, 315].flatMap((g): Nodo[] => lleva([[-R * 0.29, -R * 0.6], [0, -R, 1], [R * 0.29, -R * 0.6], [R * 0.23, -R * 0.23, 1]], 0, 0, g));
/** Cerro de quingos, uno dentro de otro, parado en el zócalo, en cada `xs`. */
const cerros = (l: ReturnType<typeof barro>, nombre: string, xs: readonly number[]) => {
  const en = (f: readonly Pt[]) => xs.map((x) => f.map(([a, b]): Pt => [x + a, b])), pico = (k: number, w: number) => en(l.trazo([[-5.6 * k, 12.6, 1], [0, 12.6 - 12 * k, 1], [5.6 * k, 12.6, 1]], w, [1, 1], 5));
  l.echa(`${nombre}, filo`, E.blanco, en([[-6.6, 12.6], [-0.45, -0.7], [0.45, -0.7], [6.6, 12.6]])); l.echa(nombre, E.negro, en([[-5.6, 12.6], [0, 0.6], [5.6, 12.6]]));
  l.echa(`${nombre}, quingos`, E.naranja, pico(0.73, 0.8)); l.echa(`${nombre}, quingo claro`, E.tierra, pico(0.47, 0.7)); l.echa(`${nombre}, corazón`, E.blanco, en([[-1.2, 12.6], [0, 9.8], [1.2, 12.6]]));
};

/** Roleo: el tallo que corre por la panza de la vasija y se enrolla, con dientes en el lomo. `g` espeja. */
const roleo = (l: ReturnType<typeof barro>, cola: number, g: 1 | -1 = 1): Pt[][] => {
  const en = (a: number, r: number): Pt => [g * Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r], vuelta = Array.from({ length: 12 }, (_, i): Nodo => [...en(165 + i * 39, 2.35 - i * 0.165)]);
  return [l.trazo([[-g * cola, 2.5], [-g * (cola + 3.4) / 2, 2.75], [-g * 2.75, 1.75], ...vuelta], 0.85, [0.4, 0.9], 4), ...[178, 200, 222, 244, 266, 288, 310, 332].map((a): Pt[] => [en(a - 10, 2.45), en(a + 7, 3.2), en(a + 11, 2.45)])];
};

/** Lo que se repite igual en las piezas de Tarapoto para que encajen en cuadrícula: en cada costado, medio cerro de quingos, uno dentro de
 *  otro; abajo, la base negra de la vasija con su quingo (una punta cada 5 mm) y el nombre a la misma altura; arriba y abajo, media
 *  cápsula de sacha inchi. La otra mitad está en la pieza vecina. */
export const union = (): Layer[] => {
  const l = barro(1); cerros(l, 'Cerro de unión', [-25, 25]);
  l.echa('Zócalo', E.negro, [caja(-29, 12.4, 29, 29)]); l.echa('Zócalo, filo', E.blanco, [caja(-29, 11.9, 29, 12.7)]);
  l.echa('Zócalo, quingo', E.naranja, [correa(14.2, 2.5, 1.1, 0.75)]);
  l.echa('Cápsula de unión, filo', E.blanco, sube(contorno(capsula(5.2), false, 5))); l.echa('Cápsula de unión', E.negro, sube(contorno(capsula(4.4), false, 5)));
  l.echa('Cápsula de unión, celdas', E.naranja, [45, 135, 225, 315].flatMap((g) => sube(contorno(lleva([[0, -1, 1], [0.85, -2.2], [0, -3.8, 1], [-0.85, -2.2]], 0, 0, g), false, 4))));
  l.letras(NOMBRE, 'TARAPOTO', 18.5, 3.9, E.blanco, E.tierra);
  // en su lugar, el tallo de roleos, cinco por pieza
  const b = barro(3);
  const xs = [-30, -20, -10, 0, 10, 20, 30], fila = (f: readonly Pt[]) => xs.map((x) => f.map(([a, c]): Pt => [x + a * 0.84, 18.15 + c * 0.84]));
  b.echa(`${FRANJA}, roleos`, E.naranja, roleo(b, 8).flatMap(fila));
  b.echa(`${FRANJA}, rombos`, E.blanco, xs.map((x): Pt[] => [[x + 4.6, 16.5], [x + 5.2, 17.4], [x + 4.6, 18.3], [x + 4, 17.4]]));
  return [...l.capas, ...b.capas.map((x) => ({ ...x, hidden: true }))];
};

/** Un quingo alrededor de la foto, a `k` mm: una punta cada 5 mm, que sigue igual en la otra mitad. */
const quingoFoto = (p: Pieza, k: number, w: number): Pt[][] => {
  const A = 0.6, X = 19.6 + k, Y = -17.6 - k, i = p !== 'derecha', d = p !== 'izquierda', fin = p === 'arriba' ? 30 : 12.3, l = barro(5);
  const techo: Nodo[] = Array.from({ length: 25 }, (_, j) => j - 12).filter((j) => (j > -9 || !i) && (j < 9 || !d)).map((j): Nodo => [j * 2.5, Y + (j % 2 ? A : -A), 1]);
  const baja = (s: 1 | -1): Nodo[] => Array.from({ length: 24 }, (_, j) => j - (p === 'abajo' ? 5 : 0)).map((j): Nodo => [s * (X + (j % 2 ? -A : A)), -17.5 + j * 2.5, 1]).filter(([, y]) => y < fin);
  const esquina = (s: 1 | -1): Nodo => [s * (X - A * 0.7), Y + A * 0.7, 1];
  if (p === 'abajo') return [l.trazo(baja(-1), w, [1, 1], 2), l.trazo(baja(1), w, [1, 1], 2)];
  return [l.trazo([...(i ? [...baja(-1).reverse(), esquina(-1)] : []), ...techo, ...(d ? [esquina(1), ...baja(1)] : [])], w, [1, 1], 2)];
};
/** La foto con marco: el borde blanco de la kallana con sus quingos de a tres. */
export const conFoto = (p: Pieza): Made => {
  const l = barro(7), filo = barro(9);
  l.echa('Marco, quingos', E.negro, [...quingoFoto(p, 1.5, 0.5), ...quingoFoto(p, 3.9, 0.5)]); l.echa('Marco, quingo rojo', E.rojo, quingoFoto(p, 2.7, 0.75));
  filo.echa('Marco, filo', E.negro, contornoFoto(p, 0.2).map((t) => filo.trazo(t.map(([x, y]): Nodo => [x, y === 12.05 ? 11.7 : y, 1]), 0.6, [1, 1], 2)));
  return { bg: bg({ a: E.blanco }), layers: [...l.capas, ...union(), ...filo.capas, foto(p), ...frase(p, E.negro, E.blanco)] };
};
/** Solo el título: la ciudad de lado a lado, como faja de la vasija, entre roleos y la fila de cerros. En un renglón, porque partida dice otra cosa. */
export const titulo = (): Made => {
  const l = barro(31); l.vetas('#bd4730', 24, -30, -28, 30, 12);
  l.echa('Roleos', E.tierra, ([1, -1] as const).flatMap((g) => roleo(l, 8.4, g).map((f) => f.map(([a, b]): Pt => [a - g * 11.4, b - 19.3]))));
  l.letras(TITULO, 'TARAPOTO', -8.2, 11.4, E.blanco, E.tierra, { g: 1.5, aire: 0.37, ancho: 43.6 });
  cerros(l, 'Cerro', [-12.5, 0, 12.5]);
  return { bg: bg({ a: E.rojo }), layers: [...l.capas, ...conTitulo(union())] };
};
