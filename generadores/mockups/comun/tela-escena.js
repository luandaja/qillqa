// Arma la escena del polo: molde → simulación → malla con espesor → luz → capas y malla del diseño.
import { telaMolde, MEDIDAS, aCurva } from './tela-molde.js';
import { telaSimular, alisar, subdividir, aristas } from './tela-sim.js';
import { telaTrazar } from './tela-luz.js';

const normales = (pos, tri) => {
  const N = new Float64Array(pos.length);
  for (let t = 0; t < tri.length; t += 3) {
    const [a, b, c] = [3 * tri[t], 3 * tri[t + 1], 3 * tri[t + 2]], u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    for (const q of [a, b, c]) for (let k = 0; k < 3; k++) N[q + k] += n[k];
  }
  for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; for (let k = 0; k < 3; k++) N[i + k] /= l; }
  return N;
};

// Dos caras con espesor y canto redondeado en los bordes libres
function espesor(m, mo) {
  const N = normales(m.pos, m.tri), nT = m.tri.length / 3, M = MEDIDAS, C = mo.curvas, gr = new Float64Array(m.pos.length / 3).fill(0.045);
  for (let c = 0; c < m.tri.length; c++) {
    const p = m.pieza[(c / 3) | 0], v = m.uv[2 * c + 1], i = m.tri[c];
    if (p === 3) gr[i] = Math.max(gr[i], 0.05 + 0.07 * Math.min(1, v / 0.5)); else if ((p === 2 ? v + M.mangaLargo : v + M.largo) < M.dobladillo) gr[i] = 0.08;
  }
  const P = [], NN = [], A = [], S = [], cod = [];
  const pto = (i, s) => [0, 1, 2].map((k) => m.pos[3 * i + k] + N[3 * i + k] * s * gr[i]), nor = (i, s) => [0, 1, 2].map((k) => N[3 * i + k] * s);
  // atributos por esquina: uv, distancia a la sisa y al cuello, arco
  const at = new Float64Array(4 * m.tri.length), arco = new Float64Array(m.tri.length);
  for (let c = 0; c < m.tri.length; c++) {
    const p = m.pieza[(c / 3) | 0], x = m.uv[2 * c], y = m.uv[2 * c + 1]; let da = 9, dn = 9, s = 0;
    if (p < 2) { if (Math.abs(x) > 16 && y > -30) [da, s] = aCurva(C.sisa, Math.abs(x), y); if (Math.abs(x) < 13 && y > -15) [dn, s] = aCurva(p ? C.cuelloE : C.cuelloF, x, y); } else if (p === 2 && y > -16) [da, s] = aCurva(C.copa, Math.abs(x), y);
    at.set([x, y, da, dn], 4 * c); arco[c] = s;
  }
  const cara = (es, co) => { for (const [q, n, c] of es) { P.push(...q); NN.push(...n); A.push(at[4 * c], at[4 * c + 1], at[4 * c + 2], at[4 * c + 3]); S.push(arco[c]); } cod.push(co); };
  for (let t = 0; t < nT; t++) {
    const v = [0, 1, 2].map((k) => m.tri[3 * t + k]);
    cara([0, 1, 2].map((k) => [pto(v[k], 1), nor(v[k], 1), 3 * t + k]), m.pieza[t]);
    cara([0, 2, 1].map((k) => [pto(v[k], -1), nor(v[k], -1), 3 * t + k]), m.pieza[t] + 4);
  }
  for (const [, , cs] of aristas(m.tri).ar) {
    if (cs.length > 1) continue;
    const c = cs[0], d = c - (c % 3) + ((c + 1) % 3), o = c - (c % 3) + ((c + 2) % 3), i = m.tri[c], j = m.tri[d], q = m.tri[o];
    const ar = [0, 1, 2].map((k) => m.pos[3 * j + k] - m.pos[3 * i + k]), ha = [0, 1, 2].map((k) => (m.pos[3 * i + k] + m.pos[3 * j + k]) / 2 - m.pos[3 * q + k]);
    const l = Math.hypot(...ar), pr = (ar[0] * ha[0] + ar[1] * ha[1] + ar[2] * ha[2]) / (l * l), f = ha.map((x, k) => x - ar[k] * pr), lf = Math.hypot(...f); f.forEach((x, k) => (f[k] = x / lf));
    const pa = 5, en = (v, a) => { const n = [0, 1, 2].map((k) => N[3 * v + k] * Math.cos(a) + f[k] * Math.sin(a)); return [n.map((x, k) => m.pos[3 * v + k] + x * gr[v]), n]; };
    for (let a = 0; a < pa; a++) {
      const a0 = (Math.PI * a) / pa, a1 = (Math.PI * (a + 1)) / pa, e0 = en(i, a0), e1 = en(j, a0), e2 = en(j, a1), e3 = en(i, a1), co = m.pieza[(c / 3) | 0] + 8;
      cara([[...e0, c], [...e2, d], [...e1, d]], co); cara([[...e0, c], [...e3, c], [...e2, d]], co);
    }
  }
  return { P: Float32Array.from(P), N: Float32Array.from(NN), A: Float32Array.from(A), S: Float32Array.from(S), cod };
}

const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const acota = (x) => Math.max(0, Math.min(1, x));

export function telaEscena(op) {
  const E = { capas: ['fondo', 'tinte', 'zona', 'sombra', 'brillo'] }, capas = {};
  let meta;
  E.preparar = async ({ ancho, muestras }) => {
    const h = op.paso ?? 0.6, t0 = performance.now(), mo = telaMolde(h, op.sim.semilla);
    let pos = alisar(telaSimular(mo, h, op.sim), mo.tri, mo.cadenas, mo.cerca);
    if (op.espalda) { pos = Float64Array.from(pos); for (let i = 0; i < pos.length; i += 3) { pos[i] *= -1; pos[i + 2] *= -1; } }
    let m = { ...mo, pos }; for (let i = 0; i < 1; i++) m = subdividir(m);
    const ma = espesor(m, mo); console.log(`malla: ${ma.cod.length} triángulos, ${((performance.now() - t0) / 1000).toFixed(1)} s`);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, zm = 1e9;
    for (let i = 0; i < pos.length; i += 3) { x0 = Math.min(x0, pos[i]); x1 = Math.max(x1, pos[i]); y0 = Math.min(y0, pos[i + 1]); y1 = Math.max(y1, pos[i + 1]); zm = Math.min(zm, pos[i + 2]); }
    const mar = op.margen, W = x1 - x0 + 2 * mar, H = y1 - y0 + 2 * mar, escala = ancho / W, alto = Math.round(H * escala), D = 320, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    console.log(`prenda: ${(x1 - x0).toFixed(1)} × ${(y1 - y0).toFixed(1)} cm, lienzo ${ancho} × ${alto}`);
    // cada muestra lanza hasta 6 rayos y la luz se filtra: basta la cuarta parte
    const R = telaTrazar(ma, { ancho, alto, escala, cam: [cx, cy, D], pared: zm + op.piso, luz: op.luz, muestras: Math.max(8, muestras >> 2), albedo: 0.62, cara: op.espalda ? 1 : 0 });
    console.log(`luz: ${((performance.now() - t0) / 1000).toFixed(1)} s`);
    pintar(R, ancho, alto);
    meta = { size: [ancho, alto], ...malla(m, (p) => { const f = D / (D - p[2]); return [((p[0] - cx) * f) * escala + ancho / 2, alto / 2 - (p[1] - cy) * f * escala]; }) };
  };
  function pintar(R, w, h) {
    const n = w * h, orden = [], T = op.tono;
    for (let i = 0; i < n; i += 37) if (R.zona[i] > 0.99) orden.push(R.E[i]);
    orden.sort((a, b) => a - b);
    const blanco = orden[(orden.length * T.blanco) | 0]; console.log('luz p5/p50/p95', orden[(orden.length * 0.05) | 0] / blanco, orden[orden.length >> 1] / blanco, orden[(orden.length * 0.95) | 0] / blanco);
    const gris = new Float32Array(n), bri = new Float32Array(n);
    for (let i = 0; i < n; i++) if (R.cob[i]) {
      const l = (R.E[i] / blanco) * R.det[i];
      let s = Math.pow(l, T.gama); if (s > 0.86) s = 0.86 + 0.14 * (1 - Math.exp(-(s - 0.86) / 0.14)); // hombro suave
      gris[i] = s;
      const k = (R.K[i] * T.llave + R.pel[i] * T.pelusa + (R.E[i] / blanco) * T.base) * Math.pow(R.det[i], 1.5);
      bri[i] = T.brillo * Math.pow(Math.max(0, k), T.gamaBrillo);
    }
    const pone = (nombre, f) => { const [c, x] = lienzo(w, h), d = x.createImageData(w, h); for (let i = 0; i < n; i++) f(d.data, 4 * i, i); x.putImageData(d, 0, 0); capas[nombre] = c; };
    const tram = (i) => ((((i * 16807) % 2147483647) / 2147483647) - 0.5) / 255; // tramado contra bandas
    extender(gris, R.cob, w, h, 1); extender(bri, R.cob, w, h, 0);
    pone('tinte', (d, o, i) => { d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = Math.round(255 * R.cob[i]); });
    pone('zona', (d, o, i) => { d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = Math.round(255 * R.zona[i] * R.cob[i]); });
    pone('sombra', (d, o, i) => { d[o] = d[o + 1] = d[o + 2] = Math.round(255 * acota(gris[i])); d[o + 3] = 255; });
    pone('brillo', (d, o, i) => { const v = acota(bri[i]); d[o] = Math.round(255 * v * 0.985); d[o + 1] = Math.round(255 * v * 0.99); d[o + 2] = Math.round(255 * v); d[o + 3] = 255; });
    const pi = new Float32Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const b = Math.min(x, y, w - 1 - x, h - 1 - y) / (w * 0.06), f = acota(b); pi[y * w + x] = (1 - R.piso[y * w + x]) * f * f * (3 - 2 * f); }
    difumina(pi, w, h, 2);
    pone('fondo', (d, o, i) => { d[o] = 24; d[o + 1] = 22; d[o + 2] = 26; d[o + 3] = Math.round(255 * acota(Math.pow(pi[i], 1.15) * T.piso)); });
  }
  E.capa = (k) => capas[k].toDataURL('image/webp', { sombra: 0.85, brillo: 0.95, fondo: 0.8, tinte: 0.8, zona: 0.8 }[k]);
  E.datos = () => meta;
  E.prueba = async () => { const { telaPrueba } = await import('./tela-prueba.js'); return telaPrueba(capas, meta, op); };
  // Malla: del molde (u, v) a píxeles, por la cara de afuera
  function malla(m, proy) {
    const pz = op.espalda ? 1 : 0, M = MEDIDAS, y0 = pz ? -M.bajadaEspalda : -M.bajadaFrente, dom = op.dominio, [nx, ny] = op.grilla, pts = new Array(nx * ny).fill(null);
    const celda = new Map(), k2 = (a, b) => a * 1000 + b;
    for (let t = 0; t < m.pieza.length; t++) if (m.pieza[t] === pz) {
      const u = m.uv.subarray(6 * t, 6 * t + 6), a = [Math.min(u[0], u[2], u[4]), Math.max(u[0], u[2], u[4]), Math.min(u[1], u[3], u[5]), Math.max(u[1], u[3], u[5])].map((x) => Math.floor(x + 100));
      for (let i = a[0]; i <= a[1]; i++) for (let j = a[2]; j <= a[3]; j++) { const k = k2(i, j); celda.has(k) ? celda.get(k).push(t) : celda.set(k, [t]); }
    }
    const busca = (x, y) => {
      for (const t of celda.get(k2(Math.floor(x + 100), Math.floor(y + 100))) ?? []) {
        const [ax, ay, bx, by, cx, cy] = m.uv.subarray(6 * t, 6 * t + 6), D = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay), u = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / D, v = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / D;
        if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) return [0, 1, 2].map((k) => m.pos[3 * m.tri[3 * t] + k] * (1 - u - v) + m.pos[3 * m.tri[3 * t + 1] + k] * u + m.pos[3 * m.tri[3 * t + 2] + k] * v);
      }
      return null;
    };
    const U = (i) => dom[0] + ((dom[2] - dom[0]) * i) / (nx - 1), V = (j) => dom[1] + ((dom[3] - dom[1]) * j) / (ny - 1), sx = pz ? -1 : 1;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const p = busca(sx * U(i) * M.pecho, y0 - V(j) * M.pecho); if (p) pts[j * nx + i] = proy(p); }
    // fuera del paño: ajuste afín más desvío armónico
    const s = [0, 0, 0, 0, 0, 0], con = pts.flatMap((p, q) => (p ? [[U(q % nx), V((q / nx) | 0), ...p]] : [])), me = [0, 1, 2, 3].map((k) => con.reduce((a, c) => a + c[k], 0) / con.length);
    for (const c of con) { const u = c[0] - me[0], v = c[1] - me[1]; s[0] += u * u; s[1] += v * v; s[2] += u * (c[2] - me[2]); s[3] += v * (c[2] - me[2]); s[4] += u * (c[3] - me[3]); s[5] += v * (c[3] - me[3]); }
    const af = (u, v) => [me[2] + ((u - me[0]) * s[2]) / s[0] + ((v - me[1]) * s[3]) / s[1], me[3] + ((u - me[0]) * s[4]) / s[0] + ((v - me[1]) * s[5]) / s[1]];
    const fijo = pts.map(Boolean), de = pts.map((p, q) => { const a = af(U(q % nx), V((q / nx) | 0)); return p ? [p[0] - a[0], p[1] - a[1]] : [0, 0]; });
    for (let it = 0; it < 3000; it++) for (let q = 0; q < nx * ny; q++) if (!fijo[q]) {
      const i = q % nx, j = (q / nx) | 0, ve = [i && q - 1, i < nx - 1 && q + 1, j && q - nx, j < ny - 1 && q + nx].filter((x) => x !== false && x !== 0 || (x === 0 && i + j === 1));
      for (let k = 0; k < 2; k++) de[q][k] = ve.reduce((a, r) => a + de[r][k], 0) / ve.length;
    }
    console.log(`malla del diseño: ${fijo.filter(Boolean).length} de ${nx * ny} puntos sobre el paño`);
    return { domain: dom, grid: op.grilla, points: de.flatMap((d, q) => { const a = af(U(q % nx), V((q / nx) | 0)); return [a[0] + d[0], a[1] + d[1]].map((x) => Math.round(x * 100) / 100); }) };
  }
  return E;
}

// Sigue el valor del borde hacia afuera para que el filo no se ensucie, y luego va a `lejos`
function extender(v, cob, w, h, lejos) {
  let a = Float32Array.from(cob, (c) => (c > 0.4 ? 1 : 0)), b = v.map((x, i) => x * a[i]);
  const c0 = Float32Array.from(a);
  difumina(a, w, h, 5); difumina(b, w, h, 5);
  for (let i = 0; i < v.length; i++) if (!c0[i]) { const f = Math.min(1, a[i] * 12); v[i] = a[i] > 1e-4 ? (b[i] / a[i]) * f + lejos * (1 - f) : lejos; }
}
function difumina(v, w, h, r) {
  const t = new Float32Array(v.length);
  for (let it = 0; it < 2; it++) {
    for (let y = 0; y < h; y++) { let s = 0; for (let x = -r; x <= r; x++) s += v[y * w + Math.max(0, x)]; for (let x = 0; x < w; x++) { t[y * w + x] = s / (2 * r + 1); s += v[y * w + Math.min(w - 1, x + r + 1)] - v[y * w + Math.max(0, x - r)]; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += t[Math.max(0, y) * w + x]; for (let y = 0; y < h; y++) { v[y * w + x] = s / (2 * r + 1); s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; } }
  }
}
