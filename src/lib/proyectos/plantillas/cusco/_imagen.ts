// La imagen de vestir como la pinta la Escuela Cusqueña: el «retrato de la escultura». Lo que este archivo dibuja:
//   · el rostro de la talla, policromado: óvalo con el rubor fundido en las mejillas, ojos de vidrio grandes y un poco bajos,
//     el párpado de arriba marcado con pestañas, las cejas finas en arco, la nariz con su sombra de un lado y la boca chica;
//   · el rostrillo: el marco de perlas y oro que rodea la cara de las vírgenes, con la toca de encaje por dentro;
//   · el brocateado: el oro que el pintor aplica plano encima del manto, sin seguir pliegues, en roleos y flores que hacen un dibujo
//     continuo; no confeti;
//   · el galón del borde del manto, con su encaje de puntas;
//   · la corona imperial de orfebrería, con sus diademas, esmaltes y la cruz de remate (nunca rayos de sol);
//   · la wawa «waltada», fajada con cintas cruzadas como se carga a los bebés en los Andes.
// Los trazos repetidos se escriben en relativo y cortos: cientos de ellos tienen que caber en una capa.
import { n, type Pt } from '../lugares/_dibujo';
import { curva, gota, pincelada, type Lienzo } from '../lugares/_retablo';
import { dentro, P, punto } from './_corpus';

/** Pincelada con los puntos como pares: [[x, y], grosor]. */
const pc = (pts: readonly (readonly [Pt, number])[]) => pincelada(pts.map(([[x, y], w]) => [x, y, w] as const));

/* ---------- el rostro de la talla ---------- */

export interface Talla {
  piel: string; sombra: string;
  /** Rubor fundido (con transparencia). */
  rubor: string;
  pelo: string;
  /** Los ojos de vidrio: el iris. */
  iris?: string;
  /** Sonrisa apenas: las comisuras suben. La Virgen de Belén es «risueña». */
  risa?: number;
  /** Sufijo de los nombres de capa, para las figuras de atrás. */
  de?: string;
}
/** Rostro de talla: `x, y` es el centro de la cara; `k`, su escala (1 = 4,4 mm de ancho). */
export const rostroTalla = (l: Lienzo, x: number, y: number, k: number, t: Talla) => {
  const e = (u: number, v: number): Pt => [x + u * k, y + v * k], de = t.de ?? '', iris = t.iris ?? '#3b2418', risa = t.risa ?? 0;
  const c = (pts: readonly (readonly [number, number, 1?])[], abierta = false) => curva(pts.map(([u, v, q]) => (q ? [...e(u, v), 1] as [number, number, 1] : e(u, v))), abierta);
  // óvalo: frente ancha, pómulo alto y mentón fino
  l.pinta('Rostro' + de, t.piel, c([[0, -2.75], [1.45, -2.45], [2.15, -1.2], [2.1, 0.5], [1.55, 1.85], [0.7, 2.7], [0, 2.9], [-0.7, 2.7], [-1.55, 1.85], [-2.1, 0.5], [-2.15, -1.2], [-1.45, -2.45]]));
  // el modelado: sombra en la sien y bajo el pómulo del lado de la sombra, y la del mentón
  l.pinta('Rostro, sombra' + de, t.sombra, c([[1.95, -0.9], [2.1, 0.4], [1.65, 1.7], [0.75, 2.65], [1.15, 1.75], [1.6, 0.7], [1.75, -0.2]]), c([[-0.5, 2.25], [0, 2.4], [0.5, 2.25], [0, 2.85]]));
  l.pinta('Rostro, rubor' + de, t.rubor, punto(...e(-1.15, 0.95), 0.72 * k, 0.5 * k), punto(...e(1.15, 0.95), 0.72 * k, 0.5 * k));
  // ojos de vidrio: almendra grande, iris con su luz, párpado de arriba con pestañas
  for (const s of [-1, 1]) {
    const o = (u: number, v: number) => e(s * u, v);
    l.pinta('Ojos' + de, P.blanco, curva([o(0.35, -0.42), o(0.85, -0.78), o(1.45, -0.5), o(0.95, -0.2)]));
    // el iris, con el brillo del vidrio calado: deja ver el blanco del ojo
    const [lx, ly] = o(0.8, -0.54), b = 0.08 * k;
    l.pinta('Ojos, iris' + de, iris, punto(...o(0.88, -0.44), 0.27 * k) + `M${n(lx - b)} ${n(ly)}a${n(b)} ${n(b)} 0 1 0 ${n(2 * b)} 0a${n(b)} ${n(b)} 0 1 0 ${n(-2 * b)} 0Z`);
    l.pinta('Rasgos' + de, '#2b1a13', pc([[o(0.3, -0.42), 0.04 * k], [o(0.85, -0.84), 0.16 * k], [o(1.5, -0.48), 0.06 * k]]),
      // pestañas de arriba, cortas
      ...[0.65, 0.95, 1.25].map((u) => pc([[o(u, -0.8 + Math.abs(u - 0.9) * 0.4), 0.035 * k], [o(u + 0.1, -0.98 + Math.abs(u - 0.9) * 0.4), 0.01 * k]])),
      // ceja fina, alta, en arco
      pc([[o(0.25, -1.25), 0.05 * k], [o(0.8, -1.55), 0.12 * k], [o(1.55, -1.2), 0.03 * k]]));
    // pliegue del párpado
    l.pinta('Rostro, sombra' + de, t.sombra, pc([[o(0.45, -0.95), 0.03 * k], [o(0.9, -1.12), 0.08 * k], [o(1.4, -0.9), 0.02 * k]]));
  }
  // nariz: la línea del caballete del lado de la luz, la sombra del otro y las aletas
  // nariz recta: una sombra fina por el caballete del lado de la sombra, la de debajo de la punta y las aletas apenas marcadas
  l.pinta('Rostro, sombra' + de, t.sombra, pc([[e(0.22, -0.55), 0.03 * k], [e(0.3, 0.3), 0.09 * k], [e(0.38, 0.95), 0.06 * k]]), pc([[e(-0.3, 1.22), 0.04 * k], [e(0, 1.3), 0.1 * k], [e(0.3, 1.22), 0.04 * k]]));
  l.pinta('Rasgos' + de, '#2b1a13', pc([[e(-0.4, 1.12), 0.02 * k], [e(-0.25, 1.17), 0.05 * k], [e(-0.12, 1.15), 0.02 * k]]), pc([[e(0.12, 1.15), 0.02 * k], [e(0.25, 1.17), 0.05 * k], [e(0.4, 1.12), 0.02 * k]]));
  // boca chica, el labio de arriba en arco y el de abajo lleno
  const my = 1.85;
  l.pinta('Boca' + de, '#b5545a', c([[-0.55, my - risa * 0.12], [-0.2, my - 0.18], [0, my - 0.1], [0.2, my - 0.18], [0.55, my - risa * 0.12], [0.25, my + 0.3], [0, my + 0.34], [-0.25, my + 0.3]]));
  l.pinta('Rasgos' + de, '#2b1a13', pc([[e(-0.58, my - risa * 0.14), 0.02 * k], [e(0, my + 0.04), 0.07 * k], [e(0.58, my - risa * 0.14), 0.02 * k]]));
};

/* ---------- el marco de la cara ---------- */

/** El rostrillo: la toca de encaje que se ve entre la cara y el marco, y el marco de perlas con sus piedras. Va antes del rostro. */
export const rostrillo = (l: Lienzo, x: number, y: number, k: number, piedras: string = P.carmin) => {
  const e = (u: number, v: number): Pt => [x + u * k, y + v * k];
  const anillo = (r: number, top: number) => Array.from({ length: 23 }, (_, i) => { const a = Math.PI * (0.7 + (i / 22) * 1.6); return e(Math.cos(a) * r, Math.sin(a) * r * 1.08 + top); });
  // la toca: encaje blanco con su calado de puntos
  l.pinta('Toca', P.blanco, curva([...anillo(3.25, -0.2)].map((p) => p), false));
  l.pinta('Toca, calado', P.blancoSombra, ...anillo(2.75, -0.15).filter((_, i) => i % 2).map(([px, py]) => punto(px, py, 0.13 * k)));
  // el marco de oro y, encima, una fila de perlas y otra de piedras
  l.raya('Rostrillo', P.oro, 0.7 * k, curva(anillo(3.55, -0.2), true));
  l.pinta('Rostrillo, perlas', P.blanco, ...anillo(3.55, -0.2).map(([px, py]) => punto(px, py, 0.2 * k)));
  l.pinta('Rostrillo, piedras', piedras, ...anillo(4.05, -0.25).filter((_, i) => i % 3 === 1).map(([px, py]) => punto(px, py, 0.26 * k)));
};

/* ---------- el manto ---------- */

/** Brocateado: en cada nudo de una red en tresbolillo, una flor de cinco pétalos con su botón de oro; entre nudo y nudo, un
 *  roleo de oro en S con dos hojas. Solo donde cabe entero dentro de la tela. */
export const brocateado = (l: Lienzo, nombre: string, oro: string, flor: string, pol: readonly Pt[], paso = 3.2, k = 1) => {
  const b = pol.reduce((a, [x, y]) => [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)], [99, 99, -99, -99]);
  const cabe = (x: number, y: number, m: number) => dentro(pol, x, y) && [0, 1, 2, 3, 4, 5].every((i) => dentro(pol, x + Math.cos(i * 1.047) * m, y + Math.sin(i * 1.047) * m));
  const flores: string[] = [], botones: string[] = [], roleos: string[] = [], hojas: string[] = [];
  const q = (v: number) => n(v * k);
  for (let j = 0, y = b[1] + paso * 0.5; y < b[3]; j++, y += paso * 0.8) for (let x = Math.round(b[0] / paso) * paso + (j % 2 ? paso / 2 : 0); x < b[2]; x += paso) {
    if (cabe(x, y, 1.1 * k)) {
      // cinco pétalos en un solo trazo: de hendidura en hendidura, pasando por la punta de cada uno
      const pt = (a: number, r: number) => `${n(x + Math.cos(a) * r * k)} ${n(y + Math.sin(a) * r * k)}`, A = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / 5, h = Math.PI / 5;
      flores.push(`M${pt(A(0) - h, 0.25)}` + [0, 1, 2, 3, 4].map((i) => `C${pt(A(i) - 0.4, 1.15)} ${pt(A(i) + 0.4, 1.15)} ${pt(A(i) + h, 0.25)}`).join('') + 'Z');
      botones.push(`M${n(x - 0.22 * k)} ${n(y)}a${q(0.22)} ${q(0.22)} 0 1 0 ${q(0.44)} 0a${q(0.22)} ${q(0.22)} 0 1 0 ${q(-0.44)} 0Z`);
    }
    // el tallo sigue a la flor de al lado en la misma hilera, ondeando, con un zarcillo que se enrosca y dos hojas
    const x2 = x + paso, w = (j + Math.round(x / paso)) % 2 ? 1 : -1, mx = x + paso / 2, my = y + w * 0.55 * k;
    if (cabe(x, y, 0.5 * k) && cabe(x2, y, 0.5 * k)) {
      roleos.push(`M${n(x + 0.9 * k)} ${n(y)}Q${n(mx)} ${n(y + w * 1.2 * k)} ${n(x2 - 0.9 * k)} ${n(y)}`, `M${n(mx)} ${n(my)}c${q(0.1)} ${n(-w * 0.9 * k)} ${q(0.9)} ${n(-w * 0.9 * k)} ${q(0.8)} ${n(-w * 0.25 * k)}c${q(-0.1)} ${n(w * 0.35 * k)} ${q(-0.45)} ${n(w * 0.3 * k)} ${q(-0.4)} ${n(w * 0.05 * k)}`);
      hojas.push(`M${n(mx - 0.15 * k)} ${n(my)}q${q(-0.7)} ${n(-w * 0.25 * k)} ${q(-1.15)} ${n(-w * 0.95 * k)}q${q(0.8)} ${n(w * 0.05 * k)} ${q(1.15)} ${n(w * 0.95 * k)}Z`);
    }
  }
  l.raya(`${nombre}, roleos`, oro, 0.34 * k, ...roleos);
  l.pinta(`${nombre}, flores`, flor, ...flores);
  l.pinta(`${nombre}, hojas y botones`, oro, ...hojas, ...botones);
};

/** Galón ancho por los bordes abiertos del manto, con su encaje de puntas por fuera. Cada borde va de arriba a abajo; `s` dice
 *  hacia qué lado queda «afuera» (1: a la izquierda de la marcha). Todos los bordes van en las mismas tres capas. */
export const galonEncaje = (l: Lienzo, bordes: readonly (readonly [readonly Pt[], 1 | -1])[], oro: string = P.oro, nombre = 'Galón') => {
  l.raya(nombre, oro, 1.05, ...bordes.map(([pts]) => curva(pts.map((p) => p), true)));
  // las puntas: medialunas cada 0,9 mm por la cara de afuera
  const d: string[] = [];
  for (const [pts, s] of bordes) for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy * s, ny = ux * s;
    for (let t = 0.45; t < L; t += 0.9) { const x = ax + ux * t + nx * 0.62, y = ay + uy * t + ny * 0.62; d.push(`M${n(x - ux * 0.38)} ${n(y - uy * 0.38)}q${n(nx * 0.55 + ux * 0.38)} ${n(ny * 0.55 + uy * 0.38)} ${n(ux * 0.76)} ${n(uy * 0.76)}Z`); }
  }
  l.pinta(`${nombre}, encaje`, oro, ...d);
};

/* ---------- la corona imperial ---------- */

/** Corona imperial alta: aro con esmaltes, florones, diademas que se juntan arriba en el orbe, el escudo y la cruz de remate.
 *  `x, y`: centro del aro; `k`: escala (1 = 6 mm de ancho). */
export const coronaImperial = (l: Lienzo, x: number, y: number, k: number, o: { escudo?: boolean; de?: string; alto?: number } = {}) => {
  const e = (u: number, v: number): Pt => [x + u * k, y + v * k * (o.alto ?? 1)], de = o.de ?? '';
  const c = (pts: readonly (readonly [number, number, 1?])[]) => curva(pts.map(([u, v, q]) => (q ? [...e(u, v), 1] as [number, number, 1] : e(u, v))));
  // el bonete de terciopelo que llena la corona, y las diademas: cuatro arcos que suben al orbe (dos de frente, dos de perfil)
  l.pinta('Corona, bonete' + de, P.carmin, c([[-2.7, -1.1], [-2.4, -3.2], [-1.2, -4.25], [0, -4.5], [1.2, -4.25], [2.4, -3.2], [2.7, -1.1]]));
  l.raya('Corona, diademas' + de, P.oro, 0.55 * k, ...[[-2.7, -1.25], [-1.2, -0.5], [1.2, -0.5], [2.7, -1.25]].map(([u, f]) => `M${e(u, -1.1).map(n).join(' ')}Q${e(u * 0.95, -4.4 + f).map(n).join(' ')} ${e(0, -4.55).map(n).join(' ')}`));
  l.pinta('Corona, perlas' + de, P.blanco, ...[[-2.35, -2.7], [-1.05, -3.6], [1.05, -3.6], [2.35, -2.7], [-0.6, -2.4], [0.6, -2.4]].map(([u, v]) => punto(...e(u, v), 0.18 * k)));
  // aro y florones
  l.pinta('Corona' + de, P.oro, c([[-3, 0.4, 1], [3, 0.4, 1], [3.05, -1.1, 1], [2.4, -1.35], [2.1, -2.2, 1], [1.7, -1.4], [0.9, -1.55], [0.5, -2.6, 1], [0, -1.6], [-0.5, -2.6, 1], [-0.9, -1.55], [-1.7, -1.4], [-2.1, -2.2, 1], [-2.4, -1.35], [-3.05, -1.1, 1]]));
  l.pinta('Corona, sombra' + de, P.oroOscuro, c([[-3, 0.4, 1], [3, 0.4, 1], [3, -0.05, 1], [-3, -0.05, 1]]), c([[-3, -0.65, 1], [3, -0.65, 1], [3, -0.85, 1], [-3, -0.85, 1]]));
  // esmaltes del aro: rojo, verde y azul, alternados
  for (const [u, col] of [[-2.2, P.carmin], [-1.1, P.verde], [0, P.carmin], [1.1, P.verde], [2.2, P.carmin]] as const) l.pinta(`Corona, esmalte ${col === P.carmin ? 'rojo' : 'verde'}` + de, col, punto(...e(u, -0.33), 0.3 * k, 0.24 * k));
  l.pinta('Corona, esmalte azul' + de, P.azul, ...[-0.5, 0.5].map((u) => punto(...e(u, -2.05), 0.16 * k)), ...[-2.1, 2.1].map((u) => punto(...e(u, -1.75), 0.16 * k)));
  // el orbe, el escudo y la cruz
  l.pinta('Corona' + de, P.oro, punto(...e(0, -4.85), 0.5 * k), c([[-0.14, -5.3, 1], [0.14, -5.3, 1], [0.14, -5.75, 1], [0.48, -5.75, 1], [0.48, -6.05, 1], [0.14, -6.05, 1], [0.14, -6.5, 1], [-0.14, -6.5, 1], [-0.14, -6.05, 1], [-0.48, -6.05, 1], [-0.48, -5.75, 1], [-0.14, -5.75, 1]]));
  if (o.escudo) {
    // el escudo del obispo Mollinedo, chico, en su cartela de oro sobre el bonete
    l.pinta('Corona' + de, P.oro, c([[-0.6, -3.55], [0, -3.75], [0.6, -3.55], [0.55, -2.85], [0, -2.45], [-0.55, -2.85]]));
    l.pinta('Corona, esmalte azul' + de, P.azul, c([[-0.38, -3.4], [0, -3.52], [0.38, -3.4], [0.35, -2.95], [0, -2.7], [-0.35, -2.95]]));
  }
  l.pinta('Corona, brillo' + de, P.oroClaro, punto(...e(-0.18, -5), 0.15 * k), pc([[e(-2.6, 0.05), 0.05 * k], [e(0, -0.05), 0.12 * k], [e(2.6, 0.05), 0.05 * k]]));
};

/* ---------- la wawa waltada ---------- */

/** El Niño fajado: el bulto de mantillas con las cintas cruzadas, la carita y una coronita. `x, y`: la cara; `g`: inclinación
 *  en grados (el bulto cae hacia abajo y a un lado). */
export const waltado = (l: Lienzo, x: number, y: number, k: number, g: number, o: { faja: string; cinta: string; piel: string; sombra: string; rubor: string }) => {
  const a = (g * Math.PI) / 180, e = (u: number, v: number): Pt => [x + (u * Math.cos(a) - v * Math.sin(a)) * k, y + (u * Math.sin(a) + v * Math.cos(a)) * k];
  const c = (pts: readonly (readonly [number, number])[]) => curva(pts.map(([u, v]) => e(u, v)));
  // el bulto, más ancho en los hombros y que se angosta hasta los pies
  l.pinta('Niño, mantillas', o.faja, c([[-1.35, -0.3], [-1.05, -1.15], [0, -1.45], [1.05, -1.15], [1.35, -0.3], [1.25, 2.6], [0.8, 5.4], [0, 6.1], [-0.8, 5.4], [-1.25, 2.6]]));
  l.pinta('Niño, mantillas, pliegues', P.blancoSombra, c([[0.55, 1], [1.2, 1.2], [1, 4.6], [0.4, 5.6], [0.65, 3]]));
  // las cintas cruzadas, de oro sobre carmín
  const cruces = [1.2, 2.5, 3.8].flatMap((v) => [`M${e(-1.2, v).map(n).join(' ')}L${e(1.1, v + 1.15).map(n).join(' ')}`, `M${e(1.2, v).map(n).join(' ')}L${e(-1.1, v + 1.15).map(n).join(' ')}`]);
  l.raya('Niño, cintas', o.cinta, 0.22 * k, ...cruces);
  // la carita, de frente, con su gorrito de encaje
  l.pinta('Niño, gorrito', P.blanco, c([[-1.15, 0.2], [-1.2, -0.9], [0, -1.55], [1.2, -0.9], [1.15, 0.2], [0.8, 0.85], [0, 1.05], [-0.8, 0.85]]));
  l.pinta('Niño, cara', o.piel, c([[-0.8, -0.35], [0, -0.85], [0.8, -0.35], [0.75, 0.4], [0, 0.85], [-0.75, 0.4]]));
  l.pinta('Niño, rasgos', '#2b1a13', ...[-0.32, 0.32].map((u) => pc([[e(u - 0.16, -0.12), 0.03 * k], [e(u, -0.2), 0.09 * k], [e(u + 0.16, -0.12), 0.03 * k]])), punto(...e(0, 0.5), 0.09 * k, 0.06 * k));
  // la coronita
  l.pinta('Niño, corona', P.oro, c([[-0.8, -1.3], [-0.95, -2.7], [-0.45, -2.15], [0, -3.05], [0.45, -2.15], [0.95, -2.7], [0.8, -1.3], [0, -1.5]]), c([[-0.08, -3], [0.08, -3], [0.08, -3.3], [0.25, -3.3], [0.25, -3.45], [0.08, -3.45], [0.08, -3.65], [-0.08, -3.65], [-0.08, -3.45], [-0.25, -3.45], [-0.25, -3.3], [-0.08, -3.3]]));
  void gota;
};
