// Pucallpa: parqué. La ciudad vive de la madera: aserraderos, carpinterías y fábricas de parqué que trabajan capirona, estoraque,
// pumaquiro, shihuahuaco, quinilla y tahuarí. Aquí nada se pinta: cada pedazo es una tablilla cortada a la medida y encajada.
//  1. el color es el de la especie (manual de 64 maderas amazónicas del ITP, con muestras de Ucayali): marupá blanco cremoso,
//     capirona blanco amarillento, caoba y shihuahuaco marrón rojizo, pumaquiro rojo, estoraque rojo oscuro, tahuarí marrón amarillento;
//  2. la veta se elige: corte tangencial, «arcos superpuestos»; corte radial, líneas seguidas; corte transversal, anillos;
//  3. no hay contorno ni sombra: entre pieza y pieza solo queda la junta; el bulto sale de cambiar de madera o de girar la veta;
//  4. una forma curva se lamina: listones doblados que corren de punta a punta;
//  5. el suelo va armado como un piso (espina, cesto, escalera, tablas) y el nombre es marupá embutido en shihuahuaco.
// No se usa kené shipibo-konibo, aunque es lo que más se asocia con la ciudad: los juristas y artistas consultados piden
// consentimiento de la comunidad, mención y parte del beneficio (El Peruano, suplemento Jurídica, «Kené y derechos colectivos»;
// es una propuesta, no ley). Si se quiere kené, lo suyo es encargárselo a una artista shipibo-konibo.
import type { Layer } from '../../../botones/model';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';
import { curva, lienzo, ligero } from './_retablo';

/** Cada especie: [madera, veta]. */
export const MADERA = {
  marupa: ['#f4e6c3', '#d9c08a'], capirona: ['#e6c78c', '#c49a58'], amarillo: ['#dc9f35', '#b3731f'], cedro: ['#dc9777', '#b86d4d'], caoba: ['#a9562f', '#7d3719'],
  pumaquiro: ['#c24a2a', '#94301a'], estoraque: ['#7c2a20', '#561510'], tahuari: ['#8d7a3a', '#675621'], tahuariOscuro: ['#64562a', '#463a17'], quinilla: ['#613325', '#82493a'], shihuahuaco: ['#4a2618', '#68392a'],
} as const;
export type Especie = keyof typeof MADERA;
const JUNTA = '#24100b';

/** Cómo corre la veta: `recta` (radial), `arco` (tangencial), `anillo` (transversal, desde un centro) o `guia` (curvas dadas). `g` en grados. */
export type Veta = { tipo: 'recta' | 'arco'; g: number; paso?: number; agudo?: number } | { tipo: 'anillo'; x: number; y: number; paso?: number } | { tipo: 'guia'; curvas: readonly (readonly Pt[])[] } | null;

const dentro = (x: number, y: number, f: readonly Pt[]) => { let si = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [c, d] = f[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) si = !si; } return si; };
/** Los tramos de una curva que caen dentro de la pieza, hasta su borde. */
const recorta = (c: readonly Pt[], f: readonly Pt[]): Pt[][] => {
  const out: Pt[][] = []; let t: Pt[] = [];
  const corte = (a: Pt, b: Pt): Pt => { let p = a, q = b; for (let i = 0; i < 7; i++) { const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (dentro(m[0], m[1], f)) p = m; else q = m; } return p; };
  c.forEach((p, i) => { const si = dentro(p[0], p[1], f); if (si) { if (!t.length && i) t.push(corte(p, c[i - 1])); t.push(p); } else if (t.length) { t.push(corte(c[i - 1], p)); out.push(t); t = []; } });
  if (t.length) out.push(t); return out;
};
const largo = (t: readonly Pt[]) => t.reduce((s, p, i) => i ? s + Math.hypot(p[0] - t[i - 1][0], p[1] - t[i - 1][1]) : 0, 0);
/** La veta se apaga un pelo antes de la junta. */
const acorta = (t: readonly Pt[], q = 0.3): Pt[] => { const p = [...t]; for (const _ of [0, 1]) { let s = q; while (p.length > 2 && Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) < s) { s -= Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]); p.shift(); } const l = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) || 1, f = Math.min(0.9, s / l); p[0] = [p[0][0] + (p[1][0] - p[0][0]) * f, p[0][1] + (p[1][1] - p[0][1]) * f]; p.reverse(); } return p; };
const traza = (u: readonly Pt[]) => { const t = acorta(u), k = t.length - 1, q = largo(t) > 11 ? 4 : largo(t) > 3.4 ? 3 : 2; return ligero(curva(Array.from({ length: q }, (_, i) => t[Math.round((i * k) / (q - 1))]), true), 10); };

/** El banco de trabajo. Las piezas de un grupo no se montan; un grupo nuevo va encima del anterior. */
export const banco = (semilla: number) => {
  const r = azar(semilla), grupos = new Map<string, { junta: number; piezas: { m: Especie; d: string }[]; vetas: { m: Especie; d: string }[] }>();
  const de = (g: string) => { const q = grupos.get(g) ?? { junta: 0.18, piezas: [], vetas: [] }; grupos.set(g, q); return q; };
  const veta = (f: readonly Pt[], v: Veta): Pt[][] => {
    if (!v) return [];
    if (v.tipo === 'guia') return v.curvas.flatMap((c) => recorta(c, f));
    if (v.tipo === 'anillo') { const R = Math.max(...f.map(([x, y]) => Math.hypot(x - v.x, y - v.y))), out: Pt[][] = []; for (let q = (v.paso ?? 1) * 0.6; q < R; q += (v.paso ?? 1) * r(0.6, 1.4)) { const a = r(0, 6), b = r(3.4, 5.9), w = r(0.015, 0.04); out.push(...recorta(Array.from({ length: 30 }, (_, i): Pt => { const t = a + (b * i) / 29, z = q * (1 + w * Math.sin(3 * t + q)); return [v.x + Math.cos(t) * z, v.y + Math.sin(t) * z]; }), f)); } return out; }
    const a = (v.g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), S = f.map(([x, y]) => x * c + y * s), T = f.map(([x, y]) => -x * s + y * c), s0 = Math.min(...S), s1 = Math.max(...S), t0 = Math.min(...T), t1 = Math.max(...T), paso = v.paso ?? 1;
    const pon = (u: number, w: number): Pt => [u * c - w * s, u * s + w * c], out: Pt[][] = [];
    if (v.tipo === 'recta') { for (let t = t0 + paso * r(0.3, 0.7); t < t1; t += paso * r(0.65, 1.35)) { const h = r(0.05, 0.16), q = r(0, 6), x0 = s0 - 0.1 + (r() < 0.35 ? (s1 - s0) * r(0.1, 0.5) : 0), x1 = s1 + 0.1 - (r() < 0.35 ? (s1 - s0) * r(0.1, 0.45) : 0), k = Math.max(3, Math.ceil((x1 - x0) / 0.9)); out.push(...recorta(Array.from({ length: k }, (_, i) => { const u = x0 + ((x1 - x0) * i) / (k - 1); return pon(u, t + h * Math.sin(u * 0.5 + q)); }), f)); } return out; }
    const m = (t0 + t1) / 2 + (t1 - t0) * r(-0.12, 0.12), an = (t1 - t0) / 2 + 0.2, al = (v.agudo ?? 1.5) * an; // arcos: parábolas, una dentro de otra
    for (let u = s0 - al; u < s1 + al; u += paso * 2.1 * r(0.75, 1.25)) out.push(...recorta(Array.from({ length: 17 }, (_, i) => { const w = -1 + i / 8; return pon(u + al * (1 - Math.abs(w) ** 1.6), m + w * an * 1.15); }), f));
    return out;
  };
  const b = {
    /** Una pieza: especie, contorno y veta. */
    pieza: (grupo: string, m: Especie, pts: readonly Nodo[], v: Veta = null) => { const q = de(grupo), f = contorno(pts, false, 5); q.piezas.push({ m, d: curva(pts) }); for (const t of veta(f, v)) if (largo(t) > 1.1) q.vetas.push({ m, d: traza(t) }); return b; },
    /** Ancho de la junta de un grupo. */
    junta: (grupo: string, w: number) => { de(grupo).junta = w; return b; },
    azar: r,
    capas: (): Layer[] => { const l = lienzo(); for (const [g, q] of grupos) { for (const { m, d } of q.piezas) l.cubre(`${g}, ${NOMBRE[m]}`, MADERA[m][0], JUNTA, q.junta, d); for (const { m, d } of q.vetas) l.raya(`${g}, veta de ${NOMBRE[m]}`, MADERA[m][1], 0.14, d); } return l.capas(); },
  };
  return b;
};
export type Banco = ReturnType<typeof banco>;
const NOMBRE: Record<Especie, string> = { marupa: 'marupá', capirona: 'capirona', amarillo: 'mashonaste', cedro: 'cedro', caoba: 'caoba', pumaquiro: 'pumaquiro', estoraque: 'estoraque', tahuari: 'tahuarí', tahuariOscuro: 'tahuarí oscuro', quinilla: 'quinilla', shihuahuaco: 'shihuahuaco' };

export const caja = (x0: number, y0: number, x1: number, y1: number): Nodo[] => [[x0, y0, 1], [x1, y0, 1], [x1, y1, 1], [x0, y1, 1]];
export const gira = (pts: readonly Nodo[], x: number, y: number, g: number, s = 1): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u, v, e]): Nodo => e ? [x + u * c - v * q, y + u * q + v * c, 1] : [x + u * c - v * q, y + u * q + v * c]); };
export const ovalo = (x: number, y: number, rx: number, ry = rx, g = 0, k = 8): Nodo[] => gira(Array.from({ length: k }, (_, i): Nodo => [Math.cos((i / k) * 2 * Math.PI) * rx, Math.sin((i / k) * 2 * Math.PI) * ry]), x, y, g);

/** Piso en espina de pescado: tablillas de `a` × 4a, a 45°. `elige` da la especie. */
export const espina = (b: Banco, grupo: string, a: number, elige: (i: number, j: number, s: 0 | 1) => Especie, hasta = 28) => {
  const L = 4 * a, c = Math.SQRT1_2, pon = (u: number, v: number): Nodo => [(u - v) * c, (u + v) * c, 1];
  for (let i = -16; i < 16; i++) for (let j = -5; j < 5; j++) for (const s of [0, 1] as const) {
    const u = i * a + j * L + (s ? L : 0) - (s ? 0 : 0), v = i * a - j * L, q = s ? [pon(u, v - L + a), pon(u + a, v - L + a), pon(u + a, v + a), pon(u, v + a)] : [pon(u, v), pon(u + L, v), pon(u + L, v + a), pon(u, v + a)];
    const X = q.map((p) => p[0]), Y = q.map((p) => p[1]); if (Math.max(...X) < -26 || Math.min(...X) > 26 || Math.max(...Y) < -26 || Math.min(...Y) > hasta) continue;
    b.pieza(grupo, elige(i, j, s), q, { tipo: b.azar() < 0.24 ? 'arco' : 'recta', g: s ? 135 : 45, paso: a * 0.5 });
  }
};

/** Letras cortadas con sierra de calar, en un cuadro de alto 1: lo lleno y el ojo. */
const LETRA: Record<string, [ancho: number, lleno: Nodo[], ojo?: Nodo[]]> = {
  P: [0.74, [[0, 0, 1], [0.4, 0, 1], [0.66, 0.08], [0.76, 0.33], [0.66, 0.58], [0.4, 0.67, 1], [0.27, 0.67, 1], [0.27, 1, 1], [0, 1, 1]], [[0.27, 0.2, 1], [0.36, 0.2], [0.5, 0.335], [0.36, 0.47], [0.27, 0.47, 1]]],
  U: [0.78, [[0, 0, 1], [0.27, 0, 1], [0.27, 0.6, 1], [0.39, 0.75], [0.51, 0.6, 1], [0.51, 0, 1], [0.78, 0, 1], [0.78, 0.6, 1], [0.68, 0.9], [0.39, 1.01], [0.1, 0.9], [0, 0.6, 1]]],
  C: [0.76, [[0.76, 0.32, 1], [0.66, 0.08], [0.4, -0.01], [0.1, 0.12], [0, 0.5], [0.1, 0.88], [0.4, 1.01], [0.66, 0.92], [0.76, 0.68, 1], [0.5, 0.63, 1], [0.4, 0.76], [0.28, 0.5], [0.4, 0.24], [0.5, 0.37, 1]]],
  A: [0.86, [[0.29, 0, 1], [0.57, 0, 1], [0.86, 1, 1], [0.58, 1, 1], [0.54, 0.83, 1], [0.32, 0.83, 1], [0.28, 1, 1], [0, 1, 1]], [[0.43, 0.32, 1], [0.49, 0.6, 1], [0.37, 0.6, 1]]],
  L: [0.6, [[0, 0, 1], [0.27, 0, 1], [0.27, 0.76, 1], [0.6, 0.76, 1], [0.6, 1, 1], [0, 1, 1]]],
};
/** El nombre embutido: `y` es el borde de arriba. */
export const nombre = (b: Banco, y: number, alto: number, aire: number, sobre: Especie = 'shihuahuaco', madera: Especie = 'marupa', s = 'PUCALLPA', cx = 0) => {
  let x = cx - [...s].reduce((q, c) => q + LETRA[c][0] * alto + aire, -aire) / 2;
  const en = (pts: readonly Nodo[]) => pts.map(([u, v, e]): Nodo => e ? [x + u * alto, y + v * alto, 1] : [x + u * alto, y + v * alto]);
  b.junta('Pucallpa', 0.12).junta('Pucallpa, ojos', 0.01);
  for (const c of s) { const [w, lleno, ojo] = LETRA[c]; b.pieza('Pucallpa', madera, en(lleno), { tipo: 'recta', g: 90, paso: 1.25 }); if (ojo) b.pieza('Pucallpa, ojos', sobre, en(ojo)); x += w * alto + aire; }
};
