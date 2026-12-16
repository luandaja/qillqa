// Iquitos, turismo: la Casa de Fierro, en la esquina de la Plaza de Armas, pintada con tintes sobre llanchama. Se ve por la esquina,
// con los vanos que tiene: seis a la izquierda y cinco a la derecha; arriba arco rebajado y baranda de dos aspas, abajo vano recto
// entre postes de base roja; techo en dos niveles y linterna. Adelante pasa un motocarro y detrás asoman aguajes.
import { bg, type Template } from '../../../botones/templates/kit';
import { n, poly, type Nodo, type Pt } from './_dibujo';
import { curva, lienzo, pincelada, punto, type Lienzo } from './_retablo';
import { hojaMonte, llanchama, margen, puntos, TINTE as T } from './_llanchama';
import { pie } from './_pie';

/** Aguaje: tronco con anillos y hojas en abanico. */
const aguaje = (l: Lienzo, x: number, y: number, pie: number, e: number) => {
  l.pinta('Aguaje, tronco, huito', T.huito, pincelada([[x, y, 1.5], [x + 0.3, (y + pie) / 2, 1.6], [x, pie, 1.9]])); l.pinta('Aguaje, tronco', T.barro, pincelada([[x, y, 0.9], [x + 0.3, (y + pie) / 2, 1], [x, pie, 1.3]]));
  l.raya('Aguaje, anillos', T.huito, 0.24, ...Array.from({ length: Math.floor((pie - y - 2) / 1.3) }, (_, i) => `M${n(x - 0.28)} ${n(y + 2 + i * 1.3)}q0.45 0.35 0.9 0`));
  // los dos abanicos de atrás primero; después los tres de adelante
  [[-130, 4.2], [-50, 4.2], [-168, 3.6], [-12, 3.6], [-90, 4.4]].forEach(([g, d], i) => { const a = (g * Math.PI) / 180, cx = x + Math.cos(a) * d * e, cy = y + Math.sin(a) * d * e * 0.9, k = 9, atras = i < 2, nombre = atras ? 'Aguaje, hojas de atrás' : 'Aguaje, hojas';
    l.pinta('Aguaje, tronco, huito', T.huito, pincelada([[x, y, 0.5], [cx, cy, 0.4]]));
    const b: Nodo[] = [[cx - Math.cos(a) * 0.8, cy - Math.sin(a) * 0.8, 1]]; for (let j = 0; j < k; j++) { const t = a - 1.75 + (j / (k - 1)) * 3.5, r = 2.9 * e; b.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r, 1]); if (j < k - 1) b.push([cx + Math.cos(t + 0.22) * r * 0.58, cy + Math.sin(t + 0.22) * r * 0.58, 1]); }
    l.pinta(nombre, atras ? T.monte : T.hoja, curva(b)); if (!atras) l.raya(`${nombre}, rayas`, T.monte, 0.22, ...Array.from({ length: k }, (_, j) => { const t = a - 1.75 + (j / (k - 1)) * 3.5; return `M${n(cx)} ${n(cy)}L${n(cx + Math.cos(t) * 2.2 * e)} ${n(cy + Math.sin(t) * 2.2 * e)}`; })); l.raya(`${nombre}, huito`, T.huito, 0.26, curva(b)); });
};

export default { order: 23, id: 'lug-iquitos-casa-de-fierro', name: 'Iquitos, la Casa de Fierro', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = lienzo(), X0 = 2.2, H = 4.6, R = 0.64, linea = (...p: Pt[]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${n(y)}`).join('');
    aguaje(l, -12.6, -12, -2, 0.74); aguaje(l, 15.6, -13.6, -2, 0.84);
    /** Un lado en perspectiva: `t` desde la esquina (0) hasta el fondo (1), `v` alto desde el horizonte. */
    const cara = (s: 1 | -1, W: number) => (t: number, v: number): Pt => { const w = 1 / (1 + t * (1 / R - 1)); return [X0 + (s * W * (1 - w)) / (1 - R), H + v * w]; };
    const izq = cara(-1, 22), der = cara(1, 17.6);
    // techo: faldón sobre la galería, franja con rejillas, segundo techo y linterna a dos aguas
    const CUMBRE: Pt = [X0 - 1.4, H - 17.4], FIN = izq(0.5, -17.2), techo = (s: 1 | -1, b: Nodo[]) => { l.pinta(s > 0 ? 'Techo, derecha' : 'Techo, izquierda', s > 0 ? '#a23517' : T.achiote, curva(b)); l.raya('Techo, huito', T.huito, 0.32, curva(b)); };
    const calamina = (s: 1 | -1, a: Pt, b: Pt, c: Pt, d: Pt, k: number) => l.raya(s > 0 ? 'Techo, calaminas de la derecha' : 'Techo, calaminas', s > 0 ? T.achiote : '#8f2c12', 0.24, ...Array.from({ length: k }, (_, i) => { const f = (i + 0.6) / k, t = (1 - 1 / (1 + f * (1 / R - 1))) / (1 - R); return linea([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [d[0] + (c[0] - d[0]) * t, d[1] + (c[1] - d[1]) * t]); }));
    const losa: string[] = [], e = (p: Pt): Nodo => [p[0], p[1], 1];
    for (const [s, en, vanos] of [[-1, izq, 6], [1, der, 5]] as const) {
      const cuadro = (t0: number, t1: number, v0: number, v1: number) => poly([en(t0, v0), en(t1, v0), en(t1, v1), en(t0, v1)]);
      const arriba = s < 0 ? [en(0, -14.3), en(1.02, -14.4), FIN, CUMBRE] as const : [en(0, -14.3), en(1.02, -14.4), CUMBRE, CUMBRE] as const;
      techo(s, arriba.map(e)); calamina(s, ...arriba, vanos * 2 + 2);
      l.pinta('Casa, planchas', T.clara, cuadro(0, 1, -14.2, -12.6), cuadro(0, 1, -11.2, 5)); l.raya('Casa, huito', T.huito, 0.28, cuadro(0, 1, -14.2, -12.6));
      const faldon = [en(0, -10.8), en(1.05, -10.8), en(0.98, -13), en(0, -13)] as const; techo(s, faldon.map(e)); calamina(s, ...faldon, vanos * 3);
      const a = 0.15 / vanos, p = (1 - a) / vanos;
      for (let i = 0; i < vanos; i++) {
        const t0 = a + i * p, t1 = t0 + p - a, m = (t0 + t1) / 2, q = (t1 - t0);
        l.pinta('Rejillas', T.agua, cuadro(t0 + q * 0.08, m - q * 0.06, -13.95, -13.3), cuadro(m + q * 0.06, t1 - q * 0.08, -13.95, -13.3));
        // arriba, arco rebajado; abajo, vano recto con tornapuntas
        const arco = `${linea(en(t0, -3.3), en(t0, -9))}C${[en(t0 + q * 0.22, -10.5), en(t1 - q * 0.22, -10.5), en(t1, -9)].map((c) => c.map(n).join(' ')).join(' ')}L${en(t1, -3.3).map(n).join(' ')}Z`, recto = cuadro(t0, t1, -2.3, 5);
        l.pinta('Vanos', T.agua, arco, recto); l.pinta('Puertas', T.guisador, cuadro(m - q * 0.24, m + q * 0.24, -8, -3.3), cuadro(m - q * 0.24, m + q * 0.24, -0.9, 5)); l.raya('Casa, huito', T.huito, 0.28, arco, recto);
        l.raya('Puertas, hojas', T.barro, 0.22, linea(en(m, -8), en(m, -3.3)), linea(en(m, -0.9), en(m, 5)));
        l.raya('Fierros', T.clara, 0.3, linea(en(t0, -0.9), en(t0 + q * 0.24, -2.2)), linea(en(t1, -0.9), en(t1 - q * 0.24, -2.2)), ...[[t0, m], [m, t1]].map(([x, y]) => linea(en(x, -3.5), en(y, -6)) + linea(en(x, -6), en(y, -3.5))), linea(en(m, -3.5), en(m, -6)));
        l.raya('Pasamanos', T.achiote, 0.5, linea(en(t0, -6.1), en(t1, -6.1)));
        l.pinta('Bases', T.achiote, cuadro(t1, t1 + a, 3.5, 5));
      }
      losa.push(...Array.from({ length: vanos * 3 }, (_, i) => `M${en((i + 0.7) / (vanos * 3 + 0.4), -2.8).map(n).join(' ')}h0.01`));
      l.pinta('Vereda', T.barro, cuadro(0, 1.04, 5, 5.9)); l.raya('Casa, huito', T.huito, 0.28, cuadro(0, 1.04, 5, 5.9), linea(en(1, -11), en(1, 5)));
    }
    // poste de la esquina
    const poste = (v0: number, v1: number, w: number) => poly([[X0 - w, H + v0], [X0 + w, H + v0], [X0 + w, H + v1], [X0 - w, H + v1]]);
    l.pinta('Poste y linterna', T.clara, poste(-10.8, 5.4, 0.62)); l.pinta('Poste, base, y linterna, techo', T.achiote); l.raya('Poste y linterna, huito', T.huito, 0.3, poste(-10.8, 3.3, 0.62), poste(3.3, 5.7, 0.85));
    // linterna
    const lz = (x: number, v: number): Pt => [X0 + x, H + v * (1 + (x / 22) * (1 - R))], muro = [lz(-10, -16.8), lz(-1.4, -16.8), lz(-1.4, -18.8), lz(-10, -18.8)], G: Pt = [X0 + 1.5, H - 16.4], G1: Pt = [X0 + 1.5, H - 18.2], K: Pt = [X0 + 0.2, H - 21], techito: Nodo[] = [lz(-10.6, -18.6), lz(-1.7, -18.6), K, lz(-9, -21)].map(e);
    l.pinta('Poste y linterna', T.clara, poly(muro), poly([muro[1], G, G1, K, muro[2]])); l.pinta('Poste, base, y linterna, techo', T.achiote, poste(3.3, 5.7, 0.85), curva(techito)); l.pinta('Linterna, rejillas', T.agua, ...[-9.4, -7.4, -5.4, -3.4].map((x) => poly([lz(x, -18.1), lz(x + 1.4, -18.1), lz(x + 1.4, -17.2), lz(x, -17.2)])));
    l.raya('Poste y linterna, huito', T.huito, 0.3, linea(muro[3], muro[0], muro[1], G, G1), linea(muro[1], muro[2]), curva(techito), linea(K, [G1[0] + 0.5, G1[1] + 0.5]));
    // motocarro: va hacia la izquierda
    const E = 0.86, mx = 8.6, my = 14, en = (x: number, y: number): Pt => [mx + x * E, my + y * E], M = (x: number, y: number, q: 0 | 1 = 0): Nodo => q ? e(en(x, y)) : en(x, y), tubo = (...p: [number, number, number][]) => pincelada(p.map(([x, y, w]) => [...en(x, y), w] as const));
    const cabina: Nodo[] = [M(-0.4, -1.4, 1), M(0, -3.1, 1), M(1.8, -2.9), M(5, -3.4), M(5.4, -1.2, 1)], toldo: Nodo[] = [M(-1.3, -5.6, 1), M(-0.6, -6.7), M(2.4, -7), M(5.4, -6.6), M(6, -5.5, 1)], moto: Nodo[] = [M(-4.2, -3.6), M(-3, -3.9), M(-2, -3.2), M(-0.2, -3, 1), M(-0.2, -1.6, 1), M(-2.4, -1.5), M(-3.8, -2.4)];
    l.pinta('Motocarro, fondo', T.huito, poly([en(-0.3, -5.8), en(5.4, -5.8), en(5.2, -2.6), en(-0.1, -2.6)]), tubo([-4.4, -0.9, 0.5], [-3.4, -3.6, 0.5], [-3, -4.9, 0.4], [-2, -5, 0.35]), punto(...en(-4.6, -0.7), 1.2), punto(...en(3.6, -0.7), 1.2));
    l.pinta('Motocarro', T.guisador, curva(cabina), curva(toldo)); l.pinta('Motocarro, moto', T.achiote, curva(moto), curva([M(1.4, -2.8, 1), M(4.2, -2.9, 1), M(4.8, -4.8), M(4.1, -4.9), M(3.4, -3.8), M(1.4, -3.7)])); l.raya('Puntos de la losa y el motocarro', T.achiote, 0.42, ...losa, puntos([en(0.4, -2.2), en(4.9, -2.3)], 0.8), puntos([en(-0.4, -6), en(5.2, -6)], 0.8));
    l.raya('Motocarro, huito', T.huito, 0.3, curva(cabina), curva(toldo), curva(moto)); l.pinta('Motocarro, llantas', T.huito, punto(...en(-4.6, -0.7), 1.15), punto(...en(3.6, -0.7), 1.15)); l.pinta('Motocarro, aros', T.clara, punto(...en(-4.6, -0.7), 0.6), punto(...en(3.6, -0.7), 0.6));
    // plantas al pie
    hojaMonte(l, [-16, 14.6], [-20.4, 9.4], 1.4, 0.6, 'hoja', 4); hojaMonte(l, [-15.4, 14.6], [-15, 9.6], 1.2, 0.4, 'hoja', 4); hojaMonte(l, [-14.6, 14.6], [-9.8, 11], 1.3, -0.6, 'hoja', 4); hojaMonte(l, [17.8, 14.4], [20.8, 9.8], 1.2, 0.5, 'hoja', 4);
    return { bg: bg({ a: T.fibra }), layers: [...llanchama(63, 20), ...margen(21, '#26343a', 15.6, 'linea', 22.8, { lado: 'izquierda', arriba: 11.3, costado: 11.4 }), ...l.capas(), ...pie('Casa de Fierro', T.clara)] };
  } } satisfies Template;
