// Puerto Maldonado: tejido de fibra, como los cestos y abanicos del pueblo ese eja (Palma Real, Infierno y Sonene, en los ríos Madre de
// Dios y Tambopata). Su cestería, Esipi Ese Ejaja, es Patrimonio Cultural de la Nación (RVM 046-2018-VMPCIC-MC). Fuente leída: «Los
// colores del pueblo Ese Eja», CRESPIAL-UNESCO, 2024. De ahí salen las reglas; las figuras son propias y no copian ninguna pieza:
//  1. todo es trama sobre urdimbre: varillas de tamshi que se abren desde un punto y una fibra que pasa por encima de una y por debajo
//     de la siguiente; en la vuelta que sigue, al revés. La figura no lleva contorno: cambia el color de la fibra;
//  2. el tejido sigue la forma: en abanico (filas en arco), en cesto visto desde arriba (filas en rueda) o en estera (filas derechas);
//  3. el borde de un abanico se remata con ondas, la varilla que dobla y vuelve a entrar;
//  4. tintes: fibra sin teñir, palillo (amarillo), achiote (rojo anaranjado), sanipanga (morado y rosado), huito (negro azulado y, aguado,
//     celeste) y sus mezclas: huito con palillo da verde, palillo con achiote da naranja;
//  5. lo que es línea (cables, tallos, letras) es cordón de fibra torcida, cosido encima.
import type { Layer } from '../../../botones/model';
import { capa, n, trazo, type Nodo, type Pt } from './_dibujo';
import { curva, ligero } from './_retablo';

export const FIBRA = { cruda: '#ecd9ae', paja: '#d9bd85', palillo: '#f0b51f', naranja: '#e8832a', achiote: '#d13f22', rosado: '#e2659a', sanipanga: '#8e2f7c', huito: '#2b2a4c', azul: '#3159a5', celeste: '#7db4d3', verde: '#5f9a3c', monte: '#2f6440', tamshi: '#9a6a3c' } as const;
export type Tinte = keyof typeof FIBRA;
const NOMBRE: Record<Tinte, string> = { cruda: 'sin teñir', paja: 'paja', palillo: 'palillo', naranja: 'naranja', achiote: 'achiote', rosado: 'rosado', sanipanga: 'sanipanga', huito: 'huito', azul: 'huito azul', celeste: 'celeste', verde: 'verde', monte: 'verde oscuro', tamshi: 'tamshi' };

/** Lleva (fila, varilla) a un punto del dibujo. */
export type Horma = (u: number, v: number) => Pt;
/** Filas en arco o en rueda: `u` es el radio y `v` el ángulo en grados. */
export const rueda = (x: number, y: number, ex = 1, ey = 1): Horma => (u, v) => [x + Math.cos((v * Math.PI) / 180) * u * ex, y + Math.sin((v * Math.PI) / 180) * u * ey];
/** El fondo, como un abanico enorme con el mango en (0, c): `u` es la altura de la fila en el eje y `v` el ángulo en grados. */
export const abanico = (c: number): Horma => (u, v) => [Math.sin((v * Math.PI) / 180) * (c - u), c - Math.cos((v * Math.PI) / 180) * (c - u)];
/** Filas que ondulan un poco, para el agua. */
export const onda: Horma = (u, v) => [v, u + 0.3 * Math.sin(v * 0.42 + u)];
const dentro = ([x, y]: Pt) => Math.abs(x) < 29 && Math.abs(y) < 29, d1 = (x: number) => String(Math.round(x * 10) / 10).replace(/^(-?)0\./, '$1.');
/** Filas derechas: `u` baja y `v` corre. */
export const estera: Horma = (u, v) => [v, u];

export const tejedora = () => {
  const m = new Map<string, { color: string; w: number; d: string }>();
  const suma = (nombre: string, color: string, w: number, d: string) => { let k = nombre, i = 1; while (m.has(k) && m.get(k)!.d.length + d.length > 7600) k = `${nombre} ${++i}`; const c = m.get(k) ?? { color, w, d: '' }; c.d += d; m.set(k, c); };
  const t = {
    /** Masa de color debajo del tejido: lo que se ve entre fibra y fibra. */
    fondo: (nombre: string, color: string, ...d: string[]) => { for (const q of d) suma(nombre, color, 0, ligero(q)); return t; },
    raya: (nombre: string, color: string, w: number, ...d: string[]) => { for (const q of d) suma(nombre, color, w, ligero(q)); return t; },
    /** Un paño: filas de `u0` a `u1` cada `paso`; varillas de `v0` a `v1` cada `va`. `tinte(u, v, x, y)` da el color o nada. */
    pano: (grupo: string, h: Horma, [u0, u1, paso]: readonly [number, number, number], [v0, v1, va]: readonly [number, number, number], tinte: (u: number, v: number, x: number, y: number, i: number, j: number) => Tinte | null, { varilla = '', grueso = 0.9, largo = 0.8, gv = 0 }: { varilla?: string; grueso?: number; largo?: number; gv?: number } = {}) => {
      const filas = Math.max(1, Math.round((u1 - u0) / paso)), du = (u1 - u0) / filas, cols = Math.max(1, Math.round((v1 - v0) / va)), dv = (v1 - v0) / cols, vuelta = Math.abs(v1 - v0) >= 360;
      const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]), um = (u0 + u1) / 2, vm = (v0 + v1) / 2, w = Math.round(dist(h(um - du / 2, vm), h(um + du / 2, vm)) * grueso * 100) / 100;
      if (varilla) for (let j = 0; j < cols + (vuelta ? 0 : 1); j++) { const v = v0 + j * dv, us = Array.from({ length: 25 }, (_, i) => u0 + ((u1 - u0) * i) / 24).filter((u) => dentro(h(u, v))); if (us.length < 2) continue; const a = h(us[0], v), c = h(us[us.length - 1], v), b = h((us[0] + us[us.length - 1]) / 2, v); suma(`${grupo}, varillas`, varilla, gv || Math.min(0.5, w * 0.5), ligero(`M${n(a[0])} ${n(a[1])}Q${n(2 * b[0] - (a[0] + c[0]) / 2)} ${n(2 * b[1] - (a[1] + c[1]) / 2)} ${n(c[0])} ${n(c[1])}`)); }
      for (let i = 0; i < filas; i++) { const u = u0 + (i + 0.5) * du;
        for (let j = i % 2; j <= cols; j += 2) { // la fibra pasa por encima de la varilla `j`; por debajo de la que sigue no se ve
          if (vuelta && j >= cols) continue; const v = v0 + j * dv, p0 = dist(h(u, v), h(u, v + dv)) || 1, medio = Math.max(0.02, largo - w / 2 / p0) * dv, A = vuelta ? v - medio : Math.max(v0 - (w * 0.1 / p0) * dv, v - medio), B = vuelta ? v + medio : Math.min(v1 + (w * 0.1 / p0) * dv, v + medio);
          const c = h(u, (A + B) / 2), q = dentro(c) ? tinte(u, (A + B) / 2, c[0], c[1], i, j) : null; if (!q) continue;
          const p = h(u, A), r = h(u, B); suma(`${grupo}, ${NOMBRE[q]}`, FIBRA[q], w, `M${n(p[0])} ${n(p[1])}` + (Math.hypot(2 * c[0] - p[0] - r[0], 2 * c[1] - p[1] - r[1]) < 0.12 ? `l${d1(r[0] - p[0])} ${d1(r[1] - p[1])}` : `q${d1(2 * c[0] - (3 * p[0] + r[0]) / 2)} ${d1(2 * c[1] - (3 * p[1] + r[1]) / 2)} ${d1(r[0] - p[0])} ${d1(r[1] - p[1])}`));
        } }
      return t;
    },
    /** Remate de ondas a lo largo de `h(u, v)`, una por varilla. */
    ondas: (grupo: string, q: Tinte, h: Horma, u: number, alto: number, [v0, v1, va]: readonly [number, number, number], w = 0.5) => { const k = Math.round((v1 - v0) / va), dv = (v1 - v0) / k; let d = ''; for (let i = 0; i < k; i++) { const a = h(u, v0 + i * dv), b = h(u + alto * 1.35, v0 + (i + 0.08) * dv), c = h(u + alto * 1.35, v0 + (i + 0.92) * dv), e = h(u, v0 + (i + 1) * dv); d += `${i ? '' : `M${n(a[0])} ${n(a[1])}`}C${[...b, ...c, ...e].map(n).join(' ')}`; } suma(`${grupo}, ondas`, FIBRA[q], w, ligero(d)); return t; },
    /** Cordón torcido: la fibra y las marcas de la torsión. */
    cordon: (grupo: string, q: Tinte, marca: string, w: number, pts: readonly Nodo[], cada = 1.1) => {
      suma(`${grupo}, orilla`, FIBRA.huito, w + 0.42, ligero(curva(pts, true))); suma(`${grupo}, ${NOMBRE[q]}`, FIBRA[q], w, ligero(curva(pts, true)));
      let resto = cada / 2, d = ''; const L = muestras(pts); for (let i = 1; i < L.length; i++) { const [a, b] = [L[i - 1], L[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let s = resto; while (s <= l) { const x = a[0] + ((b[0] - a[0]) * s) / l, y = a[1] + ((b[1] - a[1]) * s) / l, u = (b[0] - a[0]) / l, v = (b[1] - a[1]) / l, g = w * 0.34; d += `M${n(x - v * g - u * g * 0.8)} ${n(y + u * g - v * g * 0.8)}L${n(x + v * g + u * g * 0.8)} ${n(y - u * g + v * g * 0.8)}`; s += cada; } resto = s - l; }
      if (d) suma(`${grupo}, torsión`, marca, w * 0.2, ligero(d)); return t;
    },
    capas: (): Layer[] => [...m].filter(([, c]) => c.d).map(([k, c]) => c.w ? trazo(k, c.color, c.w, c.d) : capa(k, c.color, c.d)),
  };
  return t;
};
export type Tejedora = ReturnType<typeof tejedora>;
const muestras = (pts: readonly Nodo[]): Pt[] => { const k = pts.length, at = (i: number) => pts[Math.max(0, Math.min(k - 1, i))], tan = (i: number): Pt => at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) / 2, (at(i + 1)[1] - at(i - 1)[1]) / 2], out: Pt[] = [];
  for (let i = 0; i < k - 1; i++) { const p = at(i), q = at(i + 1), a = tan(i), b = tan(i + 1); for (let j = 0; j < 8; j++) { const t = j / 8, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((c) => (2 * t3 - 3 * t2 + 1) * p[c as 0 | 1] + (t3 - 2 * t2 + t) * a[c] + (3 * t2 - 2 * t3) * q[c as 0 | 1] + (t3 - t2) * b[c]) as unknown as Pt); } } out.push([at(k - 1)[0], at(k - 1)[1]]); return out; };

/** Franja lisa para el nombre: tejido apretado de un solo tinte, casi del mismo tono. `libre` deja sin hebras la esquina de arriba a la izquierda, para el texto. */
export const franja = (t: Tejedora, y0: number, y1: number, base: string, fibra: Tinte, libre = false) => { t.fondo('Franja', base, `M-28 ${y0}H28V${y1}H-28Z`); t.pano('Franja', estera, [y0, y1, 1.3], [-28, 28, 2.15], (_u, _v, x, y) => libre && ((x < -7.4 && y < -19.8) || x < -19.4) ? null : fibra, { largo: 0.72, grueso: 0.8 }); };

/** Letras de cordón, en un cuadro de alto 1. */
const L: Record<string, [ancho: number, ...Nodo[][]]> = {
  A: [0.72, [[0, 1, 1], [0.36, 0, 1], [0.72, 1, 1]], [[0.15, 0.66, 1], [0.57, 0.66, 1]]],
  D: [0.66, [[0, 0, 1], [0, 1, 1], [0.26, 1], [0.58, 0.82], [0.66, 0.5], [0.58, 0.18], [0.26, 0], [0, 0, 1]]],
  E: [0.54, [[0.54, 0, 1], [0, 0, 1], [0, 1, 1], [0.54, 1, 1]], [[0, 0.49, 1], [0.45, 0.49, 1]]],
  L: [0.52, [[0, 0, 1], [0, 1, 1], [0.52, 1, 1]]],
  M: [0.86, [[0, 1, 1], [0.06, 0, 1], [0.43, 0.66, 1], [0.8, 0, 1], [0.86, 1, 1]]],
  N: [0.66, [[0, 1, 1], [0, 0, 1], [0.66, 1, 1], [0.66, 0, 1]]],
  O: [0.74, [[0.37, 0], [0.08, 0.16], [0, 0.5], [0.08, 0.84], [0.37, 1], [0.66, 0.84], [0.74, 0.5], [0.66, 0.16], [0.37, 0]]],
  P: [0.6, [[0, 1, 1], [0, 0, 1], [0.34, 0.01], [0.6, 0.28], [0.34, 0.55], [0, 0.55, 1]]],
  R: [0.62, [[0, 1, 1], [0, 0, 1], [0.34, 0.01], [0.6, 0.28], [0.34, 0.55], [0, 0.55, 1]], [[0.3, 0.55, 1], [0.62, 1, 1]]],
  T: [0.64, [[0, 0, 1], [0.64, 0, 1]], [[0.32, 0, 1], [0.32, 1, 1]]],
  U: [0.66, [[0, 0, 1], [0, 0.62], [0.1, 0.92], [0.33, 1], [0.56, 0.92], [0.66, 0.62], [0.66, 0, 1]]],
};
/** Una línea del nombre, centrada; `y` es el borde de arriba. */
export const letrero = (t: Tejedora, s: string, y: number, alto: number, aire: number, w: number, q: Tinte, marca: string, cx = 0) => {
  let x = cx - [...s].reduce((a, c) => a + L[c][0] * alto + aire, -aire) / 2;
  for (const c of s) { const [an, ...ts] = L[c]; for (const p of ts) t.cordon(s, q, marca, w, p.map(([a, b, e]): Nodo => e ? [x + a * alto, y + b * alto, 1] : [x + a * alto, y + b * alto]), w * 1.25); x += an * alto + aire; }
};
