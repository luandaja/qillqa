// Gorro de pescador (bucket): pared, tapa y ala con pespuntes en anillos. En mm, misma convención que gorro-geo.js.
import { Malla, MAT, ZONA, RAD, mix, clamp, paso, gauss, ruido, mas, sub, unit, normalDe } from './gorro-geo.js';

export function armarBucket(o) {
  const g = new Malla(), H = o.alto, AL = 84 * RAD;
  const blando = (p, k) => k * (ruido(p[0] / 46 + 3, p[1] / 40, p[2] / 46) + 0.5 * ruido(p[0] / 21, p[1] / 24 + 5, p[2] / 21) + 0.18 * ruido(p[0] / 9, p[1] / 11 + 2, p[2] / 9));
  const elipse = (th, a, b, r = 0) => [(a + r) * Math.sin(th), (b + r) * Math.cos(th)];
  // Pared: t = mm hacia arriba desde el ala, /100. Se cierra un poco hacia arriba y redondea el canto.
  const S = (th, t) => {
    const m = t * 100, f = m / H, [x, z] = elipse(th, mix(o.a, o.a2, f), mix(o.b, o.b2, f), 2.2 * Math.sin(Math.PI * clamp(f)) - 3.2 * paso(0.9, 1, f) ** 2);
    return [x, o.ala.y + m - 1.4 * paso(0.9, 1, f) + 1.5 * Math.sin(2 * th + 0.6) * f, z];
  };
  const costado = (th) => Math.min(Math.abs(Math.abs(th) - AL), Math.abs(Math.abs(th) - Math.PI + (Math.PI - AL) * 0)) * o.b;
  const Qp = (th, t) => {
    const P = S(th, t), m = t * 100, N = normalDe(S, th, t), ds = costado(th), arriba = H - m;
    let d = blando(P, o.caida) * paso(-8, 18, m);
    d += -0.5 * gauss(ds, 0.8) + 0.4 * (1 - paso(5, 7, ds)) - 0.2 * gauss(ds - 3, 0.8);
    d += -0.9 * gauss(arriba, 0.9) - 0.25 * gauss(arriba - 3, 0.9) + 0.4 * (1 - paso(5, 8, arriba));
    d += gauss(arriba - 3, 6) * 0.28 * ruido(th * 24, 3) + gauss(m, 9) * 0.32 * ruido(th * 20, 8) - 1.6 * gauss(m, 1.8);
    return { p: mas(P, N, d), n: N };
  };
  const NT = 1000, ang = (i) => -Math.PI + (2 * Math.PI * i) / (NT - 1), mitad = NT >> 1;
  g.grilla(NT, 150, (i, j) => Qp(ang(i), (j / 149) * H / 100).p, (i) => MAT.lona + (Math.abs(ang(i)) < AL - 0.04 ? ZONA : 0), { cierra: true });
  // Tapa: disco apenas abombado, con su margen doblado.
  const relieveT = (th, ds) => -0.9 * gauss(ds, 0.9) - 0.25 * gauss(ds - 3, 0.9) + 0.5 * (1 - paso(5, 8, ds)) + gauss(ds - 3, 6) * paso(0, 2, ds) * 0.28 * ruido(th * 24, 5);
  const bordeT = new Map(), union = (th) => { let u = bordeT.get(th); if (!u) { const B = S(th, H / 100); B[1] += relieveT(th, 0); u = sub(Qp(th, H / 100).p, B); bordeT.set(th, u); } return u; };
  const tapa = (th, r) => {
    const B = S(th, H / 100), c = [0, o.ala.y + H - 1.4 + o.domo, o.centroTapa], ds = (1 - r) * Math.hypot(B[0], B[2]);
    const p = [mix(c[0], B[0], r), mix(c[1], B[1], r * r), mix(c[2], B[2], r)];
    p[1] += blando([p[0] + 20, 300, p[2] + 20], o.caida) * paso(0, 14, ds) + relieveT(th, ds);
    return mas(p, union(th), 1 - paso(0, 14, ds));   // en el canto calza justo con la pared
  };
  g.grilla(NT, 130, (i, j) => tapa(ang(i), 1 - (j / 129) ** 1.4), MAT.lona, { cierra: true, tela: (i, j, p) => [p[0], p[2]] });
  // Ala: cae hacia afuera con una onda suave; el canto es redondo.
  const gr = 1.5, anillos = Array.from({ length: o.filas }, (_, i) => o.ala.ancho - o.fila0 - i * o.filaPaso);
  const base = (th, s) => {
    const [x, z] = elipse(th, o.a, o.b, -2.5), l = Math.hypot(x, z), f = s / o.ala.ancho, q = Math.max(0, s), cae = o.ala.angulo * RAD + 0.10 * Math.sin(2 * th + 1.1) + 0.05 * Math.sin(3 * th + 0.4);
    const r = s * Math.cos(cae) + 1.5 * f * f, onda = f * f * (2.6 * Math.sin(3 * th + 0.9) + 1.6 * Math.sin(5 * th + 2.2) + 1.2 * ruido(th * 5, 2));
    return [x + (x / l) * r, o.ala.y + 0.4 - q * Math.sin(cae) + 5 * f * f + onda, z + (z / l) * r];
  };
  const Qa = (th, s) => {
    const P = base(th, s), N = normalDe((a, b) => base(a, -b), th, -Math.max(0.02, s), 0.01), dE = o.ala.ancho - s, ds = costado(th);
    let d = dE < gr ? gr * Math.sqrt(Math.max(0, 1 - (1 - dE / gr) ** 2)) : gr;
    for (const a of anillos) d -= 0.7 * gauss(s - a, 1.4);
    d += 0.34 * ruido(th * 26, s / 7, 4) * paso(0, 3, dE) + 0.5 * ruido(P[0] / 24, P[2] / 24, 6) * paso(0, 8, dE) - 0.5 * gauss(ds, 0.8) + 0.35 * (1 - paso(5, 7, ds));
    return { p: mas(P, N, d), n: N };
  };
  const cortes = Array.from({ length: 190 }, (_, j) => mix(-6, o.ala.ancho, 1 - (1 - j / 189) ** 1.25)), vuelta = (i, p, s) => { const dE = o.ala.ancho - s, r = dE < gr ? gr * (Math.PI / 2 - Math.acos(1 - dE / gr)) - (gr - dE) : 0, l = Math.hypot(p[0], p[2]); return [p[0] * (1 + r / l), p[2] * (1 + r / l) * 1.12]; };
  g.grilla(NT, cortes.length, (i, j) => Qa(ang(i), cortes[cortes.length - 1 - j]).p, MAT.lona, { cierra: true, tela: (i, j, p) => vuelta(i, p, cortes[cortes.length - 1 - j]) });
  g.grilla(NT >> 1, 24, (i, j) => { const th = -Math.PI + (2 * Math.PI * i) / ((NT >> 1) - 1), s = o.ala.ancho * (1 - (j / 23) ** 2), dE = o.ala.ancho - s, P = base(th, s); return [P[0], P[1] - (dE < gr ? gr * Math.sqrt(Math.max(0, 1 - (1 - dE / gr) ** 2)) : gr), P[2]]; }, MAT.lona, { cierra: true });

  // Puntadas: anillos del ala, canto de la tapa (doble) y costados.
  const vis = 112 * RAD, giro = (f, n = 1400) => Array.from({ length: n }, (_, i) => f(mix(-vis, vis, i / (n - 1))));
  let sem = 1; const cose = (l) => g.costura(l, { semilla: sem++, largo: 3, aire: 0.8, r: 0.32 });
  for (const s of anillos) cose(giro((th) => Qa(th, s)));
  cose(giro((th) => Qp(th, (H - 3) / 100)));
  cose(Array.from({ length: 1400 }, (_, i) => { const th = -Math.PI + (2 * Math.PI * i) / 1399, r = 1 - 3 / 84; return { p: tapa(th, r), n: [0, 1, 0] }; }));
  for (const s of [-1, 1]) for (const d of [-3, 3]) cose(Array.from({ length: 200 }, (_, i) => Qp(s * (AL + d / o.b), mix(2, H - 5, i / 199) / 100)));
  for (const s of [-1, 1]) for (const a of o.ojales) { const q = Qp(s * a * RAD, 0.42); g.ojal(mas(q.p, q.n, 0.1), q.n, 3.5, 1.2); }
  let piso = 1e9; for (let i = 1; i < g.p.length; i += 3) piso = Math.min(piso, g.p[i]);
  const frente = { b: () => AL, th: (al) => al * AL, psDe: (m) => m / 100, Q: (al, t) => Qp(al * AL, t) };
  return { g, S, frente, ref: o.ref, alto: o.altoUtil, centro: o.centroUtil, piso };
}
