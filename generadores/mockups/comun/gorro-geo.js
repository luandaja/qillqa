// Geometría de los gorros, en mm: x derecha, y arriba, z hacia la cámara. Todo son grillas paramétricas
// (paños, visera, ala) más las puntadas, que son hilos de verdad: así dan su propia sombra.
export const RAD = Math.PI / 180;
export const mix = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const paso = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const gauss = (x, s) => Math.exp(-(x * x) / (s * s));
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mas = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const largo = (a) => Math.hypot(a[0], a[1], a[2]);
export const unit = (a) => { const l = largo(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// Materiales (el trazador usa los mismos números). +16 = zona imprimible.
export const MAT = { sarga: 1, hilo: 2, hueco: 3, malla: 4, espuma: 5, lona: 6, ojal: 7 };
export const ZONA = 16;

const hash = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const q = (t) => t * t * t * (t * (t * 6 - 15) + 10);
/** Ruido suave en −1..1. */
export function ruido(x, y = 0, z = 0) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = q(x - i), b = q(y - j), c = q(z - k);
  const L = (dj, dk) => mix(hash(i, j + dj, k + dk), hash(i + 1, j + dj, k + dk), a);
  return 2 * mix(mix(L(0, 0), L(1, 0), b), mix(L(0, 1), L(1, 1), b), c) - 1;
}
export const azar = (n) => hash(n, 17, 91);

/** Acumula triángulos: por vértice, posición, normal y coordenadas de tela en mm. */
export class Malla {
  constructor() { this.p = []; this.n = []; this.t = []; this.tri = []; this.mat = []; }
  vertice(p, n, u, v) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.t.push(u, v); return this.p.length / 3 - 1; }
  cara(a, b, c, m) { this.tri.push(a, b, c); this.mat.push(m); }
  /** Grilla nu × nv de puntos f(i, j). Las normales salen de los vecinos; la tela, de tela(i, j) o de los largos. */
  grilla(nu, nv, f, m, { tela, cierra = false } = {}) {
    const P = []; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) P.push(f(i, j));
    const at = (i, j) => P[j * nu + i], base = this.p.length / 3, W = new Float64Array(nu), c0 = nu >> 1;
    for (let j = 0; j < nv; j++) {
      const U = new Float64Array(nu);
      for (let i = c0 + 1; i < nu; i++) U[i] = U[i - 1] + largo(sub(at(i, j), at(i - 1, j)));
      for (let i = c0 - 1; i >= 0; i--) U[i] = U[i + 1] - largo(sub(at(i, j), at(i + 1, j)));
      for (let i = 0; i < nu; i++) {
        if (j) W[i] += largo(sub(at(i, j), at(i, j - 1)));
        const a = cierra && i === 0 ? at(nu - 2, j) : at(Math.max(0, i - 1), j), b = cierra && i === nu - 1 ? at(1, j) : at(Math.min(nu - 1, i + 1), j);
        let du = sub(b, a); const dv = sub(at(i, Math.min(nv - 1, j + 1)), at(i, Math.max(0, j - 1)));
        if (largo(du) < 1e-6) { const jj = j ? j - 1 : 1; du = sub(at(Math.min(nu - 1, i + 1), jj), at(Math.max(0, i - 1), jj)); }
        const t = tela ? tela(i, j, at(i, j)) : [U[i], W[i]];
        this.vertice(at(i, j), unit(cruz(du, dv)), t[0], t[1]);
      }
    }
    for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu - 1; i++) {
      const a = base + j * nu + i, mt = typeof m === 'function' ? m(i, j) : m;
      if (largo(sub(at(i, j), at(i + 1, j))) > 1e-7) this.cara(a, a + 1, a + nu, mt);
      if (largo(sub(at(i, j + 1), at(i + 1, j + 1))) > 1e-7) this.cara(a + 1, a + nu + 1, a + nu, mt);
    }
    return P;
  }
  /** Una puntada: hilo combado de a → b que entra en la tela por las puntas. */
  puntada(a, b, n, r, semilla) {
    const d = unit(sub(b, a)), lado = unit(cruz(d, n)), up = unit(cruz(lado, d)), S = 7, K = 7, base = this.p.length / 3, L = largo(sub(b, a));
    const giro = (azar(semilla) - 0.5) * 0.10 * L;
    for (let s = 0; s < S; s++) {
      const t = s / (S - 1), z = 2 * t - 1, arco = 1 - z * z * z * z;
      const c = mas(mas(mas(a, d, t * L), up, r * (-0.75 + 1.25 * arco)), lado, giro * z * 0.5), rr = r * (0.62 + 0.38 * arco);
      for (let k = 0; k < K; k++) {
        const w = (k / (K - 1)) * Math.PI * 1.24 - 0.12 * Math.PI, N = mas(mas([0, 0, 0], lado, Math.cos(w)), up, Math.sin(w));
        this.vertice(mas(c, N, rr), unit(mas(N, d, z * Math.abs(z) * 0.55)), t * L, w * r);
      }
    }
    for (let s = 0; s < S - 1; s++) for (let k = 0; k < K - 1; k++) { const i = base + s * K + k; this.cara(i, i + 1, i + K, MAT.hilo); this.cara(i + 1, i + K + 1, i + K, MAT.hilo); }
  }
  /** Costura a lo largo de una línea de { p, n }: reparte puntadas de largo parejo. */
  costura(linea, { largo: L = 2.7, aire = 0.75, r = 0.3, semilla = 1 } = {}) {
    const S = [0]; for (let i = 1; i < linea.length; i++) S.push(S[i - 1] + largo(sub(linea[i].p, linea[i - 1].p)));
    let k = 0; const en = (s) => { while (k < S.length - 2 && S[k + 1] < s) k++; while (k > 0 && S[k] > s) k--; const t = clamp((s - S[k]) / (S[k + 1] - S[k] || 1)); return { p: mas(linea[k].p, sub(linea[k + 1].p, linea[k].p), t), n: linea[k].n }; };
    let j = semilla * 1000;
    for (let s = aire; s + L < S[S.length - 1]; s += L + aire) { const l = L * (0.95 + 0.1 * azar(j)), a = en(s), b = en(s + l); this.puntada(a.p, b.p, en(s + l / 2).n, r, j++); }
  }
  /** Ojal bordado: rosca aplanada con hilos radiales y el hueco al fondo. */
  ojal(c, n, R = 3.9, r = 1.35) {
    const x = unit(cruz([0, 1, 0.01], n)), y = cruz(n, x);
    this.grilla(57, 13, (i, j) => {
      const w = (i / 56) * 2 * Math.PI, b = (j / 12) * Math.PI, rr = R + r * Math.cos(b) * (1 + 0.05 * Math.sin(w * 19)), e = mas(mas([0, 0, 0], x, Math.cos(w)), y, Math.sin(w));
      return mas(mas(c, e, rr), n, r * 0.62 * Math.sin(b) - 0.1);
    }, MAT.ojal, { cierra: true, tela: (i, j) => [(i / 56) * 2 * Math.PI * R, j * 0.3] });
    this.grilla(25, 2, (i, j) => { const w = (i / 24) * 2 * Math.PI; return mas(mas(mas(c, x, Math.cos(w) * j * (R - r * 0.7)), y, Math.sin(w) * j * (R - r * 0.7)), n, 0.12); }, MAT.hueco);
  }
  /** Botón forrado. */
  boton(c, n, R = 7.6, h = 5.4) {
    const x = unit(cruz([0, 0, 1], n)), y = cruz(n, x);
    this.grilla(49, 18, (i, j) => {
      const w = (i / 48) * 2 * Math.PI, b = (j / 17) * Math.PI * 0.56, rr = R * Math.pow(Math.sin(b), 0.92) * (1 + 0.012 * Math.sin(w * 9 + 1) * paso(0.8, 1.6, b));
      return mas(mas(mas(c, x, rr * Math.cos(w)), y, rr * Math.sin(w)), n, h * Math.cos(b));
    }, MAT.sarga, { cierra: true, tela: (i, j) => { const w = (i / 48) * 2 * Math.PI, b = (j / 17) * 1.75 * R; return [b * Math.cos(w), b * Math.sin(w)]; } });
  }
}

/** Corta [−1, 1] en n puntos, más juntos hacia los bordes (ahí están las costuras). */
const columnas = (n, medio, zonaMm = 9, parte = 0.28) => {
  const out = [], e = Math.min(0.45, zonaMm / medio), k = Math.round(n * parte);
  for (let i = 0; i < n; i++) out.push(i < k ? -1 + e * (i / k) : i > n - 1 - k ? 1 - e * ((n - 1 - i) / k) : mix(-1 + e, 1 - e, (i - k) / (n - 1 - 2 * k)));
  return out;
};

/** Derivada numérica → normal hacia afuera de una superficie S(a, b). */
export const normalDe = (S, a, b, e = 1e-3) => unit(cruz(sub(S(a + e, b), S(a - e, b)), sub(S(a, b + e), S(a, b - e))));

/** Gorra de 5 paños con visera. `o` cambia proporciones y telas (clásica / trucker). */
export function armarGorra(o) {
  const g = new Malla(), T = o.tope, TV = 73 * RAD;
  const yv = (x, z) => o.alza - o.arco * x * x - o.caida * (z - o.b);
  const yb = (th) => { const t = Math.abs(th), x = o.a * Math.sin(th); return mix(yv(x, o.b * Math.cos(th)), o.atras, paso(58 * RAD, 150 * RAD, t)); };
  // Copa: superelipse por meridiano; más cuadrada adelante (entretela) y más redonda atrás.
  const S = (th, ps) => {
    const t = Math.abs(th), f = paso(125 * RAD, 25 * RAD, t), n = mix(o.nAtras, o.nFrente, f), c = Math.max(0, Math.cos(ps)), s = Math.sin(ps), r = Math.pow(Math.pow(c, n) + Math.pow(s, n), -1 / n);
    const h = s * r, ro = c * r * (1 - mix(0.0, o.inclina, f) * h) + mix(o.panzaLado, o.panzaFrente, f) * Math.sin(Math.PI * h) * Math.sqrt(Math.max(0, 1 - h));
    const b = [o.a * Math.sin(th), yb(th), o.b * Math.cos(th)];
    return [T[0] + (b[0] - T[0]) * ro, b[1] + (T[1] - b[1]) * h + o.cresta * f * gauss(ps - o.crestaEn, 0.34) * Math.cos(ps), T[2] + (b[2] - T[2]) * ro];
  };
  const s1 = (ps) => (o.s1 + o.s1Abre * Math.pow(ps / (Math.PI / 2), 1.4)) * RAD, s2 = () => 116 * RAD, s3 = () => 180 * RAD;
  const panos = [
    { id: 'frente', a: (p) => -s1(p), b: s1, n: 150, plano: o.planoFrente ?? 0, mov: o.movFrente, mat: o.matFrente + ZONA },
    { id: 'der', a: s1, b: s2, n: 120, plano: 2.6, mov: o.movLado, mat: o.matLado },
    { id: 'izq', a: (p) => -s2(p), b: (p) => -s1(p), n: 120, plano: 2.6, mov: o.movLado, mat: o.matLado },
    { id: 'atrasD', a: s2, b: s3, n: 70, plano: 2, mov: o.movLado, mat: o.matLado },
    { id: 'atrasI', a: (p) => -s3(p), b: (p) => -s2(p), n: 70, plano: 2, mov: o.movLado, mat: o.matLado },
  ];
  const TB = 96;
  for (const p of panos) {
    p.th = (al, ps) => mix(p.a(ps), p.b(ps), (al + 1) / 2);
    p.hw = []; p.m = [0];
    for (let k = 0; k <= TB; k++) {
      const ps = (k / TB) * Math.PI / 2; let L = 0, q0 = S(p.th(-1, ps), ps);
      for (let i = 1; i <= 16; i++) { const q1 = S(p.th(-1 + i / 8, ps), ps); L += largo(sub(q1, q0)); q0 = q1; }
      p.hw.push(L / 2);
      if (k) p.m.push(p.m[k - 1] + largo(sub(S(p.th(0, ps), ps), S(p.th(0, ps - Math.PI / 2 / TB), ps - Math.PI / 2 / TB))));
    }
    const tab = (T2) => (ps) => { const x = clamp(ps / (Math.PI / 2)) * TB, i = Math.min(TB - 1, Math.floor(x)); return mix(T2[i], T2[i + 1], x - i); };
    p.medio = tab(p.hw); p.alto = tab(p.m);
    p.psDe = (m) => { let k = 0; while (k < TB - 1 && p.m[k + 1] < m) k++; return ((k + (m - p.m[k]) / (p.m[k + 1] - p.m[k])) / TB) * Math.PI / 2; };
    // Relieve: surco de la costura, margen doblado debajo, hundido del pespunte, fruncido y caída de la tela.
    p.Q = (al, ps) => {
      const th = p.th(al, ps), P = S(th, ps), hw = p.medio(ps), m = p.alto(ps), ds = Math.max(0, (1 - Math.abs(al)) * hw), cerca = paso(1, 12, hw);
      const e = 2e-3, N = ps > 1.55 ? [0, 1, 0] : normalDe(S, th, Math.max(ps, 3e-3), e), lado = al > 0 ? 7.3 : 2.1;
      const esp = p.id === 'frente' ? o.espumaMm ?? 0 : 0;
      let d = -p.plano * (1 - al * al) * Math.sin(ps) * cerca;
      d += cerca * (-0.55 * gauss(ds, 0.85) + o.margen * (1 - paso(5.2, 7.6, ds)) - 0.22 * gauss(ds - o.pespunte, 0.75));
      d += esp * paso(0, 8, ds) * paso(0, 7, m) * cerca;
      d += cerca * gauss(ds, 5.5) * paso(0, 2.2, ds) * o.frunce * (ruido(m / 3.1, lado, p.n) + 0.6 * ruido(m / 7.5, lado + 9, p.n));
      d += mix(Math.min(o.movFrente, o.movLado), p.mov, paso(0, 14, ds)) * (ruido(P[0] / 38 + 4, P[1] / 38, P[2] / 38) + 0.45 * ruido(P[0] / 17, P[1] / 17 + 7, P[2] / 17));
      if (Math.abs(th) < TV + 0.1) d -= 1.5 * gauss(m, 1.7);
      d += 0.16 * gauss(m, 9) * ruido(th * 22, 5);
      return { p: mas(P, N, d), n: N };
    };
    const cols = columnas(p.n, p.medio(0.4)), nv = p.id.startsWith('atras') ? 110 : 230;
    const P = g.grilla(cols.length, nv, (i, j) => p.Q(cols[i], (j / (nv - 1)) * Math.PI / 2).p, p.mat !== MAT.malla ? p.mat : (i, j) => {
      // La malla remata en cinta: junto a las costuras, abajo y bajo el botón la tela es llena.
      const ps = (j / (nv - 1)) * Math.PI / 2, ds = (1 - Math.abs((cols[i] + cols[i + 1]) / 2)) * p.medio(ps); return ds < o.cinta || p.alto(ps) < o.cinta * 1.5 || p.medio(ps) < 9 ? MAT.sarga : MAT.malla;
    });
    // Borde de la boca: dobla hacia adentro y sube (tafilete).
    g.grilla(cols.length, 16, (i, j) => {
      const A = P[i], th = p.th(cols[i], 0), D = unit(sub(S(th, 0), S(th, 0.01))), N = normalDe(S, th, 0.004), r = 1.1;
      if (j < 11) { const b = (j / 10) * Math.PI; return mas(mas(A, N, r * (Math.cos(b) - 1)), D, r * Math.sin(b)); }
      return mas(mas(A, N, -2 * r - (j - 10) * 0.25), D, -(j - 10) * 5);
    }, o.matRibete);
  }
  // Relleno, como en las fotos de catálogo: por los agujeros de la malla se ve tela en sombra y no el otro lado.
  if (o.relleno) g.grilla(161, 60, (i, j) => { const p = S(-Math.PI + (i / 160) * 2 * Math.PI, (j / 59) * Math.PI / 2); return [p[0] * 0.93, p[1] - 6 + 3 * (1 - j / 59), p[2] * 0.93 - 1]; }, MAT.sarga, { cierra: true });
  const [frente, der, izq, aD, aI] = panos, linea = (p, f, n = 500) => Array.from({ length: n }, (_, i) => f(p, i / (n - 1)));
  // Pespuntes dobles a los lados de cada costura.
  let sem = 1;
  const junto = (p, signo, d, hasta = 1.49) => g.costura(linea(p, (p2, t) => { const ps = mix(0.015, hasta, t), hw = p2.medio(ps); return p2.Q(signo * (1 - Math.min(d / hw, 0.9)), ps); }), { semilla: sem++, ...o.hilo });
  for (const [p, s] of [[frente, 1], [frente, -1], [der, -1], [izq, 1], [der, 1], [izq, -1], [aD, -1], [aI, 1]]) junto(p, s, o.pespunte);
  // Pespunte del tafilete, a los lados.
  for (const p of [der, izq]) { const ps = p.psDe(o.tafilete ?? 11); g.costura(linea(p, (p2, t) => p2.Q(mix(-0.985, 0.985, t), ps), 300), { semilla: sem++, ...o.hilo }); }
  if (o.ojales) for (const p of [der, izq]) { const c = p.Q((p === der ? 1 : -1) * o.ojalAl, p.psDe(o.ojalAlto)); g.ojal(mas(c.p, c.n, 0.1), c.n); }
  g.boton(mas(S(0, 1.55), [0, 1, 0], 0.5), unit([0, 1, 0.05]));

  // Visera: superficie y(x, z) combada; contorno en planta, filas de pespunte paralelas al borde.
  const zE = o.b * Math.cos(TV), xE = o.a * Math.sin(TV), fondoV = o.b + o.visera - zE, nV = o.nVisera;
  const O = (t) => { const w = t * Math.PI / 2, s = Math.sin(w), c = Math.cos(w), r = Math.pow(Math.pow(Math.abs(s), nV) + Math.pow(Math.abs(c), nV), -1 / nV); return [xE * s * r + Math.sign(t) * o.vuelo * Math.pow(Math.sin(2 * Math.abs(w)), 0.8), zE + fondoV * c * r]; };
  const M = 900, borde = Array.from({ length: M + 1 }, (_, i) => O(-1 + (2 * i) / M));
  const aBorde = (x, z) => { let m = 1e9; for (let i = 0; i < M; i++) { const a = borde[i], b = borde[i + 1], ex = b[0] - a[0], ez = b[1] - a[1], t = clamp(((x - a[0]) * ex + (z - a[1]) * ez) / (ex * ex + ez * ez || 1)), d = Math.hypot(x - a[0] - ex * t, z - a[1] - ez * t); if (d < m) m = d; } return m; };
  const filas = Array.from({ length: o.filas }, (_, i) => o.fila0 + i * o.filaPaso), gr = 1.75;
  const alturaV = (x, z, d) => {
    let h = d < gr ? gr * Math.sqrt(Math.max(0, 1 - (1 - d / gr) ** 2)) : gr;
    for (const f of filas) h -= 0.55 * gauss(d - f, 1.25);
    h += 0.08 * ruido(x / 6, z / 6, 3) * paso(0, 4, d) + 0.35 * ruido(x / 40, z / 40, 8) * paso(0, 20, d);
    return yv(x, z) + h;
  };
  const NU = 420, NV = 170, plan = (i, j) => { const t = -1 + (2 * i) / (NU - 1), a = O(t), th = t * TV, b = [(o.a - 5) * Math.sin(th), (o.b - 5) * Math.cos(th)], w = Math.pow(j / (NV - 1), 1.25); return [mix(a[0], b[0], w), mix(a[1], b[1], w)]; };
  // La tela da la vuelta al canto: ahí la coordenada avanza por el arco, hacia afuera.
  const dV = new Float32Array(NU * NV), enTela = (i, p, d, s) => { const a = O(-1 + (2 * Math.max(0, i - 1)) / (NU - 1)), b = O(-1 + (2 * Math.min(NU - 1, i + 1)) / (NU - 1)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, r = d < gr ? gr * (Math.PI / 2 - Math.acos(1 - d / gr)) - (gr - d) : 0; return [p[0] * (1 + o.arco * o.arco * p[0] * p[0] * 0.66) - s * r * ((b[1] - a[1]) / l), -p[2] - s * r * ((b[0] - a[0]) / l)]; };
  g.grilla(NU, NV, (i, j) => { const [x, z] = plan(i, j), d = (dV[j * NU + i] = j ? aBorde(x, z) : 0); return [x, alturaV(x, z, d), z]; }, MAT.sarga, { tela: (i, j, p) => enTela(i, p, dV[j * NU + i], 1) });
  g.grilla(NU, 40, (i, j) => { const [x, z] = plan(i, Math.round((j / 39) ** 2 * (NV - 1))), d = j ? aBorde(x, z) : 0; return [x, yv(x, z) - (d < gr ? gr * Math.sqrt(Math.max(0, 1 - (1 - d / gr) ** 2)) : gr), z]; }, MAT.sarga, { tela: (i, j, p) => [p[0], -p[2]] });
  const enV = (x, z, d) => { const f = (a, b) => [a, alturaV(a, b, d), b], n = unit([0.0 - (yv(x + 0.5, z) - yv(x - 0.5, z)), 1, -(yv(x, z + 0.5) - yv(x, z - 0.5))]); return { p: f(x, z), n }; };
  for (const f of filas) {
    let tramo = []; const tramos = [tramo];
    for (let i = 1; i < M; i++) {
      const a = borde[i - 1], b = borde[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = borde[i][0] + ((b[1] - a[1]) / l) * f, z = borde[i][1] - ((b[0] - a[0]) / l) * f;
      const dentro = Math.hypot(x / (o.a - 0.8), z / (o.b - 0.8)) < 1 || z < zE - 2 || aBorde(x, z) < f - 0.6;
      if (!dentro) tramo.push(enV(x, z, f)); else if (tramo.length) tramos.push((tramo = []));
    }
    for (const t of tramos) if (t.length > 4) g.costura(t, { semilla: sem++, ...o.hilo, largo: 2.9 });
  }
  return { g, S, frente, ref: o.ref, alto: o.altoUtil, centro: o.centroUtil };
}

/** Malla del diseño: baja por el meridiano central y de ahí sale en geodésicas a los lados,
 *  que es como se apoya una lámina plana sobre el paño. */
export function mallaDiseno({ S, frente, ref, centro }, proyecta, { domain, grid: [nx, ny] }) {
  const pts = [], col0 = [];
  const avanza = (th, ps, t, ds) => {
    const P = S(th, ps), meta = mas(P, t, ds); let a = th, b = ps;
    for (let k = 0; k < 5; k++) {
      const e = 1e-3, A = S(a, b), da = sub(S(a + e, b), S(a - e, b)).map((x) => x / 2 / e), db = sub(S(a, b + e), S(a, b - e)).map((x) => x / 2 / e), r = sub(meta, A);
      const aa = dot(da, da), bb = dot(db, db), ab = dot(da, db), ra = dot(r, da), rb = dot(r, db), D = aa * bb - ab * ab;
      a += (ra * bb - rb * ab) / D; b += (rb * aa - ra * ab) / D;
    }
    const n = normalDe(S, a, b), d = sub(S(a, b), P); return [a, b, unit(mas(d, n, -dot(d, n)))];
  };
  const pone = (th, ps) => { const al = th / frente.b(ps), k = clamp(al, -0.9, 0.9), A = frente.Q(k, ps), B = S(frente.th(k, ps), ps); return mas(S(th, ps), sub(A.p, B)); };
  for (let j = 0; j < ny; j++) {
    const v = mix(domain[1], domain[3], j / (ny - 1)), ps = frente.psDe(centro - v * ref), fila = [];
    for (let i = 0; i < nx; i++) {
      const u = mix(domain[0], domain[2], i / (nx - 1)) * ref, n = Math.max(1, Math.ceil(Math.abs(u) / 1.5)), ds = Math.abs(u) / n;
      let th = 0, p = ps, t = [Math.sign(u) || 1, 0, 0];
      if (u) for (let k = 0; k < n; k++) [th, p, t] = avanza(th, p, t, ds);
      const [x, y] = proyecta(pone(th, p)); fila.push(x, y);
    }
    pts.push(...fila);
  }
  return pts.map((x) => Math.round(x * 10) / 10);
}

/** BVH (SAH por cubetas) listo para subir como texturas. */
export function armarBvh(g) {
  const N = g.mat.length, P = Float32Array.from(g.p), T = g.tri, C = new Float32Array(N * 3), lo = new Float32Array(N * 3), hi = new Float32Array(N * 3), idx = new Uint32Array(N);
  for (let i = 0; i < N; i++) { idx[i] = i; for (let k = 0; k < 3; k++) { const a = P[T[i * 3] * 3 + k], b = P[T[i * 3 + 1] * 3 + k], c = P[T[i * 3 + 2] * 3 + k]; lo[i * 3 + k] = Math.min(a, b, c); hi[i * 3 + k] = Math.max(a, b, c); C[i * 3 + k] = (lo[i * 3 + k] + hi[i * 3 + k]) / 2; } }
  const nodos = new Float32Array(N * 2 * 8), B = 14; let usados = 1; const pila = [[0, 0, N]];
  const area = (b) => { const x = b[3] - b[0], y = b[4] - b[1], z = b[5] - b[2]; return x < 0 ? 0 : x * y + y * z + z * x; };
  const vacia = () => [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], une = (b, L, H, o) => { for (let k = 0; k < 3; k++) { if (L[o + k] < b[k]) b[k] = L[o + k]; if (H[o + k] > b[3 + k]) b[3 + k] = H[o + k]; } };
  while (pila.length) {
    const [n, a, z] = pila.pop(), caja = vacia(), cc = vacia();
    for (let i = a; i < z; i++) { une(caja, lo, hi, idx[i] * 3); une(cc, C, C, idx[i] * 3); }
    nodos.set([caja[0], caja[1], caja[2], a, caja[3], caja[4], caja[5], z - a], n * 8);
    if (z - a <= 3) continue;
    let mejor = area(caja) * (z - a), eje = -1, corte = 0;
    for (let k = 0; k < 3; k++) {
      const w = cc[3 + k] - cc[k]; if (w < 1e-6) continue;
      const cub = Array.from({ length: B }, vacia), cnt = new Int32Array(B), f = (B * 0.9999) / w;
      for (let i = a; i < z; i++) { const b = ((C[idx[i] * 3 + k] - cc[k]) * f) | 0; cnt[b]++; une(cub[b], lo, hi, idx[i] * 3); }
      const der = new Float64Array(B), ac = vacia(); let c = 0;
      for (let b = B - 1; b > 0; b--) { une(ac, cub[b], cub[b].slice(3), 0); c += cnt[b]; der[b] = area(ac) * c; }
      const iz = vacia(); c = 0;
      for (let b = 0; b < B - 1; b++) { une(iz, cub[b], cub[b].slice(3), 0); c += cnt[b]; const s = area(iz) * c + der[b + 1]; if (c && c < z - a && s < mejor) { mejor = s; eje = k; corte = cc[k] + (b + 1) / f; } }
    }
    if (eje < 0) { if (z - a <= 8) continue; eje = 0; corte = null; }
    let i = a, j = z - 1;
    if (corte === null) i = (a + z) >> 1;
    else while (i <= j) { if (C[idx[i] * 3 + eje] < corte) i++; else { const t = idx[i]; idx[i] = idx[j]; idx[j--] = t; } }
    if (i === a || i === z) i = (a + z) >> 1;
    const h = usados; usados += 2; nodos[n * 8 + 3] = h; nodos[n * 8 + 7] = 0; pila.push([h, a, i], [h + 1, i, z]);
  }
  const tri = new Float32Array(N * 12), att = new Float32Array(N * 12);
  for (let i = 0; i < N; i++) {
    const t = idx[i], v = [T[t * 3], T[t * 3 + 1], T[t * 3 + 2]];
    for (let k = 0; k < 3; k++) {
      const n = unit([g.n[v[k] * 3], g.n[v[k] * 3 + 1], g.n[v[k] * 3 + 2]]), s = Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]); let ox = n[0] / s, oy = n[1] / s;
      if (n[2] < 0) [ox, oy] = [(1 - Math.abs(oy)) * (ox < 0 ? -1 : 1), (1 - Math.abs(ox)) * (oy < 0 ? -1 : 1)];
      att.set([ox, oy, g.t[v[k] * 2], g.t[v[k] * 2 + 1]], i * 12 + k * 4);
      for (let c = 0; c < 3; c++) tri[i * 12 + k * 4 + c] = P[v[k] * 3 + c] - (k ? P[v[0] * 3 + c] : 0);
    }
    tri[i * 12 + 3] = g.mat[t];
  }
  return { nodos: nodos.slice(0, usados * 8), tri, att, n: N };
}
