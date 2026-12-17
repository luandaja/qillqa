// Londres: el traje de los pearly kings and queens, los «reyes perlados» de los barrios. Se eligió por la historia de la ciudad y no por
// lo reconocible: es el adorno de los costermongers, los vendedores ambulantes de Londres, y de ellos sale el símbolo cockney. Lo leído:
//   · H. Mayhew, «London Labour and the London Poor», vol. 1 (1851), cap. «Of the Dress of the Costermongers»: sobre pana oscura,
//     «mother-of-pearl buttons are preferred» (texto en la Tufts Digital Library). Es la raíz del traje, treinta años antes de Croft;
//   · J. Gerwin, «The Persistence and Revival of Cockney: Language and Identity in Twenty-First-Century London», The London Journal 50 (1),
//     2025: los pearlies como parte de la herencia cockney, nacidos entre vendedores de mercado del este y del sur de Londres. Solo pude
//     leer lo que muestran el buscador y las notas: el texto está cerrado;
//   · Henry Croft, barrendero huérfano, se hace a fines de la década de 1870 un traje entero para juntar plata para caridad, copiando a los
//     vendedores que llevaban botones de nácar en las costuras del pantalón (Wikipedia, «Pearly Kings and Queens»);
//   · botones de madreperla «cosidos sobre un traje negro»; los pearlies quieren nácar de verdad, no plástico (Material Intelligence,
//     «The pearlies», que cita a P. F. Brooks, «Pearlies of London»; el libro no lo leí);
//   · dos maneras: el «smother», todo cubierto de botones, y el «skeleton», con botones en dibujos, que cuida bordes, contornos y orillas
//     (Who Do You Think You Are? Magazine; Material Intelligence);
//   · los dibujos: herradura (suerte), ancla (esperanza), corazón (caridad), maceta de flores o carretilla de burro (los mismos vendedores)
//     (Who Do You Think You Are?); estrellas, lunas, flores, rombos, árbol de la vida, «ojos de Dios» (Historic UK, sin decir qué significan);
//   · en la espalda, el título escrito con botones, «Pearly King of Islington» (London Museum, traje de Henry Bliss); los botones van
//     cosidos con hilo negro (catálogo de la Universidad de British Columbia, saco de la Pearly Queen of Dulwich). Las fichas del London
//     Museum y del Horniman no se dejaron abrir: lo de esas piezas es lo que mostró el buscador.
// No se pudo confirmar cuántos agujeros tienen: aquí van de cuatro, con dos puntadas paralelas, y se ven solo en el botón grande del ojo: en los chicos no se
// verían y en las flores parecían caritas.
// De ahí las reglas:
//   1. nada se pinta: la figura es una hilera de botones redondos, uno al lado del otro, sin pisarse; entre botón y botón se ve el paño;
//   2. la línea es una hilera: el contorno va con botón mediano, parejo, y se cuida más que el relleno (como en el «skeleton»);
//   3. el relleno es «smother»: botón chico, apretado, que sigue el contorno hacia adentro, vuelta a vuelta;
//   4. los colores son los del nácar y nada más: blanco, crema, rosado, azulado y ahumado (el de la concha oscura); el fondo es paño
//      negro o marengo. Lo oscuro de la figura (una raya, una ventana, una boca) es paño que queda sin botón;
//   5. el ojo es un botón ahumado grande, cosido con sus dos puntadas, con una vuelta de paño alrededor;
//   6. el adorno es de los suyos: la flor de un botón grande con pétalos de botón chico, el corazón, la herradura, el rombo;
//   7. las letras, como en la espalda del saco: una sola hilera de botones por trazo.
import type { Layer, ShapeLayer } from '../../../botones/model';
import { bg, drawing, type Made } from '../../../botones/templates/kit';
import { conTitulo, FRANJA, NOMBRE, TITULO } from '../../rotulo';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { alrededor, foto, frase, type Pieza } from './_marco';

export { type Pt };
export const PANO = { negro: '#141317', marengo: '#2b2c35' } as const;
export const NACAR = { blanco: '#f7f2e8', crema: '#e8d2a6', rosa: '#e3a99d', azul: '#9fb6cf', ahumado: '#8a808b' } as const;
export type Tono = keyof typeof NACAR;
const HILO = '#0f0e11', TONO: Record<Tono, string> = { blanco: 'blanco', crema: 'crema', rosa: 'rosado', azul: 'azulado', ahumado: 'ahumado' };

/** Se escribe en veinteavos de milímetro: cada botón es un punto de trazo redondo, tan grueso como el botón. */
const U = 20, e = (v: number) => Math.round(v * U), par = (a: number, b: number) => `${a}${b < 0 ? '' : ' '}${b}`;
type Boton = { x: number; y: number; D: number; t: Tono; parte: string };
export const dentro = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };
export const aBorde = ([x, y]: Pt, f: readonly Pt[]) => { let m = 99; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[j], [u, v] = f[i], L = (u - a) ** 2 + (v - b) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - a) * (u - a) + (y - b) * (v - b)) / L)); m = Math.min(m, Math.hypot(x - a - t * (u - a), y - b - t * (v - b))); } return m; };
const largo = (c: readonly Pt[]) => c.slice(1).reduce((s, [x, y], i) => s + Math.hypot(x - c[i][0], y - c[i][1]), 0);
/** El punto que está a `s` mm de camino. */
const en = (c: readonly Pt[], s: number): Pt => { for (let i = 1; i < c.length; i++) { const l = Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]); if (s <= l || i === c.length - 1) { const f = l ? Math.min(1, s / l) : 0; return [c[i - 1][0] + (c[i][0] - c[i - 1][0]) * f, c[i - 1][1] + (c[i][1] - c[i - 1][1]) * f]; } s -= l; } return c[c.length - 1]; };

// ---- formas
export const curva = (...n: Nodo[]): Pt[] => contorno(n, true, 6);
export const cerrada = (...n: Nodo[]): Pt[] => contorno(n, false, 6);
export const ovalo = (x: number, y: number, rx: number, ry = rx, k = 40, g = 0): Pt[] => Array.from({ length: k }, (_, i): Pt => { const a = (i / k) * 6.2832, c = Math.cos(g), s = Math.sin(g), u = Math.cos(a) * rx, v = Math.sin(a) * ry; return [x + u * c - v * s, y + u * s + v * c]; });
export const caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const espejo = (f: readonly Pt[], cx = 0): Pt[] => f.map(([x, y]): Pt => [2 * cx - x, y]).reverse();
export const mueve = (f: readonly Pt[], x: number, y: number, g = 0, s = 1): Pt[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return f.map(([u, v]): Pt => [x + u * c - v * q, y + u * q + v * c]); };

/** Las curvas de nivel `lv` de una grilla (cuadrados que marchan), unidas en líneas; `cierra` si dan la vuelta. */
const vueltas = (v: readonly number[][], lv: number, X: (i: number) => number, Y: (j: number) => number): { pts: Pt[]; cierra: boolean }[] => {
  const ny = v.length, nx = v[0].length, punto = new Map<string, Pt>(), lado = new Map<string, string[]>();
  const borde = (i: number, j: number, h: boolean) => { const k = `${h ? 'h' : 'v'}${i},${j}`; if (!punto.has(k)) { const a = v[j][i] - lv, b = (h ? v[j][i + 1] : v[j + 1][i]) - lv, t = a / (a - b); punto.set(k, h ? [X(i) + t * (X(i + 1) - X(i)), Y(j)] : [X(i), Y(j) + t * (Y(j + 1) - Y(j))]); } return k; };
  const une = (p: string, q: string) => { lado.set(p, [...(lado.get(p) ?? []), q]); lado.set(q, [...(lado.get(q) ?? []), p]); };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const s = [v[j][i], v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]].map((x) => x >= lv), k = (s[0] ? 1 : 0) | (s[1] ? 2 : 0) | (s[2] ? 4 : 0) | (s[3] ? 8 : 0);
    if (k === 0 || k === 15) continue;
    const ar = () => borde(i, j, true), de = () => borde(i + 1, j, false), ab = () => borde(i, j + 1, true), iz = () => borde(i, j, false);
    const segs: Record<number, (() => string)[][]> = { 1: [[iz, ar]], 2: [[ar, de]], 3: [[iz, de]], 4: [[de, ab]], 6: [[ar, ab]], 7: [[iz, ab]], 8: [[ab, iz]], 9: [[ab, ar]], 11: [[ab, de]], 12: [[de, iz]], 13: [[de, ar]], 14: [[ar, iz]], 5: [[iz, ar], [de, ab]], 10: [[ar, de], [ab, iz]] };
    for (const [p, q] of segs[k]) une(p(), q());
  }
  const usado = new Set<string>(), out: { pts: Pt[]; cierra: boolean }[] = [];
  const camina = (ini: string) => { const r = [ini]; usado.add(ini); for (;;) { const sig = (lado.get(r[r.length - 1]) ?? []).find((x) => !usado.has(x)); if (!sig) break; usado.add(sig); r.push(sig); } return r; };
  for (const [k, n] of lado) if (n.length === 1 && !usado.has(k)) out.push({ pts: camina(k).map((x) => punto.get(x)!), cierra: false });
  for (const [k] of lado) if (!usado.has(k)) { const r = camina(k); out.push({ pts: r.map((x) => punto.get(x)!), cierra: true }); }
  return out.filter((o) => largo(o.pts) > 0.8);
};

/** Un paño donde se cosen botones. Cada botón se cose si cabe: no pisa a otro. */
export const pano = () => {
  const bs: Boton[] = [], celda = new Map<string, Boton[]>(), C = 2;
  const clave = (i: number, j: number) => `${i},${j}`;
  const libre = (x: number, y: number, D: number, aire: number) => { const i0 = Math.floor(x / C), j0 = Math.floor(y / C);
    for (let i = i0 - 2; i <= i0 + 2; i++) for (let j = j0 - 2; j <= j0 + 2; j++) for (const b of celda.get(clave(i, j)) ?? []) if (Math.hypot(b.x - x, b.y - y) < (b.D + D) / 2 + aire - 1e-6) return false;
    return true; };
  const cose = (parte: string, t: Tono, D: number, x: number, y: number) => { const b = { x, y, D, t, parte }; bs.push(b); const k = clave(Math.floor(x / C), Math.floor(y / C)); celda.set(k, [...(celda.get(k) ?? []), b]); };
  const p = {
    libre,
    /** Un botón suelto; con `mira`, solo si cabe. */
    boton: (parte: string, t: Tono, D: number, x: number, y: number, mira = false) => { if (!mira || libre(x, y, D, 0.12)) cose(parte, t, D, x, y); return p; },
    /** Cambia de nácar el botón ya cosido más cercano a (x, y): la nariz en la punta del contorno, por ejemplo. */
    tine: (x: number, y: number, t: Tono, parte?: string) => { let m: Boton | undefined; for (const b of bs) if (!m || Math.hypot(b.x - x, b.y - y) < Math.hypot(m.x - x, m.y - y)) m = b; if (m) { m.t = t; if (parte) m.parte = parte; } return p; },
    /** Hilera pareja de botones por una línea: en cada esquina va un botón y los tramos se reparten parejo. `cierra`: la línea da la
     *  vuelta. `mira`: se salta los que no caben. `desde` y `hasta`: qué parte del largo se cose. */
    hilera: (parte: string, t: Tono, D: number, c: readonly Pt[], { aire = 0.18, cierra = false, mira = false, desde = 0, hasta = 1, quiebre = 40 }: { aire?: number; cierra?: boolean; mira?: boolean; desde?: number; hasta?: number; quiebre?: number } = {}) => {
      const l = cierra ? [...c, c[0]] : [...c], L = largo(l), cortes = [0];
      const giro = (a: Pt, b: Pt, q: Pt) => { const u = Math.atan2(b[1] - a[1], b[0] - a[0]), v = Math.atan2(q[1] - b[1], q[0] - b[0]); let g = Math.abs(v - u) * 57.3; if (g > 180) g = 360 - g; return g; };
      for (let i = 1; i < l.length - 1; i++) if (giro(l[i - 1], l[i], l[i + 1]) > quiebre) cortes.push(i);
      cortes.push(l.length - 1);
      let hecho = 0; const puestos: Pt[] = [], cerca = ([x, y]: Pt) => puestos.some(([u, v]) => Math.hypot(u - x, v - y) < D * 0.92);
      for (let j = 0; j < cortes.length - 1; j++) {
        const tramo = l.slice(cortes[j], cortes[j + 1] + 1), Ls = largo(tramo), k = Math.max(1, Math.floor(Ls / (D + aire) + 0.15));
        for (let i = j ? 1 : 0; i <= k; i++) {
          if (cierra && j === cortes.length - 2 && i === k) continue;
          const s = (hecho + (i / k) * Ls) / (L || 1); if (s < desde - 1e-6 || s > hasta + 1e-6) continue;
          const [x, y] = en(tramo, (i / k) * Ls); if (cerca([x, y])) continue; if (!mira || libre(x, y, D, aire * 0.6)) { cose(parte, t, D, x, y); puestos.push([x, y]); }
        }
        hecho += Ls;
      }
      return p;
    },
    /** Relleno apretado, «smother»: vueltas de botón que siguen la orilla hacia adentro, y lo que quede, botón suelto donde quepa.
     *  `orilla`: cuánto aire se deja antes de la primera vuelta (lo que ocupa la hilera del contorno). `menos`: lo que ya está
     *  ocupado, o el paño que queda sin botón; de eso se deja solo el aire de siempre. `filas`: en hileras derechas, sin vueltas. */
    rellena: (parte: string, t: Tono, D: number, f: readonly Pt[], { aire = 0.14, orilla = 0, menos = [], filas = false }: { aire?: number; orilla?: number; menos?: readonly (readonly Pt[])[]; filas?: boolean } = {}) => {
      let a = 99, b = 99, c = -99, d = -99; for (const [x, y] of f) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
      const g = 0.1, nx = Math.ceil((c - a) / g) + 3, ny = Math.ceil((d - b) / g) + 3, X = (i: number) => a - g + i * g, Y = (j: number) => b - g + j * g;
      const lejos: number[][] = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => { const q: Pt = [X(i), Y(j)]; if (!dentro(q, f) || menos.some((h) => dentro(q, h))) return -1; return Math.min(aBorde(q, f), ...menos.map((h) => aBorde(q, h) + orilla - aire)); }));
      const d0 = D / 2 + orilla, paso = D + aire;
      for (let n = 0; n < (filas ? 0 : 40); n++) { const lv = d0 + n * paso * 0.9, vs = vueltas(lejos, lv, X, Y); if (!vs.length) break; for (const v of vs) p.hilera(parte, t, D, v.pts, { aire, cierra: v.cierra, mira: true, quiebre: 70 }); }
      const va: [number, number, number][] = []; lejos.forEach((r, j) => r.forEach((v, i) => { if (v >= d0) va.push([X(i), Y(j), v]); }));
      va.sort((p, q) => (filas ? p[1] - q[1] || p[0] - q[0] : p[2] - q[2]));
      for (const [x, y] of va) if (libre(x, y, D, aire)) cose(parte, t, D, x, y);
      return p;
    },
    /** La flor de botón: uno grande al medio y una vuelta de chicos. */
    flor: (parte: string, x: number, y: number, [tc, Dc]: [Tono, number], [tp, Dp, n]: [Tono, number, number], g = 0, aire = 0.14) => {
      const r = (Dc + Dp) / 2 + aire; cose(parte, tc, Dc, x, y);
      for (let i = 0; i < n; i++) { const a = g + (i / n) * 6.2832; cose(parte, tp, Dp, x + Math.cos(a) * r, y + Math.sin(a) * r); }
      return p;
    },
    /** Letras de una hilera de botones, centradas en `cx`; `alto` de la letra y `aire` entre letras. */
    letras: (parte: string, t: Tono, D: number, s: string, cx: number, y: number, alto: number, aire: number, ancho = 1) => {
      const w = [...s].reduce((q, l) => q + LETRA[l].w * alto * ancho + aire, -aire); let x = cx - w / 2;
      for (const l of s) { for (const c of LETRA[l].t) p.hilera(parte, t, D, c.map(([u, v]): Pt => [x + u * alto * ancho, y + v * alto]), { mira: true, aire: 0.16 }); x += LETRA[l].w * alto * ancho + aire; }
      return p;
    },
    /** Una capa por parte, tono y tamaño; al final, las puntadas de hilo negro de los botones grandes. */
    capas: (hilo = 'Hilo negro', grande = 1.6): Layer[] => {
      const grupos = new Map<string, Boton[]>();
      for (const b of bs) { const k = `${b.parte}|${b.t}|${b.D}`; grupos.set(k, [...(grupos.get(k) ?? []), b]); }
      const tallas = new Map<string, number[]>(); for (const [k] of grupos) { const [pa, t, D] = k.split('|'); const q = `${pa}|${t}`; tallas.set(q, [...(tallas.get(q) ?? []), Number(D)].sort((a, b) => b - a)); }
      const SUF = ['', ' chico', ' menudo', ' mínimo'], out: Layer[] = [];
      const sale = (name: string, o: Partial<ShapeLayer>, ds: string[]) => { const l = ['']; for (const d of ds) { if (l[l.length - 1].length + d.length > 7800) l.push(''); l[l.length - 1] += d; }
        l.filter(Boolean).forEach((d, i) => out.push(drawing(d, [56 * U, 56 * U], { name: i ? `${name}, sigue ${i}` : name, w: 56, h: 56, filled: false, ...o } as Partial<ShapeLayer>))); };
      for (const [k, g] of grupos) { const [pa, t, D] = k.split('|'), i = tallas.get(`${pa}|${t}`)!.indexOf(Number(D));
        let x = 0, y = 0; const ds = g.map((b, j) => { const u = e(b.x), v = e(b.y), s = j ? `m${par(u - x, v - y)}h1` : `M${par(u, v)}h1`; x = u + 1; y = v; return s; });
        sale(`${pa}, nácar ${TONO[t as Tono]}${SUF[i] ?? ` ${i}`}`, { stroke: Number(D), strokeColor: NACAR[t as Tono] }, ds); }
      const grandes = bs.filter((b) => b.D >= grande);
      if (grandes.length) sale(hilo, { stroke: 0.17, strokeColor: HILO }, grandes.map((b) => { const q = e(b.D * 0.17); return `M${par(e(b.x) - q, e(b.y) - q)}v${2 * q}m${2 * q} 0v${-2 * q}`; }));
      return out;
    },
  };
  return p;
};

// ---- letras: por dónde pasa la hilera, en una caja de ancho `w` y alto 1
const L = (...p: Pt[]) => p;
const LETRA: Record<string, { w: number; t: Pt[][] }> = {
  L: { w: 0.58, t: [L([0, 0], [0, 1], [0.58, 1])] },
  O: { w: 0.8, t: [[...ovalo(0.4, 0.5, 0.4, 0.5, 40), [0.8, 0.5]]] },
  N: { w: 0.72, t: [L([0, 1], [0, 0], [0.72, 1], [0.72, 0])] },
  D: { w: 0.7, t: [L([0, 0], [0, 1]), [[0, 0], ...curva([0.26, 0], [0.58, 0.16], [0.7, 0.5], [0.58, 0.84], [0.26, 1]), [0, 1]]] },
  R: { w: 0.66, t: [L([0, 1], [0, 0]), [[0, 0], ...curva([0.34, 0], [0.6, 0.1], [0.62, 0.3], [0.5, 0.46], [0.3, 0.52]), [0, 0.52]], L([0.3, 0.52], [0.66, 1])] },
  E: { w: 0.56, t: [L([0.56, 0], [0, 0], [0, 1], [0.56, 1]), L([0, 0.5], [0.44, 0.5])] },
  S: { w: 0.62, t: [curva([0.6, 0.12], [0.38, 0], [0.12, 0.05], [0.02, 0.24], [0.16, 0.43], [0.46, 0.55], [0.62, 0.74], [0.52, 0.94], [0.26, 1], [0, 0.9])] },
};

// ---- lo que se repite en todas las piezas
const corazon = (): Pt[] => cerrada([0, -1.9, 1], [2.2, -4.2], [4.3, -3.4], [4.6, -0.9], [2.9, 2.1], [0, 4.7, 1], [-2.9, 2.1], [-4.6, -0.9], [-4.3, -3.4], [-2.2, -4.2]);
const CORAZON_Y = 2.6, FLORES = [-5, 0, 5];
/** Lo que se repite igual en las piezas de Londres para que encajen en cuadrícula, en cualquier orden: en cada costado, medio corazón
 *  de botones (la caridad del traje); arriba y abajo, media hilera de flores de botón; y el zócalo de paño negro, con su cordón de
 *  botones en la orilla y el nombre a la misma altura. */
export const union = (): Layer[] => {
  const c = pano();
  for (const x of [-25, 25]) { const f = mueve(corazon(), x, CORAZON_Y); c.hilera('Corazón de unión', 'blanco', 1.3, f, { cierra: true }); c.rellena('Corazón de unión', 'rosa', 1.05, f, { orilla: 0.85 }); }
  const z = pano();
  for (let i = 0; i < 46; i++) z.boton('Zócalo, cordón', 'blanco', 0.95, -28.125 + i * 1.25, 13.1);
  const f = pano();
  for (const y of [-25, 25]) for (const x of FLORES) f.flor('Florcitas de unión', x, y, ['blanco', 1.55], ['rosa', 1.05, 7], 0.45);
  const n = pano(); n.letras(NOMBRE, 'blanco', 0.86, 'LONDRES', 0, 15.3, 5.2, 1.55, 1.0);
  // en su lugar, herraduras para la suerte y rombos, uno y uno: el corte pasa por la mitad de un rombo
  const b = pano();
  for (let x = -30; x <= 30; x += 10) {
    b.hilera(FRANJA, 'blanco', 0.88, curva([x - 1.7, 15.4], [x - 2.1, 17.6], [x - 1.2, 19.6], [x, 20.2], [x + 1.2, 19.6], [x + 2.1, 17.6], [x + 1.7, 15.4]), { aire: 0.12 });
    b.boton(FRANJA, 'rosa', 0.7, x - 1.75, 15.0).boton(FRANJA, 'rosa', 0.7, x + 1.75, 15.0);
    const r = x + 5; for (const [u, v] of [[0, -2.3], [1.1, -1.15], [2.2, 0], [1.1, 1.15], [0, 2.3], [-1.1, 1.15], [-2.2, 0], [-1.1, -1.15]] as const) b.boton(FRANJA, 'blanco', 0.88, r + u, 17.7 + v);
    b.boton(FRANJA, 'ahumado', 1.1, r, 17.7);
  }
  const zocalo = drawing('M-29 12.4H29V29H-29Z', [58, 58], { name: 'Zócalo', w: 58, h: 58, fill: PANO.negro });
  return [...c.capas('Corazón de unión, hilo'), zocalo, ...z.capas(), ...f.capas('Florcitas de unión, hilo'), ...n.capas(), ...b.capas().map((l) => ({ ...l, hidden: true }))];
};
export const conUnion = (dibujo: Layer[], pie: Layer[]): Layer[] => [...dibujo, ...union(), ...pie];

/** La foto con marco: una hilera de botones, blanco y rosado, y en la esquina una flor. */
export const conFoto = (p: Pieza): Made => {
  const m = pano();
  for (const { x, y, esquina } of alrededor(p, 2.4)) {
    if (Math.abs(x) > 19 && y > CORAZON_Y - 6.6 && y < CORAZON_Y + 6.4) continue; // ahí va el corazón de unión
    if (esquina) { m.flor('Marco, flor', x, y, ['blanco', 1.5], ['rosa', 0.95, 7]); continue; }
    const k = Math.round((x + y) / 2.5); m.boton('Marco', k % 2 ? 'rosa' : 'blanco', 1.55, x, y, true);
  }
  return { bg: bg({ a: PANO.negro }), layers: [...m.capas('Marco, hilo'), ...union(), foto(p), ...frase(p, NACAR.blanco, PANO.negro)] };
};
/** Solo el título: LON y DRES, como en la espalda del saco, con una hilera de botones grandes por trazo. */
export const titulo = (): Made => {
  const t = pano();
  t.letras(TITULO, 'blanco', 1.45, 'LON', 0, -17.2, 12.0, 3.0, 1.0);
  t.letras(TITULO, 'blanco', 1.45, 'DRES', 0, -1.0, 12.0, 2.6, 0.85);
  for (const [x, y] of [[-17.4, -18.6], [17.4, -18.6]] as const) t.flor('Flores', x, y, ['blanco', 1.55], ['rosa', 0.95, 7]);
  const capas = t.capas(`${TITULO}, hilo`).map((l) => (l.name === `${TITULO}, nácar blanco` ? { ...l, name: TITULO } : l));
  return { bg: bg({ a: PANO.negro }), layers: [...capas, ...conTitulo(union())] };
};
