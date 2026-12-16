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
import { bg, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE as ROTULO, TITULO } from '../../rotulo';
import { capa, n, trazo, type Nodo, type Pt } from './_dibujo';
import { contornoFoto, foto, frase, type Pieza } from './_marco';
import { curva, ligero, punto } from './_retablo';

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
const dentro = ([x, y]: Pt) => Math.abs(x) < 29 && Math.abs(y) < 29, d1 = (x: number) => String(Math.round(x * 10) / 10).replace(/^(-?)0\./, '$1.'), junto = (x: number, y: number) => { const b = d1(y); return d1(x) + (b[0] === '-' ? b : ` ${b}`); };
/** Filas derechas: `u` baja y `v` corre. */
export const estera: Horma = (u, v) => [v, u];

/** El mismo trazo, achicado y corrido. */
const muda = (d: string, s: number, dx: number, dy: number) => d.replace(/([a-zA-Z])([^a-zA-Z]*)/g, (_, c: string, r: string) => { const C = c.toUpperCase(), v = (r.match(/-?\d*\.?\d+/g) ?? []).map(Number), q = c === C ? 1 : 0;
  return c + v.map((x, i) => n(C === 'H' ? x * s + q * dx : C === 'V' ? x * s + q * dy : C === 'A' ? (i % 7 < 2 ? x * s : i % 7 < 5 ? x : x * s + q * (i % 7 === 5 ? dx : dy)) : x * s + q * (i % 2 ? dy : dx))).join(' '); });

export const tejedora = () => {
  let talla = 1, dx = 0, dy = 0;
  const m = new Map<string, { color: string; w: number; d: string }>();
  const suma = (nombre: string, color: string, w: number, d: string) => { let k = nombre, i = 1; while (m.has(k) && m.get(k)!.d.length + d.length > 7600) k = `${nombre} ${++i}`; const c = m.get(k) ?? { color, w, d: '' }; c.d += d; m.set(k, c); };
  // las puntadas se escriben una desde donde terminó la otra, en décimas
  const fin = new Map<string, Pt>(), q10 = (x: number) => Math.round(x * 10), resta = (a: Pt, b: Pt) => junto((q10(a[0]) - q10(b[0])) / 10, (q10(a[1]) - q10(b[1])) / 10);
  const puntada = (nombre: string, color: string, w: number, p: Pt, c: Pt, r: Pt) => { const x = m.get(nombre), f = x && x.d.length < 7500 ? fin.get(nombre) : undefined;
    suma(nombre, color, w, (f ? `m${resta(p, f)}` : `M${junto(p[0], p[1])}`) + (Math.hypot(2 * c[0] - p[0] - r[0], 2 * c[1] - p[1] - r[1]) < 0.12 ? `l${resta(r, p)}` : `q${junto(2 * c[0] - (3 * p[0] + r[0]) / 2, 2 * c[1] - (3 * p[1] + r[1]) / 2)} ${resta(r, p)}`)); if (x && !f) fin.delete(nombre); else fin.set(nombre, r); };
  const puesto = (d: string) => talla === 1 && !dx && !dy ? d : muda(d, talla, dx, dy), ancho = (w: number) => Math.round(w * talla * 100) / 100;
  const t = {
    /** Lo que sigue se achica y se corre. */
    lleva: (s: number, x = 0, y = 0) => { talla = s; dx = x; dy = y; return t; },
    /** Masa de color debajo del tejido: lo que se ve entre fibra y fibra. */
    fondo: (nombre: string, color: string, ...d: string[]) => { for (const q of d) suma(nombre, color, 0, ligero(puesto(q))); return t; },
    raya: (nombre: string, color: string, w: number, ...d: string[]) => { for (const q of d) suma(nombre, color, ancho(w), ligero(puesto(q))); return t; },
    /** Un paño: filas de `u0` a `u1` cada `paso`; varillas de `v0` a `v1` cada `va`. `tinte(u, v, x, y)` da el color o nada. */
    pano: (grupo: string, h0: Horma, [u0, u1, paso]: readonly [number, number, number], [v0, v1, va]: readonly [number, number, number], tinte: (u: number, v: number, x: number, y: number, i: number, j: number) => Tinte | null, { varilla = '', grueso = 0.9, largo = 0.8, gv = 0 }: { varilla?: string; grueso?: number; largo?: number; gv?: number } = {}) => {
      const h: Horma = (u, v) => { const [x, y] = h0(u, v); return [x * talla + dx, y * talla + dy]; };
      const filas = Math.max(1, Math.round((u1 - u0) / paso)), du = (u1 - u0) / filas, cols = Math.max(1, Math.round((v1 - v0) / va)), dv = (v1 - v0) / cols, vuelta = Math.abs(v1 - v0) >= 360;
      const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]), um = (u0 + u1) / 2, vm = (v0 + v1) / 2, w = Math.round(dist(h(um - du / 2, vm), h(um + du / 2, vm)) * grueso * 100) / 100;
      if (varilla) for (let j = 0; j < cols + (vuelta ? 0 : 1); j++) { const v = v0 + j * dv, us = Array.from({ length: 25 }, (_, i) => u0 + ((u1 - u0) * i) / 24).filter((u) => dentro(h(u, v))); if (us.length < 2) continue; const a = h(us[0], v), c = h(us[us.length - 1], v), b = h((us[0] + us[us.length - 1]) / 2, v); suma(`${grupo}, varillas`, varilla, gv || Math.min(0.5, w * 0.5), ligero(`M${n(a[0])} ${n(a[1])}Q${n(2 * b[0] - (a[0] + c[0]) / 2)} ${n(2 * b[1] - (a[1] + c[1]) / 2)} ${n(c[0])} ${n(c[1])}`)); }
      for (let i = 0; i < filas; i++) { const u = u0 + (i + 0.5) * du;
        for (let j = i % 2; j <= cols; j += 2) { // la fibra pasa por encima de la varilla `j`; por debajo de la que sigue no se ve
          if (vuelta && j >= cols) continue; const v = v0 + j * dv, p0 = dist(h(u, v), h(u, v + dv)) || 1, medio = Math.max(0.02, largo - w / 2 / p0) * dv, A = vuelta ? v - medio : Math.max(v0 - (w * 0.1 / p0) * dv, v - medio), B = vuelta ? v + medio : Math.min(v1 + (w * 0.1 / p0) * dv, v + medio);
          const c = h(u, (A + B) / 2), q = dentro(c) ? tinte(u, (A + B) / 2, c[0], c[1], i, j) : null; if (!q) continue;
          puntada(`${grupo}, ${NOMBRE[q]}`, FIBRA[q], w, h(u, A), c, h(u, B));
        } }
      return t;
    },
    /** Remate de ondas a lo largo de `h(u, v)`, una por varilla. */
    ondas: (grupo: string, q: Tinte, h: Horma, u: number, alto: number, [v0, v1, va]: readonly [number, number, number], w = 0.5) => { const k = Math.round((v1 - v0) / va), dv = (v1 - v0) / k; let d = ''; for (let i = 0; i < k; i++) { const a = h(u, v0 + i * dv), b = h(u + alto * 1.35, v0 + (i + 0.08) * dv), c = h(u + alto * 1.35, v0 + (i + 0.92) * dv), e = h(u, v0 + (i + 1) * dv); d += `${i ? '' : `M${n(a[0])} ${n(a[1])}`}C${[...b, ...c, ...e].map(n).join(' ')}`; } suma(`${grupo}, ondas`, FIBRA[q], ancho(w), ligero(puesto(d))); return t; },
    /** Cordón torcido: la fibra y las marcas de la torsión. */
    cordon: (grupo: string, q: Tinte, marca: string, w0: number, p0: readonly Nodo[], c0 = 1.1, orilla = true) => {
      const w = ancho(w0), cada = c0 * talla, pts = p0.map(([x, y, e]): Nodo => e ? [x * talla + dx, y * talla + dy, 1] : [x * talla + dx, y * talla + dy]);
      if (orilla) suma(`${grupo}, orilla`, FIBRA.huito, w + 0.42, ligero(curva(pts, true))); suma(`${grupo}, ${NOMBRE[q]}`, FIBRA[q], w, ligero(curva(pts, true)));
      let resto = cada / 2, d = ''; const L = muestras(pts); for (let i = 1; i < L.length; i++) { const [a, b] = [L[i - 1], L[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let s = resto; while (s <= l) { const x = a[0] + ((b[0] - a[0]) * s) / l, y = a[1] + ((b[1] - a[1]) * s) / l, u = (b[0] - a[0]) / l, v = (b[1] - a[1]) / l, g = w * 0.34; d += `M${n(x - v * g - u * g * 0.8)} ${n(y + u * g - v * g * 0.8)}L${n(x + v * g + u * g * 0.8)} ${n(y - u * g + v * g * 0.8)}`; s += cada; } resto = s - l; }
      if (d) suma(`${grupo}, torsión`, marca, Math.round(w * 20) / 100, ligero(d)); return t;
    },
    capas: (): Layer[] => [...m].filter(([, c]) => c.d).map(([k, c]) => c.w ? trazo(k, c.color, c.w, c.d) : capa(k, c.color, c.d)),
  };
  return t;
};
export type Tejedora = ReturnType<typeof tejedora>;
const muestras = (pts: readonly Nodo[]): Pt[] => { const k = pts.length, at = (i: number) => pts[Math.max(0, Math.min(k - 1, i))], tan = (i: number): Pt => at(i)[2] ? [0, 0] : [(at(i + 1)[0] - at(i - 1)[0]) / 2, (at(i + 1)[1] - at(i - 1)[1]) / 2], out: Pt[] = [];
  for (let i = 0; i < k - 1; i++) { const p = at(i), q = at(i + 1), a = tan(i), b = tan(i + 1); for (let j = 0; j < 8; j++) { const t = j / 8, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((c) => (2 * t3 - 3 * t2 + 1) * p[c as 0 | 1] + (t3 - 2 * t2 + t) * a[c] + (3 * t2 - 2 * t3) * q[c as 0 | 1] + (t3 - t2) * b[c]) as unknown as Pt); } } out.push([at(k - 1)[0], at(k - 1)[1]]); return out; };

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
/** Una línea del nombre desde `x0`, o centrada; `y` es el borde de arriba. Devuelve dónde termina. */
const letrero = (t: Tejedora, grupo: string, s: string, y: number, alto: number, aire: number, w: number, q: Tinte, marca: string, x0?: number, orilla = true, fina = 1) => {
  let x = x0 ?? -largoDe(s, alto, aire) / 2;
  for (const c of s) { const [an, ...ts] = L[c]; for (const p of ts) t.cordon(grupo, q, marca, w, p.map(([a, b, e]): Nodo => e ? [x + a * alto * fina, y + b * alto, 1] : [x + a * alto * fina, y + b * alto]), w * 2.6, orilla); x += an * alto * fina + aire; }
  return x - aire;
};
const largoDe = (s: string, alto: number, aire: number, fina = 1) => [...s].reduce((a, c) => a + L[c][0] * alto * fina + aire, -aire);

const NOCHE = '#1f1e38';
/** Estera de un solo tinte, casi del mismo tono. El paso entra justo en los 50 mm: sigue igual en la pieza de al lado. */
const lisa = (t: Tejedora, grupo: string, y0: number, y1: number, fibra: Tinte) => t.pano(grupo, estera, [y0, y1, 1.7], [-31.25, 31.25, 3.125], () => fibra, { largo: 0.76, grueso: 0.78 });
/** Lo que se repite igual en las piezas de Puerto Maldonado para que encajen en cuadrícula: en cada costado medio cesto visto desde arriba,
 *  con sus filas en rueda; arriba y abajo, la mitad de otros tres más chicos. El zócalo es una estera de huito, rematada con un cordón y
 *  ondas (catorce en 50 mm), con el nombre en un solo renglón. */
export const union = (): Layer[] => {
  const t = tejedora(), lados = [-25, 25];
  for (const x of lados) { t.fondo('Cesto de unión', FIBRA.huito, punto(x, 5.4, 4.95)); t.pano('Cesto de unión', rueda(x, 5.4), [0.95, 4.55, 1.2], [0, 360, 22.5], (u): Tinte => u > 3.4 ? 'palillo' : u > 2.2 ? 'achiote' : 'cruda', { largo: 0.84 }); t.fondo('Cesto de unión, centro', FIBRA.palillo, punto(x, 5.4, 0.72)); }
  const z = tejedora();
  z.fondo('Zócalo', NOCHE, 'M-29 12.4H29V29H-29Z'); lisa(z, 'Zócalo', 14.6, 28.9, 'huito');
  z.ondas('Zócalo', 'celeste', estera, 13.1, 1.3, [-28.5714, 28.5714, 50 / 14], 0.55);
  z.cordon('Zócalo, cordón', 'palillo', FIBRA.naranja, 0.8, [[-30, 12.75, 1], [30, 12.75, 1]], 2.5);
  for (const y of lados) for (const [x, r] of [[0, 2.15], [-5.1, 1.3], [5.1, 1.3]] as const) { z.fondo('Cestos chicos de unión', FIBRA.huito, punto(x, y, r + 0.85)); z.fondo('Cestos chicos de unión, centro', x ? FIBRA.cruda : FIBRA.achiote, punto(x, y, r * 0.46));
    const k = x ? 6 : 8, b = 180 / k; for (let i = 0; i < k; i++) { const [p, q] = [-0.62, 0.62].map((f): Pt => { const a = ((b * (2 * i + 1 + f)) * Math.PI) / 180; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }); z.raya('Cestos chicos de unión, fibra', FIBRA.palillo, 0.85, `M${p.map(n).join(' ')}A${r} ${r} 0 0 1 ${q.map(n).join(' ')}`); } }
  const l = tejedora(), H = 3, A = 0.82, Q = 0.87, hueco = 1.7, x0 = -(largoDe('PUERTO', H, A, Q) + hueco + largoDe('MALDONADO', H, A, Q)) / 2; // cabe detrás de una foto vertical
  letrero(l, `${ROTULO}, Maldonado`, 'MALDONADO', 17.1, H, A, 0.5, 'palillo', FIBRA.naranja, letrero(l, `${ROTULO}, Puerto`, 'PUERTO', 17.1, H, A, 0.5, 'cruda', FIBRA.tamshi, x0, false, Q) + hueco, false, Q);
  // en su lugar, rombos tejidos en la estera, uno cada 10 mm
  const b = tejedora();
  b.fondo(FRANJA, NOCHE, 'M-29 15.3H29V22H-29Z'); b.pano(`${FRANJA}, rombos`, estera, [15.4, 21.7, 0.9], [-30, 30, 50 / 60], (u, v): Tinte => { const a = Math.abs(((v + 105) % 10) - 5) / 5 + Math.abs(u - 18.55) / 3.2; return a < 0.36 ? 'cruda' : a < 0.72 ? 'achiote' : a < 1.06 ? 'palillo' : 'azul'; }, { largo: 0.8, grueso: 0.82 });
  return [...t.capas(), ...z.capas(), ...l.capas(), ...b.capas().map((x) => ({ ...x, hidden: true }))];
};
/** La foto con marco: dos vueltas de fibra que pasan una por encima y otra por debajo de la misma varilla, y un cordón contra la foto. */
export const conFoto = (p: Pieza): Made => {
  const t = tejedora(), filo = tejedora(), i = p !== 'derecha', d = p !== 'izquierda', arriba = p !== 'abajo', lados = [...(i ? [-1] : []), ...(d ? [1] : [])];
  const X = 19.6, Y = -17.6, vueltas = [[1.95, 'palillo', 1.25], [3.3, 'rosado', 0]] as const;
  // el paso, 2,5 mm, entra justo en los 50: la vuelta sigue en la otra mitad
  for (let q = -23; q < 24; q++) { const a = q * 1.25;
    if (arriba && !((a < -X && i) || (a > X && d))) t.raya('Marco, varillas', FIBRA.tamshi, 0.4, `M${a} ${Y - 1.3}V${Y - 3.95}`);
    if (a < -0.4 && (a > Y || !arriba)) for (const s of lados) t.raya('Marco, varillas', FIBRA.tamshi, 0.4, `M${s * (X + 1.3)} ${a}H${s * (X + 3.95)}`); }
  for (const [k, q, corre] of vueltas) { const x = X + k, y = Y - k, g = `Marco, vuelta ${q}`;
    for (let a = -30 + corre; a < 30; a += 2.5) {
      if (arriba && !((a - 0.9 < -x + 0.9 && i) || (a + 0.9 > x - 0.9 && d))) t.raya(g, FIBRA[q], 1.05, `M${a - 0.72} ${y}H${a + 0.72}`);
      if (a < -0.7 && (!arriba || a - 0.9 > y + 0.9)) for (const s of lados) t.raya(g, FIBRA[q], 1.05, `M${s * x} ${a - 0.72}V${a + 0.72}`);
    }
    if (arriba) for (const s of lados) t.raya(g, FIBRA[q], 1.05, `M${s * (x - 0.95)} ${y}Q${s * x} ${y} ${s * x} ${y + 0.95}`);
  }
  for (const c of contornoFoto(p, 0.3)) filo.cordon('Marco, filo', 'palillo', FIBRA.naranja, 0.62, c.map(([x, y]): Nodo => [x, y, 1]), 1.25);
  return { bg: bg({ a: NOCHE }), layers: [...t.capas(), ...union(), ...filo.capas(), foto(p), ...frase(p, FIBRA.cruda, NOCHE)] };
};
/** Solo el título: los dos renglones en cordón grueso sobre estera de sanipanga, y abajo el río. */
export const titulo = (): Made => {
  const t = tejedora(), l = tejedora();
  lisa(t, 'Estera', -28.5, 3.4, 'sanipanga'); t.fondo('Río', FIBRA.huito, 'M-29 4.4H29V12.6H-29Z'); t.pano('Río', onda, [4.6, 12.4, 1.2], [-30, 30, 2.5], (_u, _v, _x, _y, i): Tinte => i % 2 ? 'azul' : 'celeste', { largo: 0.8 });
  letrero(l, 'Título, Puerto', 'PUERTO', -17.8, 7.6, 2.2, 1.3, 'cruda', FIBRA.tamshi); letrero(l, TITULO, 'MALDONADO', -5.9, 4.7, 1.45, 0.92, 'palillo', FIBRA.naranja);
  return { bg: bg({ a: '#74245f' }), layers: [...t.capas(), ...l.capas().map((x) => x.name === `${TITULO}, palillo` ? { ...x, name: TITULO } : x), ...conTitulo(union())] };
};
