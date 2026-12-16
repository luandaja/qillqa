// Abancay: la piedra de Saywite (Sayhuite), en Curahuasi. Un solo bloque de granito con la cara de arriba labrada como un paisaje en
// miniatura: andenes, escaleras, canales, pozas y animales, y en el borde los agujeros por donde sale el agua. Visto en ocho fotos de
// Commons; lo leído (Diario Correo, Wikipedia, Wonders Perú) habla de maqueta de riego y de culto al agua. De ahí las reglas:
//  1. toda figura es terreno: un cerro de andenes visto en oblicuo, con el piso plano arriba y el muro de piedra a la vista abajo;
//  2. lo que sube, sube por gradas; lo que se hunde (ojo, letra, canal) es una poza o un canal con agua;
//  3. el muro tiene hiladas y juntas, y dos tonos según a dónde mira (la luz viene de arriba a la izquierda);
//  4. cada andén remata en un canto claro; el piso lleva el color de lo que se siembra o el de la figura;
//  5. no hay línea de contorno ni bisel: el bulto lo dan el muro, el canto y la sombra en el suelo.
import { pasos } from './_bordado';
import { pliegos } from './_pliegos';
import { azar, contorno, type Nodo, type Pt } from './_dibujo';

export type Muro = readonly [cara: string, sombra: string, junta: string];
export const PIEDRA: Muro = ['#9f917a', '#6d6153', '#50463c'], BARRO: Muro = ['#95482b', '#6b2f1e', '#4b1f15'], PIZARRA: Muro = ['#5f6b74', '#3f474f', '#2c3238'], MONTE: Muro = ['#4b612d', '#344722', '#243218'], MIGA: Muro = ['#b98228', '#8a5b1a', '#633f12'];
export const CIMIENTO = '#b8ac95';
export const CANTO = '#f0e7d2', AGUA = ['#1b5f6e', '#2e9fb0', '#a7e3df'] as const;
export const PISO = { pasto: '#8aa548', tierno: '#b3c45c', monte: '#5d7c3c', ichu: '#dcae4a', roca: '#cabda4', teja: '#cc6238', ceniza: '#8f9ba2', humo: '#a9b3b6' } as const;

const area = (f: readonly Pt[]) => f.reduce((s, [x, y], i) => { const [u, v] = f[(i + 1) % f.length]; return s + x * v - u * y; }, 0);
export const giro = (f: readonly Pt[]): Pt[] => area(f) < 0 ? [...f].reverse() : [...f];
export const terreno = (pts: readonly Nodo[], fino = 4): Pt[] => giro(contorno(pts, false, fino));
export const losa = (x: number, y: number, u: number, v: number): Pt[] => [[x, y], [u, y], [u, v], [x, v]];
export const ruedo = (x: number, y: number, rx: number, ry = rx * 0.72, k = 26): Pt[] => Array.from({ length: k }, (_, i): Pt => [x + Math.cos((i / k) * 6.2832) * rx, y + Math.sin((i / k) * 6.2832) * ry]);
/** El andén de arriba: el mismo contorno, `w` más adentro y `sube` más alto. */
export const sube = (f: readonly Pt[], w: number, h: number): Pt[] => {
  const g = giro(f), k = g.length, borde = (x: number, y: number) => Math.min(...g.map(([a, b], i) => { const [u, v] = g[(i + 1) % k], p = u - a, q = v - b, t = Math.max(0, Math.min(1, ((x - a) * p + (y - b) * q) / (p * p + q * q || 1))); return Math.hypot(x - a - p * t, y - b - q * t); }));
  // donde el contorno se cierra en punta, lo corrido se cruzaría: esos puntos no van
  return g.map(([x, y], i): Pt => { const [a, b] = g[(i + k - 1) % k], [u, v] = g[(i + 1) % k], l = Math.hypot(u - a, v - b) || 1; return [x - ((v - b) / l) * w, y + ((u - a) / l) * w]; }).filter(([x, y]) => borde(x, y) > w * 0.9).map(([x, y]): Pt => [x, y - h]);
};
/** Una cinta de terreno: camino largo de ancho parejo, y los surcos que la recorren. */
export const cinta = (eje: readonly Nodo[], w: number): { f: Pt[]; s: Pt[][] } => { const c = pasos(contorno(eje, true, 6), 0.9), va = (d: number) => c.map(({ x, y, nx, ny }): Pt => [x + nx * d, y + ny * d]); return { f: giro([...va(w), ...va(-w).reverse()]), s: [va(w * 0.36), va(-w * 0.36)] }; };
export const poner = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1, espejo = false): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u0, v, e]): Nodo => { const u = espejo ? -u0 : u0, X = x + u * c - v * q, Y = y + u * q + v * c; return e ? [X, Y, 1] : [X, Y]; }); };

export const maqueta = () => {
  const P = pliegos(), acolchado = P.masa, hebras = P.raya;
  const m = {
    capas: P.capas,
    masa: (n: string, color: string, fs: readonly (readonly Pt[])[]) => { acolchado(n, color, fs); return m; },
    raya: (n: string, color: string, w: number, ls: readonly (readonly Pt[])[]) => { hebras(n, color, w, ls); return m; },
    /** Un juego de andenes a la misma altura: sombra en el suelo, muro por cara, juntas y piso con su canto. */
    anden: (n: string, figs: readonly (readonly Pt[])[], o: { h?: number; piso: string; muro?: Muro; sombra?: string | false; canto?: string | false; paso?: number; filo?: number; junta?: false }) => {
      const h = o.h ?? 1.4, [medio, osc, junta] = o.muro ?? PIEDRA, caras: Pt[][][] = [[], [], []], js: Pt[][] = [], gs = figs.map(giro);
      if (o.sombra) acolchado(`${n}, sombra`, o.sombra, gs.map((g) => g.map(([x, y]): Pt => [x + h * 0.75, y + h * 1.5])));
      for (const g of gs) { const k = g.length, t = g.map((a, i) => { const b = g[(i + 1) % k], dx = b[0] - a[0], l = Math.hypot(dx, b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l; return dx >= -0.001 ? -1 : nx < -0.5 ? 0 : nx > 0.42 ? 2 : 1; });
        const tira = (d: number, sale: (i: number) => boolean) => { let ini = t.findIndex((_, i) => sale(i) && !sale((i + k - 1) % k)); if (ini < 0) ini = 0; for (let i = 0; i < k;) { const q = (ini + i) % k; if (!sale(q)) { i++; continue; } let c = 1; while (i + c < k && sale((ini + i + c) % k)) c++; const p = Array.from({ length: c + 1 }, (_, j) => g[(ini + i + j) % k]); caras[d].push([...p, ...[...p].reverse().map(([x, y]): Pt => [x, y + h])]); i += c; } };
        tira(1, (i) => t[i] >= 0); tira(2, (i) => t[i] === 2);
        // juntas: una hilada, o dos trabadas si el muro es alto
        const paso = o.paso || 2, dos = h > 1.25; let s = paso * 0.4; g.forEach((a, i) => { if (t[i] < 0) return; const b = g[(i + 1) % k], l = a[0] - b[0]; let q = paso - s; while (q <= l) { const f = q / l, x = a[0] - q, y = a[1] + (b[1] - a[1]) * f; js.push(dos ? [[x, y + 0.2], [x, y + h / 2]] : [[x, y + 0.2], [x, y + h]]); if (dos) { const f2 = Math.min(1, (q + paso / 2) / l); js.push([[a[0] - l * f2, a[1] + (b[1] - a[1]) * f2 + h / 2], [a[0] - l * f2, a[1] + (b[1] - a[1]) * f2 + h]]); } q += paso; } s = (s + l) % paso; if (dos) js.push([[a[0], a[1] + h / 2], [b[0], b[1] + h / 2]]); }); }
      acolchado(`${n}, muro`, medio, caras[1]); if (o.paso !== 0 && caras[2].length) acolchado(`${n}, muro en sombra`, osc, caras[2]);
      if (o.paso !== 0 && o.junta !== false) hebras(`${n}, juntas`, junta, 0.17, js);
      acolchado(`${n}, piso`, o.piso, gs, o.canto === false ? 0 : o.filo ?? 0.38, o.canto || CANTO);
      return m;
    },
    /** `paso: 0` deja el muro liso; `junta: false` solo le quita las juntas. Canal labrado: labio claro abajo, hondura arriba y agua al fondo. */
    canal: (n: string, ls: readonly (readonly Nodo[])[], w = 0.9, labio: string = CANTO, fino = 5) => {
      const c = ls.map((l) => contorno(l, true, fino)), va = (d: number, e = d): Pt[][] => c.map((l) => l.map(([x, y]): Pt => [x + d, y + e]));
      hebras(`${n}, labio`, labio, w + 0.3, va(0.2, 0.3)); hebras(`${n}, hondura`, '#17414c', w + 0.22, va(0)); hebras(`${n}, agua`, AGUA[1], w * 0.6, va(0.18, 0.26));
      return m;
    },
    /** Lo sembrado: matitas en fila que siguen el borde del andén, `w` adentro. `donde` deja libre lo que tapa otra figura. */
    siembra: (n: string, color: string, figs: readonly (readonly Pt[])[], o: { w?: number; paso?: number; alto?: number; donde?: (x: number, y: number) => boolean } = {}) => {
      const { w = 0.95, paso = 1.25, alto = 0.75, donde = () => true } = o, ls: Pt[][] = [];
      for (const f of figs) { const g = sube(f, w, 0); for (const { x, y } of pasos([...g, g[0]], paso)) if (donde(x, y) && Math.abs(x) < 27 && Math.abs(y) < 27) ls.push([[x - alto * 0.5, y - alto * 0.55], [x, y + alto * 0.3], [x + alto * 0.5, y - alto * 0.55]]); }
      hebras(n, color, 0.3, ls); return m;
    },
    /** Gradas que bajan hacia quien mira: huella clara y contrahuella en sombra. */
    gradas: (n: string, gs: readonly { x: number; y: number; w: number; k: number; paso?: number; abre?: number }[], muro: Muro = PIEDRA) => {
      const hu: Pt[][] = [], co: Pt[][] = [], la: Pt[][] = [];
      for (const { x, y, w, k, paso = 1, abre = 0 } of gs) { la.push([[x - w / 2 - 0.5, y - 0.2], [x + w / 2 + 0.5, y - 0.2], [x + w / 2 + 0.5 + abre, y + k * paso], [x - w / 2 - 0.5 - abre, y + k * paso]]); for (let i = 0; i < k; i++) { const a = (w / 2) + (abre * i) / k, b = y + i * paso; hu.push([[x - a, b], [x + a, b], [x + a, b + paso * 0.56], [x - a, b + paso * 0.56]]); co.push([[x - a, b + paso * 0.5], [x + a, b + paso * 0.5], [x + a, b + paso], [x - a, b + paso]]); } }
      acolchado(`${n}, costados`, muro[0], la); acolchado(`${n}, contrahuellas`, muro[1], co); acolchado(`${n}, huellas`, CANTO, hu); return m;
    },
    /** Matitas sueltas a lo largo de unos surcos. */
    mata: (n: string, color: string, surcos: readonly (readonly Pt[])[], paso = 1.7, alto = 0.8) => { hebras(n, color, 0.32, surcos.flatMap((s) => pasos(s, paso).filter(({ x, y }) => Math.abs(x) < 27 && Math.abs(y) < 27).map(({ x, y }): Pt[] => [[x - alto * 0.5, y - alto * 0.5], [x, y + alto * 0.3], [x + alto * 0.5, y - alto * 0.5]]))); return m; },
    /** Pozas redondas con agua. */
    pozas: (n: string, ps: readonly (readonly [x: number, y: number, r: number])[], labio: string = CANTO) => {
      acolchado(`${n}, labio`, labio, ps.map(([x, y, r]) => ruedo(x, y + 0.1, r + 0.45, r * 0.8 + 0.4, 16))); acolchado(`${n}, agua`, AGUA[1], ps.map(([x, y, r]) => ruedo(x, y, r, r * 0.8, 16))); return m;
    },
    /** Casitas de muro de piedra y techo a dos aguas, como las labradas en la roca. */
    casas: (cs: readonly (readonly [x: number, y: number, s: number])[]) => {
      const t = (f: readonly Pt[]) => cs.map(([x, y, s]) => f.map(([a, b]): Pt => [x + a * s, y + b * s]));
      acolchado('Casas, costado', PIEDRA[1], t([[0.9, -1.5], [3, -2.3], [3, -0.7], [0.9, 0]])); acolchado('Casas, frente', CIMIENTO, t([[-1.1, -1.5], [-0.1, -2.9], [0.9, -1.5], [0.9, 0], [-1.1, 0]])); acolchado('Casas, techo', PISO.ichu, t([[-0.1, -3.1], [2.1, -3.8], [3.3, -2.3], [1.1, -1.4]])); acolchado('Casas, vano', PIEDRA[2], t([[-0.35, -1.2], [0.2, -1.2], [0.35, 0], [-0.5, 0]])); return m;
    },
    /** El suelo: lomos bajos de la misma roca y hoyitos labrados. */
    suelo: (claro: string, oscuro: string, semilla: number, k = 30) => { const r = azar(semilla), q: Pt[][] = []; for (let i = 0; i < 7; i++) { const x = r(-26, 26), y = r(-26, 26), s = r(3, 7); q.push(contorno(Array.from({ length: 8 }, (_, j): Nodo => [x + Math.cos(j * 0.785) * s * r(0.7, 1.5), y + Math.sin(j * 0.785) * s * r(0.35, 0.7)]), false, 3)); } acolchado('Suelo, vetas', claro, q); const p: Pt[][] = []; for (let i = 0; i < k; i++) { const x = r(-26, 26), y = r(-26, 26), s = r(0.15, 0.4); p.push([[x - s, y], [x, y - s * 0.7], [x + s, y], [x, y + s * 0.7]]); } acolchado('Suelo, picado', oscuro, p); return m; },
    /** El nombre: cada letra es un canal con agua. */
    nombre: (y: number, alto = 5, labio: string = CANTO) => { const L: Record<string, Nodo[][]> = { A: [[[0, 1, 1], [0.06, 0.42, 1], [0.4, 0, 1], [0.74, 0.42, 1], [0.8, 1, 1]], [[0.05, 0.62, 1], [0.75, 0.62, 1]]], B: [[[0, 0, 1], [0, 1, 1], [0.56, 1, 1], [0.76, 0.84, 1], [0.76, 0.62, 1], [0.56, 0.48, 1], [0.7, 0.34, 1], [0.7, 0.14, 1], [0.52, 0, 1], [0, 0, 1]], [[0, 0.48, 1], [0.56, 0.48, 1]]], N: [[[0, 1, 1], [0, 0, 1], [0.76, 1, 1], [0.76, 0, 1]]], C: [[[0.76, 0.14, 1], [0.56, 0, 1], [0.2, 0, 1], [0, 0.2, 1], [0, 0.8, 1], [0.2, 1, 1], [0.56, 1, 1], [0.76, 0.86, 1]]], Y: [[[0, 0, 1], [0.38, 0.5, 1], [0.76, 0, 1]], [[0.38, 0.5, 1], [0.38, 1, 1]]] };
      const a = alto * 0.9, paso = a * 0.8 + 1.75, x0 = -(6 * paso + a * 0.8) / 2; return m.canal('Abancay', [...'ABANCAY'].flatMap((c, i) => L[c].map((t) => t.map(([u, v]): Nodo => [x0 + i * paso + u * a, y + v * alto, 1]))), 1.1, labio, 1); },
  };
  return m;
};
